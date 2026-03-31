import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email("Niepoprawny format adresu e-mail"),
  password: z
    .string()
    .min(8, "Hasło musi mieć co najmniej 8 znaków")
    .regex(/[A-Z]/, "Hasło musi zawierać co najmniej jedną wielką literę")
    .regex(/[0-9]/, "Hasło musi zawierać co najmniej jedną cyfrę")
    .regex(
      /[^A-Za-z0-9]/,
      "Hasło musi zawierać co najmniej jeden znak specjalny",
    ),
});

export const phoneSchema = z
  .string()
  .length(9, "Numer telefonu musi mieć dokładnie 9 cyfr")
  .regex(
    /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/,
    "Niepoprawny format numeru",
  );

export const addressSchema = z.object({
  street: z.string().min(3, "Ulica jest za krótka"),
  city: z.string().min(2, "Podaj poprawną nazwę miasta"),
  postalCode: z
    .string()
    .regex(/^\d{2}-\d{3}$/, "Kod pocztowy musi mieć format 00-000"),
  country: z.literal("Polska"),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2, "Imię jest za krótkie").optional(),
  lastName: z.string().min(2, "Nazwisko jest za krótkie").optional(),
  phone: phoneSchema.optional(),
  adress: addressSchema.optional(),
});
