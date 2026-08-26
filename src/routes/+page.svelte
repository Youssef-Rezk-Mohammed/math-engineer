<script lang="ts">
	import { page } from '$app/stores';
	import { Video, FileText, BarChart3, Trophy, Calculator, MessagesSquare } from 'lucide-svelte';

	let { data } = $props();

	const features = [
		{ icon: Video, title: 'فيديوهات شرح تفصيلي', text: 'لكل درس بأسلوب سهل وممتع يناسب كل المستويات.' },
		{ icon: FileText, title: 'امتحانات تفاعلية', text: 'بعد كل درس علشان تقيس مستواك فعلياً.' },
		{ icon: BarChart3, title: 'تقارير أداء شهرية', text: 'تساعدك تتابع تطورك خطوة بخطوة.' },
		{ icon: Trophy, title: 'نظام جوائز وتكريمات', text: 'للمجتهدين والمتفوقين على طول السنة.' },
		{ icon: Calculator, title: 'حل بنوك أسئلة ضخمة', text: 'تدريب وتطبيق على أعلى مستويات الأسئلة.' },
		{ icon: MessagesSquare, title: 'دعم فني وتعليمي مستمر', text: 'لو محتاج تسأل أو مش فاهم حاجة.' }
	];
	const egp = (n: number) => n.toLocaleString('ar-EG') + ' جنيهاً';
</script>

<!-- HERO -->
<section class="hero">
	<div class="container hero__inner">
		<div class="hero__text">
			<p class="hero__eyebrow">منصة الرياضيات الأولى لطلاب الثانوية</p>
			<h1 class="hero__title">رحلتك في <span>الرياضيات</span> تبدأ من هنا</h1>
			<p class="hero__sub">
				مع <strong>أ. رزق العسكري</strong> — «المهندس في الرياضيات» — شرح مبسط، تدريب على بنوك
				أسئلة حقيقية، ومتابعة مستمرة لمستواك في أولى، تانية وتالتة ثانوي.
			</p>
			<div class="hero__cta">
				<a class="btn btn--primary btn--lg" href="/register">سجّل وخد أول خطوة</a>
				<a class="btn btn--outline btn--lg" href="/courses">شوف الكورسات</a>
			</div>
			<div class="hero__stats">
				<div><strong>+1200</strong><span>طالب وطالبة</span></div>
				<div><strong>3</strong><span>سنوات دراسية</span></div>
				<div><strong>24/7</strong><span>دعم ومتابعة</span></div>
			</div>
		</div>
		<div class="hero__art" aria-hidden="true">
			<div class="math-float m1">∫</div><div class="math-float m2">π</div>
			<div class="math-float m3">√</div><div class="math-float m4">θ</div>
			<div class="math-float m5">∞</div>
			<div class="math-card">x² + y² = r²</div>
		</div>
	</div>
</section>

<!-- COURSES -->
<section class="section">
	<div class="container">
		<div class="section__head">
			<h2 class="section-title">الكورسات المُقترحة</h2>
			<p class="section__sub">اختَر من أفضل الكورسات المقترحة من عيلة المهندس</p>
		</div>
		<div class="course-grid">
			{#each data.courses as c}
				<a class="card course-card" href={`/courses/${c.id}`}>
					{#if c.isFree}<span class="badge">مجاني</span>{/if}
					<h3>{c.titleAr}</h3>
					<p class="course-card__meta">{c.descriptionAr ?? ''}</p>
					<div class="course-card__price">
						{#if c.isFree}
							<span class="now">مجاني</span>
						{:else}
							<span class="now">{egp(c.priceEgp)}</span>
							{#if c.oldPriceEgp}<span class="was">{egp(c.oldPriceEgp)}</span>{/if}
						{/if}
					</div>
					<span class="btn btn--primary course-card__btn">الدخول للكورس</span>
				</a>
			{:else}
				<p>لا توجد كورسات بعد — سيتم إضافتها قريباً.</p>
			{/each}
		</div>
	</div>
</section>

<!-- FEATURES -->
<section class="section" style="background: var(--color-surface-2);">
	<div class="container">
		<div class="section__head">
			<h2 class="section-title">ليه المهندس في الرياضيات؟</h2>
			<p class="section__sub">تجربة تعليمية متكاملة مصممة عشانك</p>
		</div>
		<div class="feature-grid">
			{#each features as f}
				<div class="card feature">
					<span class="feature__icon"><f.icon size={30} /></span>
					<h3>{f.title}</h3>
					<p>{f.text}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- GRADES -->
<section class="section">
	<div class="container">
		<div class="section__head">
			<h2 class="section-title">كل السنين الدراسية؟</h2>
			<p class="section__sub">لطلاب مصر — ابتداءً من أولى حتى تالتة ثانوي</p>
		</div>
		<div class="year-grid">
			{#each data.grades as g}
				<a class="year-card" href={`/grades/${g.id}`}>
					<span class="year-card__num">{g.level}</span>
					<h3>{g.labelAr}</h3>
					<span class="year-card__cta">الدخول لكل الكورسات ←</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- HONOR -->
<section class="section" style="background: var(--color-surface-2);">
	<div class="container">
		<div class="section__head">
			<h2 class="section-title">لوحة الشرف</h2>
			<p class="section__sub">نحتفي بتميز طلابنا المتفوقين</p>
		</div>
		<div class="honor__stats">
			<div class="honor-stat"><strong>{data.honor.length}</strong><span>طالب مكرّم</span></div>
			<div class="honor-stat"><strong>3</strong><span>فئات تكريم</span></div>
			<div class="honor-stat"><strong>100%</strong><span>التزام بالمتابعة</span></div>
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
	</div>
</section>

<style>
	.hero { background: radial-gradient(1200px 500px at 80% -10%, rgba(244, 180, 0, 0.18), transparent), linear-gradient(160deg, var(--color-navy), var(--color-navy-2)); color: #eef3ff; overflow: hidden; }
	.hero__inner { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 30px; align-items: center; padding: 70px 20px 80px; }
	.hero__eyebrow { color: var(--color-gold-soft); font-weight: 700; margin-bottom: 10px; }
	.hero__title { font-size: clamp(30px, 5vw, 52px); font-weight: 900; }
	.hero__title span { color: var(--color-gold); }
	.hero__sub { font-size: 18px; color: #c7d3f0; max-width: 560px; }
	.hero__cta { display: flex; gap: 14px; flex-wrap: wrap; margin: 26px 0 18px; }
	.hero__stats { display: flex; gap: 30px; flex-wrap: wrap; }
	.hero__stats strong { font-size: 26px; color: var(--color-gold); font-family: var(--font-head); display: block; }
	.hero__stats span { font-size: 13px; color: #b9c6ea; }
	.hero__art { position: relative; height: 320px; }
	.math-float { position: absolute; font-size: 40px; color: var(--color-gold); opacity: 0.85; animation: float 6s ease-in-out infinite; }
	.m1 { top: 10%; right: 12%; } .m2 { top: 40%; left: 6%; animation-delay: 1s; }
	.m3 { top: 70%; right: 22%; animation-delay: 2s; } .m4 { top: 18%; left: 30%; animation-delay: 1.5s; }
	.m5 { bottom: 6%; left: 40%; animation-delay: 0.5s; }
	.math-card { position: absolute; top: 35%; right: 30%; transform: translate(20%, -10%) rotate(-6deg); background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(244, 180, 0, 0.4); backdrop-filter: blur(6px); padding: 18px 26px; border-radius: 16px; font-size: 22px; color: var(--color-gold-soft); font-family: var(--font-head); box-shadow: 0 18px 50px rgba(13, 27, 62, 0.16); }
	@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }

	.section { padding: 64px 0; }
	.section__head { text-align: center; margin-bottom: 38px; }
	.section__sub { color: var(--color-muted); font-size: 16px; margin-top: 6px; }

	.course-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 22px; }
	.course-card { padding: 22px; display: flex; flex-direction: column; gap: 10px; position: relative; }
	.badge { position: absolute; top: 16px; left: 16px; background: var(--success, #1f9d6b); color: #fff; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
	.course-card h3 { font-size: 19px; margin: 4px 0 0; }
	.course-card__meta { color: var(--color-muted); font-size: 14px; }
	.course-card__price { display: flex; align-items: baseline; gap: 10px; margin-top: auto; }
	.course-card__price .now { font-size: 22px; font-weight: 800; color: var(--price-now); }
	.course-card__price .was { font-size: 14px; color: var(--color-muted); text-decoration: line-through; }
	.course-card__btn { width: 100%; margin-top: 8px; }

	.feature-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
	.feature { padding: 26px; }
	.feature__icon { display: inline-grid; place-items: center; width: 56px; height: 56px; border-radius: 14px; margin-bottom: 14px; background: linear-gradient(135deg, var(--color-navy), var(--color-navy-2)); color: var(--color-gold); }
	.feature h3 { font-size: 18px; }
	.feature p { color: var(--color-muted); margin: 0; font-size: 15px; }

	.year-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 22px; }
	.year-card { background: linear-gradient(160deg, var(--color-navy), var(--color-navy-2)); color: #eef3ff; border-radius: 18px; padding: 30px; display: flex; flex-direction: column; gap: 8px; box-shadow: 0 10px 30px rgba(13, 27, 62, 0.08); transition: transform 0.2s ease; }
	.year-card:hover { transform: translateY(-6px); }
	.year-card__num { font-size: 50px; font-weight: 900; color: var(--color-gold); font-family: var(--font-head); line-height: 1; }
	.year-card h3 { font-size: 22px; }
	.year-card__cta { margin-top: auto; color: var(--color-gold-soft); font-weight: 700; }

	.honor__stats { display: flex; justify-content: center; gap: 40px; flex-wrap: wrap; margin-bottom: 30px; }
	.honor-stat { text-align: center; }
	.honor-stat strong { display: block; font-size: 30px; color: var(--color-navy); font-family: var(--font-head); }
	[data-theme='dark'] .honor-stat strong { color: var(--color-gold); }
	.honor-stat span { color: var(--color-muted); font-size: 14px; }
	.tier-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; }
	.tier { text-align: center; border: 1px solid var(--color-border); padding: 24px; }
	.tier--diamond { border-color: #7ad7ff; box-shadow: 0 0 0 2px rgba(122, 215, 255, 0.3); }
	.tier--gold { border-color: var(--color-gold); box-shadow: 0 0 0 2px rgba(244, 180, 0, 0.35); }
	.tier--silver { border-color: #c8d2e6; }
	.tier__count { font-size: 22px; font-weight: 800; font-family: var(--font-head); margin: 6px 0; }
	.tier__note { color: var(--color-muted); font-size: 13px; }

	@media (max-width: 900px) {
		.hero__inner { grid-template-columns: 1fr; }
		.hero__art { height: 220px; }
	}
</style>
