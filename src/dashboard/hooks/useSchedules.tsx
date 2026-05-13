import { useQuery } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { nautilusApi } from "../../api/api.nautilus"

export const useSchedules = () => {

    const { data: schedulesData } = useQuery({
        queryKey: ['schedules'],
        queryFn: async () => {
            const response = await nautilusApi.get('/schedules')
            return response.data
        },
        select: (data) => {
            return data.sort((a: any, b: any) => a.day_of_week - b.day_of_week)
        },
    })

    const [schedules, setSchedules] = useState<any>()

    useEffect(() => {
        if (schedulesData) setSchedules(schedulesData)
    }, [schedulesData])

    const toggleStatus = (id: string) => {
        setSchedules((prevSchedules: any) =>
            prevSchedules.map((item: any) =>
                item.id === id
                    ? { ...item, is_available: !item.is_available } // Creamos copia del objeto y toggleamos
                    : item // Mantenemos el resto igual
            )
        );
    }

    const addSchedule = (day_of_week: number) => {
        const schedulesOnDay = schedules
            .filter((schedule: any) => schedule.day_of_week === day_of_week)
            .sort((a: any, b: any) => a.start_time.localeCompare(b.start_time));

        const lastTime = schedulesOnDay.length > 0
            ? schedulesOnDay[schedulesOnDay.length - 1].end_time
            : "08:00";
        const nextHour = Number(lastTime.split(':')[0]) + 1 || '09:00'
        const newBlock = {
            id: crypto.randomUUID(),
            day_of_week,
            start_time: lastTime,
            end_time: `${nextHour.toString().padStart(2, '0')}:00`,
            is_available: true
        }

        setSchedules([
            ...schedules,
            newBlock
        ])
    }

    const removeSchedule = (id: string) => setSchedules(schedules.filter((schedule: any) => schedule.id !== id))

    const updateSchedule = (id: string, field: string, value: string) => {
        setSchedules((prevSchedules: any) =>
            prevSchedules.map((schedule: any) =>
                schedule.id === id
                    ? { ...schedule, [field]: value }
                    : schedule
            )
        );
    };


    return {
        schedules,
        toggleStatus,
        addSchedule,
        removeSchedule,
        updateSchedule
    }
}