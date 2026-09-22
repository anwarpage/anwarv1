const RESUME_PERIOD_FORMATTER = new Intl.DateTimeFormat('en-US', {
	month: 'short',
	year: 'numeric'
});

export function formatResumeMonth(value: string): string {
	const match = value.match(/^(\d{4})-(\d{2})$/);
	if (!match) return value;

	const year = Number(match[1]);
	const month = Number(match[2]);
	if (month < 1 || month > 12) return value;

	return RESUME_PERIOD_FORMATTER.format(new Date(year, month - 1, 1));
}

export function formatResumePeriod(start: string, end?: string): string {
	const startLabel = formatResumeMonth(start);
	const endLabel = end ? formatResumeMonth(end) : 'Present';
	return `${startLabel} - ${endLabel}`;
}
