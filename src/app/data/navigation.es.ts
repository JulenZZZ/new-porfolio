import { Navigation } from '../models/navigation';
import { navigationEn } from './navigation.en';

/** Navigation (Spanish). Shared with EN; localized strings live in
 *  the `LocalText` objects. */
export const navigationEs: Navigation = {
  items: navigationEn.items.map((item) => ({
    ...item,
    label: { ...item.label },
    path: { ...item.path },
  })),
};
