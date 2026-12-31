import * as about from './about';
import * as contact from './contact';
import * as home from './home';
import { industries } from './industries';
import { industryDetails } from './industry-details';
import * as process from './process';
import { serviceDetails } from './service-details';
import { services } from './services';
import { ui } from './ui';
import { websiteKinds } from './websites';

export const en = { ui, about, contact, home, industries, industryDetails, process, serviceDetails, services, websiteKinds };

/** The Arabic texts must have the same parts as the English ones. */
export type Texts = typeof en;
