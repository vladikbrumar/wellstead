import type { Metadata } from "next"
import BeforeAfterSlider from "../components/BeforeAfterSlider"
import CtaBanner from "../components/CtaBanner"

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "See the WELLSTEAD difference. Browse our before and after gallery showcasing our cleaning and repair transformations.",
}

const projects = [
  {
    title: "Capitol Hill Kitchen Deep Clean",
    beforeImage: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
    category: "Deep Cleaning",
  },
  {
    title: "Ballard Bathroom Refresh",
    beforeImage: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80",
    category: "Cleaning + Repairs",
  },
  {
    title: "Queen Anne Living Room Detail",
    beforeImage: "https://images.unsplash.com/photo-1628744876657-d62e2a048641?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
    category: "Deep Cleaning",
  },
  {
    title: "Fremont Move-Out Service",
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    category: "Move-Ready",
  },
  {
    title: "West Seattle Kitchen Restoration",
    beforeImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
    category: "Handyman + Cleaning",
  },
  {
    title: "Bellevue Condo Turnaround",
    beforeImage: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80",
    category: "Move-Ready",
  },
  {
    title: "Wallingford Bathroom Transformation",
    beforeImage: "https://images.unsplash.com/photo-1604709177225-055f99402ea3?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80",
    category: "Deep Cleaning",
  },
  {
    title: "Georgetown Home Refresh",
    beforeImage: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    afterImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    category: "Move-Ready",
  },
]

export default function WorkPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[var(--surface)] to-[var(--bg)]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading mb-6">
              See the{" "}
              <span className="text-[var(--accent)]">WELLSTEAD</span>{" "}
              difference
            </h1>
            <p className="text-lg md:text-xl text-[var(--muted)] max-w-3xl mx-auto">
              Every project tells a story of transformation. Browse our gallery to
              see how we restore homes to pristine condition.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16">
            {projects.map((project, index) => (
              <div key={index} className="max-w-5xl mx-auto w-full">
                <div className="mb-6">
                  <div className="flex items-center gap-4 mb-2">
                    <h2 className="text-2xl md:text-3xl font-bold font-heading">
                      {project.title}
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-[var(--muted)]">
                    Drag the slider to compare before and after
                  </p>
                </div>

                <BeforeAfterSlider
                  beforeImage={project.beforeImage}
                  afterImage={project.afterImage}
                  beforeAlt={`${project.title} - Before`}
                  afterAlt={`${project.title} - After`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to transform your space?"
        description="Experience the same exceptional results in your own home. Book your service today."
      />
    </div>
  )
}
