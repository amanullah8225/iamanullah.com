import { ICaseStudy, IJob } from '@types';

import data from './aman_ullah_resume_data';

/**
 * Typed views over the resume data file, which isn't typed as IJob[] (it
 * carries extra keys and a looser company shape). Components only read the
 * fields that are present.
 */
export const jobs = data.work as unknown as IJob[];
export const projects: ICaseStudy[] = data.projects;
export const featuredProjects = projects.filter((project) => project.featured);
export const currentJob = jobs.find((job) => !job.endDate);

export const getProject = (slug: string) =>
	projects.find((project) => project.slug === slug);
