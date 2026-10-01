'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const ThemeToggle = () => {
	const [mounted, setMounted] = useState(false);
	const { resolvedTheme, setTheme } = useTheme();

	useEffect(() => setMounted(true), []);

	const next = resolvedTheme === 'dark' ? 'light' : 'dark';

	return (
		<button
			type="button"
			aria-label={mounted ? `Switch to ${next} theme` : 'Switch theme'}
			onClick={() => setTheme(next)}
			className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
		>
			<svg
				viewBox="0 0 24 24"
				className="h-5 w-5"
				fill="none"
				stroke="currentColor"
				strokeWidth={1.75}
				aria-hidden="true"
			>
				{/* A half-filled circle reads as "contrast" in either theme. */}
				<circle cx="12" cy="12" r="8.5" />
				<path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
			</svg>
		</button>
	);
};

export { ThemeToggle };
