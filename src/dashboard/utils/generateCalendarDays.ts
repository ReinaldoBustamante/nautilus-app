export const generateCalendarDays = (year: any, month: any) => {
    const startOffset = new Date(year, month, 1).getDay(); // Ajustar según si tu semana empieza en Domingo o Lunes
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalCells = 42;

    const cells = [];

    for (let i = 0; i < startOffset; i++) {
        cells.push({ day: null, isCurrentMonth: false });
    }

    for (let i = 1; i <= daysInMonth; i++) {
        cells.push({ day: i, isCurrentMonth: true });
    }

    while (cells.length < totalCells) {
        cells.push({ day: null, isCurrentMonth: false });
    }

    return cells;
};