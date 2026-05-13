
import { Link } from "react-router"
import { MdOutlineCancel } from "react-icons/md";

const ErrorAgenda = () => {
    return <div className="h-screen flex items-center justify-center flex-col px-4 gap-4">
        <div className="flex flex-col gap-2 items-center justify-center">
            <MdOutlineCancel className="text-8xl text-red-600" />
            <div className="grid gap-2 ">
                <h1 className="text-2xl font-bold text-center">¡A ocurrido un error!</h1>
                <p className="text-center">Intente nuevamente</p>
            </div>
        </div>
        <Link to={'/'} className="w-full rounded-md py-2 bg-[#1DA0B1] text-white text-center">Volver al inicio</Link>
    </div >
}

export default ErrorAgenda