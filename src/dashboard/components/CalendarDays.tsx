export type StatusKey = 'pending' | 'accepted' | 'selected' | 'completed' | 'default';

export const CalendarDays = ({calendarDays, actualYear, monthNumber, summary, dateSelected, changeDateSelected}: any) => {
    
    return <div className="grid grid-cols-7 gap-1 border-b pb-4 border-gray-200 -mx-4 px-4">
        {
            calendarDays.map((day: any, index: number) => {

                const formattedDate = day.isCurrentMonth && `${actualYear}-${(monthNumber + 1).toString().padStart(2, '0')}-${day.day.toString().padStart(2, '0')}`;
                const dayData = summary?.[formattedDate];
                const statusClass: Record<StatusKey, string> = {
                    pending: "border-orange-400 bg-orange-100 text-orange-800",
                    accepted: "border-blue-400 bg-blue-100 text-blue-800",
                    completed: "border-green-400 bg-green-100 text-green-800",
                    selected: "bg-[#14818F] text-white border-[#14818F]",
                    default: "border-gray-200 bg-white"
                };
                const isSelected = day.isCurrentMonth && dateSelected === `${day.day.toString().padStart(2, '0')}-${monthNumber.toString().padStart(2, '0')}-${actualYear}`;

                let choice: StatusKey = 'default';

                if (isSelected) {
                    choice = 'selected';
                } else if (dayData) {
                    if (dayData.pending > 0) {
                        choice = 'pending';
                    } else if (dayData.accepted > 0) {
                        choice = 'accepted';
                    } else if (dayData.completed > 0) {
                        choice = 'completed';
                    }
                }

                return day.isCurrentMonth
                    ? <div
                        className={`rounded-xl px-4 py-2 cursor-pointer relative flex items-center justify-center transition border ${statusClass[choice]}`}
                        key={formattedDate}
                        onClick={() => {
                            changeDateSelected(day.day)
                        }}
                    >
                        <p className="text-md">{day.day}</p>

                    </div>
                    : <p key={`empty-${index}`}></p>
            })
        }
    </div>
}