import { useQuery } from "@tanstack/react-query";
import { nautilusApi } from "../../api/api.nautilus";
import { useState } from "react";
import { generateCalendarDays } from "../utils/generateCalendarDays";

export type StatusKey = 'pending' | 'accepted' | 'selected' | 'completed' | 'default';

export const Calendar = () => {

    const [monthNumber, setMonthNumber] = useState<number>(new Date().getMonth())
    const nextMonth = () => {
        if (monthNumber === 11) return
        setMonthNumber(monthNumber + 1);
    }
    const prevMonth = () => {
        if (monthNumber === 0) return
        setMonthNumber(monthNumber - 1);
    }
    const today = new Date()
    const calendarDays = generateCalendarDays(today.getFullYear(), monthNumber)
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

    const [dateSelected, setDateSelected] = useState<string>(`${today.getDate().toString().padStart(2, '0')}-${today.getMonth().toString().padStart(2, '0')}-${today.getFullYear()}`)

    const reset = () => {
        setMonthNumber(today.getMonth())
        setDateSelected(`${today.getDate().toString().padStart(2, '0')}-${today.getMonth().toString().padStart(2, '0')}-${today.getFullYear()}`)
    }

    const changeDateSelected = (day: number) => {
        setDateSelected(`${day.toString().padStart(2, '0')}-${monthNumber.toString().padStart(2, '0')}-${today.getFullYear()}`)
    }

    const { data: summary } = useQuery({
        queryKey: ['summary', monthNumber],
        queryFn: async () => {
            const response = await nautilusApi.get(`/appointments/summary?month=${monthNumber}`)
            return response.data
        },
    })
    
    return <section className="border border-gray-200 rounded-md px-4 py-4 grid gap-4 bg-white">
        <div className="flex items-center justify-between border-b -mx-4 pb-4 px-4 border-gray-200">
            <p className="font-semibold text-lg">{monthNames[monthNumber]} {today.getFullYear()}</p>
            <div className="flex gap-1">
                <button className="border text-sm px-3 py-2 rounded-xl border-gray-300 bg-[#F8FAFB]" onClick={reset}>Hoy</button>
                <button className="border text-sm px-3 py-2 rounded-xl border-gray-300 bg-[#F8FAFB]" onClick={prevMonth}>{`<`}</button>
                <button className="border text-sm px-3 py-2 rounded-xl border-gray-300 bg-[#F8FAFB]" onClick={nextMonth}>{`>`}</button>
            </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
            <p className="text-center text-xs text-[#5AA6BA] font-semibold">D</p>
            <p className="text-center text-xs text-[#5AA6BA] font-semibold">L</p>
            <p className="text-center text-xs text-[#5AA6BA] font-semibold">M</p>
            <p className="text-center text-xs text-[#5AA6BA] font-semibold">X</p>
            <p className="text-center text-xs text-[#5AA6BA] font-semibold">J</p>
            <p className="text-center text-xs text-[#5AA6BA] font-semibold">V</p>
            <p className="text-center text-xs text-[#5AA6BA] font-semibold">S</p>
        </div>
        <div className="grid grid-cols-7 gap-1 border-b pb-4 border-gray-200 -mx-4 px-4">
            {
                calendarDays.map((day: any, index: number) => {

                    const formattedDate = day.isCurrentMonth && `${today.getFullYear()}-${(monthNumber + 1).toString().padStart(2, '0')}-${day.day.toString().padStart(2, '0')}`;
                    const dayData = summary?.[formattedDate];
                    const statusClass: Record<StatusKey, string> = {
                        pending: "border-orange-400 bg-orange-100 text-orange-800",
                        accepted: "border-blue-400 bg-blue-100 text-blue-800",
                        completed: "border-green-400 bg-green-100 text-green-800",
                        selected: "bg-[#14818F] text-white border-[#14818F]",
                        default: "border-gray-200 bg-white"
                    };
                    const isSelected = day.isCurrentMonth && dateSelected === `${day.day.toString().padStart(2, '0')}-${monthNumber.toString().padStart(2, '0')}-${today.getFullYear()}`;

                    let choice: StatusKey = 'default';

                    if (isSelected) {
                        choice = 'selected';
                    } else if (dayData) {
                        if (dayData.pending > 0) {
                            choice = 'pending';
                        } else if (dayData.accepted > 0) {
                            choice = 'accepted';
                        } else if (dayData.completed > 0) {
                            choice = 'completed';
                        }
                    }

                    return day.isCurrentMonth
                        ? <div
                            className={`rounded-xl px-4 py-2 cursor-pointer relative flex items-center justify-center transition border ${statusClass[choice]}`}
                            key={formattedDate}
                            onClick={() => {
                                changeDateSelected(day.day)
                            }}
                        >
                            <p className="text-md">{day.day}</p>

                        </div>
                        : <p key={`empty-${index}`}></p>
                })
            }
        </div>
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