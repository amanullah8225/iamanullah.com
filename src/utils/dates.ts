import { differenceInCalendarMonths, format } from 'date-fns';

/** A job with no end date is still running, so it ends "now". */
export const toEndDate = (endDate?: string | null) =>
	endDate ? new Date(endDate) : new Date();

export const formatMonth = (date: string | Date) =>
	format(new Date(date), 'MMM yyyy');

export const formatRange = (startDate: string, endDate?: string | null) =>
	`${formatMonth(startDate)} to ${endDate ? formatMonth(endDate) : 'now'}`;

/** "6 years 2 months", "4 months". Counts both the first and last month. */
export const formatDuration = (startDate: string, endDate?: string | null) => {
	const months =
		differenceInCalendarMonths(toEndDate(endDate), new Date(startDate)) + 1;
	const years = Math.floor(months / 12);
	const rest = months % 12;
	const parts = [];
	if (years) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
	if (rest) parts.push(`${rest} ${rest === 1 ? 'month' : 'months'}`);
	return parts.join(' ');
};
