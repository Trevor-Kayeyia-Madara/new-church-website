import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import {
  ArrowRight,
  AlertCircle,
  Banknote,
  Camera,
  Church,
  CircleHelp,
  EyeOff,
  HeartHandshake,
  LockKeyhole,
  BookOpen,
  Smartphone,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { prayerGivingContent } from '../data/prayerGivingData'
import { submitPrayerRequest } from '../services/prayerRequestSubmission'

const container = 'mx-auto max-w-7xl px-5 md:px-6 lg:px-8 xl:px-page-margin'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold'

function HeroPhotoPlaceholder() {
  const { heroImage } = prayerGivingContent

  return (
    <div className="order-1 -mx-5 flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-brand-gold/40 bg-brand-maroon text-center md:mx-0 md:aspect-video md:rounded-xl md:border md:border-brand-gold/50 lg:order-2 lg:col-span-6 lg:aspect-[16/10]">
      {heroImage.src && !heroImage.isPlaceholder ? (
        <img src={heroImage.src} alt={heroImage.alt} className="h-full w-full object-cover" />
      ) : (
        <div className="flex max-w-md flex-col items-center gap-2 p-6">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-brand-gold/60 text-brand-gold-bright">
            <Camera size={26} aria-hidden="true" />
          </span>
          <span className="font-title text-title-sm text-light-on-primary">{heroImage.title}</span>
          <span className="font-body text-body-sm text-light-on-primary-container">{heroImage.note}</span>
        </div>
      )}
    </div>
  )
}

function PrayerForm() {
  const [anonymous, setAnonymous] = useState(false)
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setFeedback('')

    const form = event.currentTarget
    if (!form.reportValidity()) return

    const formData = new FormData(form)
    const result = await submitPrayerRequest({
      name: anonymous ? '' : String(formData.get('name') || '').trim(),
      email: anonymous ? '' : String(formData.get('email') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      anonymous,
    })

    if (!result.submitted) {
      setFeedback('This form is not connected to a prayer request service. Your message was not sent or stored. Please use the church contact details in the footer instead.')
    }
  }

  return (
    <div className="order-2 lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 sm:p-6 xl:gap-6 xl:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-light-outline-variant pb-4">
          <div>
            <h3 className="font-headline text-headline-sm text-light-primary">Share Your Prayer Request</h3>
            <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
              Name and email are required unless you choose to submit anonymously. Your prayer message is always required.
            </p>
          </div>
          <span className="rounded-full bg-light-surface-container px-3 py-1 font-label text-label-sm text-light-primary">Confidentiality matters</span>
        </div>

        <label htmlFor="prayer-anonymous" className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-light-outline-variant bg-light-surface-container-low p-3 sm:p-4">
          <span className="flex items-start gap-3">
            <EyeOff size={19} className="mt-0.5 shrink-0 text-light-primary" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="font-title text-title-sm text-light-primary">Submit my prayer request anonymously</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Your name and email will not be required.</span>
            </span>
          </span>
          <input
            id="prayer-anonymous"
            name="anonymous"
            type="checkbox"
            checked={anonymous}
            onChange={(event) => {
              setAnonymous(event.target.checked)
              setFeedback('')
            }}
            className={`h-5 w-5 shrink-0 rounded border-light-outline text-light-primary ${focus}`}
          />
        </label>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prayer-name" className="font-label text-label-md text-light-on-surface">
              Full Name {!anonymous && <span aria-hidden="true">*</span>}
              <span className="font-body font-normal text-light-on-surface-variant"> {anonymous ? '(Optional)' : ''}</span>
            </label>
            <input
              id="prayer-name"
              name="name"
              type="text"
              autoComplete="name"
              required={!anonymous}
              aria-required={!anonymous}
              placeholder="Enter your name"
              className={`min-h-11 w-full rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/30 ${focus}`}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="prayer-email" className="font-label text-label-md text-light-on-surface">
              Email Address {!anonymous && <span aria-hidden="true">*</span>}
              <span className="font-body font-normal text-light-on-surface-variant"> {anonymous ? '(Optional)' : ''}</span>
            </label>
            <input
              id="prayer-email"
              name="email"
              type="email"
              autoComplete="email"
              required={!anonymous}
              aria-required={!anonymous}
              placeholder="you@example.com"
              className={`min-h-11 w-full rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/30 ${focus}`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="prayer-message" className="font-label text-label-md text-light-on-surface">
            Prayer Request Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="prayer-message"
            name="message"
            rows="5"
            required
            aria-required="true"
            placeholder="Share what is on your heart..."
            className={`w-full rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/30 ${focus}`}
          />
        </div>

        <div className="flex flex-col gap-3 border-t border-light-outline-variant pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2 font-body text-body-sm text-light-on-surface-variant">
            <LockKeyhole size={16} aria-hidden="true" />
            Nothing entered here is sent or stored.
          </span>
          <button type="submit" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-md text-light-on-primary transition-colors hover:bg-brand-maroon-deep ${focus}`}>
            Submit Prayer Request
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
        {feedback && (
          <p role="alert" className="rounded-lg border border-light-error/40 bg-light-error-container px-4 py-3 font-body text-body-sm text-light-on-error-container">
            {feedback}
          </p>
        )}
      </form>
    </div>
  )
}

function PrayerSection() {
  const { scripture } = prayerGivingContent

  return (
    <section id="prayer" className="scroll-mt-24 border-b border-light-outline-variant bg-light-surface py-8 md:py-10 lg:py-12 xl:py-section-lg">
      <div className={`${container} grid grid-cols-1 gap-5 md:gap-6 lg:grid-cols-12 lg:gap-8 xl:gap-gutter-xl`}>
        <div className="order-1 flex flex-col gap-3 lg:col-span-5 lg:row-start-1 lg:gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">Spiritual Support</span>
          <h2 className="font-headline text-headline-lg-mobile text-light-primary text-balance md:text-headline-md xl:text-headline-lg">How Can We Pray for You?</h2>
          <p className="max-w-prose font-body text-body-md text-light-on-surface-variant md:text-body-lg">
            You do not have to carry any season alone. Share your prayer request below, and know that you are welcome in our church family.
          </p>
        </div>

        <PrayerForm />

        <div className="order-3 flex items-start gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 sm:p-5 lg:col-span-5 lg:row-start-2 lg:gap-4 lg:p-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary">
            <LockKeyhole size={20} aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-title text-title-md text-light-primary">Respectful &amp; Confidential</h3>
            <p className="mt-1 font-body text-body-md text-light-on-surface-variant">
              We value your privacy. This page is not connected to a prayer request service, so your request will not be sent to or received by the church.
            </p>
          </div>
        </div>

        <aside className="order-4 flex flex-col gap-2 rounded-xl border border-light-outline-variant bg-light-tertiary-container p-4 sm:p-5 lg:col-span-5 lg:row-start-3 lg:p-6">
          <div className="flex items-center gap-2 text-light-secondary">
            <BookOpen size={18} aria-hidden="true" />
            <span className="font-label text-label-md uppercase tracking-widest">Prayer Encouragement</span>
          </div>
          <blockquote className="font-headline text-headline-sm italic text-light-primary">
            “{scripture.passage}”
          </blockquote>
          <cite className="font-mono text-sm not-italic text-light-on-tertiary-container">{scripture.reference}</cite>
        </aside>
      </div>
    </section>
  )
}

function GivingDetails({ children, dark = false }) {
  return (
    <div className={`flex flex-col gap-1.5 rounded-lg border p-4 ${dark ? 'border-brand-gold/30 bg-brand-maroon' : 'border-light-outline-variant bg-light-surface-container-low'}`}>
      {children}
    </div>
  )
}

function PaymentField({ label, value, dark = false }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className={`font-label text-label-sm uppercase ${dark ? 'text-brand-gold-bright' : 'text-light-secondary'}`}>{label}</span>
      <span className={`font-mono text-sm break-words ${dark ? 'text-light-on-primary' : 'text-light-on-surface'}`}>{value}</span>
    </div>
  )
}

function CopyPaymentButton({ details, confirmed, dark = false }) {
  const [feedback, setFeedback] = useState('')

  async function copyDetails() {
    try {
      await navigator.clipboard.writeText(details)
      setFeedback('Details copied.')
    } catch {
      setFeedback('Copy is unavailable in this browser. Please select and copy the confirmed details.')
    }
  }

  return (
    <div>
      <button
        type="button"
        disabled={!confirmed}
        onClick={copyDetails}
        className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-label text-label-md transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${dark ? 'bg-light-secondary-container text-light-on-secondary-container hover:bg-brand-gold' : 'border border-light-primary text-light-primary hover:bg-light-surface-container'} ${focus}`}
      >
        {confirmed ? 'Copy Details' : 'Copy Details (Once Verified)'}
      </button>
      {feedback && <p role="status" className="mt-2 text-center font-body text-body-sm text-light-on-surface-variant">{feedback}</p>}
    </div>
  )
}

function GivingCard({ title, subtitle, icon: Icon, children, dark = false, className = '', detailsConfirmed = false, detailsNotice, copyDetails }) {
  return (
    <article className={`flex h-full flex-col justify-between gap-5 rounded-xl border p-5 sm:p-6 ${dark ? 'border-brand-gold/60 bg-light-primary-container text-light-on-primary' : 'border-light-outline-variant bg-light-surface-container-lowest'} ${className}`}>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <span className={`flex h-12 w-12 items-center justify-center rounded-full border ${dark ? 'border-brand-gold/60 bg-brand-maroon text-brand-gold-bright' : 'border-light-outline-variant bg-light-surface-container text-light-primary'}`}>
            <Icon size={22} aria-hidden="true" />
          </span>
          <span className={`rounded-full border px-3 py-1 font-label text-label-sm uppercase ${dark ? 'border-brand-gold/50 bg-brand-maroon text-brand-gold-bright' : 'border-light-outline-variant bg-light-surface-container text-light-secondary'}`}>
            {subtitle}
          </span>
        </div>
        <div>
          <h3 className={`font-headline text-headline-md ${dark ? 'text-light-on-primary' : 'text-light-primary'}`}>{title}</h3>
        </div>
        {children}
      </div>
      {detailsConfirmed ? (
        <p className={`rounded-lg px-3 py-2 font-body text-body-sm ${dark ? 'bg-brand-maroon text-light-on-primary-container' : 'bg-light-surface-container text-light-on-surface-variant'}`}>
          Giving details confirmed by the church.
        </p>
      ) : (
        <p className={`rounded-lg px-3 py-2 font-body text-body-sm ${dark ? 'bg-brand-maroon text-light-on-primary-container' : 'bg-light-surface-container text-light-on-surface-variant'}`}>
          {detailsNotice || 'Payment information is a placeholder pending official church confirmation. Do not use it to make a payment.'}
        </p>
      )}
      {copyDetails && <CopyPaymentButton details={copyDetails} confirmed={detailsConfirmed} dark={dark} />}
    </article>
  )
}

function GivingSection() {
  const { giving } = prayerGivingContent

  return (
    <section id="giving" className="scroll-mt-24 border-b border-light-outline-variant bg-light-surface-container-low py-8 md:py-10 lg:py-12 xl:py-section-lg">
      <div className={`${container} flex flex-col gap-5 md:gap-6 xl:gap-gutter-xl`}>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="flex flex-col gap-2 lg:col-span-7">
            <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">Stewardship &amp; Partnership</span>
            <h2 className="font-display text-display-md-mobile text-light-primary text-balance md:text-headline-md xl:text-display-md">Your Generosity Makes a Difference.</h2>
            <p className="max-w-prose font-body text-body-md text-light-on-surface-variant md:text-body-lg">
              Giving is an expression of gratitude, faith and partnership in the work of God’s Kingdom. Visitors and members can support the church’s mission through the giving channels below.
            </p>
          </div>
          <div className="hidden items-start gap-3 rounded-xl border border-brand-gold/50 bg-light-surface-container-lowest p-4 xl:col-span-5 xl:flex xl:p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <AlertCircle size={20} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-title text-title-sm text-light-primary">Payment details pending confirmation</h3>
              <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">The supplied M-Pesa details are not marked as church-confirmed. Bank details remain placeholders.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-headline-sm text-light-primary">Choose Your Giving Type</h3>
          <div className="grid gap-3 md:grid-cols-2 md:gap-4">
            {giving.types.map((type) => (
              <article key={type.title} className="flex flex-col gap-2 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 sm:p-5">
                <h4 className="font-title text-title-md text-light-primary">{type.title}</h4>
                <p className="font-body text-body-md text-light-on-surface-variant">{type.description}</p>
                <blockquote className="font-headline text-body-md italic text-light-primary">“{type.scripture}”</blockquote>
                <cite className="font-mono text-body-sm not-italic text-light-on-surface-variant">— {type.reference}</cite>
              </article>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-headline text-headline-sm text-light-primary">Payment Methods</h3>
          <div className="grid items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-6">
            <GivingCard
              title="M-Pesa"
              subtitle="Mobile Giving"
              icon={Smartphone}
              dark
              detailsConfirmed={giving.mpesa.confirmed}
              detailsNotice="These supplied details are awaiting church confirmation. Do not make a payment until confirmed."
              copyDetails={`${giving.mpesa.paymentNumber}\n${giving.mpesa.accountReference}`}
            >
              <p className="font-body text-body-sm text-light-on-primary-container">Mobile money giving option for Kenya.</p>
              <GivingDetails dark>
                <PaymentField label="Paybill" value={giving.mpesa.paymentNumber} dark />
                <div className="border-t border-brand-gold/20 pt-2">
                  <PaymentField label="Account" value={giving.mpesa.accountReference} dark />
                </div>
              </GivingDetails>
            </GivingCard>

            <GivingCard
              title="Bank Transfer"
              subtitle="Direct Deposit"
              icon={Banknote}
              detailsConfirmed={giving.bank.confirmed}
              copyDetails={`${giving.bank.bankName}\n${giving.bank.accountName}\n${giving.bank.accountNumberAndBranch}`}
            >
              <p className="font-body text-body-sm text-light-on-surface-variant">Direct local or international bank transfer.</p>
              <GivingDetails>
                <PaymentField label="Bank Name" value={giving.bank.bankName} />
                <div className="border-t border-light-outline-variant pt-2">
                  <PaymentField label="Account Name" value={giving.bank.accountName} />
                </div>
                <div className="border-t border-light-outline-variant pt-2">
                  <PaymentField label="Account Number & Branch" value={giving.bank.accountNumberAndBranch} />
                </div>
              </GivingDetails>
            </GivingCard>

            <GivingCard title="Other Giving Options" subtitle="Additional Ways" icon={HeartHandshake} className="md:col-span-2 lg:col-span-1">
              <p className="font-body text-body-sm text-light-on-surface-variant">Alternative ways to partner with the church.</p>
              <GivingDetails>
                <PaymentField label="In-Person / Sanctuary" value={giving.other.inPerson} />
                <div className="border-t border-light-outline-variant pt-2">
                  <PaymentField label="Cheques & Diaspora" value={giving.other.chequesAndDiaspora} />
                </div>
              </GivingDetails>
              <a href="#contact" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-primary hover:border-light-primary ${focus}`}>
                <CircleHelp size={16} aria-hidden="true" />
                Inquire With Church Office
              </a>
            </GivingCard>
          </div>
        </div>
      </div>
    </section>
  )
}

function GivingPurpose() {
  const { giving } = prayerGivingContent
  const icons = [Church, UsersRound, HeartHandshake, Banknote]

  return (
    <section className="border-b border-light-outline-variant bg-light-surface py-8 md:py-10 lg:py-12 xl:py-section-lg">
      <div className={`${container} grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-8 xl:gap-gutter-xl`}>
        <div className="flex flex-col gap-2 lg:col-span-5">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">Kingdom Impact</span>
          <h2 className="font-headline text-headline-lg-mobile text-light-primary text-balance md:text-headline-md xl:text-headline-lg">How Your Giving Supports Our Mission</h2>
          <p className="max-w-prose font-body text-body-md text-light-on-surface-variant md:text-body-lg">
            Every gift helps sustain the worship, teaching, pastoral care, and community outreach of Deliverance Church International – Utawala.
          </p>
        </div>
        <div className="hidden gap-3 lg:col-span-7 lg:gap-4 xl:grid xl:grid-cols-2">
          {giving.purposes.map(({ title, description }, index) => {
            const Icon = icons[index]

            return (
              <article key={title} className="flex flex-col gap-2 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 sm:p-5">
                <Icon size={22} className="text-light-primary" aria-hidden="true" />
                <h3 className="font-title text-title-md text-light-primary">{title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{description}</p>
              </article>
            )
          })}
        </div>
        <aside className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 lg:col-span-7 xl:hidden">
          <h3 className="font-title text-title-sm text-light-primary">Giving Purpose</h3>
          <p className="mt-1 font-body text-body-sm text-light-on-surface-variant">
            Ministry and giving-purpose details are pending confirmation from church leadership.
          </p>
        </aside>
      </div>
    </section>
  )
}

function ClosingInvitation() {
  const { invitation } = prayerGivingContent

  return (
    <section className="border-b border-light-outline-variant bg-light-surface-container-low py-8 md:py-10 lg:py-12">
      <div className={container}>
        <div className="flex flex-col gap-5 rounded-xl bg-light-primary-container p-5 text-light-on-primary sm:p-6 md:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8 xl:p-10">
          <div className="flex max-w-xl flex-col gap-2">
            <span className="font-label text-label-md uppercase tracking-widest text-brand-gold-bright">Walk With Us</span>
            <h2 className="font-headline text-headline-md">Pray, Connect &amp; Belong at DC Utawala</h2>
            <p className="font-body text-body-md text-light-on-primary-container">{invitation.text}</p>
            {invitation.locationNeedsConfirmation && (
              <p className="font-body text-body-sm text-brand-gold-bright">
                “{invitation.locationPhrase}” wording pending church confirmation.
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/events" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-secondary-container px-5 py-3 font-label text-label-md text-light-on-secondary-container hover:bg-brand-gold sm:px-6 ${focus}`}>
              Plan Your Visit <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href="#prayer" className={`inline-flex min-h-11 items-center justify-center rounded-full border border-brand-gold-bright px-5 py-3 font-label text-label-md text-light-on-primary hover:bg-brand-maroon sm:px-6 ${focus}`}>
              Back to Prayer Form
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function PrayerGiving() {
  return (
    <>
      <Helmet>
        <title>Prayer &amp; Giving | Deliverance Church Int&apos;l Utawala</title>
        <meta name="description" content="Share a prayer request or learn about giving options at Deliverance Church International – Utawala." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/prayer-giving" />
        <meta property="og:title" content="Prayer &amp; Giving | Deliverance Church Int&apos;l Utawala" />
        <meta property="og:description" content="Share a prayer request or learn about giving options at Deliverance Church International – Utawala." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/prayer-giving" />
      </Helmet>
      <div className="flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface antialiased">
        <Header />
        <main id="top" className="flex-1">
          <section className="border-b-4 border-brand-gold bg-light-primary-container text-light-on-primary">
            <div className="mx-auto grid max-w-7xl grid-cols-1 px-5 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8 xl:gap-gutter-xl xl:px-page-margin">
              <HeroPhotoPlaceholder />
              <div className="order-2 flex flex-col gap-3 px-0 py-8 md:gap-4 md:py-10 lg:order-1 lg:col-span-6 lg:py-12 xl:py-16">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1 font-label text-label-md text-brand-gold-bright">
                  <Link to="/" className={`hover:underline ${focus}`}>Home</Link>
                  <ArrowRight size={14} aria-hidden="true" />
                  <span className="text-light-on-primary" aria-current="page">Prayer &amp; Giving</span>
                </nav>
                <h1 className="font-display text-display-lg-mobile text-balance md:text-display-md xl:text-display-lg">
                  Prayer Changes Things. <span className="italic text-brand-gold-bright">Generosity</span> Makes a Difference.
                </h1>
                <p className="max-w-prose font-body text-body-md text-light-on-primary-container md:text-body-lg">
                  Whether you need prayer or want to partner with the work of God’s Kingdom, there is a place for you here.
                </p>
                <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:flex-wrap sm:gap-3">
                  <a href="#prayer" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-secondary-container px-5 py-3 font-label text-label-md text-light-on-secondary-container hover:bg-brand-gold sm:px-6 ${focus}`}>
                    How We Can Pray for You
                  </a>
                  <a href="#giving" className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand-gold-bright px-5 py-3 font-label text-label-md text-light-on-primary hover:bg-brand-maroon sm:px-6 ${focus}`}>
                    Give Today
                  </a>
                </div>
              </div>
            </div>
          </section>

          <PrayerSection />
          <GivingSection />
          <GivingPurpose />
          <ClosingInvitation />
        </main>
        <Footer />
      </div>
    </>
  )
}
