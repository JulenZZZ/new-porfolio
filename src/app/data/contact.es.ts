import { Contact } from '../models/contact';
import { contactEn } from './contact.en';

/** Contact (Spanish). Shared with EN; localized strings live in
 *  the `LocalText` objects. */
export const contactEs: Contact = {
  ...contactEn,
  socials: contactEn.socials.map((social) => ({ ...social })),
  availability: { ...contactEn.availability },
};
