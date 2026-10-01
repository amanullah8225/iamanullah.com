import classNames from 'classnames';

import { formatDuration, formatRange, toEndDate } from 'Utils/dates';

export interface CareerTimelineRole {
	company: string;
	jobTitle: string;
	startDate: string;
	endDate?: string | null;
}

export interface CareerTimelineProps {
	/** Roles in any order; they are drawn oldest first. */
	roles: CareerTimelineRole[];
}

const yearStart = (year: number) => new Date(year, 0, 1).getTime();

/**
 * Every role as a bar on one shared time axis, so the length of each bar is
 * the real length of the job and overlaps (contract work) are visible.
 */
const CareerTimeline = ({ roles }: CareerTimelineProps) => {
	const sorted = [...roles].sort(
		(a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
	);

	const firstYear = new Date(sorted[0].startDate).getFullYear();
	const lastYear = Math.max(
		...sorted.map((role) => toEndDate(role.endDate).getFullYear())
	);
	const axisStart = yearStart(firstYear);
	const axisEnd = yearStart(lastYear + 1);
	const span = axisEnd - axisStart;
	const toPercent = (time: number) => ((time - axisStart) / span) * 100;

	const ticks: number[] = [];
	for (let year = firstYear; year <= lastYear + 1; year += 2) ticks.push(year);

	const axis = (
		<div className="relative h-full" aria-hidden="true">
			{ticks.map((year) => (
				<span
					key={year}
					className="absolute inset-y-0 border-l border-line"
					style={{ left: `${toPercent(yearStart(year))}%` }}
				/>
			))}
		</div>
	);

	return (
		<div>
			<div
				className="grid grid-cols-1 md:grid-cols-[19rem_minmax(0,1fr)] md:gap-x-6"
				aria-hidden="true"
			>
				<span className="hidden md:block" />
				<div className="relative mb-3 h-5 text-sm tabular-nums text-muted">
					{ticks.map((year, index) => (
						<span
							key={year}
							className={classNames(
								'absolute top-0',
								index > 0 && year < lastYear + 1 && '-translate-x-1/2',
								// Every other label on phones so they don't collide.
								index % 2 === 1 && 'hidden sm:inline',
								// Keep the first and last labels inside the track.
								year === lastYear + 1 && '-translate-x-full'
							)}
							style={{ left: `${toPercent(yearStart(year))}%` }}
						>
							{year}
						</span>
					))}
				</div>
			</div>

			<ol>
				{sorted.map((role, index) => {
					const start = new Date(role.startDate).getTime();
					const end = toEndDate(role.endDate).getTime();
					const left = toPercent(start);
					const width = Math.max(toPercent(end) - left, 0.8);
					const isCurrent = !role.endDate;

					return (
						<li
							key={`${role.company}-${role.startDate}`}
							className="grid grid-cols-1 gap-y-2 py-3 md:grid-cols-[19rem_minmax(0,1fr)] md:items-center md:gap-x-6 md:py-2"
						>
							<div className="leading-snug">
								<p className="font-bold">
									{role.company}
									{isCurrent && (
										<span className="ml-2 rounded-sm bg-accent-soft px-1.5 py-0.5 text-sm font-normal text-accent">
											Current
										</span>
									)}
								</p>
								<p className="text-sm text-muted">{role.jobTitle}</p>
								<p className="text-sm tabular-nums text-muted">
									{formatRange(role.startDate, role.endDate)}
									<span className="sr-only">
										, {formatDuration(role.startDate, role.endDate)}
									</span>
								</p>
							</div>
							<div className="relative h-8">
								{axis}
								<span
									aria-hidden="true"
									title={formatDuration(role.startDate, role.endDate)}
									className={classNames(
										// No translate here: the grow animation owns `transform`.
										'absolute top-[calc(50%-0.375rem)] h-3 origin-left animate-grow rounded-[2px]',
										isCurrent ? 'bg-accent' : 'bg-ink/75'
									)}
									style={{
										left: `${left}%`,
										width: `${width}%`,
										animationDelay: `${150 + index * 90}ms`,
									}}
								/>
							</div>
						</li>
					);
				})}
			</ol>
		</div>
	);
};

export { CareerTimeline };
