import { SelectDateForm } from "../components/Agenda/SelectDateForm"
import { SelectServiceForm } from "../components/Agenda/SelectServiceForm"
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema } from "../agendaForm.schema";
import { SelectScheduleForm } from "../components/Agenda/SelectScheduleForm";
import { ContactForm } from "../components/Agenda/ContactForm";
import { ResumeAgenda } from "../components/Agenda/ResumeAgenda";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";


export const Agenda = () => {
    const {
        register,
        handleSubmit,
        control,
        setValue,
        watch,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(userSchema),
        mode: "onChange"
    });

    const { data: doctors, isPending } = useQuery({
        queryKey: ['doctors'],
        queryFn: () => fetch('http://localhost:3000/doctors').then(r => r.json()),
    })

    const createAppointment = async (data: any) => {
        const res = await fetch("http://localhost:3000/appointments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            throw new Error("Error al crear la cita");
        }

        return res.json();
    };

    const navigate = useNavigate()

    const { mutate } = useMutation({
        mutationFn: createAppointment,
        onSuccess: () => {
            sessionStorage.setItem('appointmentCreated', "true")
            navigate('/agendar/confirmation')
        },
        onError: () => {
            sessionStorage.setItem('appointmentCreated', 'false')
            navigate('/agendar/error')
        },
    });

    const onSubmit = (data: any) => {
        
        mutate({
            doctor_id: doctors[0].id,
            patient_name: data.name,
            patient_lastname: data.lastname,
            patient_rut: data.rut.split('.').join('').split('-').join(''),
            patient_birthday: new Date(data.birthday).toISOString(),
            patient_email: data.email,
            service_id: data.service,
            notes: data.notes.toLowerCase(),
            address_snapshot: data.address,
            phone_snapshot: data.phone_number,
            appointment_date: `${data.dateSelected}T${data.scheduleSelected}:00Z`,
            status: 'PENDING',
            doctor_comment: "",
        });
    };

    return <div className="py-8 px-4 flex flex-col gap-6 xl:px-32 pt-36">
        <div className="text-center grid gap-3">
            <h1 className="text-3xl md:text-4xl 2xl:text-5xl font-bold text-[#24364B] leading-tight">Agenda tu <span className="text-[#1DA1B3]">cita</span></h1>
            <p className="text-gray-700 text-lg">Selecciona fecha, horario y completa tus datos</p>
        </div>
        <form
            action=""
            className="grid gap-6 lg:grid-cols-12 items-start"
            onSubmit={handleSubmit(onSubmit)}
        >
            {/* Formulario: ocupa 8 de 12 columnas en pantallas grandes */}
            <div className="grid gap-4 lg:col-span-7">
                <SelectServiceForm register={register} />
                <SelectDateForm setValue={setValue} watch={watch} />
                <SelectScheduleForm setValue={setValue} watch={watch} />
                <ContactForm register={register} errors={errors} control={control} />
            </div>

            {/* Resumen: ocupa las 4 columnas restantes y se mantiene pequeño */}
            <div className="lg:col-span-5">
                <ResumeAgenda watch={watch} isPending={isPending} />
            </div>
        </form>
    </div>
}