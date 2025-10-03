export function About() {
  return (
    <section id="about" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="text-sm font-mono text-secondary tracking-wider">OUR PHILOSOPHY</div>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-balance">Every scrap tells a story</h2>
            </div>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                At Loom and Living, we believe that waste is just a design challenge waiting to be solved. Every piece
                of leather, every denim offcut, every thread and button from our Western wear production finds new life
                in our studio walls.
              </p>
              <p>
                Our space is a living testament to circular design—where the by-products of creating beautiful garments
                become the canvas for our creative work. The same hands that craft premium Western wear also build the
                environment where it's photographed and showcased.
              </p>
              <p className="text-foreground font-medium">
                This isn't just sustainability. It's a complete reimagining of what a design studio can be.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] relative">
              <img
                src="/western-leather-jacket-hanging-on-wall-made-of-den.jpg"
                alt="Western garment in sustainable studio"
                className="w-full h-full object-cover rounded"
              />
              <div className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground p-8 rounded max-w-xs">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-sm">of our studio materials sourced from production waste</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
