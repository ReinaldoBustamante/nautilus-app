import { IoHomeOutline } from "react-icons/io5"
import { useSection } from "../../context/Section.context"
import { BackgroundImage } from "./BackgroundImage"
import { CiCalendar } from "react-icons/ci"
import { Link } from "react-router"

export const Hero = () => {
    const { homeRef } = useSection()

    return (
        <section ref={homeRef} className="relative bg-[#DEEFF7] pb-32 overflow-hidden">
            <BackgroundImage />
        
            <div className="relative z-10 pt-32 px-4 md:px-8 lg:px-16 xl:px-32 w-full lg:max-w-[60%] xl:max-w-[50%] lg:pt-36 h-full">
                <div className="flex flex-col items-center justify-center text-center gap-4 lg:gap-8 lg:text-start lg:items-start h-full ">
                    <span className="text-[#3894BA] px-4 py-2 border border-[#3894BA] rounded-full font-semibold text-sm flex items-center gap-2 bg-white/50 backdrop-blur-sm">
                        <IoHomeOutline className="text-lg"/> 
                        <p className="text-sm">Atencion especializada a domicilio</p>
                    </span>
                    <h1 className="text-3xl mt-4 md:mt-0 sm:text-4xl md:text-5xl lg:text-[44px] xl:text-[54px] 2xl:text-[64px] font-bold text-[#163B56] leading-tight">
                        Tu bienestar es nuestra prioridad
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 xl:text-xl 2xl:text-2xl max-w-125 lg:max-w-none">
                        En Nautilus realizamos prestaciones de otorrinolaringologia a domicilio, enfocadas en el area auditiva y vestibular.
                    </p>

                    <Link to={'/agendar'} className="bg-[#1DA0B1] mt-4 md:mt-0 text-white px-6 py-3 rounded-lg flex gap-2 items-center 2xl:px-8 2xl:py-4 2xl:rounded-xl cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-md">
                        <CiCalendar className="text-xl xl:text-2xl 2xl:text-3xl"/>
                        <p className="text-lg 2xl:text-xl">Agendar Cita a Domicilio</p>
                    </Link>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
                <svg
                    viewBox="0 0 1440 120"
                    className="w-full h-12 md:h-20"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,40 C240,80 480,0 720,30 C960,60 1200,20 1440,40 L1440,120 L0,120 Z"
                        fill="#FFFFFF"
                    />
                </svg>
            </div>
        </section>
    )
}