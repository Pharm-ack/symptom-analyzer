import { z } from "zod";

export const symptomCheckerSchema = z.object({
  symptoms: z
    .string()
    .trim()
    .min(10, "Please describe your symptoms in a little more detail")
    .max(2000, "Please keep your description under 2,000 characters"),
  age: z
    .string()
    .trim()
    .refine(
      (val) => {
        const age = Number(val);
        return Number.isInteger(age) && age >= 0 && age <= 120;
      },
      { message: "Please enter a valid age between 0 and 120" }
    ),
  gender: z.enum(["male", "female", "other"]),
});

export type SymptomCheckerInput = z.infer<typeof symptomCheckerSchema>;

export type AnalysisResult = {
  symptoms: string[];
  age: number;
  gender: string;
  possibleConditions: Array<{ name: string; probability: string }>;
  recommendations: string[];
};
