import { CiCalendar } from "react-icons/ci"
import { Link } from "react-router"
import { useSection } from "../../context/Section.context"

export const Hero = () => {
    const {homeRef} = useSection()
    return <section className="bg-linear-to-b from-[#EEF5F8] to-[#D1EAF1] pb-22 pt-16 2xl:pt-22 relative md:flex md:justify-center" ref={homeRef}>
        <div className="px-6 md:px-16 max-w-xl 2xl:max-w-5xl md:grid md:text-center pb-8 2xl:pb-24">
            <h1 className="text-4xl md:text-5xl 2xl:text-8xl font-bold text-[#24364B] leading-tight">
                Tu bienestar es nuestra prioridad
            </h1>
            <p className="mt-6 text-xl 2xl:text-3xl text-[#4A5A6A] font-semibold leading-relaxed ">
                En Nautilus realizamos prestaciones de otorrinolaringología a domicilio,
                enfocadas en el área auditiva y vestibular
            </p>
            <Link
                to={'/agendar'}
                className="mt-8 bg-[#1DA1B3] text-white px-6 py-4 rounded-xl flex items-center gap-2 shadow-md hover:opacity-90 transition justify-center 2xl:w-92 2xl:mx-auto cursor-pointer"
            >
                <CiCalendar className="text-2xl 2xl:text-3xl xl:text-bold" />
                <p className="xl:font-bold 2xl:text-xl">Agendar Cita a Domicilio</p>
            </Link>

        </div>

        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none ">
            <svg
                viewBox="0 0 1440 120"
                className="w-full h-24"
                preserveAspectRatio="none"
            >
                <path
                    d="M0,40 C240,80 480,0 720,30 C960,60 1200,20 1440,40 L1440,120 L0,120 Z"
                    fill="#FFFFFF"
                />
            </svg>
        </div>
    </section>
}