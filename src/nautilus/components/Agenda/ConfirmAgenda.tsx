import { useEffect } from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { Link, useNavigate } from "react-router";

const ConfirmAgenda = () => {

    const appointmentCreated = sessionStorage.getItem("appointmentCreated");
    const navigate = useNavigate()

    console.log(appointmentCreated)
    useEffect(() => {
        if (!appointmentCreated) navigate('/')
        const timer = setTimeout(() => {
            sessionStorage.removeItem("appointmentCreated");
        }, 5000);

        return () => clearTimeout(timer);
    }, []);

    return <div className="h-screen flex items-center justify-center flex-col px-4 gap-4">
        <div className="flex flex-col gap-2 items-center justify-center">
            <IoMdCheckmarkCircleOutline className="text-8xl text-green-600" />
            <div className="grid gap-2 ">
                <h1 className="text-2xl font-bold text-center">¡Cita agendada con exito!</h1>
                <p className="text-center">Pronto nos contactaremos con usted para confirmar su cita</p>
            </div>
        </div>
        <Link to={'/'} className="w-full rounded-md py-2 bg-[#1DA0B1] text-white text-center">Volver al inicio</Link>
    </div >
}
export default ConfirmAgenda