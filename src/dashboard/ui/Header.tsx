import { FiSidebar } from "react-icons/fi"

interface HeaderProps {
    toggleSideMenu: () => void
}
export const Header = ({ toggleSideMenu }: HeaderProps) => {

    return <header className="flex items-center justify-between border-b border-gray-300 p-4">
        <div className="flex items-center gap-4" onClick={toggleSideMenu}>
            <FiSidebar className="text-xl md:hidden" />
        </div>
        <div className="w-6 h-6 rounded-full flex items-center justify-center p-5 bg-[#1DA1B3] text-white">
            <p>NB</p>
        </div>
    </header>
}