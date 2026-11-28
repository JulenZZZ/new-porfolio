import { Injectable } from '@angular/core';
import type { DataProvider } from './data-provider';
import type { Lang } from '../models/lang';
import type { Profile } from '../models/profile';
import type { Skill } from '../models/skill';
import type { Project } from '../models/project';
import type { Navigation } from '../models/navigation';
import type { Contact } from '../models/contact';
import type { SiteMeta } from '../models/seo';
import { profilePl } from '../data/profile.pl';
import { profileEn } from '../data/profile.en';
import { profileEs } from '../data/profile.es';
import { skillsPl } from '../data/skills.pl';
import { skillsEn } from '../data/skills.en';
import { skillsEs } from '../data/skills.es';
import { projectsPl } from '../data/projects.pl';
import { projectsEn } from '../data/projects.en';
import { projectsEs } from '../data/projects.es';
import { navigationPl } from '../data/navigation.pl';
import { navigationEn } from '../data/navigation.en';
import { navigationEs } from '../data/navigation.es';
import { contactPl } from '../data/contact.pl';
import { contactEn } from '../data/contact.en';
import { contactEs } from '../data/contact.es';
import { metaPl } from '../data/meta.pl';
import { metaEn } from '../data/meta.en';
import { metaEs } from '../data/meta.es';
import type { UiCopy } from '../models/ui-copy';
import { uiCopyPl } from '../data/ui-copy.pl';
import { uiCopyEn } from '../data/ui-copy.en';
import { uiCopyEs } from '../data/ui-copy.es';

/**
 * v1 `DataProvider`: serves the typed static data sets in `src/app/data/`.
 * This is the ONLY module allowed to import from `data/`.
 * Uses no `HttpClient` and performs no I/O.
 */
@Injectable({ providedIn: 'root' })
export class StaticDataProvider implements DataProvider {
  getProfile(lang: Lang): Profile {
    return { pl: profilePl, en: profileEn, es: profileEs }[lang];
  }

  getSkills(lang: Lang): Skill[] {
    return { pl: skillsPl, en: skillsEn, es: skillsEs }[lang];
  }

  getProjects(lang: Lang): Project[] {
    return { pl: projectsPl, en: projectsEn, es: projectsEs }[lang];
  }

  getProjectBySlug(lang: Lang, slug: string): Project | undefined {
    return this.getProjects(lang).find((project) => project.slug === slug);
  }

  getNavigation(lang: Lang): Navigation {
    return { pl: navigationPl, en: navigationEn, es: navigationEs }[lang];
  }

  getContact(lang: Lang): Contact {
    return { pl: contactPl, en: contactEn, es: contactEs }[lang];
  }

  getSiteMeta(lang: Lang): SiteMeta {
    return { pl: metaPl, en: metaEn, es: metaEs }[lang];
  }

  getUiCopy(lang: Lang): UiCopy {
    return { pl: uiCopyPl, en: uiCopyEn, es: uiCopyEs }[lang];
  }
}
