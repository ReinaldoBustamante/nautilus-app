import { AiOutlineMenu } from "react-icons/ai";
import { RxEnter } from "react-icons/rx";
import { Link } from "react-router";

export const Header = () => {
    return <header className="grid grid-cols-2 lg:grid-cols-3 items-center px-4 py-6 md:px-8 lg:px-16 xl:px-32 shadow-sm bg-[#FAFBFC] fixed z-999 w-full">
        <div className="flex items-center">
            <Link to={'/'}>
                <img
                    src="/images/nautilus.png"
                    alt="logo"
                    className="w-14 lg:hidden"
                />
            </Link>
            <Link to={'/'}>
                <img
                    src="/images/nautilus_logo.png"
                    alt="logo"
                    className="w-48 hidden lg:block"
                />
            </Link>
        </div>
        <ul className="hidden lg:flex justify-center gap-8 2xl:gap-16">
            <li className="font-semibold cursor-pointer hover:text-[#1DA1B3] transition">
                <p className="text-xl">Inicio</p>
            </li>
            <li className="font-semibold cursor-pointer hover:text-[#1DA1B3] transition">
                <p className="text-xl">Servicios</p>
            </li>
            <li className="font-semibold cursor-pointer hover:text-[#1DA1B3] transition">
                <p className="text-xl">Contacto</p>
            </li>
        </ul>

        <div className="flex justify-end items-center gap-4">
            <AiOutlineMenu className="text-3xl lg:hidden cursor-pointer" />
            <button className="hidden lg:flex border px-8 py-3 rounded-md border-[#1DA1B3] text-[#1DA1B3] gap-2 items-center hover:bg-[#1DA1B3] cursor-pointer hover:text-white transition">
                <RxEnter className="text-xl mt-0.5" />
                <span className="text-xl">Iniciar Sesión</span>
            </button>
        </div>

    </header>
}