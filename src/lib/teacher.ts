import { z } from "zod";

export const SUBJECT_OPTIONS = [
  "Artes", "Biologia", "Ciências", "Educação física", "Física",
  "Geografia", "História", "Matemática", "Português", "Química",
].map((subject) => ({ value: subject, label: subject }));

export const WEEK_DAY_OPTIONS = [
  { value: "0", label: "Domingo" },
  { value: "1", label: "Segunda" },
  { value: "2", label: "Terça" },
  { value: "3", label: "Quarta" },
  { value: "4", label: "Quinta" },
  { value: "5", label: "Sexta" },
  { value: "6", label: "Sábado" },
];

export const TEACHER_IDENTITY = {
  name: "Rafael",
  surname: "Rocha",
  email: "rafael.rocha@exemplo.com",
  avatarUrl: "https://avatars.githubusercontent.com/u/15871684?v=4",
};

const scheduleItemSchema = z
  .object({
    week_day: z.string().min(1, "Selecione o dia da semana."),
    from: z.string().regex(/^\d{2}:\d{2}$/, "Informe o horário inicial."),
    to: z.string().regex(/^\d{2}:\d{2}$/, "Informe o horário final."),
  })
  .refine(({ from, to }) => from < to, {
    message: "O horário final deve ser posterior ao inicial.",
    path: ["to"],
  });

export const teacherFormSchema = z.object({
  whatsapp: z
    .string()
    .trim()
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Informe um WhatsApp válido. Ex.: (34) 99874-5612"),
  biography: z
    .string()
    .trim()
    .min(1, "Informe sua biografia.")
    .max(300, "A biografia pode ter no máximo 300 caracteres."),
  subject: z.string().min(1, "Selecione a matéria."),
  cost: z
    .string()
    .min(1, "Informe o custo da sua hora-aula.")
    .refine((value) => Number(value) > 0, "O custo deve ser maior que zero."),
  schedule: z.array(scheduleItemSchema).min(1, "Adicione ao menos um horário disponível."),
});

export const teacherProfileSchema = teacherFormSchema.extend({
  name: z.string().trim().min(1, "Informe seu nome."),
  surname: z.string().trim().min(1, "Informe seu sobrenome."),
  email: z.string().trim().email("Informe um e-mail válido."),
});

export type TeacherFormData = z.infer<typeof teacherFormSchema>;
export type TeacherProfileData = z.infer<typeof teacherProfileSchema>;

const STORAGE_KEY = "proffy:teacher";

export function saveTeacher(data: TeacherProfileData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadTeacher(): TeacherProfileData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as TeacherProfileData) : null;
  } catch {
    return null;
  }
}

export function getInitialProfile(): TeacherProfileData {
  return (
    loadTeacher() ?? {
      name: TEACHER_IDENTITY.name,
      surname: TEACHER_IDENTITY.surname,
      email: TEACHER_IDENTITY.email,
      whatsapp: "",
      biography: "",
      subject: "",
      cost: "",
      schedule: [{ week_day: "", from: "", to: "" }],
    }
  );
}