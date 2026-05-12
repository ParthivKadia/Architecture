import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic Plan",
    monthly: 99,
    yearly: 999,
    features: [
      "Store & Product Management",
      "Analytics & Insights",
      "Secure Payments",
      "Business Tools",
      "Customer Growth",
    ],
  },
  {
    name: "Premium Plan",
    monthly: 299,
    yearly: 2999,
    features: [
      "Store & Product Management",
      "Advanced Analytics & Insights",
      "Secure Payments",
      "Enhanced Business Tools",
      "Priority Customer Growth",
    ],
    popular: true,
  },
];

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="relative overflow-hidden py-20 md:py-24 bg-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <motion.div
          className="absolute top-0 left-[-40px] h-52 w-52 md:h-80 md:w-80 rounded-full bg-[#1A56DB]/08 blur-3xl"
          animate={{ x: [0, 20, 0], y: [0, 16, 0] }}
          transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-[-30px] h-48 w-48 md:h-72 md:w-72 rounded-full bg-[#1B1B2F]/06 blur-3xl"
          animate={{ x: [0, -18, 0], y: [0, -14, 0] }}
          transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-[#E6F1FB] text-[#1A56DB] text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
            Pricing Plans
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1B2F]">
            Simple, Transparent{" "}
            <span className="text-[#1A56DB]">Pricing</span>
          </h2>
          <p className="mt-3 text-gray-500 text-base max-w-xl mx-auto">
            Choose the plan that fits your business. Upgrade anytime.
          </p>
        </motion.div>

        {/* Toggle */}
        <div className="flex justify-center mb-12 items-center gap-4">
          <span className={`text-sm font-semibold ${!isYearly ? "text-[#1B1B2F]" : "text-gray-400"}`}>
            Monthly
          </span>
          <button
            className={`w-14 h-7 rounded-full p-1 transition-colors ${
              isYearly ? "bg-[#1A56DB]" : "bg-gray-300"
            }`}
            onClick={() => setIsYearly(!isYearly)}
          >
            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                isYearly ? "translate-x-7" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-sm font-semibold ${isYearly ? "text-[#1B1B2F]" : "text-gray-400"}`}>
            Yearly
            <span className="ml-2 text-xs bg-[#E6F1FB] text-[#1A56DB] px-2 py-0.5 rounded-full">
              Save 20%
            </span>
          </span>
        </div>

        {/* Cards */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`w-full md:flex-1 rounded-2xl p-6 sm:p-8 transition-transform duration-300 relative border ${
                plan.popular
                  ? "bg-[#1A56DB] text-white border-[#1A56DB] shadow-[0_8px_40px_rgba(26,86,219,0.25)]"
                  : "bg-white text-[#1B1B2F] border-gray-200 shadow-sm hover:border-[#1A56DB] hover:shadow-[0_8px_30px_rgba(26,86,219,0.12)]"
              }`}
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute top-[-14px] left-1/2 -translate-x-1/2 bg-[#1B1B2F] text-white font-bold px-5 py-1.5 rounded-full shadow-lg text-xs whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <h3 className={`text-2xl font-semibold mb-2 ${plan.popular ? "text-white" : "text-[#1B1B2F]"}`}>
                {plan.name}
              </h3>

              <p className={`text-3xl font-bold mb-6 ${plan.popular ? "text-white" : "text-[#1A56DB]"}`}>
                ₹{isYearly ? plan.yearly : plan.monthly}
                <span className="text-sm font-normal ml-1 opacity-80">
                  {isYearly ? "/ year" : "/ month"}
                </span>
              </p>

              <ul className="mb-8 text-left space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      plan.popular ? "bg-white/20" : "bg-[#E6F1FB]"
                    }`}>
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path
                          d="M1 4L3.5 6.5L9 1"
                          stroke={plan.popular ? "white" : "#1A56DB"}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className={`text-sm ${plan.popular ? "text-white/90" : "text-gray-600"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  plan.popular
                    ? "bg-white text-[#1A56DB] hover:bg-gray-100"
                    : "bg-[#1A56DB] text-white hover:bg-[#1648c0]"
                }`}
              >
                {isYearly ? `Get ${plan.name} Yearly` : `Get ${plan.name} Monthly`}
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PricingSection;

// import { useState } from "react";
// import { motion } from "framer-motion";

// const plans = [
//   { name: "Basic Plan", monthly: 99, yearly: 999, features: ["Store & Product Management", "Analytics & Insights", "Secure Payments", "Business Tools", "Customer Growth"] },
//   { name: "Premium Plan", monthly: 299, yearly: 2999, features: ["Store & Product Management", "Advanced Analytics & Insights", "Secure Payments", "Enhanced Business Tools", "Priority Customer Growth"], popular: true },
// ];

// const Particle = ({ size, color, xStart, yStart, xEnd, yEnd, duration }) => (
//   <motion.div className={`absolute rounded-full ${color}`} style={{ width: size, height: size, top: yStart, left: xStart }} animate={{ x: xEnd, y: yEnd }} transition={{ repeat: Infinity, duration, ease: "easeInOut", repeatType: "mirror" }} />
// );

// const PricingSection = () => {
//   const [isYearly, setIsYearly] = useState(false);

//   return (
//     <section id="pricing" className="relative overflow-hidden py-20 md:py-24">
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.12),_transparent_28%)]" />
//         <motion.div className="absolute top-0 left-[-40px] h-52 w-52 md:h-80 md:w-80 rounded-full bg-purple-200/40 blur-3xl" animate={{ x: [0, 20, 0], y: [0, 16, 0] }} transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }} />
//         <motion.div className="absolute bottom-0 right-[-30px] h-48 w-48 md:h-72 md:w-72 rounded-full bg-pink-200/40 blur-3xl" animate={{ x: [0, -18, 0], y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }} />
//         <Particle size={6} color="bg-indigo-400/70" xStart="10%" yStart="20%" xEnd={22} yEnd={-10} duration={15} />
//         <Particle size={4} color="bg-pink-400/70" xStart="70%" yStart="10%" xEnd={-16} yEnd={16} duration={20} />
//       </div>

//       <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
//         <motion.h2 className="text-3xl sm:text-4xl font-bold mb-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Pricing Plans</motion.h2>

//         <div className="flex justify-center mb-12 items-center gap-4">
//           <span className={!isYearly ? "text-gray-900 font-semibold" : "text-gray-400"}>Monthly</span>
//           <button className={`w-14 h-7 rounded-full p-1 transition-colors ${isYearly ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" : "bg-gray-300"}`} onClick={() => setIsYearly(!isYearly)}>
//             <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${isYearly ? "translate-x-7" : "translate-x-0"}`} />
//           </button>
//           <span className={isYearly ? "text-gray-900 font-semibold" : "text-gray-400"}>Yearly</span>
//         </div>

//         <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-stretch">
//           {plans.map((plan, index) => (
//             <motion.div key={index} className={`w-full md:flex-1 rounded-2xl p-6 sm:p-8 shadow-xl transition-transform duration-300 relative ${plan.name === "Premium Plan" ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white" : "bg-white text-gray-900"}`} whileHover={{ scale: 1.02 }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
//               {plan.popular && <div className="absolute top-[-12px] left-1/2 -translate-x-1/2 bg-yellow-400 text-purple-900 font-bold px-4 py-1 rounded-full shadow-lg text-sm whitespace-nowrap">Most Popular</div>}
//               <h3 className="text-2xl font-semibold mb-4">{plan.name}</h3>
//               <p className="text-3xl font-bold mb-6">₹{isYearly ? plan.yearly : plan.monthly} {isYearly ? "/ year" : "/ month"}</p>
//               <ul className="mb-6 text-left space-y-3">
//                 {plan.features.map((feature, i) => (
//                   <motion.li key={i} className="flex items-start"><motion.span className="w-6 h-6 mr-2 text-green-400 flex-shrink-0" whileHover={{ scale: 1.15, rotate: 12 }}>&#10003;</motion.span><span>{feature}</span></motion.li>
//                 ))}
//               </ul>
//               <button className={`w-full py-3 rounded-lg font-semibold transition-colors duration-300 ${plan.name === "Premium Plan" ? "bg-white text-purple-600 hover:bg-white/90" : "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white hover:opacity-90"}`}>{isYearly ? `Get ${plan.name} Yearly` : `Get ${plan.name} Monthly`}</button>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PricingSection;
