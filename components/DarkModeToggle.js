import { useEffect, useState } from 'react'

export default function DarkModeToggle(){
  const [mode, setMode] = useState('light')
  useEffect(()=>{
    const saved = localStorage.getItem('theme') || 'light'
    setMode(saved)
    document.documentElement.classList.toggle('dark', saved === 'dark')
  },[])
  const toggle = ()=>{
    const next = mode === 'dark' ? 'light' : 'dark'
    setMode(next)
    document.documentElement.classList.toggle('dark', next === 'dark')
    localStorage.setItem('theme', next)
  }
  return (
    <button onClick={toggle} aria-label="Toggle dark mode" className="p-2 rounded hover:bg-gray-200">
      {mode === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}
