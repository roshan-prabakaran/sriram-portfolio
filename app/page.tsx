"use client"

import { useEffect, useState } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/sections/hero"
import About from "@/components/sections/about"
import Skills from "@/components/sections/skills"
import Projects from "@/components/sections/projects"
import Customers from "@/components/sections/customers"
import Contact from "@/components/sections/contact"
import Footer from "@/components/footer"

export default function Home() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="bg-black text-white overflow-x-hidden">
      <Navigation />
      <Hero scrollY={scrollY} />
      <About />
      <Skills />
      <Projects />
      <Customers />
      <Contact />
      <Footer />
    </main>
  )
}
