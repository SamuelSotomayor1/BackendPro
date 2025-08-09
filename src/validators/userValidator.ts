import z from "zod";

export const UserValidator = z.object({
  username: z
    .string()
    .min(3, { message: "Username es un campo obligatorio y debe tener al menos 3 caracteres" }),

  email: z
    .string()
    .email({ message: "Email no es válido" }),

  password: z
    .string()
    .min(6, { message: "Contraseña es obligatoria y debe tener mínimo 6 caracteres" })
});