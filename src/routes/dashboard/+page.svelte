<script lang="ts">
	let { data } = $props();
</script>

<section class="section">
	<div class="container">
		<h1 class="dash-h1">أهلاً، {data.name} 👋</h1>
		<h2 class="section-title">كورساتي</h2>
		<div class="course-grid">
			{#each data.myCourses as { course, total, pct }}
				<a class="card dash-card" href={`/courses/${course.id}`}>
					<h3>{course.titleAr}</h3>
					<div class="progress">
						<div class="progress__bar" style={`width:${pct}%`}></div>
					</div>
					<p class="progress__txt">{pct}% مكتمل · {total} درس</p>
				</a>
			{:else}
				<p>لسه ما اشتركتش في كورس. <a href="/courses">تصفّح الكورسات</a></p>
			{/each}
		</div>
	</div>
</section>

<form method="POST" action="/logout" class="container">
	<button class="btn btn--ghost" type="submit">تسجيل الخروج</button>
</form>

<style>
	.section { padding: 56px 0; }
	.dash-h1 { font-size: 26px; margin: 0 0 14px; }
	.course-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 22px; margin-top: 20px; }
	.dash-card { padding: 22px; display: flex; flex-direction: column; gap: 12px; }
	.dash-card h3 { font-size: 18px; margin: 0; }
	.progress { height: 10px; background: var(--color-surface-2); border-radius: 999px; overflow: hidden; }
	.progress__bar { height: 100%; background: var(--color-gold); }
	.progress__txt { color: var(--color-muted); font-size: 13px; margin: 0; }
</style>
