import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

export function SocialGallery() {
  const posts = [
    { url: "https://www.instagram.com/p/DSE3duzDape/embed" },
    { url: "https://www.instagram.com/p/DRfK04ikgjI/embed" },
    { url: "https://www.instagram.com/p/DRRSf6tjc63/embed" },
  ];

  return (
    <section id="gallery" className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl font-display font-bold mb-4">Follow the Freshness</h2>
            <p className="text-muted-foreground text-lg">
              Join our community on Instagram and see how Moya Lite is refreshing lives every day.
            </p>
          </motion.div>
          
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-800 rounded-full shadow-sm hover:shadow-md transition-all font-semibold"
          >
            <Instagram className="w-5 h-5 text-pink-500" />
            <span>@moyalite</span>
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-xl bg-white dark:bg-black h-[500px]"
            >
              <iframe
                src={post.url}
                className="w-full h-full border-none"
                allowTransparency
              />
            </motion.div>
          ))}
        </div>

        {/* Factory Video Section */}
        <div id="factory" className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-2xl bg-black relative max-w-4xl mx-auto h-[500px] md:h-[600px]"
          >
             <iframe
                src="https://www.instagram.com/reel/DLSbNucyh-Z/embed?autoplay=1"
                className="w-full h-full border-none"
                allowTransparency
                allow="autoplay"
              />
              <div className="absolute top-6 left-6 z-10">
                <span className="px-4 py-2 bg-purple-600 text-white font-bold rounded-full text-sm">
                  Inside Our Factory
                </span>
              </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
