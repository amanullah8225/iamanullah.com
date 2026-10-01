import { Container } from 'Atoms/Container';
import { contactLinks } from 'src/data/site';

const Footer = () => {
	return (
		<footer className="mt-10 py-10 text-muted">
			<Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<p>&copy; {new Date().getFullYear()} Aman Ullah, Dhaka</p>
				<ul className="flex flex-wrap gap-x-6 gap-y-2">
					{contactLinks.map(({ label, href }) => (
						<li key={label}>
							<a
								href={href}
								className="transition-colors hover:text-ink"
								{...(href.startsWith('http')
									? { target: '_blank', rel: 'noopener noreferrer' }
									: {})}
							>
								{label}
							</a>
						</li>
					))}
				</ul>
			</Container>
		</footer>
	);
};

export { Footer };
