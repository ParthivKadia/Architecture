import { useState } from "react";
import { motion } from "framer-motion";

const productCategories = [
  "Electronics", "Apparel", "Home & Living", "Health & Beauty", "Books",
  "eBooks", "Courses", "Templates", "Music", "Art", "Consulting",
  "Freelancing", "Coaching", "Event Management", "Other",
];

const businessTypes = ["Seller", "Business", "Creator"];

const RegistrationSection = () => {
  const [form, setForm] = useState({
    name: "", email: "", username: "", password: "",
    confirmPassword: "", businessType: "", categories: [], website: "", bio: "",
  });

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    if (name === "categories") {
      setForm((prev) => ({
        ...prev,
        categories: checked
          ? [...prev.categories, value]
          : prev.categories.filter((cat) => cat !== value),
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Store registration submitted!");
    setForm({
      name: "", email: "", username: "", password: "",
      confirmPassword: "", businessType: "", categories: [], website: "", bio: "",
    });
  };

  return (
    <section id="registration" className="relative overflow-hidden bg-white py-20 scroll-mt-4">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-[#1A56DB]/06 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#1B1B2F]/05 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#E6F1FB] text-[#1A56DB] text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
            Get Started Free
          </div>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1B1B2F]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Start Your Store{" "}
            <span className="text-[#1A56DB]">Today</span>
          </motion.h2>
          <motion.p
            className="text-gray-500 text-base sm:text-lg mt-3 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Join as a Seller, Business, or Creator and showcase your products across India.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-5 sm:p-8 md:p-10 border border-gray-200 shadow-[0_8px_40px_rgba(26,86,219,0.08)] flex flex-col gap-5 md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <input
              name="name" value={form.name} onChange={handleChange}
              placeholder="Full Name / Business Name"
              className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400"
            />
            <input
              name="email" value={form.email} onChange={handleChange}
              placeholder="Email"
              className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400"
            />
            <input
              name="username" value={form.username} onChange={handleChange}
              placeholder="Store Username"
              className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="password" name="password" value={form.password} onChange={handleChange}
                placeholder="Password"
                className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400"
              />
              <input
                type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                placeholder="Confirm Password"
                className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400"
              />
            </div>

            {/* Business Type */}
            <div>
              <p className="font-semibold text-[#1B1B2F] mb-3 text-sm">Select Business Type</p>
              <div className="flex gap-3 flex-wrap">
                {businessTypes.map((type) => (
                  <motion.button
                    key={type} type="button"
                    onClick={() => setForm((prev) => ({ ...prev, businessType: type }))}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                      form.businessType === type
                        ? "bg-[#1A56DB] text-white"
                        : "border border-gray-300 text-gray-600 hover:border-[#1A56DB] hover:text-[#1A56DB]"
                    }`}
                    whileHover={{ scale: 1.03 }}
                  >
                    {type}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <p className="font-semibold text-[#1B1B2F] mb-3 text-sm">Select Product Categories</p>
              <div className="flex flex-wrap gap-2">
                {productCategories.map((cat) => (
                  <label
                    key={cat}
                    className={`px-3 py-2 rounded-full border text-sm cursor-pointer transition ${
                      form.categories.includes(cat)
                        ? "bg-[#1A56DB] text-white border-[#1A56DB]"
                        : "border-gray-300 text-gray-600 hover:border-[#1A56DB] hover:text-[#1A56DB]"
                    }`}
                  >
                    <input type="checkbox" value={cat} name="categories" onChange={handleChange} className="hidden" />
                    {cat}
                  </label>
                ))}
              </div>
            </div>

            <input
              name="website" value={form.website} onChange={handleChange}
              placeholder="Website URL (optional)"
              className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400"
            />
            <textarea
              name="bio" value={form.bio} onChange={handleChange}
              placeholder="Short Bio about your store"
              className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400 min-h-32 resize-none"
            />

            <button
              type="submit"
              className="w-full py-4 rounded-xl text-white bg-[#1A56DB] hover:bg-[#1648c0] font-bold text-sm transition shadow-lg"
            >
              Create My Store
            </button>
          </motion.form>

          {/* Store Preview */}
          <motion.div
            className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-[0_8px_40px_rgba(26,86,219,0.08)] h-fit"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-[#E6F1FB] text-[#1A56DB] text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]"></span>
              Live Preview
            </div>
            <h3 className="text-lg font-bold mb-4 text-[#1B1B2F]">Store Preview</h3>
            <div className="p-5 rounded-2xl bg-[#1A56DB] text-white text-center mb-4">
              <p className="font-bold text-lg break-words">{form.name || "Your Store Name"}</p>
              <p className="text-sm text-white/80 mt-1">{form.businessType || "Business Type"}</p>
            </div>
            {form.categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {form.categories.map((cat) => (
                  <span key={cat} className="text-xs bg-[#E6F1FB] text-[#1A56DB] px-3 py-1 rounded-full">
                    {cat}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-6 space-y-3 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
                Free to get started
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
                No credit card needed
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
                Live in minutes
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;

// import { useState } from "react";
// import { motion } from "framer-motion";

// const productCategories = [
//   "Electronics",
//   "Apparel",
//   "Home & Living",
//   "Health & Beauty",
//   "Books",
//   "eBooks",
//   "Courses",
//   "Templates",
//   "Music",
//   "Art",
//   "Consulting",
//   "Freelancing",
//   "Coaching",
//   "Event Management",
//   "Other",
// ];

// const businessTypes = ["Seller", "Business", "Creator"];

// const RegistrationSection = () => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     username: "",
//     password: "",
//     confirmPassword: "",
//     businessType: "",
//     categories: [],
//     website: "",
//     bio: "",
//   });

//   const handleChange = (e) => {
//     const target = e.target;
//     const { name, value } = target;

//     if (name === "categories") {
//       const checked = target.checked;

//       setForm((prev) => ({
//         ...prev,
//         categories: checked
//           ? [...prev.categories, value]
//           : prev.categories.filter((cat) => cat !== value),
//       }));
//     } else {
//       setForm((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleBusinessTypeSelect = (type) => {
//     setForm((prev) => ({ ...prev, businessType: type }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Store registration submitted!");

//     setForm({
//       name: "",
//       email: "",
//       username: "",
//       password: "",
//       confirmPassword: "",
//       businessType: "",
//       categories: [],
//       website: "",
//       bio: "",
//     });
//   };

//   return (
//     <section
//       id="registration"
//       className="relative overflow-hidden bg-transparent pt-8 scroll-mt-24"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6">
//         <motion.h2
//           className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//         >
//           Start Your Store Today
//         </motion.h2>

//         <motion.p
//           className="text-gray-600 text-base sm:text-lg md:text-xl mb-12 text-center"
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//         >
//           Join as a Seller, Business, or Creator and showcase your products across India.
//         </motion.p>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <motion.form
//             onSubmit={handleSubmit}
//             className="bg-white rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl flex flex-col gap-6 md:col-span-2"
//           >
//             <input
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               placeholder="Full Name / Business Name"
//               className="input"
//             />

//             <input
//               name="email"
//               value={form.email}
//               onChange={handleChange}
//               placeholder="Email"
//               className="input"
//             />

//             <input
//               name="username"
//               value={form.username}
//               onChange={handleChange}
//               placeholder="Store Username"
//               className="input"
//             />

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <input
//                 type="password"
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 placeholder="Password"
//                 className="input"
//               />
//               <input
//                 type="password"
//                 name="confirmPassword"
//                 value={form.confirmPassword}
//                 onChange={handleChange}
//                 placeholder="Confirm Password"
//                 className="input"
//               />
//             </div>

//             <div className="flex gap-3 flex-wrap">
//               {businessTypes.map((type) => (
//                 <motion.button
//                   key={type}
//                   type="button"
//                   onClick={() => handleBusinessTypeSelect(type)}
//                   className={`px-5 py-2 rounded-full font-semibold transition ${
//                     form.businessType === type
//                       ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
//                       : "border border-gray-300 text-gray-700"
//                   }`}
//                   whileHover={{ scale: 1.03 }}
//                 >
//                   {type}
//                 </motion.button>
//               ))}
//             </div>

//             <div>
//               <p className="font-semibold mb-2">Select Product Categories</p>
//               <div className="flex flex-wrap gap-2">
//                 {productCategories.map((cat) => (
//                   <label
//                     key={cat}
//                     className={`px-3 py-2 rounded-full border text-sm cursor-pointer transition ${
//                       form.categories.includes(cat)
//                         ? "bg-purple-500 text-white border-purple-500"
//                         : "border-gray-300 text-gray-700"
//                     }`}
//                   >
//                     <input
//                       type="checkbox"
//                       value={cat}
//                       name="categories"
//                       onChange={handleChange}
//                       className="hidden"
//                     />
//                     {cat}
//                   </label>
//                 ))}
//               </div>
//             </div>

//             <input
//               name="website"
//               value={form.website}
//               onChange={handleChange}
//               placeholder="Website URL"
//               className="input"
//             />

//             <textarea
//               name="bio"
//               value={form.bio}
//               onChange={handleChange}
//               placeholder="Short Bio"
//               className="input min-h-32 resize-none"
//             />

//             <motion.button
//               type="submit"
//               className="w-full py-4 rounded-xl text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
//               animate={{ scale: [1, 1.03, 1] }}
//               transition={{ repeat: Infinity, duration: 2 }}
//             >
//               Create My Store
//             </motion.button>
//           </motion.form>

//           <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-2xl h-fit">
//             <h3 className="text-xl font-bold mb-4 text-center">Store Preview</h3>

//             <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
//               <p className="text-center font-bold break-words">
//                 {form.name || "Your Store Name"}
//               </p>
//               <p className="text-center break-words">
//                 {form.businessType || "Business Type"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default RegistrationSection;
