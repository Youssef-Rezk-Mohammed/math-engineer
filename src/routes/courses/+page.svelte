<script lang="ts">
	let { data } = $props();
	const egp = (n: number) => n.toLocaleString('ar-EG') + ' جنيهاً';
</script>

<section class="section">
	<div class="container">
		<div class="section__head">
			<h2 class="section-title">كل الكورسات</h2>
			<p class="section__sub">كل كورسات المهندس في الرياضيات</p>
		</div>

		{#if data.q}
			<p class="search-note">نتائج البحث عن: <strong>{data.q}</strong> — {data.courses.length} كورس</p>
		{/if}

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
				<p>لا توجد كورسات مطابقة.</p>
			{/each}
		</div>
	</div>
</section>

<style>
	.section { padding: 64px 0; }
	.section__head { text-align: center; margin-bottom: 30px; }
	.search-note { text-align: center; color: var(--color-muted); margin-bottom: 20px; }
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
