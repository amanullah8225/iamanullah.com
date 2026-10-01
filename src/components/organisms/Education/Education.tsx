import { IEducation } from '@types';

import { School } from 'Molecules/School';

export interface EducationProps {
	education: Array<IEducation & { hidden?: boolean }>;
}

const Education = ({ education }: EducationProps) => {
	return (
		<ul className="space-y-6">
			{education
				.filter((entry) => !entry.hidden)
				.map(({ course, date, institute }) => (
					<li key={`${institute.name} ${course}`}>
						<School course={course} date={date} institute={institute} />
					</li>
				))}
		</ul>
	);
};

export { Education };
