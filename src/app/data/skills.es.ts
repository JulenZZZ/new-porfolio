import { Skill } from '../models/skill';
import { skillsEn } from './skills.en';

/** Skills (Spanish). Shared with EN; localized strings live in
 *  the `LocalText` objects. */
export const skillsEs: Skill[] = skillsEn.map((skill) => ({ ...skill }));
