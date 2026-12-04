export function getYearMonthScore(dateValue) {
    if (!dateValue) return 0;

    const date = new Date(dateValue);
    if (!Number.isNaN(date.getTime())) {
        return date.getFullYear() * 100 + (date.getMonth() + 1);
    }
    const [ano, mes] = String(dateValue).split("-");
    return (Number(ano) || 0) * 100 + (Number(mes) || 0);
}