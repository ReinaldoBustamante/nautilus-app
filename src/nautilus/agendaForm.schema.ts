import { z } from "zod";

export const userSchema = z.object({
  service: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  dateSelected: z.string().min(1, "Debes seleccionar una fecha"),
  scheduleSelected: z.string().min(1, "Debe seleccionar un horario"),
  name: z
    .string()
    .trim() // Elimina espacios automáticos a los extremos
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .regex(/^\S+$/, "No se permiten espacios en blanco"),
  lastname: z
    .string()
    .trim()
    .min(2, "El apellido es obligatorio")
    .regex(/^\S+$/, "No se permiten espacios en blanco"),
  rut: z.string()
    .min(8, "RUT inválido")
    .max(12, "RUT demasiado largo"),
  birthday: z.coerce.date({ message: "La fecha es obligatoria" }),
  email: z.string().email("Correo electrónico no válido"),
  phone_number: z.string()
    .min(8, "El teléfono debe tener 8 dígitos")
    .regex(/^[0-9]+$/, "Solo se permiten números"),
  address: z.string().min(5, "La dirección debe ser más específica"),
  notes: z.string().min(1, "El comentario es obligatorio")
});

export type UserFormData = z.infer<typeof userSchema>;