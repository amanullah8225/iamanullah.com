import { IJob } from '@types';

import { formatDuration, formatRange } from 'Utils/dates';

const Job = ({
	company,
	jobTitle,
	startDate,
	endDate,
	technologies,
	summary,
	location,
}: IJob) => {
	const lines = summary.filter((line) => !line.hidden);

	return (
		<article className="grid gap-x-8 gap-y-3 lg:grid-cols-[minmax(0,1fr)_12rem]">
			<header className="lg:col-start-1">
				<h3 className="text-heading font-bold">{jobTitle}</h3>
				<p className="mt-1">
					{company.url ? (
						<a
							href={company.url}
							target="_blank"
							rel="noopener noreferrer"
							className="link"
						>
							{company.name}
						</a>
					) : (
						company.name
					)}
					<span className="text-muted">, {location}</span>
				</p>
			</header>
			<p className="text-muted lg:col-start-2 lg:row-start-1 lg:pt-1 lg:text-right">
				{formatRange(startDate, endDate)}
				<br className="hidden lg:block" />
				<span className="lg:hidden">, </span>
				{formatDuration(startDate, endDate)}
			</p>
			{lines.length > 0 && (
				<ul className="max-w-measure list-disc space-y-1.5 pl-5 marker:text-muted lg:col-start-1">
					{lines.map((line) => (
						<li key={line.text}>{line.text}</li>
					))}
				</ul>
			)}
			<p className="max-w-measure text-sm text-muted lg:col-start-1">
				{technologies.join(', ')}
			</p>
		</article>
	);
};

export { Job };
