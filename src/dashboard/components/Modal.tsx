import { createPortal } from "react-dom"
import { motion, AnimatePresence } from "framer-motion"
import type { AppointmentsType } from "../pages/DashboardPage"
import { ModalContent } from "./ModalContent"
import { useState, useRef, useLayoutEffect } from "react"
import { useMutation } from "@tanstack/react-query"
import { nautilusApi } from "../../api/api.nautilus"
import { queryClient } from "../../app/clientQuery"

interface ModalProps {
    toggleModal: () => void
    appointment: AppointmentsType
    isOpen: boolean
}

export const Modal = ({ toggleModal, appointment, isOpen }: ModalProps) => {
    const [buttonSelected, setButtonSelected] = useState<null | 'Accept' | 'Cancel' | 'Complete'>(null)

    const contentRef = useRef<HTMLDivElement>(null)
    const [height, setHeight] = useState<number | "auto">("auto")

    useLayoutEffect(() => {
        if (contentRef.current) {
            setHeight(contentRef.current.scrollHeight)
        }
    }, [buttonSelected])

    const { mutate: statusMutate } = useMutation({
        mutationFn: ({ id, status, comment }: { id: string; status: string, comment?: string }) =>
            nautilusApi.patch(`/appointments/${id}`, { status,  ...(comment && { doctor_comment: comment }) }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["appointments"] })
            queryClient.invalidateQueries({ queryKey: ["summary"] })
        },
    })
    const [comment, setComment] = useState('')

    const acceptAppointment = () => {
        statusMutate({ id: appointment.id, status: 'ACCEPTED' })
        toggleModal()
    }

    const cancelAppointment = () => {
        statusMutate({ id: appointment.id, status: 'CANCELLED' })
        toggleModal()
    }

    const completeAppointment = (comment: string) => {
        statusMutate({ id: appointment.id, status: 'COMPLETED', comment: comment })
        toggleModal()
    }

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    onClick={toggleModal}
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-lg px-4 pt-10 pb-6 w-[90%] max-w-md relative overflow-hidden"
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.95, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <button
                            onClick={toggleModal}
                            className="absolute top-2 right-4 text-gray-500 hover:text-black"
                        >
                            ✕
                        </button>

                        <motion.div
                            animate={{ height }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            style={{ overflow: "hidden" }}
                        >
                            <div ref={contentRef}>
                                {!buttonSelected && (
                                    <ModalContent
                                        appointment={appointment}
                                        selectedButton={setButtonSelected}
                                    />
                                )}

                                {buttonSelected === 'Accept' && (
                                    <div className="flex flex-col gap-3">
                                        <p>Usted está aceptando la cita</p>
                                        <div className="flex gap-2">
                                            <button
                                                className="p-2 border flex-1"
                                                onClick={() => setButtonSelected(null)}
                                            >
                                                Volver
                                            </button>
                                            <button className="p-2 border text-[#1DA1B3] flex-1" onClick={acceptAppointment}>
                                                Confirmar
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {buttonSelected === 'Cancel' && (
                                    <div className="flex flex-col gap-3">
                                        <p>¿Estás seguro que quieres cancelar esta cita?</p>
                                        <div className="flex gap-2">
                                            <button
                                                className="p-2 border flex-1"
                                                onClick={() => setButtonSelected(null)}
                                            >
                                                Volver
                                            </button>
                                            <button className="p-2 border text-red-600 flex-1" onClick={cancelAppointment}>
                                                Confirmar
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {buttonSelected === 'Complete' && (
                                    <div className="flex flex-col gap-3">
                                        <div className="flex flex-col gap-1">
                                            <span>Comentario</span>
                                            <textarea className="border" onChange={(e) => { setComment(e.target.value) }} />
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                className="p-2 border flex-1"
                                                onClick={() => setButtonSelected(null)}
                                            >
                                                Volver
                                            </button>
                                            <button className="p-2 border text-green-600 flex-1" onClick={() => completeAppointment(comment)}>
                                                Confirmar
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    )
}