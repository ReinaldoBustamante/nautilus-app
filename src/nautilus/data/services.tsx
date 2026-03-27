import { FiRefreshCw } from "react-icons/fi"
import { IoIosSearch } from "react-icons/io"
import { LuActivity, LuEar } from "react-icons/lu"

export const serviceItems = [
    {
        id: 1,
        slug: "video-otoscopia",
        icon: <IoIosSearch className="text-4xl 2xl:text-6xl" />,
        title: "Revisión con video-otoscopía",
        required: "No requiere orden médica",
        description: 'Examen que permite observar el interior del oído mediante una cámara de alta definición'
    },
    {
        id: 2,
        slug: "limpieza-oido",
        icon: <LuEar className="text-4xl 2xl:text-6xl" />,
        title: "Limpieza de oído",
        required: "No requiere orden médica",
        description: 'Procedimiento destinado a eliminar tapones de cerumen acumulado en el conducto auditivo, ayudando a mejorar la audición y aliviar molestias como sensación de oído tapado'
    },
    {
        id: 3,
        slug: "rehabilitacion-vestibular",
        icon: <LuActivity className="text-4xl 2xl:text-6xl" />,
        title: "Rehabilitación vestibular",
        required: "Requiere orden médica",
        description: 'Terapia basada en ejercicios específicos que ayudan a disminuir el mareo y el vértigo, mejorando el equilibrio y la estabilidad en las actividades diarias, Requieren indicación médica previa'
    },
    {
        id: 4,
        slug: "vppb",
        icon: <FiRefreshCw className="text-4xl 2xl:text-6xl" />,
        title: "Maniobras de reposicionamiento de partículas (VPPB)",
        required: "Requiere orden médica",
        description: 'Procedimientos específicos utilizados para tratar el vértigo posicional, mediante movimientos guiados de la cabeza que permiten recolocar las partículas del oído interno en su posición correcta. Requieren indicación médica previa'
    }
]