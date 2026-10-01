import { render, screen } from '@testing-library/react';

import { NavigationItem } from '../NavigationItem';

jest.mock('next/navigation', () => ({
	__esModule: true,
	usePathname: jest.fn().mockReturnValue('/work/some-project'),
}));

describe('NavigationItem', () => {
	it('marks the link for the current section as the current page', () => {
		render(
			<ul>
				<NavigationItem href="/work" title="Work" />
				<NavigationItem href="/about" title="About" />
			</ul>
		);

		expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute(
			'aria-current',
			'page'
		);
		expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute(
			'aria-current'
		);
	});
});
