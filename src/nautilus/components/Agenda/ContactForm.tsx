import { Input } from "../../ui/Input"

export const ContactForm = ({ register, errors }: any) => {
    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
        <h2 className="text-lg font-semibold">Datos personales</h2>
        <p className="text-gray-700">informacion para contactarte</p>
        <div className="grid gap-4">
            <Input register={register} errors={errors} label='Nombre' id='name' />
            <Input register={register} errors={errors} label='Rut' id='rut' />
            <Input register={register} errors={errors} label='Correo' id='email' />
            <Input register={register} errors={errors} label='Telefono' id='phone_number' />
            <Input register={register} errors={errors} label='Dirección' id='address' />
            <Input register={register} errors={errors} label='Comentario' id='notes' />
        </div>
    </div>
}