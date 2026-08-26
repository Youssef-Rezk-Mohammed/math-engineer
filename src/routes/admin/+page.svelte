<script lang="ts">
	let { data, form } = $props();
</script>

<section class="section">
	<div class="container">
		<h1 class="dash-h1">لوحة تحكم المدرس</h1>

		<div class="card admin-form">
			<h2>إضافة كورس جديد</h2>
			<form method="POST" action="?/create">
				<input name="titleAr" placeholder="عنوان الكورس (عربي)" required />
				<select name="gradeId" required>
					<option value="">— اختر السنة —</option>
					{#each data.grades as g}<option value={g.id}>{g.labelAr}</option>{/each}
				</select>
				<textarea name="descriptionAr" rows="3" placeholder="وصف الكورس"></textarea>
				<div class="row">
					<input name="priceEgp" type="number" placeholder="السعر (جنيه)" />
					<input name="oldPriceEgp" type="number" placeholder="السعر القديم (اختياري)" />
				</div>
				<label class="check"><input type="checkbox" name="isFree" /> كورس مجاني</label>
				<button class="btn btn--primary" type="submit">إضافة الكورس</button>
				{#if form?.success}<p class="ok">✅ تمت الإضافة</p>{/if}
				{#if form?.error}<p class="err">{form.error}</p>{/if}
			</form>
		</div>

		<h2 class="section-title" style="margin-top:30px;">الكورسات الحالية ({data.courses.length})</h2>
		<table class="course-table">
			<thead><tr><th>العنوان</th><th>السعر</th><th>مجاني</th><th></th></tr></thead>
			<tbody>
				{#each data.courses as c}
					<tr>
						<td>{c.titleAr}</td>
						<td>{c.isFree ? '—' : c.priceEgp + ' ج'}</td>
						<td>{c.isFree ? 'نعم' : 'لا'}</td>
						<td><a href={`/admin/courses/${c.id}`}>إدارة الدروس</a></td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</section>

<style>
	.section { padding: 56px 0; }
	.dash-h1 { font-size: 26px; margin: 0 0 18px; }
	.admin-form { padding: 24px; max-width: 560px; margin-bottom: 20px; }
	.admin-form form { display: flex; flex-direction: column; gap: 12px; }
	.admin-form input, .admin-form select, .admin-form textarea { padding: 11px 13px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--bg); color: var(--color-ink); font-family: inherit; font-size: 15px; }
	.admin-form .row { display: flex; gap: 10px; }
	.admin-form .row input { flex: 1; }
	.check { display: flex; align-items: center; gap: 8px; color: var(--color-muted); }
	.ok { color: #1f9d6b; } .err { color: #d64545; }
	.course-table { width: 100%; border-collapse: collapse; background: var(--color-surface); border-radius: 14px; overflow: hidden; box-shadow: var(--color-surface) 0 10px 30px rgba(13,27,62,.08); }
	.course-table th, .course-table td { padding: 12px 14px; text-align: start; border-bottom: 1px solid var(--color-border); }
	.course-table a { color: var(--color-navy); font-weight: 700; }
	[data-theme='dark'] .course-table a { color: var(--color-gold); }
</style>
