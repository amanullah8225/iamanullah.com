import { render, screen, within } from '@testing-library/react';

import { CareerTimeline } from '../CareerTimeline';

const roles = [
	{
		company: 'Later Co',
		jobTitle: 'Lead',
		startDate: '2020-01-01',
		endDate: '2021-12-31',
	},
	{
		company: 'Earlier Co',
		jobTitle: 'Developer',
		startDate: '2018-01-01',
		endDate: '2019-12-31',
	},
];

describe('CareerTimeline', () => {
	it('lists roles oldest first', () => {
		render(<CareerTimeline roles={roles} />);
		const items = screen.getAllByRole('listitem');
		expect(within(items[0]).getByText('Earlier Co')).toBeInTheDocument();
		expect(within(items[1]).getByText('Later Co')).toBeInTheDocument();
	});

	it('sizes each bar by the length of the role', () => {
		const { container } = render(<CareerTimeline roles={roles} />);
		const bars = container.querySelectorAll<HTMLElement>('ol .animate-grow');
		// The axis runs 2018 to 2022, so each two-year role is half of it.
		expect(parseFloat(bars[0].style.left)).toBeCloseTo(0, 0);
		expect(parseFloat(bars[0].style.width)).toBeCloseTo(50, 0);
		expect(parseFloat(bars[1].style.left)).toBeCloseTo(50, 0);
	});

	it('marks a role without an end date as current', () => {
		render(
			<CareerTimeline roles={[{ ...roles[0], endDate: null }, roles[1]]} />
		);
		expect(screen.getByText('Current')).toBeInTheDocument();
	});
});
