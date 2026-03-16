"use client"

import { useState } from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const MOCK_WORKOUTS = [
  { id: 1, exercise: "Squat", sets: 4, reps: 5, weight: 100 },
  { id: 2, exercise: "Bench Press", sets: 3, reps: 8, weight: 80 },
  { id: 3, exercise: "Deadlift", sets: 1, reps: 5, weight: 140 },
]

export default function DashboardPage() {
  const [date, setDate] = useState<Date>(new Date())

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Workout Log</h1>

      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" className="mb-8 w-full justify-start gap-2">
            <CalendarIcon className="size-4" />
            {format(date, "do MMM yyyy")}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(d) => d && setDate(d)}
          />
        </PopoverContent>
      </Popover>

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          Workouts logged for {format(date, "do MMM yyyy")}
        </h2>
        {MOCK_WORKOUTS.map((workout) => (
          <Card key={workout.id}>
            <CardHeader className="pb-1 pt-4">
              <CardTitle className="text-base">{workout.exercise}</CardTitle>
            </CardHeader>
            <CardContent className="pb-4 text-sm text-muted-foreground">
              {workout.sets} sets × {workout.reps} reps @ {workout.weight} kg
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  )
}
