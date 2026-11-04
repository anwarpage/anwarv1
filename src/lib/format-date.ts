import type { Locale } from '@/content/site';

const FORMATTERS: Record<Locale, Intl.DateTimeFormat> = {
	en: new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }),
	id: new Intl.DateTimeFormat('id-ID', { month: 'short', year: 'numeric' })
};

export function formatResumeMonth(value: string, locale: Locale = 'en'): string {
	const match = value.match(/^(\d{4})-(\d{2})$/);
	if (!match) return value;

	const year = Number(match[1]);
	const month = Number(match[2]);
	if (month < 1 || month > 12) return value;

	return FORMATTERS[locale].format(new Date(year, month - 1, 1));
}

export function formatResumePeriod(start: string, end?: string, locale: Locale = 'en'): string {
	const startLabel = formatResumeMonth(start, locale);
	const endLabel = end ? formatResumeMonth(end, locale) : locale === 'id' ? 'Sekarang' : 'Present';
	return `${startLabel} - ${endLabel}`;
}
