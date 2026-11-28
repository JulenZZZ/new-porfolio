import { Profile } from '../models/profile';
import { profileEn } from './profile.en';

/** Owner profile (Spanish). Localized fields come from the shared
 *  `LocalText` objects; only the location is language-specific. */
export const profileEs: Profile = {
  ...profileEn,
  location: 'Cracovia, Polonia',
};
