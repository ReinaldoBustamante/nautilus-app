import { RouterProvider } from "react-router"
import { router } from "./app.routes"


function NautilusApp() {

  return <RouterProvider router={router} />
  
}

export default NautilusApp
