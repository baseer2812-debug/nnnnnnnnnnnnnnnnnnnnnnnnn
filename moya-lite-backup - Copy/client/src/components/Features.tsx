import { motion } from "framer-motion";
import { Droplets, Truck, Award, Users } from "lucide-react";

const features = [
  {
    icon: Droplets,
    title: "7-Stage Filtration",
    desc: "Ultra-purified through our advanced multi-stage system for perfect mineral balance.",
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    icon: Truck,
    title: "Daily Fresh Delivery",
    desc: "Bottled fresh and delivered directly to your doorstep within 24 hours.",
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    icon: Award,
    title: "Premium Quality",
    desc: "Experience luxury hydration at an honest, accessible price point.",
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    icon: Users,
    title: "Family Trusted",
    desc: "The preferred choice for thousands of health-conscious families and businesses.",
    color: "text-orange-400",
    bg: "bg-orange-400/10"
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-muted/50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Why Choose <span className="text-purple-600">Moya Lite?</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We don't just bottle water; we craft purity. Discover the difference in every drop.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-8 rounded-2xl relative group overflow-hidden border-b-4 border-b-transparent hover:border-b-purple-600 transition-all duration-300"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-16 -mt-16 opacity-20 ${feature.bg}`} />
              
              <div className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.color} float-element`} />
              </div>
              
              <h3 className="text-xl font-bold font-display mb-3 group-hover:text-purple-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
