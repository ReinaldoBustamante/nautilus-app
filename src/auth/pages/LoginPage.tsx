
import { IoMdArrowBack } from "react-icons/io"
import { Link, useNavigate } from "react-router"
import { Form } from "../components/Form"
import { useEffect } from "react";
import { useStore } from "../../app/app.store";


const LoginPage = () => {

    const navigate = useNavigate();
    const isAuthenticated = useStore((state) => state.isAuthenticated);
    const user = useStore((state) => state.user);

    useEffect(() => {
        // Si el store dice que está autenticado, lo mandamos a su sitio
        if (isAuthenticated && user) {
            if (user.role === 'ADMIN') {
                navigate('/admin', { replace: true });
            } else {
                navigate('/dashboard', { replace: true });
            }
        }
    }, [isAuthenticated, user, navigate]);
    
    return <div className="flex flex-col justify-center items-center w-full h-screen bg-[#ECF4F7] ">
        <Link to={'/'} className="absolute left-7 top-6 flex items-center gap-2">
            <IoMdArrowBack />
            <span>Volver al inicio</span>
        </Link>
        <div className="p-6 border border-gray-200 shadow-md rounded-md flex flex-col gap-4 w-xs md:w-md lg:w-lg xl:w-xl bg-white">
            <div className="flex flex-col gap-2">
                <img
                    src="/images/nautilus.png"
                    alt="logo"
                    className="w-18 self-center"
                />
                <h1 className="text-2xl font-semibold text-center">Iniciar Sesion</h1>
                <p className="text-md text-gray-600 text-center">Ingresa tus credenciales para acceder a tu cuenta</p>
            </div>
            <Form />
        </div>
    </div>
}

export default LoginPage