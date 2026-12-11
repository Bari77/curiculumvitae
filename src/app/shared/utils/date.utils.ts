export class DateUtils {
    /** Parses "YYYY" or "YYYY-MM" as a local date (first day of the period). */
    public static parse(value: string): Date {
        const [year, month] = value.split("-").map(Number);
        return new Date(year, (month || 1) - 1, 1);
    }

    public static formatPeriod(value: string, locale: string): string {
        if (!value.includes("-")) {
            return value;
        }
        const formatted = DateUtils.parse(value).toLocaleDateString(locale, { month: "short", year: "numeric" });
        return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    }

    public static yearsSince(year: number, today = new Date()): number {
        return today.getFullYear() - year;
    }

    public static age(birthDate: string, today = new Date()): number {
        const [y, m, d] = birthDate.split("-").map(Number);
        let age = today.getFullYear() - y;
        if (today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d)) {
            age--;
        }
        return age;
    }
}
