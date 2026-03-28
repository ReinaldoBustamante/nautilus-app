
import { createBrowserRouter } from "react-router";
import { HomePage } from "../nautilus/pages/HomePage";
import { Agenda } from "../nautilus/pages/Agenda";
import { NautilusLayout } from "../nautilus/nautilus.layout";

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
            }
        ]
    }

])