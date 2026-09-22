import 'server-only';

import fs from 'node:fs';
import path from 'node:path';

let cachedVersion: string | null = null;

/**
 * Reads the site version from package.json so the footer never drifts
 * from the published release. Memoized — read once per server process.
 */
export function getSiteVersion(): string {
	if (cachedVersion !== null) return cachedVersion;

	try {
		const packagePath = path.join(process.cwd(), 'package.json');
		const parsed = JSON.parse(fs.readFileSync(packagePath, 'utf8')) as { version?: unknown };
		cachedVersion = typeof parsed.version === 'string' ? parsed.version : '1.0.0';
	} catch {
		cachedVersion = '1.0.0';
	}

	return cachedVersion;
}
