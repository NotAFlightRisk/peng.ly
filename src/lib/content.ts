import type { pages } from '#lib/config.js';

// merged is when it went in, if it's a PR an' we know
export type Contribution = { repo: string; threads: { number: number; title: string; merged?: string }[] };

// the ones worth showing on the front page, as owner/repo#pr. GitHub gives us the titles
export const contributions = [
	'smartcorelib/smartcore#476',
	'sveltejs/devalue#189',
	'redis/rueidis#1026',
	'redis/rueidis#1025',
	'gotify/server#1046',
	'rust-lang/rust-forge#1110',
	'wazero/wazero#2540',
	'wazero/wazero#2537',
	'wazero/wazero#2553',
	'nvm-sh/nvm#3986',
	'predis/predis#1731',
	'ebitengine/purego#500',
	'Automattic/mongoose#16600',
	'JanDeDobbeleer/oh-my-posh#7812'
];

export type Report = { ghsa: string; cve: string | null; published: string; title: string; repo: string; url: string };

export type Screenshot = { src: string; srcset: string; alt: string; width: number; height: number };

export type Project = {
	name: string;
	title: string;
	description: string;
	repo: string;
	site?: string;
	portfolio: string;
	logo: string;
	screenshot?: Screenshot;
	featured: boolean;
	topics: string[];
	created: string;
	stats: { stars: number; language?: string; licence?: string; updated: string };
};

export type Post = {
	title: string;
	description: string;
	url: string;
	date: string;
	tags: string[];
	readingMinutes: number;
	image?: string;
};

// one dot on the timeline, wiv a link for each fing that 'appened
export type Moment = {
	kind: keyof typeof pages.timeline.kinds;
	date: string;
	links: { title: string; href: string }[];
	repo?: string;
};
