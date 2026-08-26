// Password hashing + JWT session helpers (Web Crypto — runs on Cloudflare Workers).
const enc = new TextEncoder();

export async function hashPassword(password: string): Promise<string> {
	const data = enc.encode(password);
	const digest = await crypto.subtle.digest('SHA-256', data);
	return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
	return (await hashPassword(password)) === hash;
}

// --- Minimal JWT (HS256) without external deps ---
async function importKey(secret: string) {
	return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, [
		'sign',
		'verify'
	]);
}

function base64url(bytes: ArrayBuffer | Uint8Array): string {
	const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
	let str = '';
	arr.forEach((b) => (str += String.fromCharCode(b)));
	return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64urlDecode(str: string): Uint8Array {
	const b64 = str.replace(/-/g, '+').replace(/_/g, '/');
	const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
	const bin = atob(b64 + pad);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}

export async function signToken(
	payload: Record<string, unknown>,
	secret: string,
	expSeconds = 60 * 60 * 24 * 30
): Promise<string> {
	const header = { alg: 'HS256', typ: 'JWT' };
	const now = Math.floor(Date.now() / 1000);
	const body = { ...payload, iat: now, exp: now + expSeconds };
	const headerB64 = base64url(enc.encode(JSON.stringify(header)));
	const payloadB64 = base64url(enc.encode(JSON.stringify(body)));
	const signingInput = `${headerB64}.${payloadB64}`;
	const key = await importKey(secret);
	const sig = await crypto.subtle.sign('HMAC', key, enc.encode(signingInput));
	return `${signingInput}.${base64url(sig)}`;
}

export async function verifyToken(
	token: string,
	secret: string
): Promise<Record<string, unknown> | null> {
	try {
		const [headerB64, payloadB64, sigB64] = token.split('.');
		const key = await importKey(secret);
		const valid = await crypto.subtle.verify(
			'HMAC',
			key,
			new Uint8Array(base64urlDecode(sigB64)) as BufferSource,
			enc.encode(`${headerB64}.${payloadB64}`)
		);
		if (!valid) return null;
		const payload = JSON.parse(new TextDecoder().decode(base64urlDecode(payloadB64)));
		if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return null;
		return payload;
	} catch {
		return null;
	}
}
