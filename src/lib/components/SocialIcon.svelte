<script lang="ts">
	// Inline brand glyphs (Lucide dropped brand logos). Keep recognizable.
	interface Props {
		network: 'facebook' | 'youtube' | 'whatsapp';
		size?: number;
	}
	let { network, size = 18 }: Props = $props();

	const paths: Record<string, string> = {
		facebook:
			'M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9.5c0-.3.2-.5.5-.5z',
		youtube:
			'M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.4 12 31 31 0 0 0 23 7.5zM9.8 15.3V8.7l5.7 3.3z',
		whatsapp:
			'M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9.9-2.2.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .7.6.2.6.8 2.1.9 2.3.1.2.1.4 0 .6-.1.2-.1.3-.3.5l-.4.5c-.2.2-.3.3-.2.6.1.2.6 1 1.3 1.6.9.8 1.6 1 1.9 1.2.2.1.4.1.6-.1.2-.2.8-.9.9-1.2.1-.3.1-.5 0-.7-.1-.2-.5-.4-.7-.5z'
	};
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="currentColor"
	aria-hidden="true"
	focusable="false"
>
	<path d={paths[network]} />
</svg>
