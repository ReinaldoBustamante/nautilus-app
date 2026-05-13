
import { useState } from "react"
import { SearchPatient } from "../components/patients/SearchPatient"
import { PatientRecord } from "../components/patients/PatientRecord"

export type Patient = {
    id: string,
    name: string,
    lastname: string,
    rut: string,
    birthday: string,
    phone_number: "61071846",
    email: "doctor@doctor.cl",
    address: "soto aguilar 230",
    created_at: null,
    updated_at: null,
    appointmentsCount: 8
}

const PatientPage = () => {



    const [patientSelected, setPatientSelected] = useState<any>(null)

    const setPatient = (patient: any) => {
        setPatientSelected(patient)
    }

    const resetPatient = () => {
        setPatient(null)
    }


    return <div className="grid gap-4 ">
        <div className="grid">
            <span className="text-sm text-[#298B96] font-semibold">Gestion Clinica</span>
            <h1 className="text-2xl font-bold">Pacientes</h1>
            <p className="text-gray-500 text-sm">Consulta el historial de citas de tus pacientes.</p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_2fr] gap-6">
            {/* 120px es un estimado del alto de tu header, ajústalo */}

            {/* Columna Izquierda: Buscador */}
            <div className={`overflow-y-auto pr-2 ${patientSelected ? 'hidden xl:block' : 'block'}`}>
                <SearchPatient setPatient={setPatient} />
            </div>

            {/* Columna Derecha: Detalle */}
            <div className={`overflow-y-auto ${patientSelected ? 'block' : 'hidden xl:block'}`}>
                {patientSelected ? (
                    <PatientRecord
                        patientSelected={patientSelected}
                        resetPatient={resetPatient}
                    />
                ) : (
                    <div className="flex h-full items-center justify-center border-2 border-dashed border-gray-200 rounded-lg text-gray-400">
                        Selecciona un paciente para ver su historial
                    </div>
                )}
            </div>
        </div>
    </div>
}

export default PatientPage