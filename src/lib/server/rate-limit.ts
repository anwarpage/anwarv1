import { env } from '$env/dynamic/private';

type RateLimitStore = 'kv' | 'memory';

export type ConsumeRateLimitOptions = {
	namespace: string;
	identifier: string;
	limit: number;
	windowMs: number;
};

export type RateLimitResult = {
	allowed: boolean;
	retryAfterSeconds: number;
	remaining: number;
	limit: number;
	resetAt: number;
	store: RateLimitStore;
};

const MEMORY_STORE_CLEANUP_THRESHOLD = 1_024;
const MEMORY_STORE = new Map<string, { count: number; resetAt: number }>();
const KV_TIMEOUT_MS = 3_000;

function toSafeRedisToken(value: string) {
	return value.replace(/[^a-zA-Z0-9:_-]/g, '_');
}

function buildRateLimitKey(namespace: string, identifier: string, windowBucket: number) {
	return `rl:${toSafeRedisToken(namespace)}:${toSafeRedisToken(identifier)}:${windowBucket}`;
}

function cleanupExpiredMemoryWindows(now: number) {
	if (MEMORY_STORE.size < MEMORY_STORE_CLEANUP_THRESHOLD) return;

	for (const [key, state] of MEMORY_STORE.entries()) {
		if (state.resetAt <= now) {
			MEMORY_STORE.delete(key);
		}
	}
}

function consumeMemoryRateLimit(options: ConsumeRateLimitOptions): RateLimitResult {
	const now = Date.now();
	const windowBucket = Math.floor(now / options.windowMs);
	const resetAt = (windowBucket + 1) * options.windowMs;
	const key = buildRateLimitKey(options.namespace, options.identifier, windowBucket);
	cleanupExpiredMemoryWindows(now);

	const current = MEMORY_STORE.get(key);
	const nextCount = current ? current.count + 1 : 1;
	MEMORY_STORE.set(key, { count: nextCount, resetAt });

	const allowed = nextCount <= options.limit;
	const retryAfterSeconds = allowed ? 0 : Math.max(1, Math.ceil((resetAt - now) / 1_000));

	return {
		allowed,
		retryAfterSeconds,
		remaining: Math.max(options.limit - nextCount, 0),
		limit: options.limit,
		resetAt,
		store: 'memory'
	};
}

async function consumeKvRateLimit(
	options: ConsumeRateLimitOptions
): Promise<RateLimitResult | null> {
	const kvRestApiUrl = env.KV_REST_API_URL?.trim();
	const kvRestApiToken = env.KV_REST_API_TOKEN?.trim();

	if (!kvRestApiUrl || !kvRestApiToken) {
		return null;
	}

	const now = Date.now();
	const windowBucket = Math.floor(now / options.windowMs);
	const resetAt = (windowBucket + 1) * options.windowMs;
	const key = buildRateLimitKey(options.namespace, options.identifier, windowBucket);
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), KV_TIMEOUT_MS);

	try {
		const response = await fetch(`${kvRestApiUrl}/pipeline`, {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${kvRestApiToken}`,
				'Content-Type': 'application/json'
			},
			body: JSON.stringify([
				['INCR', key],
				['PEXPIRE', key, options.windowMs + 1_000]
			]),
			signal: controller.signal
		});

		if (!response.ok) {
			throw new Error(`KV REST pipeline failed with status ${response.status}`);
		}

		const payload = (await response.json()) as unknown;
		const firstCommand = Array.isArray(payload) ? payload[0] : null;
		const rawCount =
			firstCommand && typeof firstCommand === 'object' && 'result' in firstCommand
				? (firstCommand as { result?: unknown }).result
				: null;
		const parsedCount = typeof rawCount === 'number' ? rawCount : Number(rawCount);

		if (!Number.isFinite(parsedCount) || parsedCount < 1) {
			throw new Error('KV REST returned invalid counter value.');
		}

		const allowed = parsedCount <= options.limit;
		const retryAfterSeconds = allowed ? 0 : Math.max(1, Math.ceil((resetAt - now) / 1_000));

		return {
			allowed,
			retryAfterSeconds,
			remaining: Math.max(options.limit - parsedCount, 0),
			limit: options.limit,
			resetAt,
			store: 'kv'
		};
	} catch (error) {
		console.error('KV rate-limit failed. Falling back to in-memory store.', error);
		return null;
	} finally {
		clearTimeout(timeout);
	}
}

export async function consumeRateLimit(options: ConsumeRateLimitOptions): Promise<RateLimitResult> {
	const kvResult = await consumeKvRateLimit(options);
	if (kvResult) return kvResult;
	return consumeMemoryRateLimit(options);
}
