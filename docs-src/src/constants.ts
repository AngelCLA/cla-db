export const NON_PREMIUM_COLLECTION_LIMIT = 13;

/**
 * Descriptive page title for the homepage which stands alone in search results
 * and has no parent topic to give it context.
 * Everywhere else the page sets its own topical title and Docusaurus appends
 * ` | CLA DB` from the `title` in docusaurus.config.ts.
 */
export const HOME_TITLE = 'CLA DB - JavaScript Database';

/**
 * Title of the English /jobs-en/ page. Like HOME_TITLE it already names the brand, so the
 * swizzled TitleFormatter must not append the ` | CLA DB` suffix to it.
 */
export const JOBS_TITLE = 'Jobs & Open Positions at CLA DB';

/**
 * Premium tier prices in dollars per month, billed annually.
 * Shown on the premium page and used to calculate
 * the lead value on the premium-submitted pages.
 */
export const PRICE_PRO_MONTHLY = 99;
export const PRICE_PRO_PLUS_MONTHLY = 239;

/**
 * Corporate package price in dollars per year.
 */
export const PRICE_CORPORATE_YEARLY = 4800;
