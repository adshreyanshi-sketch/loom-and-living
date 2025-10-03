import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Studio } from "@/components/studio"
import { Process } from "@/components/process"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Studio />
      <Process />
      <Gallery />
      <Contact />
    </main>
  )
}
