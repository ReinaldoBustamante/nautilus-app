import { useState } from "react"
import type { ServiceType } from "../types/Service.type"

export const useServices = () => {
    const [isOpen, setisOpen] = useState(false)
    const [serviceSelected, setServiceSelected] = useState<ServiceType | null>(null)

    const openModal = () => setisOpen(true)
    const closeModal = () => setisOpen(false)
    const selectService = (service: ServiceType) => setServiceSelected(service)

    return {
        isOpen,
        serviceSelected,
        openModal,
        closeModal,
        selectService
    }
}