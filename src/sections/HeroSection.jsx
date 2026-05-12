import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center justify-center pt-28 md:pt-40 pb-16 md:pb-20 scroll-mt-24 md:scroll-mt-34"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-white" />

        <motion.div
          className="absolute top-20 left-[-40px] h-40 w-40 rounded-full bg-[#1A56DB]/10 blur-3xl"
          animate={{ x: [0, 18, 0], y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        />

        <motion.div
          className="absolute bottom-16 right-[-30px] h-44 w-44 rounded-full bg-[#1B1B2F]/10 blur-3xl"
          animate={{ x: [0, -16, 0], y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 text-center flex flex-col items-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 bg-[#E6F1FB] text-[#1A56DB] text-xs font-semibold px-4 py-2 rounded-full"
        >
          <span className="w-2 h-2 rounded-full bg-[#1A56DB] animate-pulse"></span>
          Store. Simplified.
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight sm:leading-[1.08] tracking-tight max-w-5xl mx-auto text-[#1B1B2F]"
        >
          One Store Link for{" "}
          <span className="text-[#1A56DB]">Everything You Sell</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 md:mt-6 text-gray-500 text-[15px] sm:text-base md:text-lg max-w-xs sm:max-w-xl mx-auto leading-8 sm:leading-relaxed"
        >
          Storly lets creators and businesses launch a beautiful mini-store,
          sell products, and manage customers without building a full ecommerce website.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto"
        >
          
          <a
            href="#registration"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-white text-sm font-semibold rounded-full bg-[#1A56DB] hover:bg-[#1648c0] shadow-lg transition"
          >
            Create Your Store
            <ArrowUpRight size={16} />
          </a>

          <a
            href="#services"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-sm font-semibold rounded-full border border-[#1A56DB] text-[#1A56DB] hover:bg-[#E6F1FB] transition"
          >
            Explore Demo
            <ArrowUpRight size={16} />
          </a>

        </motion.div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex items-center gap-6 text-xs text-gray-400 justify-center flex-wrap"
        >
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]"></span>
            Free to start
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]"></span>
            No coding needed
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]"></span>
            Built for Indian sellers
          </span>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;

// import { motion } from "framer-motion";
// import { ArrowUpRight } from "lucide-react";

// const HeroSection = () => {
//   return (
//     <section
//       id="home"
//       className="relative overflow-hidden min-h-screen flex items-center justify-center pt-28 md:pt-40 pb-16 md:pb-20 scroll-mt-24 md:scroll-mt-34"
//     >
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.14),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.14),_transparent_30%)]" />
//         <motion.div className="absolute top-20 left-[-40px] h-40 w-40 rounded-full bg-purple-200/40 blur-3xl" animate={{ x: [0, 18, 0], y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }} />
//         <motion.div className="absolute bottom-16 right-[-30px] h-44 w-44 rounded-full bg-pink-200/40 blur-3xl" animate={{ x: [0, -16, 0], y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} />
//       </div>

//       <div className="max-w-6xl mx-auto px-5 sm:px-6 text-center flex flex-col items-center">
//         <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight sm:leading-[1.08] tracking-tight max-w-5xl mx-auto">
//           One Store Link for{" "}
//           <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
//             Everything You Sell
//           </span>
//         </motion.h1>

//         <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mt-5 md:mt-6 text-gray-600 text-[15px] sm:text-base md:text-lg max-w-xs sm:max-w-xl mx-auto leading-8 sm:leading-relaxed">
//           Storly lets creators and businesses launch a beautiful mini-store, sell products, and manage customers without building a full ecommerce website.
//         </motion.p>

//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full sm:w-auto">
//           <a href="#registration" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-white text-sm font-semibold rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:opacity-90 transition">
//             Create Your Store
//             <ArrowUpRight size={16} />
//           </a>
//           <a href="#services" className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 text-sm font-semibold rounded-full border border-gray-300 hover:bg-gray-100 transition">
//             Explore Demo
//             <ArrowUpRight size={16} />
//           </a>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;
