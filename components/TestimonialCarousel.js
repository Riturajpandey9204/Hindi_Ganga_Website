import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TestimonialCarousel({ items = [] }){
  const [i, setI] = useState(0)
  useEffect(()=>{
    const t = setInterval(()=> setI(x => (x+1) % items.length), 5000)
    return ()=> clearInterval(t)
  },[items.length])
  if(!items.length) return null
  const it = items[i]
  return (
    <AnimatePresence mode="wait">
      <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-8 bg-white rounded shadow">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brandBlue text-white rounded-full flex items-center justify-center font-bold">{it.name[0]}</div>
          <div>
            <div className="font-semibold">{it.name}</div>
            <div className="text-sm text-gray-500">{it.from}</div>
          </div>
        </div>
        <p className="mt-4 text-gray-700 italic">"{it.text}"</p>
        <div className="mt-4 flex justify-center gap-2">
          {items.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} className={`w-2 h-2 rounded-full transition ${idx === i ? 'bg-brandBlue' : 'bg-gray-300'}`}></button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
