import { z } from "zod";

export const authSchema = z.object({
  email: z.string().email("Correo electrónico no válido"),
  password: z.string().min(6, "La contraseña debe tener minimo 6 caracteres")
});

export type AuthFormData = z.infer<typeof authSchema>;