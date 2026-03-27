import type { ServiceType } from "../types/Service.type"

interface ModalProps {
    closeModal: () => void,
    serviceSelected: ServiceType | null
}

export const Modal = ({ closeModal, serviceSelected }: ModalProps) => {
    return <div className="fixed inset-0 bg-black/50 flex items-center justify-center pt-24 md:p-0 z-50">

        <div className="bg-white rounded-lg p-6 w-[90%] max-w-md relative grid gap-2">
            <h3 className="text-xl font-bold mt-4">{serviceSelected?.title}</h3>
            <p className="text-lg text-gray-700">{serviceSelected?.description}</p>
            <button className="bg-[#08A8D2] py-3 rounded-md text-white font-semibold mt-3">Agenda Ahora</button>
            <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
                ✕
            </button>
        </div>
    </div>
}