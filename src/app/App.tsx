import { RouterProvider } from "react-router"
import { router } from "./app.routes"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "./clientQuery"


function NautilusApp() {

  return <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>

}

export default NautilusApp
