import { Link } from "react-router"
import type { ServiceType } from "../types/Service.type"
import { createPortal } from "react-dom"

interface ModalProps {
    closeModal: () => void,
    serviceSelected: ServiceType | null
}

export const Modal = ({ closeModal, serviceSelected }: ModalProps) => {
    return createPortal(
        <div
            onClick={closeModal}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-lg p-6 w-[90%] max-w-md relative grid gap-2"
            >
                <h3 className="text-xl font-bold mt-4">{serviceSelected?.title}</h3>
                <p className="text-lg text-gray-700">{serviceSelected?.description}</p>

                <Link
                    to={`/agendar?service=${serviceSelected?.slug}`}
                    className="bg-[#08A8D2] py-3 rounded-md text-white font-semibold mt-3 text-center"
                >
                    Agenda Ahora
                </Link>

                <button
                    onClick={closeModal}
                    className="absolute top-4 right-4 text-gray-500 hover:text-black cursor-pointer"
                >
                    ✕
                </button>
            </div>
        </div>,
        document.body
    )
}