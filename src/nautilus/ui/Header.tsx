import { AiOutlineMenu } from "react-icons/ai";
import { RxEnter } from "react-icons/rx";
import { Link, useNavigate } from "react-router";
import { useSection } from "../context/Section.context";
import { useMobileMenu } from "../context/MobileMenu.context";
import { IoMdClose } from "react-icons/io";
import { AnimatePresence, motion } from "framer-motion";

export const Header = () => {
    const { sectionSelected } = useSection()
    const { isOpen, openMenu, closeMenu } = useMobileMenu()
    const navigate = useNavigate()
    return <>
        <header className="grid grid-cols-2 lg:grid-cols-3 items-center px-4 py-6 md:px-8 lg:px-16 xl:px-32 shadow-sm bg-[#FAFBFC] fixed z-999 w-full">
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
                <Link to="/?section=home" className="font-semibold cursor-pointer hover:text-[#1DA1B3] transition">
                    <p className={`text-xl ${sectionSelected === 'home' && 'text-[#1DA1B3]'}`}>Inicio</p>
                </Link>
                <Link to="/?section=service" className="font-semibold cursor-pointer hover:text-[#1DA1B3] transition">
                    <p className={`text-xl ${sectionSelected === 'service' && 'text-[#1DA1B3]'}`}>Servicios</p>
                </Link>
                <Link to="/?section=contact" className="font-semibold cursor-pointer hover:text-[#1DA1B3] transition">
                    <p className={`text-xl ${sectionSelected === 'contact' && 'text-[#1DA1B3]'}`}>Contacto</p>
                </Link>
            </ul>

            <div className="flex justify-end items-center gap-4">
                <AiOutlineMenu className="text-3xl lg:hidden cursor-pointer" onClick={openMenu} />
                <button onClick={() => navigate('login')} className="hidden lg:flex border px-8 py-3 rounded-md border-[#1DA1B3] text-[#1DA1B3] gap-2 items-center hover:bg-[#1DA1B3] cursor-pointer hover:text-white transition">
                    <RxEnter className="text-xl mt-0.5" />
                    <span className="text-xl">Iniciar Sesión</span>
                </button>
            </div>
        </header>

        {
            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-99999">
                        <motion.div
                            className="fixed right-0 top-0 h-dvh w-[80%] gap-2 bg-white border-l border-gray-200 flex flex-col px-4 pt-9 pb-4 z-999"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.2 }}
                        >
                            <IoMdClose onClick={closeMenu} className="self-end text-3xl" />
                            <div className="flex flex-col flex-1 justify-between items-center py-4">
                                <ul className="flex flex-col gap-2 w-full">
                                    <Link
                                        to="/?section=home"
                                        className={`py-2 px-4 rounded-md ${sectionSelected === 'home' && 'bg-[#1DA1B3] text-white'}`}
                                        onClick={closeMenu}
                                    >Inicio</Link>
                                    <Link
                                        to="/?section=service"
                                        className={`py-2 px-4 rounded-md ${sectionSelected === 'service' && 'bg-[#1DA1B3] text-white'}`}
                                        onClick={closeMenu}
                                    >Servicios</Link>
                                    <Link
                                        to="/?section=contact"
                                        className={`py-2 px-4 rounded-md ${sectionSelected === 'contact' && 'bg-[#1DA1B3] text-white'}`}
                                        onClick={closeMenu}
                                    >Contacto</Link>
                                </ul>
                                <div className="flex flex-col gap-2 w-full">
                                    <Link to={'/login'} onClick={closeMenu} className="px-4 py-3 border border-[#1DA1B3] text-start rounded-md text-[#1DA1B3] font-semibold">Iniciar sesion</Link>
                                    <Link to={'/agendar'} onClick={closeMenu} className="px-4 py-3 border border-[#1DA1B3] text-start rounded-md bg-[#1DA1B3] text-white font-semibold">Agendar Cita</Link>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        }
    </>
}