import { motion } from 'framer-motion'

export default function SubjectCard({ icon, title, desc }){
  return (
    <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded shadow hover:shadow-lg transition">
      <div className="text-4xl">{icon}</div>
      <h3 className="mt-3 font-semibold text-lg">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
      <div className="mt-4">
        <button className="px-4 py-2 bg-brandPurple text-white rounded hover:bg-purple-800 transition">Learn More</button>
      </div>
    </motion.div>
  )
}
