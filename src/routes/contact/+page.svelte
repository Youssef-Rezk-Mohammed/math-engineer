<script lang="ts">
	import { Phone, MessageCircle } from 'lucide-svelte';
	import SocialIcon from '$lib/components/SocialIcon.svelte';
	let { form } = $props();
</script>

<section class="section">
	<div class="container contact__inner">
		<div class="contact__text">
			<h2 class="section-title">تواصل معنا</h2>
			<p>عندك سؤال أو محتاج تسجل؟ كلمنا على طول على أي قناة.</p>
			<ul class="contact__list">
				<li>
					<span class="contact__icon"><Phone size={18} /></span>
					<a href="tel:+201000000000">0100 000 0000</a>
				</li>
				<li>
					<span class="contact__icon"><MessageCircle size={18} /></span>
					<a href="https://wa.me/201000000000">واتساب: رزق العسكري</a>
				</li>
				<li>
					<span class="contact__icon"><SocialIcon network="facebook" size={18} /></span>
					<a href="#">فيسبوك: المهندس في الرياضيات</a>
				</li>
			</ul>
		</div>
		<form class="card contact__form" method="POST">
			<input name="name" placeholder="اسمك" required />
			<input name="phone" placeholder="رقم الهاتف" />
			<textarea name="msg" rows="4" placeholder="رسالتك"></textarea>
			<button class="btn btn--primary" type="submit">إرسال</button>
			{#if form?.success}<p class="form-note">✅ تم استلام رسالتك</p>{/if}
			{#if form?.error}<p class="form-note err">{form.error}</p>{/if}
		</form>
	</div>
</section>

<style>
	.section { padding: 64px 0; }
	.contact__inner { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
	.contact__list { list-style: none; padding: 0; margin: 16px 0 0; display: flex; flex-direction: column; gap: 10px; }
	.contact__list a { color: var(--color-navy); font-weight: 600; text-decoration: none; }
	.contact__list a:hover { color: var(--color-gold); }
	[data-theme='dark'] .contact__list a { color: var(--color-gold-soft); }
	.contact__list li { display: flex; align-items: center; gap: 10px; }
	.contact__icon { display: inline-grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: var(--color-surface-2); color: var(--color-navy); flex: none; }
	[data-theme='dark'] .contact__icon { color: var(--color-gold); }
	.contact__form { display: flex; flex-direction: column; gap: 12px; padding: 24px; }
	.contact__form input, .contact__form textarea { padding: 12px 14px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--bg); color: var(--color-ink); font-family: inherit; font-size: 15px; }
	.contact__form input:focus, .contact__form textarea:focus { outline: 2px solid var(--color-gold); }
	.form-note { color: #1f9d6b; font-size: 14px; margin: 0; }
	.form-note.err { color: #d64545; }
	@media (max-width: 800px) { .contact__inner { grid-template-columns: 1fr; } }
</style>
