
import { createBrowserRouter } from "react-router";
import { HomePage } from "../nautilus/pages/HomePage";
import { Agenda } from "../nautilus/pages/Agenda";
import { NautilusLayout } from "../nautilus/nautilus.layout";
import { ConfirmAgenda } from "../nautilus/components/Agenda/ConfirmAgenda";
import { ErrorAgenda } from "../nautilus/components/Agenda/ErrorAgenda";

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
            }
        ]
    }

])