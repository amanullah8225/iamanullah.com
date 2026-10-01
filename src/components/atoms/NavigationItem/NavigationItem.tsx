'use client';

import classNames from 'classnames';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface NavigationItemProps {
	href: string;
	title: string;
	className?: string;
}

const NavigationItem = ({ href, title, className }: NavigationItemProps) => {
	const pathname = usePathname();
	const isActive = !!pathname && pathname.startsWith(href);

	return (
		<li>
			<Link
				href={href}
				aria-current={isActive ? 'page' : undefined}
				className={classNames(
					'transition-colors hover:text-ink',
					isActive
						? 'text-ink underline decoration-accent decoration-2 underline-offset-8'
						: 'text-muted',
					className
				)}
			>
				{title}
			</Link>
		</li>
	);
};

export { NavigationItem };
