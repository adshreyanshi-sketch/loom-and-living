export function Contact() {
  return (
    <section id="contact" className="py-32 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <div className="text-sm font-mono text-secondary tracking-wider">GET IN TOUCH</div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight">Visit our studio</h2>
            <p className="text-xl text-muted-foreground text-balance">
              Experience the space where waste becomes wonder. Schedule a tour or commission a piece.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-mono text-secondary mb-2">LOCATION</h3>
                <p className="text-lg">
                  123 Pioneer Street
                  <br />
                  Austin, Texas 78701
                </p>
              </div>
              <div>
                <h3 className="text-sm font-mono text-secondary mb-2">HOURS</h3>
                <p className="text-lg">
                  Monday - Friday: 9am - 6pm
                  <br />
                  Saturday: By appointment
                  <br />
                  Sunday: Closed
                </p>
              </div>
              <div>
                <h3 className="text-sm font-mono text-secondary mb-2">CONTACT</h3>
                <p className="text-lg">
                  hello@loomandliving.com
                  <br />
                  +1 (512) 555-0123
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 bg-background border border-border rounded focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 bg-background border border-border rounded focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <textarea
                placeholder="Tell us about your project"
                rows={5}
                className="w-full px-4 py-3 bg-background border border-border rounded focus:outline-none focus:ring-2 focus:ring-secondary resize-none"
              />
              <button className="w-full bg-primary text-primary-foreground px-8 py-4 rounded font-medium hover:bg-primary/90 transition-colors">
                Send Message
              </button>
            </div>
          </div>

          <div className="aspect-[21/9] relative rounded overflow-hidden">
            <img
              src="/western-design-studio-exterior-rustic-building-tex.jpg"
              alt="Studio exterior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <footer className="container mx-auto px-6 pt-20 pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div>© 2025 Loom and Living. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-foreground transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Pinterest
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </section>
  )
}
