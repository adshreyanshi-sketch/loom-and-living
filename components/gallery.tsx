"use client"

import { useState } from "react"

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all")

  const categories = ["all", "garments", "studio", "details"]

  const images = [
    {
      src: "/images/patchwork-sofa.jpg",
      category: "studio",
      title: "Patchwork Sofa",
    },
    {
      src: "/images/fabric-vase.jpg",
      category: "details",
      title: "Textile Waste Vase",
    },
    {
      src: "/images/studio-active.jpg",
      category: "studio",
      title: "Active Studio Space",
    },
    {
      src: "/images/patchwork-table.jpg",
      category: "details",
      title: "Fabric Scrap Table",
    },
    {
      src: "/images/fabric-chair.jpg",
      category: "studio",
      title: "Upcycled Fabric Chair",
    },
    {
      src: "/images/elegant-showroom.jpg",
      category: "garments",
      title: "Elegant Showroom",
    },
    {
      src: "/images/denim-bench.jpg",
      category: "details",
      title: "Denim Waste Bench",
    },
    {
      src: "/images/studio-interior.jpg",
      category: "studio",
      title: "Studio Interior",
    },
  ]

  const filteredImages = activeCategory === "all" ? images : images.filter((img) => img.category === activeCategory)

  return (
    <section id="gallery" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 space-y-4">
          <div className="text-sm font-mono text-secondary tracking-wider">GALLERY</div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">Our work & space</h2>
        </div>

        <div className="flex items-center justify-center gap-4 mb-16 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-square relative overflow-hidden rounded">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-primary-foreground text-xl font-bold text-center px-4">{image.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
