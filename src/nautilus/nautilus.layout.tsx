import { Outlet } from "react-router"
import { Header } from "./ui/Header"
import { Footer } from "./ui/Footer"

export const NautilusLayout = () => {
    return <>
        <Header />
        <div className="pt-26 lg:pt-30">
            <Outlet />
        </div>
        <Footer />
    </>
}