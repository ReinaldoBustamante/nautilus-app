import { CiCalendar, CiLocationOn, CiTimer } from "react-icons/ci"
import { FiShield } from "react-icons/fi"

export const aboutItems = [
    {
        id: 1,
        icon: <CiCalendar className="text-4xl 2xl:text-6xl" />,
        title: "Agenda Fácil",
        description: "Reserva tu cita de forma rápida y sencilla."
    },
    {
        id: 2,
        icon: <CiLocationOn className="text-4xl 2xl:text-6xl" />,
        title: "Atención a Domicilio",
        description: "Recibe atención especializada sin salir de casa."
    },
    {
        id: 3,
        icon: <FiShield className="text-4xl 2xl:text-6xl" />,
        title: "Profesionales Certificados",
        description: "Especialistas altamente calificados y comprometidos con tu bienestar."
    },
    {
        id: 4,
        icon: <CiTimer className="text-4xl 2xl:text-6xl" />,
        title: "Horarios Flexibles",
        description: "Disponibilidad de lunes a sábado en múltiples horarios"
    }
]