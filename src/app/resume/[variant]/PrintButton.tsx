'use client';

import { Button } from 'Atoms/Button';

export function PrintButton() {
	return <Button onClick={() => window.print()}>Print</Button>;
}
