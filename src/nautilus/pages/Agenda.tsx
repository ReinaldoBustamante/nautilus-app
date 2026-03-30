import { SelectDateForm } from "../components/Agenda/SelectDateForm"
import { SelectServiceForm } from "../components/Agenda/SelectServiceForm"

export const Agenda = () => {

    return <div className="py-8 px-4 flex flex-col gap-6">
        <div className="text-center grid gap-3">
            <h1 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-[#24364B] leading-tight">Agenda tu <span className="text-[#1DA1B3]">cita</span></h1>
            <p className="text-gray-700 text-lg">Selecciona fecha, horario y completa tus datos</p>
        </div>
        <form action="" className="grid gap-4">
            <SelectServiceForm />
            <SelectDateForm />

            <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
                <h2 className="text-lg font-semibold">Selecciona un horario</h2>
                <p className="text-gray-700">Horarios disponibles para tu cita</p>
            </div>

            <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
                <h2 className="text-lg font-semibold">Datos personales</h2>
                <p className="text-gray-700">informacion para contactarte</p>
            </div>
        </form>
    </div>
}