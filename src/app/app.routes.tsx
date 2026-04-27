
import { createBrowserRouter } from "react-router";
import { HomePage } from "../nautilus/pages/HomePage";
import { Agenda } from "../nautilus/pages/AgendaPage";
import { NautilusLayout } from "../nautilus/nautilus.layout";
import { ConfirmAgenda } from "../nautilus/components/Agenda/ConfirmAgenda";
import { ErrorAgenda } from "../nautilus/components/Agenda/ErrorAgenda";
import { LoginPage } from "../auth/pages/LoginPage";
import { PrivateRoutes } from "./app.privateRoutes";
import { DashboardPage } from "../dashboard/pages/DashboardPage";
import { DashboardLayout } from "../dashboard/dashboard.layout";
import { PatientPage } from "../dashboard/pages/PatientsPage";
import { SchedulePage } from "../dashboard/pages/SchedulePage";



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