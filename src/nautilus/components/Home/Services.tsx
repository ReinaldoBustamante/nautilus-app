import { serviceItems } from "../../data/services"
import { Modal } from "./Modal"
import { useServices } from "../../hooks/useServices"
import { useSection } from "../../context/Section.context"


export const Services = () => {

    const { isOpen, serviceSelected, closeModal, selectService, openModal } = useServices()
    const { serviceRef } = useSection()

    return <section className="flex flex-col gap-4 2xl:gap-8 md:text-center" ref={serviceRef}>
        <h2 className="text-2xl font-bold 2xl:text-4xl text-[#172A45] ">Nuestro Servicios</h2>
        <p className="text-lg leading-relaxed text-gray-700 2xl:text-2xl">Ofrecemos una amplia gama de prestaciones a domicilio para cuidar tu salud auditiva y vestibular.</p>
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
                        <h3 className="text-lg font-semibold 2xl:text-2xl">{service.title}</h3>
                        <p className={`text-md 2xl:text-xl flex items-center justify-center px-4 py-2 ${service.required === 'Requiere orden médica' ? 'bg-[#E0F2FE] rounded-md py-1 text-[#075985]' : 'text-gray-700'}`}>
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