<script lang="ts">
	import { Video, Clock } from 'lucide-svelte';
	let { data, form } = $props();
</script>

<section class="section">
	<div class="container">
		<a class="back" href="/admin">→ لوحة التحكم</a>
		<h1 class="dash-h1">{data.course.titleAr}</h1>

		<div class="card admin-form">
			<h2>إضافة درس + رفع فيديو</h2>
			<form method="POST" action="?/addLesson" enctype="multipart/form-data">
				<input name="titleAr" placeholder="عنوان الدرس" required />
				<input name="orderNo" type="number" placeholder="الترتيب (1, 2, 3…)" value={data.lessons.length + 1} />
				<input name="video" type="file" accept="video/*" />
				<label class="check"><input type="checkbox" name="isSample" /> درس مجاني (نموذجي)</label>
				<button class="btn btn--primary" type="submit">رفع الدرس</button>
				{#if form?.success}<p class="ok">✅ تمت الإضافة</p>{/if}
			</form>
		</div>

		<h2 class="section-title" style="margin-top:24px;">الدروس ({data.lessons.length})</h2>
		<ul class="lesson-admin">
			{#each data.lessons as l}
				<li>
					<span class="no">{l.orderNo}</span>
					<span class="lt">{l.titleAr}</span>
					{#if l.isSample}<span class="tag">مجاني</span>{/if}
					<span class="stat">{#if l.streamUid}<span class="stat__ok"><Video size={13} /> جاهز</span>{:else}<span class="stat__wait"><Clock size={13} /> بلا فيديو</span>{/if}</span>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.section { padding: 56px 0; }
	.back { color: var(--color-muted); font-weight: 600; }
	.dash-h1 { font-size: 26px; margin: 12px 0 18px; }
	.admin-form { padding: 24px; max-width: 560px; margin-bottom: 18px; }
	.admin-form form { display: flex; flex-direction: column; gap: 12px; }
	.admin-form input { padding: 11px 13px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--bg); color: var(--color-ink); font-family: inherit; font-size: 15px; }
	.check { display: flex; align-items: center; gap: 8px; color: var(--color-muted); }
	.ok { color: #1f9d6b; }
	.lesson-admin { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 10px; }
	.lesson-admin li { display: flex; align-items: center; gap: 12px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: 12px; padding: 12px 16px; }
	.lesson-admin .no { width: 28px; height: 28px; border-radius: 8px; background: var(--color-navy); color: var(--color-gold); display: grid; place-items: center; font-weight: 800; }
	.lesson-admin .lt { flex: 1; font-weight: 600; }
	.tag { color: #1f9d6b; font-weight: 700; font-size: 13px; }
	.stat { color: var(--color-muted); font-size: 13px; }
	.stat__ok { display: inline-flex; align-items: center; gap: 4px; color: #1f9d6b; font-weight: 600; }
	.stat__wait { display: inline-flex; align-items: center; gap: 4px; color: var(--color-muted); }
</style>
