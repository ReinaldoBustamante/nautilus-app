import { aboutItems } from "../../data/aboutItems"

export const About = () => {
    return <section className="flex flex-col gap-4 2xl:gap-8 md:text-center" >
        <h2 className="text-2xl font-bold 2xl:text-4xl text-[#172A45]">¿Que ofrece Nautilus?</h2>
        <p className="text-lg leading-relaxed text-gray-700 2xl:text-2xl">
            Porque entendemos lo incapacitante que puede ser no escuchar bien o vivir con vértigo.
            En Nautilus llevamos atención especializada en salud auditiva y del equilibrio directamente a tu hogar,
            entregando un trato cercano y profesional.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-8 md:mt-2 auto-rows-fr">
            {
                aboutItems.map((item) => {
                    return (
                        <div
                            key={item.id}
                            className="border border-gray-100 bg-[#F7FDFF] p-4 2xl:px-6 2xl:py-10 rounded-md shadow-md text-center flex flex-col items-center justify-center 2xl:justify-between h-full gap-4"
                        >
                            <div className="grid gap-3">
                                <div className="inline-flex items-center justify-center bg-[#1DA1B3] p-2 text-white rounded-md mx-auto">
                                    {item.icon}
                                </div>
                                <h3 className="text-lg font-semibold 2xl:text-2xl">
                                    {item.title}
                                </h3>
                                <p className="text-gray-700 text-md 2xl:text-xl">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    )
                })
            }
        </div>
    </section>
}