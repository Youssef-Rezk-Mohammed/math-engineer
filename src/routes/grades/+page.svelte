<script lang="ts">
	let { data } = $props();
</script>

<section class="section">
	<div class="container">
		<div class="section__head">
			<h2 class="section-title">السنوات الدراسية</h2>
			<p class="section__sub">اختر السنة الدراسية لعرض كورساتها</p>
		</div>
		<div class="year-grid">
			{#each data.grades as g}
				<a class="year-card" href={`/grades/${g.id}`}>
					<span class="year-card__num">{g.level}</span>
					<h3>{g.labelAr}</h3>
					<span class="year-card__cta">عرض الكورسات ←</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.section { padding: 64px 0; }
	.section__head { text-align: center; margin-bottom: 38px; }
	.year-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 22px; }
	.year-card { background: linear-gradient(160deg, var(--color-navy), var(--color-navy-2)); color: #eef3ff; border-radius: 18px; padding: 30px; display: flex; flex-direction: column; gap: 8px; box-shadow: 0 10px 30px rgba(13, 27, 62, 0.08); transition: transform 0.2s ease; }
	.year-card:hover { transform: translateY(-6px); }
	.year-card__num { font-size: 50px; font-weight: 900; color: var(--color-gold); font-family: var(--font-head); line-height: 1; }
	.year-card h3 { font-size: 22px; }
	.year-card__cta { margin-top: auto; color: var(--color-gold-soft); font-weight: 700; }
</style>
