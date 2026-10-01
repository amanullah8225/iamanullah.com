'use client';

import { useTheme } from 'next-themes';
import { ReactNode, useEffect } from 'react';

import { Footer } from 'Organisms/Footer';
import { Header } from 'Organisms/Header';
import { SkipToContent } from 'Atoms/SkipToContent';

interface LayoutProps {
	children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
	const { resolvedTheme } = useTheme();

	useEffect(() => {
		const favicon =
			document.querySelector<HTMLLinkElement>("link[rel~='icon']");
		if (favicon && resolvedTheme) {
			favicon.href = `/assets/favicon_${resolvedTheme}.svg`;
		}
	}, [resolvedTheme]);

	return (
		<div className="flex min-h-screen flex-col">
			<SkipToContent />
			<div className="sticky top-0 z-50 print:hidden">
				<Header />
			</div>
			<main id="content" className="flex-1">
				{children}
			</main>
			<div className="print:hidden">
				<Footer />
			</div>
		</div>
	);
};
