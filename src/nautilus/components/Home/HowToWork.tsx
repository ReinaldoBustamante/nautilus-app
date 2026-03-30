import { steps } from "../../data/steps"

export const HowToWork = () => {


    return <section className="flex flex-col gap-4 2xl:gap-8 md:text-center">
        <h2 className="text-2xl font-bold 2xl:text-4xl text-[#172A45]">¿Como funciona?</h2>
        <p className="text-lg leading-relaxed text-gray-700 2xl:text-2xl">Agendar tu cita a domicilio es muy sencillo</p>
        <div className="grid grid-cols-1 gap-8 2xl:grid-cols-4 md:mt-2">
            {steps.map((step) => {
                return (
                    <div key={step.id} className="grid grid-rows-[auto_auto_1fr] gap-3 text-center">
                        <p className="text-4xl font-bold text-[#1DA1B3] 2xl:text-6xl">{step.step}</p>
                        <div>
                            <h3 className="text-lg font-semibold flex items-center justify-center min-h-12 2xl:text-2xl">
                                {step.title}
                            </h3>
                            <p className="text-gray-700 text-md 2xl:text-xl">
                                {step.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    </section>
}