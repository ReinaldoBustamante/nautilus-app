import { Link } from "react-router"
import { serviceItems } from "../data/services"
import { contactItems } from "../data/contacts"

export const Footer = () => {
    return (
        <footer className="bg-[#1F3F4C] text-[#EAF6F8] pt-12 pb-6 px-4 md:px-8 lg:px-16 xl:px-32">
            {/* Contenedor Principal */}
            <div className="grid items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-10">

                {/* Columna 1: Branding */}
                <div className="flex flex-col items-start gap-4">
                    <img
                        src="/images/logo_footer.png"
                        alt="logo nautilus"
                        className="w-48 lg:w-56 h-auto"
                    />
                    <p className="max-w-xs leading-relaxed opacity-90">
                        Centro especializado en salud auditiva y vestibular.
                        Atención profesional, cercana y a domicilio en Valdivia y alrededores.
                    </p>
                </div>

                {/* Columna 2: Servicios */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-xl font-bold border-b-2 border-[#1ECAD3] w-fit pb-1">
                        Servicios
                    </h2>
                    <nav className="grid gap-2">
                        {serviceItems.map((service, index) => (
                            <Link
                                key={index}
                                to={`/agendar?service=${service.slug}`}
                                className="transition-colors duration-300 hover:text-[#1ECAD3] flex items-center gap-2"
                            >
                                <span className="text-[#1ECAD3]">•</span> {service.title}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Columna 3: Contacto */}
                <div className="flex flex-col gap-4">
                    <h2 className="text-xl font-bold border-b-2 border-[#1ECAD3] w-fit pb-1">
                        Contacto
                    </h2>
                    <div className="grid gap-3">
                        {contactItems.map((contact, index) => (
                            <div key={index} className="flex items-start gap-2 opacity-90">
                                {/* Aquí podrías añadir iconos opcionalmente */}
                                <p>{contact.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Separador y Copyright */}
            <div className="max-w-7xl mx-auto">
                <div className="border-t border-gray-500/30 mb-6"></div>
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
                    <p>© 2026 Centro Nautilus. Todos los derechos reservados.</p>
                    <p>
                        Desarrollado por <span className="font-semibold text-[#1ECAD3]">Spun</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};