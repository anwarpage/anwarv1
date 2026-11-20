export type FruitKind = 'apple' | 'orange' | 'banana';
export type Feature = 'round' | 'red' | 'green' | 'orange' | 'yellow' | 'long';

// features: [shape, color]. The green apple is outside what the trees learned, so the forest gets it wrong.
export const FRUITS: readonly { kind: FruitKind; features: readonly [Feature, Feature] }[] = [
	{ kind: 'apple', features: ['round', 'red'] },
	{ kind: 'orange', features: ['round', 'orange'] },
	{ kind: 'banana', features: ['long', 'yellow'] },
	{ kind: 'apple', features: ['round', 'green'] }
];

// Depth-2 trees: root question, two child questions (yes = left), four leaves.
// Tree 3 is deliberately weak on apples, so the vote shows why a forest beats one tree.
export const TREES = [
	{ root: 'round', mids: ['red', 'yellow'], leaves: ['apple', 'orange', 'banana', 'apple'] },
	{ root: 'yellow', mids: ['long', 'orange'], leaves: ['banana', 'orange', 'orange', 'apple'] },
	{ root: 'orange', mids: ['round', 'long'], leaves: ['orange', 'banana', 'banana', 'orange'] }
] as const satisfies readonly {
	root: Feature;
	mids: readonly [Feature, Feature];
	leaves: readonly [FruitKind, FruitKind, FruitKind, FruitKind];
}[];

export const VOTE_ROWS: readonly FruitKind[] = ['apple', 'orange', 'banana'];

export function predict(features: readonly Feature[]) {
	const paths = TREES.map((tree) => {
		const branch = features.includes(tree.root) ? 0 : 1;
		const leaf = branch * 2 + (features.includes(tree.mids[branch]) ? 0 : 1);
		return { branch, leaf, guess: tree.leaves[leaf] as FruitKind };
	});
	const votes = VOTE_ROWS.map((kind) => paths.filter((path) => path.guess === kind).length);
	return { paths, votes, prediction: VOTE_ROWS[votes.indexOf(Math.max(...votes))] };
}
