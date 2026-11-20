import assert from 'node:assert/strict';
import test from 'node:test';
import { FRUITS, predict } from './fruit-forest.ts';

test('forest votes: red apple 2-1, orange and banana unanimous, green apple misclassified', () => {
	assert.deepEqual(
		FRUITS.map((fruit) => {
			const { votes, prediction } = predict(fruit.features);
			return [fruit.features[1], votes.join(''), prediction];
		}),
		[
			['red', '210', 'apple'],
			['orange', '030', 'orange'],
			['yellow', '003', 'banana'],
			['green', '120', 'orange']
		]
	);
});
