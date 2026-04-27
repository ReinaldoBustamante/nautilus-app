import { IoAlertCircleOutline } from "react-icons/io5"
import type { AppointmentsType } from "../pages/DashboardPage";
import { Spinner } from "./Spinner";
import { AppointmentCard } from "./AppointmentCard";


interface SchedulesProps {
    isLoading: boolean,
    dateSelected: string,
    month: number,
    appointments: AppointmentsType[] | undefined
    getMonthName: (month: number) => string
}

export const Schedules = ({ isLoading, dateSelected, month, appointments = [], getMonthName }: SchedulesProps) => {

    
    return <section className="border border-gray-200 rounded-md px-4 py-6 grid gap-4 bg-white">
        <p className="font-semibold text-lg">{dateSelected.split('-')[0]} de {getMonthName(month)}</p>
        {
            isLoading
                ? <Spinner />
                : appointments.length > 0
                    ? appointments.map((appointment) => <AppointmentCard key={appointment.id} appointment={appointment} />)
                    : <div className="bg-[#FFEDD4] p-4 rounded-md border-l-4 border-[#FF6900] text-[#9F2D00] font-semibold flex items-center gap-2">
                        <IoAlertCircleOutline className="text-xl" />
                        <p>No hay citas para este dia</p>
                    </div>
        }
   
     
    </section>
}