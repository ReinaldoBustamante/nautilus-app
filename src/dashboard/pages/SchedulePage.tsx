import { CiTrash } from "react-icons/ci"
import { useSchedules } from "../hooks/useSchedules"
import { useMutation } from "@tanstack/react-query"
import { nautilusApi } from "../../api/api.nautilus"
import { queryClient } from "../../app/clientQuery"

const SchedulePage = () => {

    const days = [
        { day: 'Lunes', day_of_week: 1, label: 'L' },
        { day: 'Martes', day_of_week: 2, label: 'M' },
        { day: 'Miercoles', day_of_week: 3, label: 'X' },
        { day: 'Jueves', day_of_week: 4, label: 'J' },
        { day: 'Viernes', day_of_week: 5, label: 'V' },
        { day: 'Sabado', day_of_week: 6, label: 'S' },
        { day: 'Domingo', day_of_week: 0, label: 'D' },
    ]

    const { schedules, addSchedule, removeSchedule, toggleStatus, updateSchedule } = useSchedules()

    const { mutate: syncMutate } = useMutation({
        mutationFn: (data) => {
            // Log para ver exactamente qué sale hacia el servidor
            console.log("Cuerpo enviado:", { schedules: data });
            return nautilusApi.put('/schedules', { schedules: data });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["schedules"] })
        }
    })

    const syncData = () => {
        syncMutate(schedules)
    }


    return <div className="grid gap-4">
        <div className="grid ">
            <span className="text-sm text-[#298B96] font-semibold">Configuración de horario</span>
            <h1 className="text-2xl font-bold">Horario</h1>
            <p className="text-gray-500 text-sm">Configura tu disponibilidad semanal.</p>
            <div className="flex justify-end">
                <button className="flex-end bg-[#1DA1B3] px-8 py-2 rounded-xl text-white" onClick={syncData}>Guardar</button>
            </div>
        </div>
        <div className="border border-xl border-gray-200 rounded-xl bg-white">
            <h2 className="font-semibold border-b border-gray-200 p-4">Disponibilidad semanal</h2>
            <div>
                {
                    days.map(day => {
                        const schedulesOfDay = schedules?.filter((schedule: any) => schedule.day_of_week === day.day_of_week);

                        return <div className="border-b border-gray-200 py-2" key={day.day_of_week}>
                            <div className="flex flex-col gap-2 px-4 w-full">
                                <div className="flex gap-2 items-center">
                                    <span className="bg-[#1DA1B3] text-white w-8 h-8 flex items-center justify-center rounded-full">{day.label}</span>
                                    <h3>{day.day}</h3>
                                </div>
                                {
                                    schedulesOfDay?.map((schedule: any) => {

                                        return <div className="flex gap-2 justify-between items-center" key={schedule.id}>
                                            <div className="flex gap-2 items-center">
                                                <input onChange={(e) => updateSchedule(schedule.id, 'start_time', e.target.value)} disabled={!schedule.is_available} type="time" defaultValue={schedule.start_time} className="border px-2 py-1 rounded-xl border-gray-300" />
                                                <p>-</p>
                                                <input onChange={(e) => updateSchedule(schedule.id, 'end_time', e.target.value)} disabled={!schedule.is_available} type="time" defaultValue={schedule.end_time} className="border px-2 py-1 rounded-xl border-gray-300" />
                                                <CiTrash size={20} className="text-red-500" onClick={() => removeSchedule(schedule.id)} />
                                            </div>

                                            <div
                                                className={`w-12 h-7 rounded-full border border-gray-200 p-0.5 flex items-center cursor-pointer transition-colors duration-300 ${schedule.is_available ? 'bg-[#1DA1B3]' : 'bg-[#DFE4EC]'}`}
                                                onClick={() => toggleStatus(schedule.id)}
                                            >
                                                <div
                                                    className={`h-6 w-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${schedule.is_available ? 'translate-x-4.5' : 'translate-x-0'}`}
                                                    style={{ backgroundColor: schedule.is_available ? '#FFFFFF' : 'white' }} // Ajuste de color opcional
                                                ></div>
                                            </div>
                                        </div>
                                    })
                                }
                                <button className="bg-blue-50 self-start px-4 py-1 rounded-xl border border-[#2D8E9B] text-sm text-[#2D8E9B] font-semibold border-dashed" onClick={() => addSchedule(day.day_of_week)}>Añadir bloque</button>

                            </div>


                        </div>
                    })
                }
            </div>
        </div>
    </div>
}
export default SchedulePage