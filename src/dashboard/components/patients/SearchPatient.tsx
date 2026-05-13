import { useState } from "react"
import { useDebounce } from "../../hooks/useDebounce";
import { useQuery } from "@tanstack/react-query";
import { nautilusApi } from "../../../api/api.nautilus";
import { Spinner } from "../Spinner";
import { calculateAge } from "../../utils/calculateAge";
import { toTitleCase } from "../../utils/toTitleCase";


interface SearchPatientProps {
    setPatient: (patient: any) => void
}

export const SearchPatient = ({ setPatient }: SearchPatientProps) => {
    const [searchText, setSearchText] = useState('')
    console.log(searchText.replaceAll('.', '').replace('-',''))
    const [page, setPage] = useState(1)
    const debouncedSearch = useDebounce(searchText, 500);
    const { data: patients, isLoading } = useQuery({
        queryKey: ['patients', page, debouncedSearch],
        queryFn: async () => {
            const response = await nautilusApi.get(`/patients?limit=5&page=${page}&rut_startWith=${debouncedSearch}`)
            return response.data
        },
        placeholderData: (previousData) => previousData
    })

    const nextPage = () => {
        if (page === patients?.meta.totalPages) return
        setPage(page + 1)
    }

    const prevPage = () => {
        if (page === 1) return
        setPage(page - 1)
    }

    return <div className="gap-4 flex flex-col bg-white">
        <div className="pt-4 px-4 border border-gray-300 rounded-xl">
            <input onChange={(e) => setSearchText(e.target.value.replaceAll('.', '').replace('-',''))} type="text" name="" id="" placeholder="Buscar paciente por rut" className="w-full mb-4 border rounded-xl border-gray-300 px-4 py-2" />
            <div>
                {
                    isLoading
                        ? <Spinner />
                        : patients.data
                            .map((patient: any) => {
                                return <div className="border-t p-4 -mx-4 border-gray-300 flex items-center gap-4" onClick={() => setPatient(patient)}>
                                    <span className="w-12 h-12 bg-[#1DA1B3] rounded-full text-white flex items-center justify-center">{patient.name[0]}{patient.lastname[0]}</span>
                                    <div>
                                        <p>{toTitleCase(patient.name)} {toTitleCase(patient.lastname)}</p>
                                        <p className="text-sm text-gray-500">{calculateAge(patient.birthday)} años - {patient.appointmentsCount} citas</p>
                                    </div>
                                </div>
                            })
                }
            </div>
        </div>
        <div className="flex justify-between items-center gap-4">

            <button className="flex-1 py-1 rounded-md  bg-gray-100 border border-gray-300" onClick={prevPage}>Anterior</button>
            <p>Página {page} de {patients?.meta.totalPages}</p>
            <button className="flex-1 py-1 rounded-md  bg-gray-100 border border-gray-300" onClick={nextPage}>Siguiente</button>

        </div>
    </div>
}