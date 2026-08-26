<script lang="ts">
	import { Lock } from 'lucide-svelte';
	let { data } = $props();
	const egp = (n: number) => n.toLocaleString('ar-EG') + ' جنيهاً';
</script>

<section class="section">
	<div class="container course-detail">
		<a class="back" href="/courses">→ الرجوع للكورسات</a>

		<header class="course-header">
			<div>
				<h1>{data.course.titleAr}</h1>
				{#if data.grade}<span class="grade-tag">{data.grade.labelAr}</span>{/if}
				<p class="desc">{data.course.descriptionAr ?? ''}</p>
			</div>
			<div class="price-box">
				{#if data.course.isFree}
					<span class="now">مجاني</span>
				{:else}
					<span class="now">{egp(data.course.priceEgp)}</span>
					{#if data.course.oldPriceEgp}<span class="was">{egp(data.course.oldPriceEgp)}</span>{/if}
				{/if}
				{#if data.enrolled}
					<span class="enrolled-tag">✓ مشترك</span>
				{:else if data.isLoggedIn}
					<a class="btn btn--primary" href={`/courses/${data.course.id}/enroll`}>اشترك الآن</a>
				{:else}
					<a class="btn btn--primary" href="/login">سجّل الدخول للاشتراك</a>
				{/if}
			</div>
		</header>

		<h2 class="lessons-title">محتوى الكورس ({data.lessons.length} درس)</h2>
		<div class="lesson-list">
			{#each data.lessons as l}
				<div class="card lesson">
					<div class="lesson__no">{l.orderNo}</div>
					<div class="lesson__body">
						<h3>{l.titleAr}</h3>
						{#if l.isSample}
							<span class="sample-tag">مجاني</span>
						{/if}
					</div>
					{#if l.streamUid}
						{#if data.enrolled || l.isSample}
							<a class="btn btn--outline" href={`/courses/${data.course.id}/lessons/${l.id}`}>شاهد</a>
						{:else}
							<span class="lock"><Lock size={14} /> مشترك</span>
						{/if}
					{:else}
						<span class="soon">قريباً</span>
					{/if}
				</div>
			{:else}
				<p>الدروس ستُضاف قريباً.</p>
			{/each}
		</div>
	</div>
</section>

<style>
	.section { padding: 56px 0; }
	.course-detail { max-width: 900px; }
	.back { color: var(--color-muted); font-weight: 600; }
	.course-header { display: flex; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin: 18px 0 30px; }
	.course-header h1 { font-size: clamp(24px, 4vw, 36px); }
	.grade-tag { display: inline-block; background: var(--color-gold-soft); color: #1c1400; padding: 3px 10px; border-radius: 999px; font-size: 13px; font-weight: 700; margin-top: 8px; }
	.desc { color: var(--color-muted); margin-top: 10px; max-width: 520px; }
	.price-box { text-align: end; display: flex; flex-direction: column; gap: 8px; align-items: flex-end; }
	.price-box .now { font-size: 26px; font-weight: 800; color: var(--color-navy); }
	[data-theme='dark'] .price-box .now { color: var(--color-gold); }
	.price-box .was { text-decoration: line-through; color: var(--color-muted); }
	.enrolled-tag { color: #1f9d6b; font-weight: 700; }
	.lessons-title { margin: 20px 0; }
	.lesson-list { display: flex; flex-direction: column; gap: 14px; }
	.lesson { display: flex; align-items: center; gap: 16px; padding: 16px 20px; }
	.lesson__no { width: 34px; height: 34px; border-radius: 10px; background: var(--color-navy); color: var(--color-gold); display: grid; place-items: center; font-weight: 800; }
	.lesson__body { flex: 1; }
	.lesson__body h3 { font-size: 17px; margin: 0; }
	.sample-tag { font-size: 12px; color: #1f9d6b; font-weight: 700; }
	.lock { color: var(--color-muted); font-size: 14px; }
	.soon { color: var(--color-muted); font-size: 14px; }
</style>
