import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"


export type Service = { id: string, code: string, name: string, description: string, price: number, is_active: boolean, created_at: Date | null, updated_at: Date | null }

export const SelectServiceForm = ({ register }: any) => {

    const [searchParams] = useSearchParams()
    const servicePreselected = searchParams.get('service')

    const { data: services, isPending } = useQuery({
        queryKey: ['services'],
        queryFn: () => fetch('http://localhost:3000/services').then(r => r.json()),
    })

    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
        <div className="flex gap-2">
            <span className="bg-[#1DA1B3] w-7 h-7 rounded-full text-center text-white flex items-center justify-center font-semibold">1</span>
            <h2 className="text-lg font-semibold">Seleccione un servicio</h2>
        </div>
        <p className="text-gray-700">Elige el tipo de atencion que necesitas</p>
        {
            isPending
                ? <p>Loading</p>
                : <select
                    defaultValue={services?.find((service: Service) => service.code === servicePreselected)?.id || ""}
                    className="p-3 border border-gray-300 rounded-lg w-full "
                    {...register("service")}
                >
                    <option value="" disabled hidden>
                        Seleccione un servicio
                    </option>
                    {
                        services?.map((service: Service) => {
                            return <option key={service.id} value={service.id}>{service.name}</option>
                        })
                    }
                </select>
        }
    </div>
}