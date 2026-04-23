import { Outlet } from "react-router"
import { Header } from "./ui/Header"

export const DashboardLayout = () => {
    return <div className="grid bg-[#F8FAFB]">
        <Header />
        <div className="p-4">
            <Outlet />
        </div>
    </div>
}