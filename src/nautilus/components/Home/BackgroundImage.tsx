export const BackgroundImage = () => {
    return <div className="hidden absolute right-0 top-0 h-full w-full md:w-2/3 lg:w-1/2 z-0 pt-24 bg-[#DEEFF7] lg:block">
        <div
            className="h-full w-full mask-[linear-gradient(to_right,transparent_0%,black_70%)] "
        >
     
            <img
                src="/images/foto_hero.webp"
                alt="Atención médica"
                fetchPriority="high" // Indica al navegador que esta imagen es prioritaria
                loading="eager"      // No esperar al scroll
                className="h-full w-full object-cover object-[70%_center]"
            />
        </div>
    </div>
}