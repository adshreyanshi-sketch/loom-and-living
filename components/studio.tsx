export function Studio() {
  const features = [
    {
      title: "Design Workshop",
      description:
        "Where Western wear comes to life. Pattern cutting, leather working, and garment construction surrounded by the materials that inspire us.",
      image: "/images/elegant-showroom.jpg",
    },
    {
      title: "Photo Studio",
      description:
        "Professional photography space with backdrops and props crafted from textile waste. Every shoot celebrates the materials we work with.",
      image: "/images/studio-active.jpg",
    },
    {
      title: "Material Library",
      description:
        "Walls lined with organized scraps, sorted by color and texture. Our waste becomes our palette, our inspiration, our architecture.",
      image: "/images/fabric-vase.jpg",
    },
  ]

  return (
    <section id="studio" className="py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <div className="text-sm font-mono text-secondary tracking-wider">DUAL FUNCTIONALITY</div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">One space, two studios</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Design and photography united in a space built from what others discard
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="aspect-[4/5] relative overflow-hidden rounded mb-6">
                <img
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-secondary transition-colors">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
