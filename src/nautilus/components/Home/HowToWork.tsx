import { steps } from "../../data/steps"
import { TitleSection } from "./TitleSection";

export const HowToWork = () => {


    return <section className="flex flex-col gap-12 md:text-center">
        <TitleSection
            title="¿Como funciona?"
            description="Agendar tu cita a domicilio es muy sencillo"
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 2xl:grid-cols-4 md:mt-2 lg:mt-6">
            {steps.map((step) => {
                return (
                    <div key={step.id} className="items-center border border-gray-100 bg-[#F7FDFF] shadow-md rounded-md pb-8 pt-12 relative">
                        <p className="absolute shadow-md -top-6 left-1/2 -translate-x-1/2 bg-[#1DA1B3] w-12 h-12 rounded-full text-xl font-bold text-white flex items-center justify-center">{step.step}</p>
                        <div className="flex flex-col items-center gap-4">
                            <h3 className="text-lg font-semibold xl:text-xl 2xl:text-2xl text-center text-[#163B56]">
                                {step.title}
                            </h3>
                            <p className="text-gray-700 text-md xl:text-lg 2xl:text-xl w-58 text-center ">
                                {step.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    </section>
}