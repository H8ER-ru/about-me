import { browser } from '$app/environment';

export type Theme = 'dark' | 'light';

const STORAGE_KEY = 'pf_theme';

function readTheme(): Theme {
	if (!browser) return 'dark';
	try {
		return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
	} catch {
		return 'dark';
	}
}

let theme = $state<Theme>(readTheme());

export function initTheme() {
	if (browser) {
		document.documentElement.dataset.theme = theme;
	}
}

export function toggleTheme() {
	theme = theme === 'dark' ? 'light' : 'dark';
	try {
		localStorage.setItem(STORAGE_KEY, theme);
	} catch {
		/* ignore */
	}
	if (browser) {
		document.documentElement.dataset.theme = theme;
	}
}

export function isDark() {
	return theme === 'dark';
}
