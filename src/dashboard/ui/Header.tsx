import { AiOutlineMenu } from "react-icons/ai"

export const Header = () => {

    return <header className="flex items-center justify-between border-b border-gray-300 p-4">
        <div className="flex items-center gap-4">
            <AiOutlineMenu className="text-2xl" />
            <span className="text-xl font-semibold">Centro Nautilus</span>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center p-5 bg-[#1DA1B3] text-white">
            <p>NB</p>
        </div>
    </header>
}