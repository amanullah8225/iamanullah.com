import { IImage, IRawCompany } from '@types';

export interface ICaseStudyCover {
	src: string;
	width: number;
	height: number;
	/**
	 * project: a screenshot of the delivered work.
	 * live-site: the client's site as it looks today, which may postdate the work.
	 * placeholder: a stand-in until a real screenshot is added.
	 */
	kind: 'project' | 'live-site' | 'placeholder';
	caption?: string;
}

export interface ICaseStudy {
	id: string;
	slug: string;
	seoDescription: string;
	title: string;
	projectUrl?: string;
	client: {
		name: string;
		logo?: string;
	};
	content: string;
	technologies: string[];
	/** One sentence on what the project achieved, shown on project cards. */
	outcome: string;
	/** When the work happened, if known (e.g. "2018 to 2024"). */
	period?: string;
	/** Shown on the home page's selected work. */
	featured?: boolean;
	cover: ICaseStudyCover;
	/** Extra screenshots shown under the write-up. */
	gallery?: string[];
	/** Excludes this project from the resume's "Selected Projects" section. It still appears on the case studies page. */
	hidden?: boolean;
}

export interface IRawCaseStudy {
	id: string;
	title: string;
	slug: string;
	seoDescription: string;
	projectUrl?: string;
	client: IRawCompany;
	content: {
		raw: string;
	};
	technologies: Array<{ skill: string }>;
	primaryImage: IImage;
	secondaryImages: IImage[];
}
