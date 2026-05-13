
import { CiBullhorn, CiCalendar, CiLocationOn, CiMail, CiMedicalCase, CiPhone, CiTimer } from "react-icons/ci"
import { calculateAge } from "../../utils/calculateAge"
import { toTitleCase } from "../../utils/toTitleCase"
import { nautilusApi } from "../../../api/api.nautilus"
import { useQuery } from "@tanstack/react-query"
import type { AppointmentsType } from "../../pages/DashboardPage"

export const PatientRecord = ({ patientSelected, resetPatient }: any) => {


    const statusStyle = {
        'CANCELLED': 'bg-red-50 border-l-3 border-l-red-400',
        'ACCEPTED': 'bg-blue-50 border-l-3 border-l-blue-400',
        'COMPLETED': 'bg-green-50 border-l-3 border-l-green-400',
        'PENDING': 'bg-amber-50 border-l-3 border-l-amber-400'
    }

    const { data: patientAppointments } = useQuery({
        queryKey: ['patientAppointments', patientSelected],
        queryFn: async () => {
            const response = await nautilusApi.get(`/patients/${patientSelected.id}/appointments`)
            return response.data
        },
        enabled: !!patientSelected
    })

    return <div className="bg-white">
        <div className="flex flex-col gap-4 p-4 border rounded-xl border-gray-300">
            <button className="bg-gray-100 border border-gray-300 rounded-md xl:hidden" onClick={resetPatient}>Volver</button>
            <div className="border-b border-gray-300 pb-4">
                <div className="flex gap-4 ">
                    <span className="w-15 h-15 text-xl flex items-center justify-center bg-[#1DA1B3] text-white rounded-2xl shrink-0">{patientSelected.name[0]}{patientSelected.lastname[0]}</span>
                    <div className="flex flex-col gap-2">
                        <div>
                            <p className="text-lg font-semibold">{toTitleCase(patientSelected.name)} {toTitleCase(patientSelected.lastname)}</p>
                            <div className="flex gap-2 items-center">
                                <p className="text-sm text-gray-600">{patientSelected.rut}</p>
                                <span className="w-1 h-1 rounded-full bg-gray-500"></span>
                                <p className="text-sm text-gray-600">{calculateAge(patientSelected.birthday)} años</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="flex gap-1 items-center">
                                <CiMail />
                                <p className="text-xs text-gray-600">{patientSelected.email}</p>
                            </div>
                            <div className="flex gap-1 items-center">
                                <CiPhone />
                                <p className="text-xs text-gray-600">+56 9 {patientSelected.phone_number}</p>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Historial de citas</h2>
                    <span className="w-6 h-6 flex items-center justify-center text-white rounded-full bg-[#1DA1B3]">{patientSelected.appointmentsCount}</span>
                </div>
                <div className="flex flex-col gap-4">
                    {
                        patientAppointments?.map((appointment: AppointmentsType) => {
                            const date = new Date(appointment.appointment_date)
                            const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio']
                            const dateString = `${date.getDate()} de ${months[date.getMonth()]}, ${date.getFullYear()}`
                            return <div className={`p-4 border rounded-xl border-gray-200 flex flex-col gap-4 ${statusStyle[appointment.status]}`}>
                                <div className="flex justify-between">
                                    <div className="flex items-center gap-1">
                                        <CiCalendar size={18} />
                                        <p className="font-semibold">{dateString}</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <CiTimer size={16} />
                                        <p className="text-gray-600 text-sm">{appointment.appointment_date.slice(11, 16)}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex gap-1 text-gray-600 text-sm items-start">
                                        <CiLocationOn size={18} className="shrink-0 mt-0.5" />
                                        <p>{toTitleCase(appointment.address_snapshot)}</p>
                                    </div>
                                    <div className="flex gap-1  text-gray-600 text-sm items-start">
                                        <CiMedicalCase size={18} className="shrink-0 mt-0.5" />
                                        <p>{appointment.service.name}</p>
                                    </div>

                                    <div className="flex gap-1  text-gray-600 text-sm items-start">
                                        <CiBullhorn size={18} className="shrink-0 mt-0.5" />
                                        <p>{appointment.notes}</p>
                                    </div>

                                    {
                                        appointment.doctor_comment && <div className="flex gap-1 text-sm bg-[#FBFCFD] border border-gray-200  py-2 px-4 rounded-xl mt-2">
                                            <p>{appointment.doctor_comment}</p>
                                        </div>
                                    }
                                </div>
                                {appointment.phone_snapshot !== patientSelected.phone_number && (
                                    <div className="flex gap-1 items-center self-end mt-2">
                                        <CiPhone className="text-amber-600" />
                                        <p className="text-xs text-amber-600 italic">
                                            Teléfono usado en esta cita: {appointment.phone_snapshot}
                                        </p>
                                    </div>
                                )}
                            </div>
                        })
                    }
                </div>
            </div>
        </div>
    </div>
}