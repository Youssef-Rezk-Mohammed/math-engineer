<script lang="ts">
	let { data } = $props();
	const egp = (n: number) => n.toLocaleString('ar-EG') + ' جنيهاً';
</script>

<section class="section">
	<div class="container">
		<a class="back" href="/grades">→ كل السنوات</a>
		<h1 class="grade-h1">{data.grade.labelAr}</h1>
		<div class="course-grid">
			{#each data.courses as c}
				<a class="card course-card" href={`/courses/${c.id}`}>
					{#if c.isFree}<span class="badge">مجاني</span>{/if}
					<h3>{c.titleAr}</h3>
					<p class="course-card__meta">{c.descriptionAr ?? ''}</p>
					<div class="course-card__price">
						{#if c.isFree}<span class="now">مجاني</span>
						{:else}<span class="now">{egp(c.priceEgp)}</span>{#if c.oldPriceEgp}<span class="was">{egp(c.oldPriceEgp)}</span>{/if}{/if}
					</div>
					<span class="btn btn--primary course-card__btn">الدخول للكورس</span>
				</a>
			{:else}
				<p>لا توجد كورسات في هذه السنة بعد.</p>
			{/each}
		</div>
	</div>
</section>

<style>
	.section { padding: 56px 0; }
	.back { color: var(--color-muted); font-weight: 600; }
	.grade-h1 { font-size: 30px; margin: 14px 0 26px; }
	.course-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 22px; }
	.course-card { padding: 22px; display: flex; flex-direction: column; gap: 10px; position: relative; }
	.badge { position: absolute; top: 16px; left: 16px; background: #1f9d6b; color: #fff; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
	.course-card h3 { font-size: 19px; margin: 4px 0 0; }
	.course-card__meta { color: var(--color-muted); font-size: 14px; }
	.course-card__price { display: flex; align-items: baseline; gap: 10px; margin-top: auto; }
	.course-card__price .now { font-size: 22px; font-weight: 800; color: var(--price-now); }
	.course-card__price .was { font-size: 14px; color: var(--color-muted); text-decoration: line-through; }
	.course-card__btn { width: 100%; margin-top: 8px; }
</style>
