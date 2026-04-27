import { useQuery } from "@tanstack/react-query";
import { nautilusApi } from "../../api/api.nautilus";
import { CalendarDays } from "./CalendarDays";

export type StatusKey = 'pending' | 'accepted' | 'selected' | 'completed' | 'default';
interface CalendarProps {
    monthNumber: number
    actualYear: number
    calendarDays: ({
        day: null;
        isCurrentMonth: boolean;
    } | {
        day: number;
        isCurrentMonth: boolean;
    })[]
    dateSelected: string
    getMonthName: (month: number) => string
    reset: () => void
    prevMonth: () => void
    nextMonth: () => void
    changeDateSelected: (day: number) => void
}

export const Calendar = ({
    getMonthName,
    monthNumber,
    actualYear,
    reset,
    prevMonth,
    nextMonth,
    calendarDays,
    dateSelected,
    changeDateSelected
}: CalendarProps) => {
    const { data: summary } = useQuery({
        queryKey: ['summary', monthNumber],
        queryFn: async () => {
            const response = await nautilusApi.get(`/appointments/summary?month=${monthNumber}`)
            return response.data
        },
    })
    const calendarHeader = ['D', 'L', 'M', 'X', 'J', 'V', 'S']
    return <section className="border border-gray-200 rounded-md px-4 py-4 grid gap-4 bg-white">
        <div className="flex items-center justify-between border-b -mx-4 pb-4 px-4 border-gray-200">
            <p className="font-semibold text-lg">{getMonthName(monthNumber)} {actualYear}</p>
            <div className="flex gap-1">
                <button className="border text-sm px-3 py-2 rounded-xl border-gray-300 bg-[#F8FAFB]" onClick={reset}>Hoy</button>
                <button className="border text-sm px-3 py-2 rounded-xl border-gray-300 bg-[#F8FAFB]" onClick={prevMonth}>{`<`}</button>
                <button className="border text-sm px-3 py-2 rounded-xl border-gray-300 bg-[#F8FAFB]" onClick={nextMonth}>{`>`}</button>
            </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
            {calendarHeader.map(day => <p key={day} className="text-center text-xs text-[#5AA6BA] font-semibold">{day}</p>)}
        </div>
        <CalendarDays calendarDays={calendarDays} actualYear={actualYear} monthNumber={monthNumber} summary={summary} dateSelected={dateSelected} changeDateSelected={changeDateSelected}/>
        <div className="flex gap-4 items-center ">
            <div className="flex gap-2 items-center">
                <span className="bg-[#CE9200] w-1.5 h-1.5 rounded-full"></span>
                <p className="text-sm text-gray-500">Pendiente</p>
            </div>

            <div className="flex gap-2 items-center">
                <span className="bg-[#1da1b3] w-1.5 h-1.5 rounded-full"></span>
                <p className="text-sm text-gray-500">Aceptada</p>
            </div>
        </div>
    </section>
}