export const TitleSection = ({ title, description }: { title: string, description: string }) => {
    return <div className="grid gap-4 2xl:gap-8">
        <h2 className="text-2xl font-bold 2xl:text-4xl text-[#163B56] xl:text-3xl ">{title}</h2>
        <p className="text-lg leading-relaxed text-gray-700 xl:text-xl 2xl:text-2xl">{description}</p>
    </div>
}