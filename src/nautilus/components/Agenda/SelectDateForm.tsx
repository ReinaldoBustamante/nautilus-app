import { useEffect, useState } from "react"
import { GrNext, GrPrevious } from "react-icons/gr"

export const SelectDateForm = ({ setValue, watch }: any) => {

    const [dates, setDates] = useState<{ year: string, month: string, day: string, dayOfWeek: number }[]>()
    const [page, setPage] = useState<number>(1)

    const pageSize = 5
    const totalDays = 30
    const totalPages = Math.ceil(totalDays / pageSize)

    const getDates = (page: number) => {
        const dates = []
        const actualDate = new Date()

        for (let day = 1; day <= totalDays; day++) {
            const newDate = new Date(actualDate)
            newDate.setDate(actualDate.getDate() + day)
            dates.push({
                year: newDate.getFullYear().toString(),
                month: newDate.getMonth().toString(),
                day: newDate.getDate().toString().padStart(2, '0'),
                dayOfWeek: newDate.getDay()
            })
        }

        return dates.slice((page - 1) * pageSize, pageSize * page)
    }

    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]
    const dayNames = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"]
    useEffect(() => {
        const dates = getDates(page)
        setDates(dates)
    }, [page])



    return <div className="w-full bg-white rounded-md border border-gray-200 px-4 py-6 grid gap-3">
        <div className="flex gap-2">
            <span className="bg-[#1DA1B3] w-7 h-7 rounded-full text-center text-white flex items-center justify-center font-semibold">2</span>
            <h2 className="text-lg font-semibold">Seleccione una fecha</h2>
        </div>
        <p className="text-gray-700">Elige el dia que prefieras</p>
        <div className="flex gap-2 justify-between items-center mt-2">
            <GrPrevious onClick={() => { if (page > 1) setPage(page - 1) }} className="text-xl" />
            <p>{monthNames[Number(dates?.at(-1)?.month)]} {dates?.at(-1)?.year}</p>
            <GrNext onClick={() => { if (page < totalPages) setPage(page + 1) }} className="text-xl" />
        </div>
        <div className="flex gap-2">
            {
                dates?.map(date => {
                    const dateCompose = `${date.year}-${(Number(date.month) + 1).toString().padStart(2, '0')}-${date.day}`
                    return <div
                        key={`${date.day}-${date.month}-${date.year}`}
                        className={`text-center px-2 py-4 border-2 border-gray-200 flex-1 rounded-md ${dateCompose === watch("dateSelected") && 'bg-[#1DA1B3] border-[#1DA1B3] text-white'}`}
                        onClick={() => {
                            setValue("scheduleSelected", "")
                            setValue("dateSelected", dateCompose, { shouldValidate: true })
                        }}
                    >
                        <p>{dayNames[date.dayOfWeek]}</p>
                        <p className="text-2xl font-semibold">{date.day}</p>

                    </div>
                })
            }
        </div>

    </div>
}