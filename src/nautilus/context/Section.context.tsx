import { createContext, useContext } from "react"

type SectionsContextType = {
    homeRef: React.RefObject<HTMLDivElement | null>
    serviceRef: React.RefObject<HTMLDivElement | null>
    contactRef: React.RefObject<HTMLDivElement | null>
    sectionSelected: string
    selectSection: (section: string) => void
}

export const SectionsContext = createContext<SectionsContextType | null>(null)

export const useSection = () => {
    const context = useContext(SectionsContext)

    if (!context) {
        throw new Error("useSections must be used within SectionsProvider")
    }

    return context
}