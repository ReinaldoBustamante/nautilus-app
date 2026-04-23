import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { authSchema, type AuthFormData } from "../authForm.schema";
import { nautilusApi } from "../../api/api.nautilus";
import { useState } from "react";
import { useStore } from "../../app/app.store";
import { useNavigate } from "react-router";

export const Form = () => {
    const [isValidCredentials, setIsValidCredentials] = useState<boolean>(true)
    const setLogin = useStore((state) => state.setLogin);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(authSchema),
        mode: "onChange"
    });

    const onSubmit = async (data: AuthFormData) => {
        try {
            const response = await nautilusApi.post('/auth/login', data)
            setLogin(response.data.user, response.data.access_token)

            if (response.data.user.role === 'ADMIN') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }

        } catch (err) {
            setIsValidCredentials(false)
        }
    }



    return <form action="" className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-2">
            <label htmlFor="">Correo electrónico</label>
            <div>
                <input
                    type="text"
                    className="border rounded-md border-gray-300 px-3 py-2 w-full"
                    placeholder="ejemplo@dominio.cl"
                    {...register("email")}
                />
                <p className="text-red-500 text-sm mt-1 ml-1 italic">{errors.email?.message}</p>
            </div>
        </div>
        <div className="flex flex-col gap-2">
            <label htmlFor="">Contraseña</label>
            <div>
                <input
                    type="password"
                    className="border rounded-md border-gray-300 px-3 py-2 w-full"
                    placeholder="******"
                    {...register("password")}
                />
                <p className="text-red-500 text-sm mt-1 ml-1 italic">{errors.password?.message}</p>
            </div>
        </div>
        {!isValidCredentials && <p className="text-red-500 text-sm italic">Credenciales invalidas</p>}
        <button type="submit" className="bg-[#1DA1B3] w-full text-white py-2 rounded-md cursor-pointer">Iniciar Sesión</button>
    </form>
}