import { CiBullhorn, CiLocationOn, CiMail, CiPhone, CiTimer, CiUser } from "react-icons/ci"
import { toTitleCase } from "../utils/toTitleCase"
import type { AppointmentsType } from "../pages/DashboardPage"
import { calculateAge } from "../utils/calculateAge"
import { formatRut } from "../../nautilus/ui/Input"

interface ModalContentProps {
    appointment: AppointmentsType
    selectedButton: (button: 'Accept' | 'Cancel' | 'Complete') => void
}

export const ModalContent = ({ appointment, selectedButton }: ModalContentProps) => {
    return <div >
        <header className="grid gap-3">
            <div className="flex justify-between items-center">
                <p className="text-xs text-orange-400 border-orange-300 border bg-orange-100 px-3 py-0.5 rounded-xl">{toTitleCase(appointment.status)}</p>
                <p className="text-xs text-gray-600">Viernes, 24 de Abril 2026</p>
            </div>
            <div className="flex gap-4 items-center">
                <span className="w-12 h-12 flex justify-center bg-[#1DA1B3] txt-white rounded-md items-center text-white">{appointment.patient.name[0]}{appointment.patient.lastname[0]}</span>
                <div className="grid">
                    <p>{appointment.patient.name} {appointment.patient.lastname}</p>
                    <p className="text-gray-600 text-sm">{calculateAge(appointment.patient.birthday)} años</p>
                </div>
            </div>
            <div className="border-b -mx-4 py-1 border-gray-200"></div>
        </header>
        <div className="grid gap-2 py-4">
            <div className="grid gap-2">
                <div className="flex gap-2">
                    <CiTimer className=" text-[#1DA1B3] text-2xl p-0.5 rounded-md" />
                    <div>
                        <p className="text-gray-600 text-xs">HORA</p>
                        <p className="text-md font-semi">{appointment.appointment_date.slice(11, 16)}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <CiLocationOn className=" text-[#1DA1B3] text-2xl p-0.5 rounded-md" />
                    <div>
                        <p className="text-gray-600 text-xs">UBICACION</p>
                        <p className="text-md font-semi">{toTitleCase(appointment.address_snapshot)}</p>
                    </div>
                </div>
            </div>
            <div className="flex gap-2">
                <CiBullhorn className=" text-[#1DA1B3] text-2xl p-0.5 rounded-md" />
                <div>
                    <p className="text-gray-600 text-xs">MOTIVO DE CONSULTA</p>
                    <p className="text-md font-semi">{appointment.notes}</p>
                </div>
            </div>
        </div>
        <div className="border-b border-gray-200 "></div>
        <div className="py-2 grid gap-2">
            <p className="pt-2 text-[#1DA1B3] text-sm font-semibold">DATOS DEL PACIENTE</p>
            <div className="grid gap-1">
                <div className="flex gap-2 items-center">
                    <CiMail className="text-[#1DA1B3] text-2xl p-0.5 rounded-md" />
                    <p className="text-md">{appointment.patient.email}</p>
                </div>
                <div className="flex gap-2 items-center">
                    <CiPhone className="text-[#1DA1B3] text-2xl p-0.5 rounded-md" />
                    <p>+56 9 {appointment.patient.phone_number}</p>
                </div>
                <div className="flex gap-2 items-center">
                    <CiUser className="text-[#1DA1B3] text-2xl p-0.5 rounded-md" />
                    <p>{formatRut(appointment.patient.rut)}</p>
                </div>
            </div>

        </div>
        {
            (appointment.status !== 'CANCELLED' && appointment.status !== 'COMPLETED') && <div className="py-2 flex gap-2">
                <button className="border border-red-400 flex-1 rounded-md text-red-400 py-1" onClick={() => selectedButton('Cancel')}>Cancelar</button>
                {
                    appointment.status === 'PENDING'
                        ? <button className="border border-[#1DA1B3] flex-1 rounded-md text-[#1DA1B3] py-1" onClick={() => selectedButton('Accept')}>Aceptar</button>
                        : <button className="border border-green-600 flex-1 rounded-md text-green-600 py-1" onClick={() => selectedButton('Complete')}>Completar</button>
                }
            </div>
        }

    </div>
}