import { serviceItems } from "../../data/services"
import { Modal } from "./Modal"
import { useServices } from "../../hooks/useServices"
import { useSection } from "../../context/Section.context"
import { TitleSection } from "./TitleSection"


export const Services = () => {

    const { isOpen, serviceSelected, closeModal, selectService, openModal } = useServices()
    const { serviceRef } = useSection()

    return <section className="flex flex-col gap-12 md:text-center" ref={serviceRef}>
        <TitleSection 
            title="Nuestro Servicios" 
            description="Ofrecemos una amplia gama de prestaciones a domicilio para cuidar tu salud auditiva y vestibular."
        />
        <div className="grid md:grid-cols-2 2xl:grid-cols-2 gap-8">
            {
                serviceItems.map(service => {
                    return <div
                        key={service.id} className="border-gray-100 cursor-pointer transition hover:scale-103 bg-[#F7FDFF] p-4 2xl:px-6 2xl:py-10 rounded-md shadow-md text-center flex flex-col items-center justify-center 2xl:justify-between h-full gap-4"
                        onClick={() => {
                            selectService(service)
                            openModal()
                        }}
                    >
                        <div className="inline-flex items-center justify-center bg-[#1DA1B3] p-2 text-white rounded-md mx-auto">
                            {service.icon}
                        </div>
                        <h3 className="text-lg font-semibold xl:text-xl 2xl:text-2xl text-[#163B56]">{service.title}</h3>
                        <p className={`text-md font-semiboldflex items-center justify-center px-4 py-1  ${service.required === 'Requiere orden médica' ? 'bg-[#FFEDD5] rounded-full text-[#b83a04]' : 'bg-[#E0F2FE] rounded-full  text-[#075985]'}`}>
                            {service.required}
                        </p>
                    </div>
                })
            }
        </div>

        {
            isOpen && <Modal closeModal={closeModal} serviceSelected={serviceSelected} />
        }

    </section>
}