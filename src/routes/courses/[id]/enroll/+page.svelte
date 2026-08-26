<script lang="ts">
	import { CheckCircle2 } from 'lucide-svelte';
	let { data, form } = $props();
</script>

<section class="section">
	<div class="container enroll-wrap">
		{#if form?.ok}
			<div class="card enroll-card enroll-card--ok">
				<span class="enroll-ico"><CheckCircle2 size={44} /></span>
				<h2 class="section-title">تم اشتراكك بنجاح!</h2>
				<p>ألف مليون في قلبك 🎉 انتظم في المشاهدة وابدأ أول درس.</p>
				<a class="btn btn--primary btn--lg" href={`/courses/${data.course.id}`}>ادخل الكورس</a>
			</div>
		{:else}
			<div class="card enroll-card">
				<h2 class="section-title">اشتراك في الكورس</h2>
				<p class="enroll-sub">{data.course.titleAr}</p>
				<form method="POST" action="?/default">
					<button class="btn btn--primary btn--lg" type="submit">
						{#if data.course.isFree}اشترك مجاناً{:else}اشترك الآن{/if}
					</button>
				</form>
				<a class="enroll-back" href={`/courses/${data.course.id}`}>← رجوع للكورس</a>
			</div>
		{/if}
	</div>
</section>

<style>
	.section { padding: 70px 0; }
	.enroll-wrap { max-width: 460px; text-align: center; }
	.enroll-card { padding: 32px 28px; display: flex; flex-direction: column; align-items: center; gap: 14px; }
	.enroll-card--ok { background: linear-gradient(160deg, var(--color-navy), var(--color-navy-2)); color: #eef3ff; }
	.enroll-ico { color: var(--color-gold); display: inline-grid; place-items: center; }
	.enroll-card--ok .section-title::after { background: var(--color-gold); }
	.enroll-card--ok p { color: #c7d3f0; }
	.enroll-sub { color: var(--color-muted); font-weight: 600; }
	.enroll-card form { width: 100%; }
	.enroll-card .btn--lg { width: 100%; }
	.enroll-back { color: var(--color-muted); font-weight: 600; margin-top: 4px; }
</style>
