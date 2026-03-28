import { useSearchParams } from "react-router"

export const Agenda = () => {
    const [searchParams] = useSearchParams()
    const service = searchParams.get('service')
    
    return <>
        <h1>Preseleccionar {service}</h1>
    </>
}