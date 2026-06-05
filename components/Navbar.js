import Link from 'next/link'
import { useState, useEffect } from 'react'
import DarkModeToggle from './DarkModeToggle'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  useEffect(()=>{
    const onScroll = ()=> setOpen(false)
    window.addEventListener('scroll', onScroll)
    return ()=> window.removeEventListener('scroll', onScroll)
  },[])

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/"><a className="font-bold text-lg text-brandBlue">Ritu Raj Learning</a></Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/"><a className="hover:text-brandBlue transition">Home</a></Link>
          <Link href="/about"><a className="hover:text-brandBlue transition">About</a></Link>
          <Link href="/subjects"><a className="hover:text-brandBlue transition">Subjects</a></Link>
          <Link href="/blog"><a className="hover:text-brandBlue transition">Blog</a></Link>
          <Link href="/contact"><a className="hover:text-brandBlue transition">Contact</a></Link>
          <DarkModeToggle />
          <button className="ml-2 px-4 py-2 bg-brandBlue text-white rounded hover:bg-brandPurple transition">Book Demo</button>
        </nav>
        <div className="md:hidden flex items-center gap-2">
          <DarkModeToggle />
          <button onClick={()=>setOpen(!open)} aria-label="Menu" className="p-2">{open? '✕':'☰'}</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="p-4 flex flex-col gap-3">
            <Link href="/"><a>Home</a></Link>
            <Link href="/about"><a>About</a></Link>
            <Link href="/subjects"><a>Subjects</a></Link>
            <Link href="/blog"><a>Blog</a></Link>
            <Link href="/contact"><a>Contact</a></Link>
            <button className="mt-2 w-full px-4 py-2 bg-brandBlue text-white rounded">Book Demo</button>
          </div>
        </div>
      )}
    </header>
  )
}
