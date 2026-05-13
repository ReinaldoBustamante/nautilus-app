import { Input } from "../../ui/Input"
import { TitleSteps } from "./TitleSteps"

export const ContactForm = ({ register, errors }: any) => {

    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-5 ">
        <TitleSteps step="4" title="Datos personales" description="Informacion para contactarte" />
        <div className="grid gap-4">
            <div className="grid gap-4">
                <div className="flex gap-2 items-center">
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                    <h3 className="text-xs text-gray-400 font-semibold">IDENTIDAD</h3>
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-xs font-semibold text-gray-500">Nombre *</label>
                        <Input register={register} errors={errors} placeholder='Ej: Juan' id='name' />
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-xs font-semibold text-gray-500">Apellido *</label>
                        <Input register={register} errors={errors} placeholder='Ej: González' id='lastname' />
                    </div>
                    <div className="grid gap-2">
                        <label htmlFor="name" className="text-xs font-semibold text-gray-500">Rut *</label>
                        <Input register={register} errors={errors} placeholder='Ej: 18.542.935-4' id='rut' />
                    </div>
                </div>

            </div>
            <div className="grid gap-4">
                <div className="flex gap-2 items-center">
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                    <h3 className="text-xs text-gray-400 font-semibold whitespace-nowrap">FECHA DE NACIMIENTO</h3>
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                </div>
                <div className="grid gap-2">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-500">Fecha *</label>
                    <Input register={register} errors={errors} placeholder='Dia' id='birthday' />
                </div>

            </div>
            <div className="grid gap-4">
                <div className="flex gap-2 items-center">
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                    <h3 className="text-xs text-gray-400 font-semibold whitespace-nowrap">CONTACTO</h3>
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                </div>
                <div className="grid gap-2">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-500">Correo *</label>
                    <Input register={register} errors={errors} placeholder='Ej: correo@ejemplo.com' id='email' />
                </div>
                <div className="grid gap-2">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-500">Télefono *</label>
                    <Input register={register} errors={errors} placeholder='Ej: 12345678' id='phone_number' />
                </div>
                <div className="grid gap-2">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-500">Dirección *</label>
                    <Input register={register} errors={errors} placeholder='Ej: calle 123' id='address' />
                </div>

            </div>
            <div className="grid gap-4">
                <div className="flex gap-2 items-center">
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                    <h3 className="text-xs text-gray-400 font-semibold whitespace-nowrap">MOTIVO</h3>
                    <span className="h-0.5 w-full rounded-full bg-gray-300"></span>
                </div>
                <div className="grid gap-2">
                    <label htmlFor="name" className="text-xs font-semibold text-gray-500">Comentario *</label>
                    <Input register={register} errors={errors} placeholder='Describe brevemente tu motivo de consulta.' id='notes' />
                </div>
               
            </div>
        </div>
    </div>
}