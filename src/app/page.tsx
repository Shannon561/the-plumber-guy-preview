const business = {
  name: "The Plumber Guy",
  trade: "Plumber",
  phoneDisplay: "1300 586 838",
  phoneHref: "1300586838",
  email: "theplumberguy.com.au@gmail.com",
  suburb: "Underwood",
  region: "Brisbane Southside & Logan",
  license: "QBCC / Trade Licence 1173216",
  years: "Queensland owned & operated",
  googleRating: "4.9",
  reviewCount: "37",
  tagline:
    "Family-owned plumbing for Brisbane Southside and Logan, with emergency response, hot water expertise, and dependable maintenance services.",
  intro:
    "The Plumber Guy Pty Ltd is a family-owned, independent plumbing business based in Underwood and servicing Brisbane and surrounding suburbs. The business works across residential, commercial, and industrial plumbing, with a strong focus on emergency plumbing, hot water systems, and general maintenance.",
  ctaPrimary: "Call Now",
  ctaSecondary: "Request a Quote",
  areas: [
    "Underwood",
    "Cornubia",
    "Shailer Park",
    "Loganholme",
    "Springwood",
    "Brisbane Southside",
  ],
  services: [
    {
      title: "24/7 Emergency Plumbing",
      description:
        "Fast support for burst pipes, blocked drains, urgent leaks, and plumbing issues that need immediate attention.",
    },
    {
      title: "Hot Water Systems",
      description:
        "Supply, installation, servicing, and replacement of electric hot water systems and related plumbing components.",
    },
    {
      title: "Blocked Drains & Pipes",
      description:
        "Diagnosis and clearing of blocked drains, toilets, pipes, and recurring flow problems in homes and businesses.",
    },
    {
      title: "General Maintenance",
      description:
        "Reliable plumbing maintenance, tap repairs, toilet repairs, roof and guttering work, and bathroom plumbing support.",
    },
  ],
  reviews: [
    {
      name: "Local Customer",
      text: "Quick response and professional service. Reached out fast and handled the job without fuss.",
      rating: 5,
    },
    {
      name: "Local Customer",
      text: "Very easy to deal with and communicated clearly throughout the work.",
      rating: 5,
    },
    {
      name: "Local Customer",
      text: "Great service for urgent plumbing issues and hot water work.",
      rating: 5,
    },
  ],
  faqs: [
    {
      question: "Do you offer emergency plumbing?",
      answer:
        "Yes. The Plumber Guy promotes 24/7 emergency plumbing for burst pipes, blocked drains, and urgent repair work across Brisbane Southside and Logan.",
    },
    {
      question: "Can you help with hot water systems?",
      answer:
        "Yes. Hot water plumbing is presented as one of the business's strengths, including supply, installation, servicing, and replacement support.",
    },
    {
      question: "Which areas do you service?",
      answer:
        "The business is based in Underwood and services Brisbane and its surrounding suburbs, including Logan-area locations.",
    },
  ],
};

function StarRow({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} star rating`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-lg text-zinc-900">
          ★
        </span>
      ))}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-zinc-600">{description}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  const mapQuery = encodeURIComponent(`${business.suburb} QLD`);

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-3 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>{business.license}</span>
            <span>{business.years}</span>
            <span>Fully insured</span>
          </div>
          <a
            href={`tel:${business.phoneHref}`}
            className="font-semibold text-zinc-900 transition hover:opacity-70"
          >
            {business.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.06),transparent_35%)]" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
              {business.trade} · {business.region}
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-zinc-950 sm:text-6xl">
              {business.name}
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-8 text-zinc-600">
              {business.tagline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${business.phoneHref}`}
                className="inline-flex items-center justify-center rounded-2xl bg-zinc-900 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
              >
                {business.ctaPrimary}
              </a>
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-2xl border border-zinc-300 px-6 py-4 text-base font-semibold text-zinc-900 transition hover:bg-zinc-100"
              >
                {business.ctaSecondary}
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div>
                <StarRow />
                <p className="mt-2 text-sm text-zinc-600">
                  Rated {business.googleRating}/5 from {business.reviewCount} reviews
                </p>
              </div>
              <div className="h-12 w-px bg-zinc-200" />
              <div>
                <p className="text-sm font-semibold text-zinc-900">Servicing</p>
                <p className="mt-1 text-sm text-zinc-600">{business.areas.join(", ")}</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-xl">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950">
                Request a Quote
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Use this form for quote requests, maintenance jobs, or general enquiries.
              </p>

              <form className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-700">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-700">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="0400 000 000"
                    className="w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-700">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-zinc-700"
                  >
                    What do you need help with?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us a bit about the job"
                    className="w-full rounded-2xl border border-zinc-300 px-4 py-3 text-sm outline-none transition focus:border-zinc-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-zinc-900 px-6 py-4 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5"
                >
                  Send Enquiry
                </button>
              </form>

              <p className="mt-4 text-xs leading-5 text-zinc-500">
                This is currently a visual preview form and can be connected to a live email form
                endpoint before launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Built on trust, speed, and clear communication"
            description={business.intro}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Fast local response",
              "Clear, honest pricing",
              "Reliable workmanship",
              "Respectful on-site service",
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-zinc-200 p-6 shadow-sm">
                <p className="text-lg font-semibold text-zinc-900">{item}</p>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Straightforward service, practical advice, and dependable support for urgent and
                  everyday plumbing needs.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Services"
            title={`Professional ${business.trade.toLowerCase()} services in ${business.region}`}
            description="Clear service summaries help customers quickly confirm that you do the type of work they need."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {business.services.map((service) => (
              <article
                key={service.title}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-zinc-900">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Reviews"
            title="Social proof that helps convert enquiries"
            description="For plumbing, customer trust matters more than polished visuals. Reviews and clear service coverage do the heavy lifting."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {business.reviews.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <StarRow count={review.rating} />
                <p className="mt-4 text-sm leading-6 text-zinc-600">“{review.text}”</p>
                <p className="mt-4 text-sm font-semibold text-zinc-900">{review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Service Areas"
            title="Local coverage that supports trust and visibility"
            description="A clear service area helps customers know they are in range and supports local search relevance."
          />
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-8 shadow-sm">
            <div className="flex flex-wrap gap-3">
              {business.areas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700"
                >
                  {area}
                </span>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-zinc-200">
              <iframe
                title="Service area map"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQs"
            title="Answer the common questions before they become objections"
            description="This helps reduce hesitation and adds useful content without making the page feel cluttered."
          />
          <div className="mt-10 space-y-4">
            {business.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
              >
                <summary className="cursor-pointer list-none text-lg font-semibold text-zinc-900">
                  {faq.question}
                </summary>
                <p className="mt-4 text-sm leading-6 text-zinc-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="quote" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="rounded-[2rem] bg-zinc-900 px-8 py-10 text-white shadow-xl sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
                Ready to book?
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Need a reliable {business.trade.toLowerCase()} in {business.region}?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
                Make the next step obvious. For this kind of business, the site should point people
                to the phone number and quote request quickly.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={`tel:${business.phoneHref}`}
                className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-4 text-base font-semibold text-zinc-900 transition hover:-translate-y-0.5"
              >
                Call {business.phoneDisplay}
              </a>
              <a
                href={`mailto:${business.email}`}
                className="inline-flex items-center justify-center rounded-2xl border border-zinc-700 px-6 py-4 text-base font-semibold text-white transition hover:bg-zinc-800"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="font-semibold text-zinc-900">{business.name}</p>
            <p className="mt-1">
              {business.region} · {business.phoneDisplay} · {business.email}
            </p>
          </div>
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
