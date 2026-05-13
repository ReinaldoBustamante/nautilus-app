
import { createBrowserRouter } from "react-router";
import { lazy } from "react";


const Agenda = lazy(() => import("../nautilus/pages/AgendaPage"))
const ConfirmAgenda = lazy(() => import("../nautilus/components/Agenda/ConfirmAgenda"))
const ErrorAgenda = lazy(() => import("../nautilus/components/Agenda/ErrorAgenda"))
const LoginPage = lazy(() => import("../auth/pages/LoginPage")) 
const PrivateRoutes = lazy(() => import("./app.privateRoutes")) 
const DashboardPage = lazy(() => import("../dashboard/pages/DashboardPage")) 
const DashboardLayout = lazy(() => import("../dashboard/dashboard.layout"))
const PatientPage = lazy(() => import("../dashboard/pages/PatientsPage"))
const SchedulePage = lazy(() => import("../dashboard/pages/SchedulePage")) 


const HomePage = lazy(() => import("../nautilus/pages/HomePage"));
const NautilusLayout = lazy(() => import("../nautilus/nautilus.layout"))


export const router = createBrowserRouter([
    {
        path: '/',
        element: <NautilusLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'agendar',
                element: <Agenda />
            },
            {
                path: 'agendar/confirmation',
                element: <ConfirmAgenda />
            },
            {
                path: 'agendar/error',
                element: <ErrorAgenda />
            },
        ]
    },
    {
        path: '/login',
        element: <LoginPage />
    },
    {
        path:'/dashboard',
        element: <PrivateRoutes allowedRole="DOCTOR">
            <DashboardLayout />
        </PrivateRoutes>,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'patients',
                element: <PatientPage />
            },
            {
                path: 'schedule',
                element: <SchedulePage />
            }
        ]
    }

])