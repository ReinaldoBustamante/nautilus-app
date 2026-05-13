import { useSection } from "../../context/Section.context"
import { contactItems } from "../../data/contacts"
import { TitleSection } from "./TitleSection"

export const Contact = () => {
    const { contactRef } = useSection()
    return <section className="flex flex-col gap-12 md:text-center" ref={contactRef}>
        <TitleSection 
            title="Contactanos"
            description="Estamos aquí para ayudarte. Comunícate con nosotros por cualquiera de estos medios."
        />
        <div className="grid md:grid-cols-2 2xl:grid-cols-4 gap-8">
            {
                contactItems.map(contact => {
                    return <div key={contact.id} className="border-gray-100 bg-[#F7FDFF] p-4 2xl:px-6 2xl:py-10 rounded-md shadow-md text-center flex flex-col items-center justify-center 2xl:justify-between h-full gap-4">
                        <div className="inline-flex items-center justify-center bg-[#1DA1B3] p-2 text-white rounded-md mx-auto">
                            {contact.icon}
                        </div>
                        <h3 className="text-lg font-semibold xl:text-xl 2xl:text-2xl text-[#163B56]">{contact.title}</h3>
                        <p className="text-gray-700 text-md xl:text-lg 2xl:text-xl">{contact.description}</p>
                    </div>
                })
            }
        </div>
    </section>
}