export const projectsPageCopy = {
	seoDescription:
		'Selected projects by M. Kaspul Anwar across Machine Learning, AI, data, and modern Software Engineering.',
	label: 'Projects',
	headingLead: 'Built with curiosity.',
	headingEmphasis: 'Made to be useful.',
	intro:
		"A collection of applications, experiments, and lessons learned along the way. From working with data to putting ideas into people's hands."
} as const;

export const projectsPageCopyByLocale = {
	en: projectsPageCopy,
	id: {
		...projectsPageCopy,
		label: 'Proyek',
		headingLead: 'Berawal dari rasa ingin tahu.',
		headingEmphasis: 'Dibangun agar bermanfaat.',
		intro:
			'Kumpulan aplikasi, eksperimen, dan pembelajaran teknis. Mulai dari mengolah data hingga menghadirkan solusi yang siap digunakan.'
	}
} as const;

export const projectsBrowserCopy = {
	allWorkLabel: 'All work',
	allTypesLabel: 'All project types',
	searchPlaceholder: 'Search projects, tools, or ideas…',
	searchAria: 'Search projects',
	typeAria: 'Filter by project type',
	categoryAria: 'Filter by category',
	exploreCta: 'Explore project',
	ofWord: 'of',
	resultsNoun: 'projects',
	emptyDuckNote: '404 results. Even the dino checked.',
	emptyHint: 'Try a different keyword or clear your filters.',
	resetLabel: 'Reset filters'
} as const;

export const projectsBrowserCopyByLocale = {
	en: projectsBrowserCopy,
	id: {
		allWorkLabel: 'Semua karya',
		allTypesLabel: 'Semua tipe proyek',
		searchPlaceholder: 'Cari proyek, tech stack, atau topik…',
		searchAria: 'Cari proyek',
		typeAria: 'Filter berdasarkan tipe proyek',
		categoryAria: 'Filter berdasarkan kategori',
		exploreCta: 'Lihat detail proyek',
		ofWord: 'dari',
		resultsNoun: 'proyek',
		emptyDuckNote: '404 hasil. Dino pun sudah ikut mencari.',
		emptyHint: 'Coba kata kunci lain atau atur ulang filter pencarian.',
		resetLabel: 'Reset filter'
	}
} as const;

export const projectDetailCopy = {
	backLabel: 'Back to projects',
	descriptionHeading: 'Description',
	institutionHeading: 'Affiliated Institution',
	linksHeading: 'Links',
	viewProjectLabel: 'View Project',
	viewGithubLabel: 'View GitHub',
	teamHeading: 'Contributors',
	noGithubLabel: 'No GitHub profile available',
	techStackHeading: 'Tech Stack',
	tagsHeading: 'Indexed Topics',
	publishKey: 'Publish:',
	categoryKey: 'Category:',
	typeKey: 'Type:'
} as const;

export const projectDetailCopyByLocale = {
	en: projectDetailCopy,
	id: {
		backLabel: 'Kembali ke proyek',
		descriptionHeading: 'Ringkasan',
		institutionHeading: 'Instansi Terkait',
		linksHeading: 'Tautan',
		viewProjectLabel: 'Buka Proyek',
		viewGithubLabel: 'Lihat GitHub',
		teamHeading: 'Kontributor',
		noGithubLabel: 'Belum memiliki profil GitHub',
		techStackHeading: 'Tech Stack',
		tagsHeading: 'Topik Terindeks',
		publishKey: 'Rilis:',
		categoryKey: 'Kategori:',
		typeKey: 'Tipe:'
	}
} as const;
