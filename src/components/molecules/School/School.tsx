import { ICompany } from '@types';

import { formatMonth } from 'Utils/dates';

export interface SchoolProps {
	institute: ICompany;
	course: string;
	date: string;
}

const School = ({ institute, course, date }: SchoolProps) => {
	return (
		<article>
			<h3 className="font-bold">{course}</h3>
			<p className="text-muted">
				{institute.name}, {formatMonth(date)}
			</p>
		</article>
	);
};

export { School };
