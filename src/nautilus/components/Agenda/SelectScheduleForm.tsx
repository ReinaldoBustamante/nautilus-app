import { useQuery } from "@tanstack/react-query"

import { IoAlertCircleOutline } from "react-icons/io5"
import { TitleSteps } from "./TitleSteps"
import { nautilusApi } from "../../../api/api.nautilus"

export const SelectScheduleForm = ({ watch, setValue }: any) => {

    const { data: doctors } = useQuery({
        queryKey: ['doctors'],
        queryFn: async () => {
            const response = await nautilusApi.get(`/doctors`)
            return response.data
        },
    })

    const id = doctors ? doctors[0].id : ''

    const { data: schedules } = useQuery({
        queryKey: ['schedules'],
        queryFn: async () => {
            const response = await nautilusApi.get(`/doctors/${id}/schedules`)
            return response.data
        },
        enabled: !!id,
        select: (data) => data.filter(
            (schedule: any) => schedule.is_available === true
        )
    })
    const { data: occupiedSchedules } = useQuery({
        queryKey: ['occupied-schedules'],
        queryFn: async () => {
            const response = await nautilusApi.get(`/doctors/${id}/occupied-schedules`)
            return response.data
        },
        enabled: !!id
    })
    const dateSelected = watch('dateSelected')
    const scheduleSelected = watch('scheduleSelected')

    const a: Record<string, string[]> = {};

    occupiedSchedules?.forEach((schedule: any) => {
        const [date, time] = schedule.appointment_date.slice(0, 16).split('T');

        if (!a[date]) {
            a[date] = [];
        }

        a[date].push(time);
    });

    const schedulesFiltered = (schedules && dateSelected) ? schedules.filter((schedule: any) => {
        const [year, month, day] = dateSelected.split('-').map(Number);
        const date = new Date(year, month - 1, day);
        const dayOfWeek = date.getDay();
        return Number(schedule.day_of_week) === dayOfWeek && !a[dateSelected]?.some(c => c == schedule.start_time)
    }) : [];

    console.log(schedules)

    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-5">
        <TitleSteps step="3" title="Seleccione un horario" description="Horarios disponibles para tu cita" />
        {
            dateSelected
                ? schedulesFiltered.length > 0
                    ? <div className="grid gap-2">
                        {
                            schedulesFiltered.map((schedule: any) => {
                                return <div
                                    key={schedule.id}
                                    className={`py-2 text-lg rounded-md border-2 border-gray-200 ${scheduleSelected === schedule.start_time && 'bg-[#1DA1B3] text-white'}`}
                                    onClick={() => setValue("scheduleSelected", schedule.start_time)}
                                >
                                    <p className="text-center text-md">{schedule.start_time}</p>
                                </div>
                            })
                        }
                    </div>
                    : <div className="bg-[#FFE2E2] p-4 rounded-md border-l-4 border-[#FB2C36] text-[#9F0712] font-semibold flex items-center gap-2">
                        <IoAlertCircleOutline className="text-xl" />
                        <p className="text-[#9F0712] font-semibold">No hay horarios disponibles</p>
                    </div>
                : <div className="bg-[#FFEDD4] p-4 rounded-md border-l-4 border-[#FF6900] text-[#9F2D00] font-semibold flex items-center gap-2">
                    <IoAlertCircleOutline className="text-xl" />
                    <p>Selecione una fecha</p>
                </div>
        }
    </div>
}