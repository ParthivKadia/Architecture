import { motion } from "framer-motion";

const services = [
  { title: "Store Builder", description: "Launch your own digital storefront in minutes.", image: "/Store.png" },
  { title: "Product Management", description: "Organize and manage your products easily.", image: "/ProductMg.png" },
  { title: "Sales Analytics", description: "Track store performance with powerful insights.", image: "/SalesAnal.png" },
  { title: "Secure Payments", description: "Accept payments from multiple providers.", image: "/Payments.png" },
  { title: "Delivery & Fulfillment", description: "Manage shipping and order deliveries.", image: "/Delivery.png" },
  { title: "Customer Growth", description: "Reach more customers and grow your brand.", image: "/Audience.png" },
];

const ServicesSection = () => {
  return (
<section id="features" className="relative overflow-hidden py-20 md:py-24 bg-white">

      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
<div className="absolute inset-0 bg-white" />
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[#1A56DB]/8 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#1B1B2F]/6 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-14 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-[#E6F1FB] text-[#1A56DB] text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
            Our Services
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1B1B2F]">
            A Complete Platform to{" "}
            <span className="text-[#1A56DB]">Build, Sell & Grow</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto">
            Everything you need to launch, manage, and grow your online storefront with Storly.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group p-6 sm:p-8 rounded-2xl border border-gray-200 bg-white hover:border-[#1A56DB] hover:shadow-[0_8px_30px_rgba(26,86,219,0.12)] transition duration-300"
            >
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 rounded-2xl bg-[#E6F1FB] flex items-center justify-center group-hover:bg-[#1A56DB]/10 transition">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-10 h-10 object-contain group-hover:scale-110 transition duration-300"
                  />
                </div>
              </div>

              {/* Number */}
              <div className="flex justify-center mb-3">
                <span className="text-xs font-bold text-[#1A56DB] bg-[#E6F1FB] px-3 py-1 rounded-full">
                  0{index + 1}
                </span>
              </div>

              <h3 className="text-lg font-bold text-center text-[#1B1B2F] mb-3">
                {service.title}
              </h3>

              <p className="text-sm text-gray-500 text-center leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <a
            href="#registration"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1A56DB] text-white text-sm font-semibold rounded-full hover:bg-[#1648c0] transition shadow-lg"
          >
            Start Building Your Store
          </a>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;

// import { motion } from "framer-motion";

// const services = [
//   { title: "Store Builder", description: "Launch your own digital storefront in minutes.", image: "/Store.png" },
//   { title: "Product Management", description: "Organize and manage your products easily.", image: "/ProductMg.png" },
//   { title: "Sales Analytics", description: "Track store performance with powerful insights.", image: "/SalesAnal.png" },
//   { title: "Secure Payments", description: "Accept payments from multiple providers.", image: "/Payments.png" },
//   { title: "Delivery & Fulfillment", description: "Manage shipping and order deliveries.", image: "/Delivery.png" },
//   { title: "Customer Growth", description: "Reach more customers and grow your brand.", image: "/Audience.png" },
// ];

// const ServicesSection = () => {
//   return (
//     <section id="features" className="relative overflow-hidden py-20 md:py-24">
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.10),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.10),_transparent_28%)]" />
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6">
//         <div className="text-center mb-14 md:mb-20">
//           <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold">A Complete Platform to Build, Sell & Grow</h2>
//           <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">Everything you need to launch, manage, and grow your online storefront with Storly.</p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
//           {services.map((service, index) => (
//             <motion.div key={index} whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="group p-6 sm:p-8 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-2xl hover:border-purple-300 transition duration-300">
//               <div className="mb-6 flex justify-center">
//                 <img src={service.image} alt={service.title} className="w-24 sm:w-28 group-hover:scale-110 transition duration-300" />
//               </div>
//               <h3 className="text-xl font-semibold text-center mb-3">{service.title}</h3>
//               <p className="text-sm text-gray-600 text-center">{service.description}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;
