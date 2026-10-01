import { formatDuration, formatRange } from './dates';

describe('formatDuration', () => {
	it('counts the first and last month', () => {
		expect(formatDuration('2018-08-31', '2024-10-31')).toBe('6 years 3 months');
		expect(formatDuration('2014-09-30', '2014-12-31')).toBe('4 months');
		expect(formatDuration('2017-02-28', '2018-02-28')).toBe('1 year 1 month');
	});
});

describe('formatRange', () => {
	it('says "now" for a role with no end date', () => {
		expect(formatRange('2024-11-01', '')).toBe('Nov 2024 to now');
	});
});
