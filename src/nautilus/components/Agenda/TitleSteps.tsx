interface TitleStepsProps {
    step: string
    title: string
    description: string
}

export const TitleSteps = ({ step, title, description }: TitleStepsProps) => {
    return <div className="flex gap-3">
        <span className="bg-[#1DA1B3] w-7 h-7 rounded-full text-center text-white flex items-center justify-center font-semibold">{step}</span>
        <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-gray-700 text-sm">{description}</p>
        </div>
    </div>
}