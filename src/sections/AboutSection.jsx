import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="aboutus" className="relative overflow-hidden py-20 md:py-28 pt-5 bg-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-white" />

        <motion.div
          className="absolute top-12 left-[-30px] h-36 w-36 rounded-full bg-[#1A56DB]/10 blur-3xl"
          animate={{ x: [0, 14, 0], y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute bottom-10 right-[-24px] h-40 w-40 rounded-full bg-[#1B1B2F]/10 blur-3xl"
          animate={{ x: [0, -12, 0], y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="min-w-0"
          >
            <img
              src="/AboutImg.png"
              alt="Storly platform"
              className="w-full max-w-full rounded-2xl shadow-xl"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="min-w-0"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#E6F1FB] text-[#1A56DB] text-xs font-semibold px-4 py-2 rounded-full mb-4">
              <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
              About Storly
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 leading-tight text-[#1B1B2F]">
              Empowering Creators to Build Their Own{" "}
              <span className="text-[#1A56DB]">Digital Storefront</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-500 mb-6">
              Storly is a modern commerce platform built for creators,
              entrepreneurs, and small businesses who want to sell online
              without the complexity of traditional ecommerce platforms.
            </p>

            <p className="text-base sm:text-lg text-gray-500 mb-8">
              Our mission is to simplify online selling by giving creators a
              powerful storefront, product management tools, and analytics —
              all in one place.
            </p>

            {/* Checklist */}
            <div className="space-y-3 mb-8">
              {[
                "Creator-first platform",
                "Simple store management",
                "Built for modern digital commerce",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#1A56DB] flex items-center justify-center shrink-0">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-[#1B1B2F] font-medium text-sm">{item}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#registration"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1A56DB] text-white text-sm font-semibold rounded-full hover:bg-[#1648c0] transition"
            >
              Get Started Free
            </a>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;

// import { motion } from "framer-motion";

// const AboutSection = () => {
//   return (
//     <section id="aboutus" className="relative overflow-hidden py-20 md:py-28 pt-5">
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_rgba(139,92,246,0.12),_transparent_30%),radial-gradient(circle_at_right,_rgba(236,72,153,0.12),_transparent_30%)]" />
//         <motion.div className="absolute top-12 left-[-30px] h-36 w-36 rounded-full bg-purple-200/35 blur-3xl" animate={{ x: [0, 14, 0], y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} />
//         <motion.div className="absolute bottom-10 right-[-24px] h-40 w-40 rounded-full bg-pink-200/35 blur-3xl" animate={{ x: [0, -12, 0], y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }} />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6">
//         <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
//           <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="min-w-0">
//             <img src="/AboutImg.png" alt="Storly platform" className="w-full max-w-full rounded-2xl shadow-xl" />
//           </motion.div>

//           <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="min-w-0">
//             <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 leading-tight">Empowering Creators to Build Their Own Digital Storefront</h2>
//             <p className="text-base sm:text-lg text-gray-600 mb-6">Storly is a modern commerce platform built for creators, entrepreneurs, and small businesses who want to sell online without the complexity of traditional ecommerce platforms.</p>
//             <p className="text-base sm:text-lg text-gray-600 mb-8">Our mission is to simplify online selling by giving creators a powerful storefront, product management tools, and analytics, all in one place.</p>

//             <div className="space-y-3">
//               <div className="flex items-start gap-3"><span className="text-green-500 text-xl shrink-0">✓</span><p>Creator-first platform</p></div>
//               <div className="flex items-start gap-3"><span className="text-green-500 text-xl shrink-0">✓</span><p>Simple store management</p></div>
//               <div className="flex items-start gap-3"><span className="text-green-500 text-xl shrink-0">✓</span><p>Built for modern digital commerce</p></div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;
