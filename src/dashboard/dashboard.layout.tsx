import { NavLink, Outlet } from "react-router"
import { Header } from "./ui/Header"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useStore } from "../app/app.store"
import { useMutation } from "@tanstack/react-query"
import { nautilusApi } from "../api/api.nautilus"

const DashboardLayout = () => {
    const [isSideMenuActive, setIsSideMenuActive] = useState(false)
    const toggleSideMenu = () => setIsSideMenuActive(!isSideMenuActive)
    const setLogout = useStore((state) => state.setLogout);

    const logoutMutation = useMutation({
        mutationFn: () => nautilusApi.post('auth/logout'),
        onSuccess: () => {
            setLogout()
        },
        onError: (error) => {
            console.error("Error al cerrar sesión", error);
        }
    });

    useEffect(() => {
        document.body.style.overflow = isSideMenuActive ? 'hidden' : 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isSideMenuActive]);

    return (
        <div className="min-h-screen bg-[#F8FAFB] md:grid md:grid-cols-[300px_1fr]">
            <div className="md:hidden">
                <AnimatePresence>
                    {isSideMenuActive && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={toggleSideMenu}
                                className="fixed inset-0 bg-black/50 z-40"
                            />
                            <motion.div
                                initial={{ x: "-100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "-100%" }}
                                transition={{ type: "tween", duration: 0.3 }}
                                className="w-[70%] h-screen bg-white border-r border-gray-200 fixed top-0 left-0 z-50 px-5 py-6 shadow-2xl"
                            >
                                <div className="flex flex-col h-full">
                                    <header className="flex justify-between items-center border-b border-gray-200 pb-4">
                                        <img src="/images/nautilus_logo.png" alt="nautilus_logo.png" className="w-32" />
                                    </header>
                                    <div className="pt-4 grid gap-2 ">
                                        <p className="text-gray-500 text-sm">Principal</p>
                                        <ul className="grid gap-1 ">
                                            <NavLink
                                                to={'/dashboard'}
                                                end
                                                onClick={toggleSideMenu}
                                                className={({ isActive }) =>
                                                    `text-md py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-[#E7F7F9] text-[#1DA1B3] font-semibold' : 'text-gray-600 hover:bg-gray-100'
                                                    }`
                                                }
                                            >
                                                Mi Agenda
                                            </NavLink>
                                            <NavLink
                                                to={'/dashboard/patients'}
                                                onClick={toggleSideMenu}
                                                className={({ isActive }) =>
                                                    `text-md py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-[#E7F7F9] text-[#1DA1B3] font-semibold' : 'text-gray-600 hover:bg-gray-100'
                                                    }`
                                                }
                                            >
                                                Pacientes
                                            </NavLink>

                                            <NavLink
                                                to={'/dashboard/schedule'}
                                                onClick={toggleSideMenu}
                                                className={({ isActive }) =>
                                                    `text-md py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-[#E7F7F9] text-[#1DA1B3] font-semibold' : 'text-gray-600 hover:bg-gray-100'
                                                    }`
                                                }
                                            >
                                                Gestion de horario
                                            </NavLink>
                                        </ul>
                                    </div>
                                    <button className="bg-red-400 py-2 rounded-md text-white mt-auto" onClick={() => logoutMutation.mutate()}>Cerrar Sesion</button>
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
            <aside className="hidden md:flex md:flex-col border-r border-r-gray-200 px-6 py-4 bg-white h-screen">
                <img src="/images/nautilus_logo.png" alt="nautilus" className="w-full border-b border-gray-200 pb-4" />

                <div className="pt-4 grid gap-2 w-full">
                    <p className="text-gray-500 text-sm">Principal</p>
                    <ul className="grid gap-1 ">
                        <NavLink
                            to={'/dashboard'}
                            end
                            onClick={toggleSideMenu}
                            className={({ isActive }) =>
                                `text-md py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-[#E7F7F9] text-[#1DA1B3] font-semibold' : 'text-gray-600 hover:bg-gray-100'
                                }`
                            }
                        >
                            Mi Agenda
                        </NavLink>
                        <NavLink
                            to={'/dashboard/patients'}
                            onClick={toggleSideMenu}
                            className={({ isActive }) =>
                                `text-md py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-[#E7F7F9] text-[#1DA1B3] font-semibold' : 'text-gray-600 hover:bg-gray-100'
                                }`
                            }
                        >
                            Pacientes
                        </NavLink>

                        <NavLink
                            to={'/dashboard/schedule'}
                            onClick={toggleSideMenu}
                            className={({ isActive }) =>
                                `text-md py-2 px-4 rounded-md transition-colors ${isActive ? 'bg-[#E7F7F9] text-[#1DA1B3] font-semibold' : 'text-gray-600 hover:bg-gray-100'
                                }`
                            }
                        >
                            Gestion de horario
                        </NavLink>
                    </ul>
                </div>
                <button className="bg-red-400 py-2 rounded-md text-white mt-auto w-full" onClick={() => logoutMutation.mutate()}>Cerrar Sesion</button>
            </aside>
            <div className="h-screen grid grid-rows-[auto_1fr] overflow-hidden">

                {/* El Header ya no es fixed, el grid lo mantiene arriba */}
                <Header toggleSideMenu={toggleSideMenu} />

                {/* El contenido ocupa el resto del espacio disponible (1fr) y es scrolleable */}
                <div className="overflow-auto p-4">
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default DashboardLayout