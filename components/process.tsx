export function Process() {
  const steps = [
    {
      number: "01",
      title: "Design & Cut",
      description:
        "Premium Western wear is designed and cut from the finest leather and denim. Every pattern is optimized, but waste is inevitable.",
    },
    {
      number: "02",
      title: "Collect & Sort",
      description:
        "Offcuts, scraps, and by-products are carefully collected and sorted by material type, color, and texture. Nothing is discarded.",
    },
    {
      number: "03",
      title: "Reimagine & Build",
      description:
        "Waste becomes walls, furniture, and fixtures. Our studio space evolves with every garment we produce, a living archive of our work.",
    },
    {
      number: "04",
      title: "Photograph & Share",
      description:
        "Finished pieces are photographed in the very space built from their creation. The story comes full circle.",
    },
  ]

  return (
    <section id="process" className="py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <div className="text-sm font-mono text-secondary tracking-wider">OUR PROCESS</div>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight">From garment to gallery</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="space-y-4">
              <div className="text-6xl font-bold text-secondary/30">{step.number}</div>
              <h3 className="text-2xl font-bold">{step.title}</h3>
              <p className="text-primary-foreground/80 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 border border-primary-foreground/20 rounded">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">0kg</div>
              <div className="text-sm text-primary-foreground/70">Waste to landfill annually</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <div className="text-sm text-primary-foreground/70">Unique material pieces in our walls</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-sm text-primary-foreground/70">Circular design philosophy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
