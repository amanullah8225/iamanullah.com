import { IJob } from '@types';

import { Job } from 'Molecules/Job';

export interface WorkExperienceProps {
	jobs: IJob[];
}

const WorkExperience = ({ jobs }: WorkExperienceProps) => {
	return (
		<ol className="space-y-14">
			{jobs.map((job) => (
				<li key={`${job.company.name} ${job.jobTitle}`}>
					<Job {...job} />
				</li>
			))}
		</ol>
	);
};

export { WorkExperience };
