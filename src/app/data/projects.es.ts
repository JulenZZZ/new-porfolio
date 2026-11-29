import { Project } from '../models/project';
import { projectsEn } from './projects.en';

/** Projects (Spanish). Shared with EN; localized strings live in
 *  the `LocalText` objects. */
export const projectsEs: Project[] = projectsEn.map((project) => ({
  ...project,
  tagline: { ...project.tagline },
  description: { ...project.description },
  role: { ...project.role },
  thumbnailAlt: { ...project.thumbnailAlt },
  tech: [...project.tech],
  features: project.features.map((item) => ({ ...item })),
  engineering: project.engineering.map((item) => ({ ...item })),
  images: project.images.map((image) => ({ ...image, alt: { ...image.alt } })),
  links: { ...project.links },
}));
