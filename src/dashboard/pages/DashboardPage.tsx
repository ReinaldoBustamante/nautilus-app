import { useQuery } from "@tanstack/react-query";
import { nautilusApi } from "../../api/api.nautilus";
import { Calendar } from "../components/Calendar";
import { useCalendar } from "../hooks/useCalendar";
import { Schedules } from "../components/Schedules";

export type AppointmentsType = {
    id: string
    doctor_id: string
    patient_id: string
    service_id: string
    address_snapshot: string
    phone_snapshot: string
    appointment_date: string
    status: 'PENDING' | 'CANCELLED' | 'COMPLETED' | 'ACCEPTED'
    notes: string
    doctor_comment: string
    patient: {
        id: string
        name: string
        lastname: string
        birthday: string
        rut: string
        phone_number: string
        email: string
        address: string
        created_at: Date
        updated_at: Date
    },
    service: {
        name: string
    },
    created_at: Date
    updated_at: Date
}

const DashboardPage = () => {

    const {
        calendarDays,
        actualYear,
        monthNumber,
        dateSelected,
        nextMonth,
        prevMonth,
        getMonthName,
        reset,
        changeDateSelected
    } = useCalendar()

    const [day, month, year] = dateSelected.split('-')
    const { data: appointments, isLoading } = useQuery<AppointmentsType[]>({
        queryKey: ['appointments', dateSelected],
        queryFn: async () => {
            const response = await nautilusApi.get(`/appointments?date=${year}-${(+month + 1).toString().padStart(2, '0')}-${day.padStart(2, '0')}`)
            return response.data
        },
    })

    return <div className="grid gap-4 xl:grid-cols-[2fr_1fr] items-start">
        <div className="grid xl:col-span-2">
            <span className="text-sm text-[#298B96] font-semibold">Hola, Nicolas</span>
            <h1 className="text-2xl font-bold">Mi Agenda</h1>
            <p className="text-gray-500 text-sm">Selecciona un día en el calendario para ver tus citas.</p>
        </div>
        <Calendar
            getMonthName={getMonthName}
            monthNumber={monthNumber}
            actualYear={actualYear}
            reset={reset}
            prevMonth={prevMonth}
            nextMonth={nextMonth}
            calendarDays={calendarDays}
            dateSelected={dateSelected}
            changeDateSelected={changeDateSelected}
        />
        <Schedules
            isLoading={isLoading}
            dateSelected={dateSelected}
            month={+month}
            appointments={appointments}
            getMonthName={getMonthName}
        />
    </div>
}

export default DashboardPage