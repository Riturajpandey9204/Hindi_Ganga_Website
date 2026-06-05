import { motion } from 'framer-motion'

export default function PricingCard({ title, price, features = [] }){
  return (
    <motion.div whileHover={{ y: -5 }} className="p-6 bg-white rounded shadow hover:shadow-lg transition flex flex-col">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
      <div className="text-3xl font-bold mt-3 text-brandBlue">{price}</div>
      <ul className="mt-4 space-y-2 flex-1">
        {features.map((f,idx)=> <li key={idx} className="text-gray-600">✓ {f}</li>)}
      </ul>
      <motion.button whileHover={{ scale: 1.05 }} className="mt-6 px-4 py-3 bg-brandBlue text-white rounded font-semibold hover:bg-blue-600 transition w-full">Get Started</motion.button>
    </motion.div>
  )
}
