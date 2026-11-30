import { panels } from '#lib/config.js';
import { reports } from '#lib/reports.server.js';

export const load = async ({ fetch }) => ({ ...panels.security, reports: await reports(fetch) });
