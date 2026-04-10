import { CiCalendarDate, CiTimer, CiUser } from "react-icons/ci"

export const ResumeAgenda = ({ watch, isPending }: any) => {
    
    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
        <h2 className="text-lg font-semibold">Resumen de tu cita</h2>
        <div className="flex bg-[#F8FAFA] px-4 py-2 rounded-xl gap-2">
            <CiCalendarDate className="text-2xl text-gray-500" />
            <div>
                <p className="text-gray-500 text-sm">Fecha</p>
                <p className="text-lg text-gray-500 font-semibold">{watch('dateSelected') || 'Selecciona una fecha'}</p>
            </div>
        </div>
        <div className="flex bg-[#F8FAFA] px-4 py-2 rounded-xl gap-2">
            <CiTimer className="text-2xl text-gray-500" />
            <div>
                <p className="text-gray-500 text-sm">Horario</p>
                <p className="text-lg text-gray-500 font-semibold">{watch('scheduleSelected') ? watch('scheduleSelected') + ' hrs' : 'Selecciona un horario'}</p>
            </div>
        </div>
        <div className="flex bg-[#F8FAFA] px-4 py-2 rounded-xl gap-2">
            <CiUser className="text-2xl text-gray-500" />
            <div>
                <p className="text-gray-500 text-sm">Paciente</p>
                {
                    watch("name")
                        ? <div>
                            <p className="text-lg text-gray-500 font-semibold">{watch('name')}</p>
                            <p className="text-gray-500 text-sm font-semibold">{watch('rut')}</p>
                            <p className="text-gray-500 text-sm font-semibold">{watch('email')}</p>
                            <p className="text-gray-500 text-sm font-semibold">{watch('phone_number') && `+56 9 ${watch('phone_number')}`}</p>
                            <p className="text-gray-500 text-sm font-semibold">{watch('address') && `Valdivia, ${watch('address')}`}</p>
                        </div>
                        : <p className="text-lg text-gray-500 font-semibold">Ingrese sus datos</p>
                }
            </div>
        </div>
        <button type="submit" className={`bg-[#1DA1B3] px-3 py-2 rounded-md text-white font-bold mt-2`} disabled={isPending}>{isPending ? 'No disponible' : 'Agendar Cita'}</button>
    </div>
}