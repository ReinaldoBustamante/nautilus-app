import { CiCalendarDate, CiLocationOn, CiMail, CiPhone, CiUser } from "react-icons/ci";
import { PiIdentificationCardLight, PiNotepadLight } from "react-icons/pi";


export const formatRut = (value: string) => {
    const clean = value.replace(/[^0-9kK]/g, "");
    if (clean.length <= 1) return clean;

    const body = clean.slice(0, -1);
    const dv = clean.slice(-1).toUpperCase();

    const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return `${formattedBody}-${dv}`;
};

export const icons = {
    name: CiUser,
    lastname: CiUser,
    birthday: CiCalendarDate,
    rut: PiIdentificationCardLight,
    email: CiMail,
    phone_number: CiPhone,
    address: CiLocationOn,
    notes: PiNotepadLight
}

interface InputInterface {
    register: any,
    errors: any,
    placeholder: any,
    id: 'name' | "rut" | "email" | "phone_number" | "address" | "notes" | "lastname" | "birthday"

}

export const Input = ({ register, errors, placeholder, id }: InputInterface) => { // Agregamos 'control'
    const Icon = icons[id];

    const isTextarea = id === "notes";
    const isPhone = id === "phone_number";
    const isAddress = id === "address";
    const isDate = id === "birthday"

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (id === "rut") {
            const rawValue = e.target.value.replace(/[^0-9kK]/g, "");
            const formattedValue = formatRut(rawValue);
            e.target.value = formattedValue;
        }
    };

    return (
        <div className="w-full">
            <div className="relative">
                {/* ICONO */}
                <div className="absolute left-3 top-2.75 text-gray-400 z-10">
                    <Icon size={20} />
                </div>

                {/* LÓGICA DE RENDERIZADO */}
                {isTextarea && (
                    <textarea
                        {...register(id)}
                        placeholder={placeholder}
                        rows={4}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none resize-none placeholder:text-sm"
                    />
                )}
                {!isTextarea && !isDate && (
                    <div className="flex items-center">
                        {isPhone && <span className="absolute left-10 font-semibold text-gray-500 text-sm">+569</span>}
                        {isAddress && <span className="absolute left-9 font-semibold text-gray-500 text-sm">Valdivia</span>}

                        {(isPhone || isAddress) && (
                            <span className="absolute left-23.75 text-gray-300">|</span>
                        )}

                        <input
                            type="text"
                            {...register(id)}
                            placeholder={placeholder}
                            onChange={(e) => {
                                handleChange(e);
                                register(id).onChange(e);
                            }}
                            className={`w-full py-2 pr-4 border border-gray-300 rounded-xl focus:outline-none placeholder:text-sm
                            ${isPhone || isAddress ? "pl-27.5" : "pl-10"}`}
                        />
                    </div>
                )}
                {
                    isDate && (
                        <div className="flex items-center">
                            <input
                                type="date"
                                {...register(id)}
                                onChange={(e) => {
                                    handleChange(e);
                                    register(id).onChange(e);
                                }}
                                className={`w-full py-2 pr-4 border border-gray-300 rounded-xl focus:outline-none
                            ${isPhone || isAddress ? "pl-27.5" : "pl-10"}`}
                            />
                        </div>
                    )
                }
            </div>

            {/* ERROR */}
            {errors[id]?.message && (
                <p className="text-red-500 text-sm mt-1 ml-1 italic">
                    (*) {errors[id].message}
                </p>
            )}
        </div>
    );
};