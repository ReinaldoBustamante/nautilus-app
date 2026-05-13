import { CiGlobe, CiLocationOn } from "react-icons/ci"
import { HiOutlineMail } from "react-icons/hi"
import { LuPhone } from "react-icons/lu"

export const contactItems = [
    {
        id: 1,
        icon: <LuPhone className="text-4xl 2xl:text-6xl" />,
        title: "Whatsapp",
        description: "+569 29832322"
    },
    {
        id: 2,
        icon: <HiOutlineMail className="text-4xl 2xl:text-6xl" />,
        title: "Correo electronico",
        description: "nautilus.valdivia@gmail.com"
    },
    {
        id: 3,
        icon: <CiGlobe className="text-4xl 2xl:text-6xl" />,
        title: "Página Web",
        description: "www.centronautilus.cl"
    },
    {
        id: 4,
        icon: <CiLocationOn className="text-4xl 2xl:text-6xl" />,
        title: "Ubicación",
        description: "Valdivia y alrededores."
    }
]