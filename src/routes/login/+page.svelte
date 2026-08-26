<script lang="ts">
	let { form } = $props();
</script>

<section class="section">
	<div class="container auth-wrap">
		<h2 class="section-title">تسجيل الدخول</h2>
		<form class="card auth-form" method="POST">
			<input name="email" type="email" placeholder="البريد الإلكتروني" required />
			<input name="password" type="password" placeholder="كلمة المرور" required />
			<button class="btn btn--primary" type="submit">دخول</button>
			{#if form?.error}<p class="form-note err">{form.error}</p>{/if}
		</form>
		<p class="alt">معندكش حساب؟ <a href="/register">اعمل حساب جديد</a></p>
	</div>
</section>

<style>
	.section { padding: 70px 0; }
	.auth-wrap { max-width: 440px; text-align: center; }
	.auth-form { display: flex; flex-direction: column; gap: 12px; padding: 26px; margin-top: 18px; }
	.auth-form input { padding: 12px 14px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--bg); color: var(--color-ink); font-family: inherit; font-size: 15px; }
	.auth-form input:focus { outline: 2px solid var(--color-gold); }
	.form-note.err { color: #d64545; font-size: 14px; margin: 0; }
	.alt { margin-top: 16px; color: var(--color-muted); }
	.alt a { color: var(--color-navy); font-weight: 700; }
	[data-theme='dark'] .alt a { color: var(--color-gold); }
@media (prefers-color-scheme: dark) {}
</style>
