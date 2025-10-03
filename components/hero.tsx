export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0">
        <img
          src="/images/studio-interior.jpg"
          alt="Studio interior crafted from garment waste"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-5xl mx-auto space-y-8">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-primary-foreground">
            LOOM AND LIVING
          </h1>
          <div className="h-px w-32 mx-auto bg-secondary" />
          <p className="text-xl md:text-2xl text-primary-foreground/90 font-light tracking-wide max-w-3xl mx-auto text-balance">
            Where Western design meets sustainable innovation. A studio crafted entirely from the waste we create.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-primary-foreground/70 font-mono">
            <span>Design Studio</span>
            <span className="w-1 h-1 rounded-full bg-secondary" />
            <span>Photo Studio</span>
            <span className="w-1 h-1 rounded-full bg-secondary" />
            <span>Zero Waste</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-primary-foreground/50"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  )
}
