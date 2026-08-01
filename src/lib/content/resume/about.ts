export const profileData = {
	name: 'M. Kaspul Anwar',
	role: 'Machine Learning & Data Enthusiast',
	photo: '/documents/profile-closeup.jpg',
	basedIn: 'Indonesia',
	currently: 'Final-Year Information Technology Student',
	languages: 'Indonesian (Native), English (Professional)'
} as const;

export const shortDescription = `Passionate about Machine Learning, Data, and Artificial Intelligence, with a focus on building intelligent systems and data-driven applications. I enjoy developing machine learning models, analyzing data, and creating practical software solutions that solve real-world problems. Continuously learning, building, and exploring new technologies to transform data into meaningful impact.`;

export const expertiseAreas = [
	{
		icon: 'brain',
		title: 'Machine Learning',
		description:
			'Building and deploying predictive models — from classical algorithms to deep learning — with a focus on real-world data, experimentation, and production systems.'
	},
	{
		icon: 'bot',
		title: 'AI Agents',
		description:
			'Designing autonomous agent workflows using tool-calling, memory, and reasoning patterns to solve complex, multi-step tasks reliably.'
	},
	{
		icon: 'sparkles',
		title: 'LLM & Generative AI',
		description:
			'Working with large language models for text generation, retrieval-augmented generation, and fine-tuning domain-specific applications.'
	},
	{
		icon: 'server',
		title: 'Backend Development',
		description:
			'Building scalable APIs and data pipelines with FastAPI, PostgreSQL, and cloud infrastructure to serve ML models in production.'
	}
] as const;
