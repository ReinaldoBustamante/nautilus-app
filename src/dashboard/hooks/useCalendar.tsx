import { useState } from "react"
import { generateCalendarDays } from "../utils/generateCalendarDays"

export const useCalendar = () => {
    const today = new Date()
    const [monthNumber, setMonthNumber] = useState<number>(today.getMonth())
    const calendarDays = generateCalendarDays(today.getFullYear(), monthNumber)
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
    const initDate = `${today.getDate().toString().padStart(2, '0')}-${today.getMonth().toString().padStart(2, '0')}-${today.getFullYear()}`
    const [dateSelected, setDateSelected] = useState<string>(initDate)
    const actualYear = today.getFullYear()

    const nextMonth = () => {
        if (monthNumber === 11) return
        setMonthNumber(monthNumber + 1);
    }
    const prevMonth = () => {
        if (monthNumber === 0) return
        setMonthNumber(monthNumber - 1);
    }
    const getMonthName = (month: number) => {
        return monthNames[month]
    }
    const reset = () => {
        setMonthNumber(today.getMonth())
        setDateSelected(initDate)
    }
    const changeDateSelected = (day: number) => {
        setDateSelected(`${day.toString().padStart(2, '0')}-${monthNumber.toString().padStart(2, '0')}-${today.getFullYear()}`)
    }
    return {
        monthNumber,
        dateSelected,
        actualYear,
        calendarDays,
        nextMonth,
        prevMonth,
        getMonthName,
        reset,
        changeDateSelected,
    }
}