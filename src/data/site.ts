import data from './aman_ullah_resume_data';

export const navItems = [
	{ href: '/work', title: 'Work' },
	{ href: '/about', title: 'About' },
	{ href: '/stack', title: 'Stack' },
	{ href: '/resume', title: 'Resume' },
	{ href: '/contact', title: 'Contact' },
];

export const cvDownload = {
	href: '/Aman-Ullah-Resume-7.pdf',
	filename: 'Aman-Ullah-Resume.pdf',
};

export const contactLinks = [
	{
		label: 'Email',
		href: `mailto:${data.basics.email}`,
		text: data.basics.email,
	},
	...data.basics.profiles.map((profile) => ({
		label: profile.network,
		href: profile.url,
		text: profile.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
	})),
];
