import { Container } from 'Atoms/Container';
import { Logo } from 'Atoms/Logo';
import { MobileMenu } from 'Molecules/MobileMenu';
import { NavigationItem } from 'Atoms/NavigationItem';
import { navItems } from 'src/data/site';
import { ThemeToggle } from 'Atoms/ThemeToggle';

const Header = () => {
	return (
		<header className="bg-paper/90 backdrop-blur-sm">
			<Container className="flex h-20 items-center justify-between gap-6">
				<Logo />
				<nav aria-label="Main" className="hidden md:block">
					<ul className="flex items-center gap-7">
						{navItems.map(({ href, title }) => (
							<NavigationItem key={href} href={href} title={title} />
						))}
					</ul>
				</nav>
				<div className="flex items-center gap-1">
					<ThemeToggle />
					<MobileMenu />
				</div>
			</Container>
		</header>
	);
};

export { Header };
