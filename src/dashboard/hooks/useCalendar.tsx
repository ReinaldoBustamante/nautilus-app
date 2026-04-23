import { useState } from "react"
import { generateCalendarDays } from "../utils/generateCalendarDays"

export const useDate = () => {
    const today = new Date()
    const [monthNumber, setMonthNumber] = useState<number>(today.getMonth())
    const nextMonth = () => {
        if (monthNumber === 11) return
        setMonthNumber(monthNumber + 1);
    }
    const prevMonth = () => {
        if (monthNumber === 0) return
        setMonthNumber(monthNumber - 1);
    }
    
    const calendarDays = generateCalendarDays(today.getFullYear(), monthNumber)
    return {

    }
}