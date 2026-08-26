<script lang="ts">
	let { data, form } = $props();
	let completed = $state(data.completed);
	async function markDone() {
		const res = await fetch('?/complete', {
			method: 'POST',
			headers: { 'x-sveltekit-action': 'true', accept: 'application/json' },
			body: new URLSearchParams({ completed: 'true' })
		});
		if (res.ok) completed = true;
	}
</script>

<section class="section">
	<div class="container lesson-view">
		{#if data.course}
			<a class="back" href={`/courses/${data.course.id}`}>→ رجوع للكورس</a>
		{:else}
			<a class="back" href="/courses">→ رجوع للكورسات</a>
		{/if}
		<h1>{data.lesson.titleAr}</h1>

		<div class="player">
			{#if data.streamUid}
				<iframe
					src={`https://customer-${import.meta.env.VITE_STREAM_ACCOUNT ?? 'REPLACE'}.cloudflarestream.com/${data.streamUid}/iframe`}
					title={data.lesson.titleAr}
					allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
					allowfullscreen
				></iframe>
			{:else}
				<div class="no-video">الفيديو سيُتاح قريباً.</div>
			{/if}
		</div>

		<div class="complete-row">
			{#if completed}
				<span class="done">✓ تم إكمال الدرس</span>
			{:else}
				<button class="btn btn--primary" onclick={markDone}>تم إكمال الدرس</button>
			{/if}
		</div>
	</div>
</section>

<style>
	.section { padding: 56px 0; }
	.lesson-view { max-width: 920px; }
	.back { color: var(--color-muted); font-weight: 600; }
	.lesson-view h1 { font-size: 26px; margin: 14px 0 20px; }
	.player { aspect-ratio: 16/9; background: #000; border-radius: 16px; overflow: hidden; box-shadow: 0 18px 50px rgba(13, 27, 62, 0.16); }
	.player iframe { width: 100%; height: 100%; border: 0; }
	.no-video { display: grid; place-items: center; height: 100%; color: #fff; }
	.complete-row { margin-top: 18px; }
	.done { color: #1f9d6b; font-weight: 700; }
</style>
