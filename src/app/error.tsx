'use client';

import { useEffect } from 'react';

import { Button } from 'Atoms/Button';
import { Container } from 'Atoms/Container';

export default function Error({
	error,
	reset,
}: {
	error: Error & { digest?: string };
	reset: () => void;
}) {
	useEffect(() => {
		// eslint-disable-next-line no-console
		console.error(error);
	}, [error]);

	return (
		<Container className="pb-10 pt-20 md:pt-28">
			<h1 className="max-w-[18ch] text-title font-bold">
				This page failed to load.
			</h1>
			<p className="mt-6 max-w-measure text-lg">
				Something broke while rendering it. Try loading it again, or email me if
				it keeps happening.
			</p>
			<div className="mt-8">
				<Button onClick={reset} variant="primary">
					Load the page again
				</Button>
			</div>
		</Container>
	);
}
