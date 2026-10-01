import data from './aman_ullah_resume_data';

/**
 * Groups for the Stack page. A tool appears under the first group that lists
 * it; anything on the resume that no group lists falls into "Other".
 */
const GROUPS: Array<{ title: string; tools: string[] }> = [
	{
		title: 'Languages',
		tools: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Dart'],
	},
	{
		title: 'Frontend',
		tools: [
			'React',
			'Next.js',
			'React Native',
			'Flutter',
			'Tailwind CSS',
			'Material UI',
			'Ant Design',
			'WordPress',
		],
	},
	{
		title: 'State and data',
		tools: [
			'Redux',
			'Redux Toolkit',
			'MobX',
			'Jotai',
			'Recoil',
			'Zustand',
			'React Query',
			'Context API',
		],
	},
	{
		title: 'Backend',
		tools: ['Node.js', 'Express.js', 'NestJS', 'MongoDB', 'React-Email'],
	},
	{
		title: 'Testing and delivery',
		tools: ['Jest', 'Playwright', 'Cypress', 'Puppeteer', 'CI/CD'],
	},
];

/** Spellings that differ between roles but mean the same tool. */
const ALIASES: Record<string, string> = {
	NextJS: 'Next.js',
	Javascript: 'JavaScript',
	Typescript: 'TypeScript',
	HTML5: 'HTML',
};

const canonical = (tool: string) => ALIASES[tool] ?? tool;

export interface StackTool {
	name: string;
	/** Companies whose role listed this tool. */
	companies: string[];
}

export interface StackGroup {
	title: string;
	tools: StackTool[];
}

export const getStack = (): { groups: StackGroup[]; roleCount: number } => {
	const usage = new Map<string, Set<string>>();
	for (const job of data.work) {
		for (const tech of job.technologies) {
			const name = canonical(tech);
			if (!usage.has(name)) usage.set(name, new Set());
			usage.get(name)?.add(job.company.name);
		}
	}

	const companiesFor = (name: string) => Array.from(usage.get(name) ?? []);

	const groups = GROUPS.map(({ title, tools }) => ({
		title,
		tools: tools
			.map((name) => ({ name, companies: companiesFor(name) }))
			.sort((a, b) => b.companies.length - a.companies.length),
	}));

	return { groups, roleCount: data.work.length };
};
