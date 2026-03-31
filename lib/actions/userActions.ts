"use server";
import { revalidatePath } from "next/cache";
import { auth, signIn } from "@/auth";
import { AuthError } from "next-auth";
import bcrypt from "bcrypt";
import { v4 as uuid } from "uuid";
import { Resend } from "resend";
import dbConnect from "../dbConnect";
import User from "../models/userSchema";

const resend = new Resend(process.env.RESEND_API_KEY);

//REJESTRACJA UŻYTKOWNIKA
export async function registerUser(prevState: any, formData: FormData) {
  await dbConnect();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return { error: "Użytkownik z tym adresem email już istnieje" };
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = uuid();
    const user = new User({
      email,
      password: hashedPassword,
      verificationToken,
      expireAt: new Date(Date.now()),
    });

    const confirmLink = `${process.env.NEXT_PUBLIC_APP_URL}/api/verify?token=${verificationToken}`;

    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Zweryfikuj swoje konto",
      html: `<p class="text-align: center">Kliknij w poniższy link, aby aktywować konto (ważny 24h):</p>
                 <a class="text-align: center" href="${confirmLink}">Potwierdź konto</a>`,
    });

    await user.save();
    revalidatePath("/user");
    return {
      success: true,
      message: "Sprawdź skrzynkę email, aby zweryfikować konto",
    };
  } catch (error) {
    return { error: "Wystąpił błąd podczas rejestracji" };
  }
}

//LOGOWANIE UŻYTKOWNIKA
export async function loginUser(prevState: any, formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.cause?.err?.message === "not-verified") {
        return { error: "Proszę najpierw zweryfikować e-mail" };
      }
      return { error: "Nieprawidłowy email lub hasło" };
    }
    throw error;
  }
}

//UPDATOWANIE DANYCH UŻYTKOWNIKA
export async function updateUser(formData: any) {
  const session = await auth();

  if (!session?.user?.email) {
    return { error: "Musisz być zalogowany" };
  }

  try {
    await dbConnect();

    const updateData = {
      name: formData.name as string,
      lastName: formData.lastName as string,
      phone: formData.phone as string,
      adress: {
        street: formData.adress.street as string,
        city: formData.adress.city as string,
        postalCode: formData.adress.postalCode as string,
        country: "Polska" as string,
      },
    };

    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      { $set: updateData },
      { new: true, runValidators: true },
    );

    if (!updatedUser) return { error: "Nie znaleziono użytkownika" };

    revalidatePath("/profile/settings");
    return { success: "Profil został zaktualizowany!" };
  } catch (error: any) {
    return { error: "Wystąpił błąd podczas zapisu danych." };
  }
}
