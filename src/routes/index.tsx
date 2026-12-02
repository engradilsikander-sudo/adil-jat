import { ChairmanMessage } from '../components/home/ChairmanMessage'
import { BRAND } from '../lib/branding'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, GraduationCap, HeartPulse, HandHeart, BriefcaseBusiness, ShieldCheck } from 'lucide-react'
import { LanguageSwitcher, useI18n } from '../lib/i18n'
import { useHomeCopy } from '../lib/home-i18n'

export const Route = createFileRoute('/')({ component: HomePage })

const welcome = {
  en: {
    title: 'One community.', accent: 'A stronger tomorrow.',
    description: 'Your JWAS membership, digital card and community support—all in one place.',
    login: 'Login', signup: 'Create account', welcome: 'Welcome to JWAS',
    account: 'Your membership starts here',
    help: 'Already a member? Login to manage your membership. New here? Create an account to get started.',
    note: "Pay Rs. 500 and upload your receipt for admin verification. No additional tax or processing charges.",
    programs: 'Supporting our community', about: 'About JWAS', contact: 'Contact',
    footer: 'Jatt Welfare Alliance Sindh · Membership & community support',
  },
  ur: {
    title: 'ایک برادری۔', accent: 'ایک بہتر کل۔',
    description: 'آپ کی جٹ ویلفیئر الائنس سندھ کی رکنیت، ڈیجیٹل کارڈ اور فلاحی سہولیات — ایک ہی جگہ۔',
    login: 'لاگ اِن', signup: 'اکاؤنٹ بنائیں', welcome: 'جٹ ویلفیئر الائنس سندھ میں خوش آمدید',
    account: 'آپ کی رکنیت کا سفر یہاں سے شروع ہوتا ہے',
    help: 'پہلے سے اکاؤنٹ ہے؟ اپنی رکنیت کے لیے لاگ اِن کریں۔ نئے صارف اکاؤنٹ بنا کر آغاز کریں۔',
    note: "500 روپے ادا کریں اور تصدیق کے لیے رسید اپ لوڈ کریں۔ کوئی اضافی ٹیکس یا پراسیسنگ چارجز نہیں۔",
    programs: 'اپنی برادری کی خدمت', about: 'ہمارے بارے میں', contact: 'رابطہ',
    footer: 'جٹ ویلفیئر الائنس سندھ · رکنیت اور فلاحی سہولیات',
  },
  sd: {
    title: 'هڪ برادري۔', accent: 'هڪ بهتر سڀاڻي۔',
    description: 'توهان جي جٽ ويلفيئر الائنس سنڌ جي ميمبرشپ، ڊجيٽل ڪارڊ ۽ فلاحي سهولتون — هڪ ئي هنڌ۔',
    login: 'لاگ اِن', signup: 'اڪائونٽ ٺاهيو', welcome: 'جٽ ويلفيئر الائنس سنڌ ۾ ڀليڪار',
    account: 'توهان جي ميمبرشپ جي شروعات هتان ٿئي ٿي',
    help: 'اڳ ۾ اڪائونٽ آهي؟ پنهنجي ميمبرشپ لاءِ لاگ اِن ٿيو. نوان صارف اڪائونٽ ٺاهي شروعات ڪن۔',
    note: "500 رپيا ادا ڪريو ۽ تصديق لاءِ رسيد اپ لوڊ ڪريو. ڪو اضافي ٽيڪس يا پروسيسنگ چارج ناهي۔",
    programs: 'پنهنجي برادري جي خدمت', about: 'اسان بابت', contact: 'رابطو',
    footer: 'جٽ ويلفيئر الائنس سنڌ · ميمبرشپ ۽ فلاحي سهولتون',
  },
}

function HomePage() {
  const { language, direction } = useI18n()
  const { copy } = useHomeCopy()
  const text = welcome[language]
  const programs = [
    { to: '/programs/education', icon: GraduationCap, text: copy.programs.education.title },
    { to: '/programs/health', icon: HeartPulse, text: copy.programs.health.title },
    { to: '/programs/welfare', icon: HandHeart, text: copy.programs.welfare.title },
    { to: '/programs/employment', icon: BriefcaseBusiness, text: copy.programs.employment.title },
  ] as const

  return (
    <div className="welcome-page" dir={direction}>
      <header className="welcome-header">
        <Link to="/" className="welcome-brand" aria-label={BRAND.name}>
          <img src="/jas/logo.jpeg" width="52" height="52" alt="" />
          <span><strong>{BRAND.name}</strong></span>
        </Link>
        <LanguageSwitcher />
      </header>
      <main className="welcome-main welcome-main--leadership">
        <div className="welcome-membership-column">
          <section className="welcome-intro" aria-labelledby="welcome-heading">
            <span className="welcome-eyebrow"><ShieldCheck size={16} aria-hidden="true" />{text.welcome}</span>
            <h1 id="welcome-heading">{text.title}<span>{text.accent}</span></h1>
            <p className="welcome-tagline" lang="en" dir="ltr">{BRAND.tagline}</p>
            <p className="welcome-description">{text.description}</p>
            <div className="welcome-links welcome-links--intro">
              <Link to="/about">{text.about}<ArrowRight size={16} aria-hidden="true" /></Link>
              <Link to="/contact">{text.contact}</Link>
            </div>
          </section>
          <section className="welcome-account" aria-labelledby="account-heading">
            <span className="welcome-account-label">{copy.portalBadge}</span>
            <h2 id="account-heading">{text.account}</h2>
            <p>{text.help}</p>
            <Link className="primary-btn welcome-action" to="/login">{text.login}<ArrowRight size={19} aria-hidden="true" /></Link>
            <Link className="secondary-btn welcome-action" to="/signup">{text.signup}</Link>
            <div className="welcome-note"><ShieldCheck size={18} aria-hidden="true" /><p>{text.note}</p></div>
          </section>
          {/* Only one link group is displayed at each breakpoint, preserving focus order. */}
          <div className="welcome-links welcome-links--desktop">
            <Link to="/about">{text.about}<ArrowRight size={16} aria-hidden="true" /></Link>
            <Link to="/contact">{text.contact}</Link>
          </div>
        </div>
        <ChairmanMessage />
        <section className="welcome-programs" aria-labelledby="programs-heading">
          <h2 id="programs-heading">{text.programs}</h2>
          <div className="welcome-program-grid">
            {programs.map(({ to, icon: Icon, text: title }) => (
              <Link key={to} to={to}><Icon size={22} aria-hidden="true" /><span>{title}</span><ArrowRight size={16} aria-hidden="true" /></Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="welcome-footer"><span>© {new Date().getFullYear()} {text.footer}</span><Link to="/contact">{text.contact}</Link></footer>
    </div>
  )
}
