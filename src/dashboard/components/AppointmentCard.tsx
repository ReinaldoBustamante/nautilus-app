import type { AppointmentsType } from "../pages/DashboardPage"
import { toTitleCase } from "../utils/toTitleCase"
import { Modal } from "./Modal"
import { useState } from "react"


interface AppointmentCardProps {
    appointment: AppointmentsType
}

const statusStyle = {
    'PENDING': 'bg-orange-200 border border-orange-600 text-orange-600',
    'ACCEPTED': 'bg-blue-200 border border-blue-600 text-blue-600',
    'COMPLETED': 'bg-green-200 border border-green-600 text-green-600',
    'CANCELLED': 'bg-red-200 border border-red-600 text-red-600',
}

const cardStyle = {
    'PENDING': 'border-r border-l-4 border-l-orange-600',
    'ACCEPTED': 'border-r border-l-4 border-l-blue-600',
    'COMPLETED': 'border-r border-l-4 border-l-green-600',
    'CANCELLED': 'border-r border-l-4 border-l-red-600',
}


export const AppointmentCard = ({ appointment }: AppointmentCardProps) => {
    const [isOpen, setIsOpen] = useState(false)
    const toggleModal = () => setIsOpen(!isOpen)

    return <div onClick={toggleModal} className={`px-4 py-3 border rounded-md border-gray-200 grid gap-2 bg-[#F8FAFB] ${cardStyle[appointment.status]}`}>
        <div className="flex justify-between">
            <p className="font-bold">{appointment.appointment_date.slice(11, 16)}</p>
            <p className={`px-3 text-xs flex items-center rounded-lg ${statusStyle[appointment.status]}`}>{toTitleCase(appointment.status)}</p>
        </div>
        <div className="grid gap-1">
            <p className={`font-semibold`}>{toTitleCase(appointment.patient.name)} {toTitleCase(appointment.patient.lastname)}</p>
            <p className="text-sm text-gray-700">{appointment.notes}</p>
        </div>
        {
            isOpen && <Modal toggleModal={toggleModal} appointment={appointment} isOpen={isOpen} />
        }
    </div>
}