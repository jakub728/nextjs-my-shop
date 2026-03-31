import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import User from "./lib/models/userSchema";
import bcrypt from "bcrypt";
import dbConnect from "./lib/dbConnect";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      async authorize(credentials) {
        await dbConnect();
        const user = await User.findOne({ email: credentials.email });

        if (!user) return null;

        if (!user.isVerified) {
          throw new Error("Proszę najpierw zweryfikować e-mail");
        }

        const isPasswordCorrect = await bcrypt.compare(
          credentials.password as string,
          user.password,
        );

        if (!isPasswordCorrect) return null;

        return { id: user._id, name: user.name, email: user.email };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
});
