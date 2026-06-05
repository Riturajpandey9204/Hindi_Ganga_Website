import { motion } from 'framer-motion'
import siteConfig from '../config/siteConfig'

export default function Hero(){
  return (
    <section className="mt-6 bg-white rounded-lg shadow p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
      <motion.div initial={{ x:-20, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration: 0.6 }} className="flex-1">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{siteConfig.tagline}</h1>
        <p className="mt-3 text-gray-700 text-lg">Online tutoring tailored for students in India, the UK, and the USA. One-on-one classes, exam prep and ongoing progress tracking.</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <motion.button whileHover={{ scale: 1.05 }} className="px-6 py-3 bg-brandBlue text-white rounded font-semibold hover:bg-blue-600 transition">Book Free Demo Class</motion.button>
          <a className="px-6 py-3 bg-gray-200 rounded font-semibold hover:bg-gray-300 transition text-center" href="/contact">Contact Now</a>
        </div>
      </motion.div>
      <motion.div initial={{ x:20, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration: 0.6 }} className="w-full md:w-64">
        <img alt="Tutor placeholder" src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3" className="rounded shadow-lg w-full" />
      </motion.div>
    </section>
  )
}
