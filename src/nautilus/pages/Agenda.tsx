import { SelectDateForm } from "../components/Agenda/SelectDateForm"
import { SelectServiceForm } from "../components/Agenda/SelectServiceForm"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../agendaForm.schema";
import { SelectScheduleForm } from "../components/Agenda/SelectScheduleForm";
import { ContactForm } from "../components/Agenda/ContactForm";


export const Agenda = () => {


    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(userSchema),
    });

    const onSubmit = (data: any) => {
        console.log({
            ...data,
            rut: data.rut.split('.').join('')
        });
    };


    return <div className="py-8 px-4 flex flex-col gap-6">
        <div className="text-center grid gap-3">
            <h1 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-[#24364B] leading-tight">Agenda tu <span className="text-[#1DA1B3]">cita</span></h1>
            <p className="text-gray-700 text-lg">Selecciona fecha, horario y completa tus datos</p>
        </div>
        <form action="" className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
            <SelectServiceForm register={register} />
            <SelectDateForm setValue={setValue} watch={watch} />
            <SelectScheduleForm setValue={setValue} watch={watch} />
            <ContactForm register={register} errors={errors} />
            <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
                <h2 className="text-lg font-semibold">Resumen de tu cita</h2>
                <div className="flex flex-col bg-[#F8FAFA] px-4 py-2 rounded-xl">
                    <p className="text-gray-500 text-sm">Fecha</p>
                    <p className="text-lg text-gray-500 font-semibold">{watch('dateSelected')}</p>
                </div>
                <div className="flex flex-col bg-[#F8FAFA] px-4 py-2 rounded-xl">
                    <p className="text-gray-500 text-sm">Horario</p>
                    <p className="text-lg text-gray-500 font-semibold">{watch('scheduleSelected')} hrs</p>
                </div>
                <div className="flex flex-col bg-[#F8FAFA] px-4 py-2 rounded-xl">
                    <p className="text-gray-500 text-sm">Paciente</p>
                    <p className="text-lg text-gray-500 font-semibold">{watch('name')}</p>
                    <p className="text-gray-500 text-sm font-semibold">{watch('rut')}</p>
                    <p className="text-gray-500 text-sm font-semibold">{watch('email')}</p>
                    <p className="text-gray-500 text-sm font-semibold">+56 9 {watch('phone_number')}</p>
                    <p className="text-gray-500 text-sm font-semibold">Valdivia, {watch('address')}</p>
                </div>
                <button type="submit" className="bg-[#1DA1B3] px-3 py-2 rounded-md text-white font-bold">Agendar Cita</button>
            </div>
            
        </form>
    </div>
}