import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 lg:col-span-2 text-center lg:text-left"
          >
            <div className="inline-block px-4 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-semibold tracking-wide uppercase">
              Our Story
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
              Crafted for <br/>
              <span className="liquid-text" data-text="Pure Refreshment">Pure Refreshment</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Moya Lite isn't just water—it's a commitment to your health. We deliver ultra-purified, mineral-balanced drinking water crafted through an advanced 7-stage purification system designed to remove impurities while retaining essential minerals.
            </p>
            
            <div className="p-6 glass-card rounded-xl border-l-4 border-purple-600 max-w-2xl mx-auto lg:mx-0">
              <p className="text-foreground font-medium italic">
                "We believe everyone deserves access to premium quality water without the premium price tag. That's the Moya Lite promise."
              </p>
            </div>
            
            <button 
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
              className="text-purple-600 hover:text-purple-700 font-semibold transition-colors flex items-center gap-2 group mx-auto lg:mx-0"
            >
              Learn Why We Are The Best 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
