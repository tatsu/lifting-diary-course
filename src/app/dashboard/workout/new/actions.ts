"use server";

import { z } from "zod";
import { createWorkout } from "@/data/workouts";

const createWorkoutSchema = z.object({
  name: z.string().optional(),
  date: z.coerce.date(),
});

export async function createWorkoutAction(params: { name?: string; date: Date }) {
  const { name, date } = createWorkoutSchema.parse(params);
  return createWorkout({ name, date });
}
