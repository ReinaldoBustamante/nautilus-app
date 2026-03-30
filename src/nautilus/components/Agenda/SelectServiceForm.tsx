import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"

export const SelectServiceForm = () => {

    const [searchParams] = useSearchParams()
    const servicePreselected = searchParams.get('service')
    
    const { data: services, isPending } = useQuery({
        queryKey: ['services'],
        queryFn: () => fetch('http://localhost:3000/services').then(r => r.json()),
    })

    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
        <h2 className="text-lg font-semibold">Seleccione un servicio</h2>
        <p className="text-gray-700">Elige el tipo de atencion que necesitas</p>
        {
            isPending
                ? <p>Loading</p>
                : <select
                    defaultValue={servicePreselected || ""}
                    className="p-3 border border-gray-300 rounded-lg w-full "
                >
                    <option value="" disabled hidden>
                        Seleccione un servicio
                    </option>
                    {
                        services?.map((service: { id: string, code: string, name: string, description: string, price: number, is_active: boolean, created_at: Date | null, updated_at: Date | null }) => {
                            return <option key={service.code} value={service.code}>{service.name}</option>
                        })
                    }
                </select>
        }
    </div>
}