import { createContext, useContext } from "react";

type MobileMenuContextType = {
    isOpen: boolean
    openMenu: () => void
    closeMenu: () => void
}

export const MobileMenuContext = createContext<MobileMenuContextType | null>(null)

export const useMobileMenu = () => {
    const context = useContext(MobileMenuContext)
    
    if (!context) {
        throw new Error("useMobileMenu must be used within MobileMenuProvider")
    }

    return context
}