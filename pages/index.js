import HeadSEO from '../components/SEO'
import Hero from '../components/Hero'
import SubjectCard from '../components/SubjectCard'
import TestimonialCarousel from '../components/TestimonialCarousel'
import PricingCard from '../components/PricingCard'
import siteConfig from '../config/siteConfig'
import { motion } from 'framer-motion'

export default function Home() {
  const subjects = [
    { key: 'math', title: 'Mathematics', icon: '∑', desc: 'Concept-first approach to arithmetic, algebra, geometry.' },
    { key: 'science', title: 'Science', icon: '🔬', desc: 'Interactive experiments and conceptual clarity.' },
    { key: 'english', title: 'English', icon: '✍️', desc: 'Reading, writing and grammar with confidence.' },
    { key: 'hindi', title: 'Hindi', icon: '📚', desc: 'Language skills and literature.' },
    { key: 'cs', title: 'Computer Science', icon: '💻', desc: 'Foundations of computing and coding.' }
  ]

  return (
    <>
      <HeadSEO title={siteConfig.siteName} description={siteConfig.description} />
      <main className="container mx-auto px-4">
        <Hero />

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800">Subjects Offered</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {subjects.map(s => (
              <SubjectCard key={s.key} icon={s.icon} title={s.title} desc={s.desc} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800">Classes</h2>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="p-6 bg-white rounded-lg shadow">Class 1 to Class 5</div>
            <div className="p-6 bg-white rounded-lg shadow">Class 6 to Class 8</div>
            <div className="p-6 bg-white rounded-lg shadow">Class 9 and 10</div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800">Why Choose Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            {['One-on-One Classes','Personalized Attention','Interactive Learning','Flexible Scheduling','International Students Welcome','Exam Preparation'].map((t)=> (
              <div key={t} className="p-4 bg-white rounded shadow">{t}</div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800">Student Success</h2>
          <TestimonialCarousel items={siteConfig.testimonials} />
        </section>

        <section className="mt-12 mb-12">
          <h2 className="text-2xl font-semibold text-gray-800">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <PricingCard {...siteConfig.pricing.individual} />
            <PricingCard {...siteConfig.pricing.monthly} />
            <PricingCard {...siteConfig.pricing.premium} />
          </div>
        </section>
      </main>
    </>
  )
}
