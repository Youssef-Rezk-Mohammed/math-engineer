<script lang="ts">
	let { data } = $props();
</script>

<section class="section">
	<div class="container">
		<div class="section__head">
			<h2 class="section-title">لوحة الشرف</h2>
			<p class="section__sub">نحتفي بتميز طلابنا المتفوقين — ذاكر كويس وهات درجتك كاملة</p>
		</div>
		<div class="tier-grid">
			{#each data.honor as h}
				<div class="card tier tier--{h.tier}">
					<div class="tier__label">{h.tier === 'diamond' ? 'الفئة الماسية' : h.tier === 'gold' ? 'الفئة الذهبية' : 'الفئة الفضية'}</div>
					<div class="tier__count">{h.studentName}</div>
					<div class="tier__note">{h.score ?? ''}</div>
				</div>
			{:else}
				<p>لوحة الشرف ستُحدّث قريباً.</p>
			{/each}
		</div>
		<div style="text-align:center;margin-top:30px;">
			<a class="btn btn--outline" href="/register">انضم لعيلة المهندس</a>
		</div>
	</div>
</section>

<style>
	.section { padding: 64px 0; }
	.section__head { text-align: center; margin-bottom: 38px; }
	.tier-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
	.tier { text-align: center; border: 1px solid var(--color-border); padding: 24px; }
	.tier--diamond { border-color: #7ad7ff; box-shadow: 0 0 0 2px rgba(122, 215, 255, 0.3); }
	.tier--gold { border-color: var(--color-gold); box-shadow: 0 0 0 2px rgba(244, 180, 0, 0.35); }
	.tier--silver { border-color: #c8d2e6; }
	.tier__count { font-size: 22px; font-weight: 800; font-family: var(--font-head); margin: 6px 0; }
	.tier__note { color: var(--color-muted); font-size: 13px; }
</style>
