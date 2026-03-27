<script lang="ts">
	import type { PageData } from './$types';

	export let data: PageData;

	type CalendarDay = PageData['contributionCalendar']['weeks'][number]['days'][number];

	let selectedDay: CalendarDay | null = null;

	const formatNumber = (value: number | null | undefined) => {
		if (typeof value !== 'number' || Number.isNaN(value)) return '0';
		return new Intl.NumberFormat('en-US').format(value);
	};

	const formatDate = (value: string) => {
		const date = new Date(`${value}T00:00:00.000Z`);
		return new Intl.DateTimeFormat('en-US', {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			timeZone: 'UTC'
		}).format(date);
	};

	const selectDay = (day: CalendarDay) => {
		if (day.isPlaceholder || !day.date) return;
		selectedDay = day;
	};

	$: interactiveDays = data.contributionCalendar.weeks
		.flatMap((week) => week.days)
		.filter((day) => !day.isPlaceholder && day.date);

	$: if (interactiveDays.length > 0) {
		const selectedStillExists =
			selectedDay && selectedDay.date
				? interactiveDays.some((day) => day.date === selectedDay?.date)
				: false;
		if (!selectedStillExists) {
			selectedDay = interactiveDays[interactiveDays.length - 1];
		}
	} else {
		selectedDay = null;
	}

	$: metrics = [
		{ label: 'Total Contributions', value: formatNumber(data.totalContributionsAllTime) },
		{ label: 'Stars', value: formatNumber(data.totalStars) },
		{ label: 'Followers', value: formatNumber(data.user?.followers) },
		{ label: 'Following', value: formatNumber(data.user?.following) },
		{ label: 'Repositories', value: formatNumber(data.user?.public_repos) }
	];

	$: calendarColumns = Math.max(data.contributionCalendar.weeks.length, 1);
	$: calendarTitle =
		data.contributionCalendar.description ??
		`${formatNumber(data.contributionSummary.totalContributions)} contributions`;
	$: selectedDayUrl =
		selectedDay && selectedDay.date
			? `${data.profileUrl}?tab=overview&from=${selectedDay.date}&to=${selectedDay.date}`
			: data.profileUrl;
</script>

<svelte:head>
	<title>GitHub Activity Lab - {data.username}</title>
	<meta
		name="description"
		content={`Interactive GitHub activity dashboard for ${data.username}.`}
	/>
</svelte:head>

<div class="mx-auto max-w-6xl px-7 sm:px-7 md:px-9 lg:px-10">
	<section class="py-8 sm:py-9">
		<div class="flex items-center justify-between gap-3">
			<h1 class="type-page-title text-black">GitHub Activity</h1>
			<a href={data.profileUrl} target="_blank" rel="noreferrer" class="gh-handle type-body-compact font-semibold">
				@{data.username}
			</a>
		</div>
		<p class="mt-3 max-w-3xl type-body-lg page-note">
			Activity summary with GitHub contribution calendar.
		</p>
	</section>

	<section class="metrics-strip">
		{#each metrics as item, index (`${item.label}-${index}`)}
			<div class="metric-item">
				<p class="metric-label type-meta">{item.label}</p>
				<p class="metric-value type-section-title">{item.value}</p>
			</div>
		{/each}
	</section>

	<section class="calendar-shell mt-6 rounded-[0.95rem] p-4 sm:p-5">
		<div class="calendar-layout">
			<div class="calendar-main min-w-0">
				<div class="calendar-head">
					<h2 class="calendar-title">{calendarTitle}</h2>
					<div class="legend legend-top">
						<span class="type-body-compact legend-label">Less</span>
						<span class="calendar-day level-0 legend-cell"></span>
						<span class="calendar-day level-1 legend-cell"></span>
						<span class="calendar-day level-2 legend-cell"></span>
						<span class="calendar-day level-3 legend-cell"></span>
						<span class="calendar-day level-4 legend-cell"></span>
						<span class="type-body-compact legend-label">More</span>
					</div>
				</div>

				{#if data.contributionCalendar.weeks.length === 0}
					<p class="mt-4 type-body-compact muted-note">Contribution calendar belum tersedia saat ini.</p>
				{:else}
					<div class="mt-4 overflow-x-auto pb-1">
						<div class="calendar-inner min-w-max">
							<div
								class="calendar-months"
								style={`grid-template-columns: 28px repeat(${calendarColumns}, var(--cell-size));`}
							>
								<span></span>
								{#each data.contributionCalendar.monthLabels as month (month.weekIndex)}
									<span class="type-meta month-label" style={`grid-column: ${month.weekIndex + 2};`}>
										{month.label}
									</span>
								{/each}
							</div>

							<div class="calendar-body">
								<div class="weekday-labels type-meta">
									<span></span>
									<span>Mon</span>
									<span></span>
									<span>Wed</span>
									<span></span>
									<span>Fri</span>
									<span></span>
								</div>

								<div class="calendar-weeks">
									{#each data.contributionCalendar.weeks as week, weekIndex (`${weekIndex}`)}
										<div class="calendar-week">
											{#each week.days as day, dayIndex (`${weekIndex}-${dayIndex}-${day.date ?? 'empty'}`)}
												{#if day.isPlaceholder || !day.date}
													<span class="calendar-day placeholder"></span>
												{:else}
													<button
														type="button"
														class={`calendar-day level-${day.level} ${selectedDay?.date === day.date ? 'active' : ''}`}
														on:click={() => selectDay(day)}
														aria-label={`${day.date}: ${day.count} contributions`}
														title={`${day.date}: ${day.count} contributions`}
													></button>
												{/if}
											{/each}
										</div>
									{/each}
								</div>
							</div>
						</div>
					</div>

					<div class="calendar-foot mt-4">
						<div class="legend">
							<span class="type-body-compact legend-label">Less</span>
							<span class="calendar-day level-0 legend-cell"></span>
							<span class="calendar-day level-1 legend-cell"></span>
							<span class="calendar-day level-2 legend-cell"></span>
							<span class="calendar-day level-3 legend-cell"></span>
							<span class="calendar-day level-4 legend-cell"></span>
							<span class="type-body-compact legend-label">More</span>
						</div>

						{#if selectedDay && selectedDay.date}
							<a href={selectedDayUrl} target="_blank" rel="noreferrer" class="selected-day type-body-compact font-semibold">
								{formatNumber(selectedDay.count)} contributions on {formatDate(selectedDay.date)}
							</a>
						{/if}
					</div>

					<p class="type-body-compact private-note mt-3">
						Private activity mengikuti pengaturan visibilitas kontribusi di profil GitHub.
					</p>
				{/if}
			</div>

			{#if data.contributionCalendar.yearOptions.length > 0}
				<nav class="year-stack" aria-label="Contribution years">
					{#each data.contributionCalendar.yearOptions as option (option.year)}
						<a
							href={`?year=${option.year}`}
							class={`year-link type-body-compact ${option.selected ? 'active' : ''}`}
						>
							{option.year}
						</a>
					{/each}
				</nav>
			{/if}
		</div>
	</section>

	{#if data.warnings.length > 0}
		<section class="pb-10 sm:pb-12 mt-5">
			<div class="warning-box rounded-[0.9rem] px-4 py-3">
				{#each data.warnings as warning (warning)}
					<p class="type-body-compact">{warning}</p>
				{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	.gh-handle {
		color: rgb(var(--text-rgb) / 0.62);
		text-decoration: none;
		transition: color 140ms ease;
	}

	.gh-handle:hover {
		color: rgb(var(--accent-rgb) / 0.95);
	}

	.page-note {
		color: rgb(var(--text-rgb) / 0.62);
	}

	.metrics-strip {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		border-top: 1px solid rgb(var(--text-rgb) / 0.13);
		border-left: 1px solid rgb(var(--text-rgb) / 0.13);
	}

	.metric-item {
		padding: 0.9rem 0.95rem;
		border-right: 1px solid rgb(var(--text-rgb) / 0.13);
		border-bottom: 1px solid rgb(var(--text-rgb) / 0.13);
	}

	.metric-label {
		margin: 0;
		color: rgb(var(--text-rgb) / 0.58);
	}

	.metric-value {
		margin-top: 0.4rem;
		color: rgb(var(--text-rgb) / 0.92);
		font-size: 1.3rem;
		line-height: 1.2;
		letter-spacing: -0.02em;
	}

	.calendar-shell {
		border: 1px solid rgb(var(--text-rgb) / 0.13);
		background: rgb(var(--surface-rgb) / 0.72);
	}

	.calendar-layout {
		display: grid;
		gap: 1rem;
		grid-template-columns: minmax(0, 1fr);
	}

	.calendar-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.8rem;
	}

	.calendar-title {
		font-family:
			'Manrope',
			ui-sans-serif,
			system-ui,
			-apple-system,
			BlinkMacSystemFont,
			'Segoe UI',
			sans-serif;
		font-size: clamp(1.07rem, 2vw, 1.34rem);
		font-weight: 730;
		letter-spacing: -0.018em;
		color: rgb(var(--text-rgb) / 0.92);
	}

	.muted-note {
		color: rgb(var(--text-rgb) / 0.56);
	}

	.calendar-inner {
		--cell-size: 11px;
		--cell-gap: 3px;
	}

	.calendar-months {
		display: grid;
		column-gap: var(--cell-gap);
		margin-bottom: 0.48rem;
		min-height: 1rem;
	}

	.month-label {
		white-space: nowrap;
		color: rgb(var(--text-rgb) / 0.56);
	}

	.calendar-body {
		display: flex;
		gap: 0.55rem;
	}

	.weekday-labels {
		display: grid;
		grid-template-rows: repeat(7, var(--cell-size));
		gap: var(--cell-gap);
		min-width: 28px;
		align-items: center;
		color: rgb(var(--text-rgb) / 0.54);
	}

	.calendar-weeks {
		display: flex;
		gap: var(--cell-gap);
	}

	.calendar-week {
		display: grid;
		grid-template-rows: repeat(7, var(--cell-size));
		gap: var(--cell-gap);
	}

	.calendar-day {
		display: inline-block;
		width: var(--cell-size);
		height: var(--cell-size);
		border-radius: 2px;
		padding: 0;
		border: 0;
		background-color: #ebedf0;
	}

	button.calendar-day {
		cursor: pointer;
	}

	button.calendar-day:hover {
		outline: 1px solid #0969da;
		outline-offset: 1px;
	}

	.calendar-day.active {
		outline: 1px solid rgb(var(--text-rgb) / 0.9);
		outline-offset: 1px;
	}

	.calendar-day.placeholder {
		background-color: transparent;
	}

	.calendar-day.level-0 {
		background-color: #ebedf0;
	}

	.calendar-day.level-1 {
		background-color: #9be9a8;
	}

	.calendar-day.level-2 {
		background-color: #40c463;
	}

	.calendar-day.level-3 {
		background-color: #30a14e;
	}

	.calendar-day.level-4 {
		background-color: #216e39;
	}

	.calendar-foot {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.7rem;
	}

	.legend {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}

	.legend-top {
		display: inline-flex;
	}

	.legend-label {
		color: rgb(var(--text-rgb) / 0.56);
	}

	.legend-cell {
		border-radius: 2px;
	}

	.selected-day {
		color: #0969da;
		text-decoration: none;
	}

	.selected-day:hover {
		text-decoration: underline;
	}

	.private-note {
		color: rgb(var(--text-rgb) / 0.55);
	}

	.year-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.year-link {
		color: rgb(var(--text-rgb) / 0.62);
		text-decoration: none;
		padding: 0.45rem 0.78rem;
		border-radius: 0.55rem;
		border: 1px solid rgb(var(--text-rgb) / 0.13);
		background: transparent;
	}

	.year-link:hover {
		color: #0969da;
		border-color: #0969da;
	}

	.year-link.active {
		background: #0969da;
		border-color: #0969da;
		color: #fff;
	}

	.warning-box {
		border: 1px solid rgb(241 127 17 / 0.28);
		background: rgb(255 248 240 / 0.76);
		color: #7a4a11;
	}

	:global(:root.dark) .warning-box {
		border-color: rgb(251 146 60 / 0.36);
		background: rgb(73 40 9 / 0.44);
		color: #ffd6a2;
	}

	@media (min-width: 768px) {
		.metrics-strip {
			grid-template-columns: repeat(5, minmax(0, 1fr));
		}
	}

	@media (min-width: 1024px) {
		.calendar-layout {
			grid-template-columns: minmax(0, 1fr) 140px;
			align-items: start;
		}

		.year-stack {
			flex-direction: column;
		}

		.year-link {
			text-align: left;
		}
	}
</style>
