'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { NavigationItem } from 'Atoms/NavigationItem';
import { navItems } from 'src/data/site';

const MobileMenu = () => {
	const [isOpen, setIsOpen] = useState(false);
	const pathname = usePathname();

	// Close after navigating.
	useEffect(() => setIsOpen(false), [pathname]);

	useEffect(() => {
		if (!isOpen) return;
		document.body.style.overflow = 'hidden';
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setIsOpen(false);
		};
		window.addEventListener('keydown', onKeyDown);
		return () => {
			document.body.style.overflow = '';
			window.removeEventListener('keydown', onKeyDown);
		};
	}, [isOpen]);

	return (
		<div className="md:hidden">
			<button
				type="button"
				aria-expanded={isOpen}
				aria-controls="mobile-menu"
				onClick={() => setIsOpen((open) => !open)}
				className="relative z-50 rounded-md px-3 py-2 font-bold"
			>
				{isOpen ? 'Close' : 'Menu'}
			</button>
			<nav
				id="mobile-menu"
				aria-label="Main"
				hidden={!isOpen}
				className="fixed inset-x-0 bottom-0 top-20 z-40 bg-paper px-4 pt-6 sm:px-6"
			>
				<ul className="flex flex-col gap-1 text-title">
					{navItems.map(({ href, title }) => (
						<NavigationItem
							key={href}
							href={href}
							title={title}
							className="block py-2 font-bold"
						/>
					))}
				</ul>
			</nav>
		</div>
	);
};

export { MobileMenu };
