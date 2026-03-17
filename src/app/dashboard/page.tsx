import { format } from "date-fns"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DatePicker } from "@/components/date-picker"
import { getWorkoutsForDate } from "@/data/workouts"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ date?: string }>
}) {
  const { date: dateParam } = await searchParams
  const today = format(new Date(), "yyyy-MM-dd")
  const selectedDate = dateParam ?? today

  const workouts = await getWorkoutsForDate(selectedDate)
  const displayDate = new Date(`${selectedDate}T00:00:00`)

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold">Workout Log</h1>

      <DatePicker selected={displayDate} />

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          Workouts logged for {format(displayDate, "do MMM yyyy")}
        </h2>
        {workouts.length === 0 ? (
          <p className="text-sm text-muted-foreground">No workouts logged for this day.</p>
        ) : (
          workouts.map((workout) => (
            <div key={workout.id} className="space-y-2">
              {workout.name && (
                <h3 className="text-base font-semibold">{workout.name}</h3>
              )}
              {workout.workoutExercises.map((we) => (
                <Card key={we.id}>
                  <CardHeader className="pb-1 pt-4">
                    <CardTitle className="text-base">{we.exercise.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-4 text-sm text-muted-foreground">
                    {we.sets.map((set) => (
                      <div key={set.id}>
                        Set {set.setNumber}: {set.reps ?? "—"} reps
                        {set.weightLbs ? ` @ ${set.weightLbs} lbs` : ""}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          ))
        )}
      </div>
    </main>
  )
}
