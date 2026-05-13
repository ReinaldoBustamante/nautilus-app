import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "react-router"
import { TitleSteps } from "./TitleSteps"
import { nautilusApi } from "../../../api/api.nautilus"


export type Service = { id: string, code: string, name: string, description: string, price: number, is_active: boolean, created_at: Date | null, updated_at: Date | null }

export const SelectServiceForm = ({ register }: any) => {

    const [searchParams] = useSearchParams()
    const servicePreselected = searchParams.get('service')

    const { data: services, isPending } = useQuery({
        queryKey: ['services'],
        queryFn: async () => {
            const response = await nautilusApi.get('/services')
            return response.data
        },
    })

    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-5">
        <TitleSteps step="1" title="Seleccione un servicio" description="Elige el tipo de atencion que necesitas"/>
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