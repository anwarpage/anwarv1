export type MediumArticle = {
	title: string;
	description: string;
	imageUrl: string;
	mediumUrl: string;
	category: string;
};

// Keep the catalog in display order. An article appears once its direct URL is supplied.
const catalog: (Omit<MediumArticle, 'mediumUrl'> & { mediumUrl: string | null })[] = [
	{
		title: 'The Cheapest Cloud Wasn’t the Most Efficient',
		description:
			'A closer look at how infrastructure costs and user scale change the comparison between on-premises, hybrid cloud, and public cloud at three universities in Banjarmasin.',
		imageUrl: '/blog/banner/cloudpremise.avif',
		mediumUrl:
			'https://medium.com/@mkaspulanwar/the-cheapest-cloud-wasnt-the-most-efficient-9b1abc7b9726',
		category: 'Cloud Computing'
	},
	{
		title:
			'2,877 Rupiah Photos, 7 Denominations, One Question: Can AI Help the Visually Impaired?',
		description:
			'We photographed and annotated 2,877 images of Indonesian Rupiah ourselves, then trained YOLOv8 to recognize seven denominations under normal light, low light, and blur. Here’s what worked — and what didn’t.',
		imageUrl: '/blog/banner/computer_vision.avif',
		mediumUrl: 'https://medium.com/@mkaspulanwar/2-877-rupiah-photos-7-denominations-one-question-can-ai-help-the-visually-impaired-c4dcecbd3a83',
		category: 'Machine Learning'
	}
];

export const mediumArticles: MediumArticle[] = catalog.filter(
	(article): article is MediumArticle => article.mediumUrl !== null
);
