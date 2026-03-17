"use client"

import { useState } from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { buttonVariants } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function DatePicker({ selected }: { selected: Date }) {
  const router = useRouter()
  const [date, setDate] = useState<Date>(selected)
  const [open, setOpen] = useState(false)

  function handleSelect(d: Date | undefined) {
    if (!d) return
    setDate(d)
    router.push(`/dashboard?date=${format(d, "yyyy-MM-dd")}`)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={buttonVariants({ variant: "outline", className: "mb-8 w-full justify-start gap-2" })}>
        <CalendarIcon className="size-4" />
        {format(date, "do MMM yyyy")}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  )
}
