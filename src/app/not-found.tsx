import Link from 'next/link';

import { Container } from 'Atoms/Container';

export default function NotFound() {
	return (
		<Container className="pb-10 pt-20 md:pt-28">
			<p className="text-muted">Error 404</p>
			<h1 className="mt-3 max-w-[18ch] text-title font-bold">
				There&apos;s no page at this address.
			</h1>
			<p className="mt-6 max-w-measure text-lg">
				It may have moved when the site was reorganised. Case studies now live
				under Work.
			</p>
			<ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
				<li>
					<Link href="/" className="link">
						Home
					</Link>
				</li>
				<li>
					<Link href="/work" className="link">
						Work
					</Link>
				</li>
				<li>
					<Link href="/contact" className="link">
						Contact
					</Link>
				</li>
			</ul>
		</Container>
	);
}
