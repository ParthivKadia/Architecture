import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Twitter, Linkedin, Instagram } from "lucide-react";

const socialLinks = [
  { icon: <Twitter size={20} />, url: "https://twitter.com" },
  { icon: <Linkedin size={20} />, url: "https://linkedin.com" },
  { icon: <Instagram size={20} />, url: "https://instagram.com" },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We'll respond shortly.");
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section id="contact" className="relative overflow-hidden scroll-mt-4 py-20 bg-white">
       

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        
         <div className="absolute inset-0 bg-white" />
        <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-[#1A56DB]/08 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#1B1B2F]/05 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#E6F1FB] text-[#1A56DB] text-xs font-semibold px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
            Contact Us
          </div>
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1B1B2F]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Have Questions?{" "}
            <span className="text-[#1A56DB]">Let's Chat</span>
          </motion.h2>
          <motion.p
            className="text-gray-500 text-base sm:text-lg mt-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Whether it's a question, idea, or feedback — we're all ears.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">

          {/* Form */}
          <motion.form
            className="flex-1 bg-white rounded-3xl p-5 sm:p-8 md:p-10 border border-gray-200 shadow-[0_8px_40px_rgba(26,86,219,0.08)]"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required
                className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400" />
              <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required
                className="rounded-xl border border-gray-200 p-4 w-full focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400" />
            </div>
            <input type="text" name="company" placeholder="Company (optional)" value={form.company} onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition text-[#1B1B2F] placeholder:text-gray-400" />
            <textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} required rows={5}
              className="w-full rounded-xl border border-gray-200 p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-[#1A56DB] transition resize-none text-[#1B1B2F] placeholder:text-gray-400" />
            <button type="submit"
              className="w-full py-4 rounded-xl font-bold text-white bg-[#1A56DB] hover:bg-[#1648c0] shadow-lg transition">
              Send Message
            </button>
          </motion.form>

          {/* Info */}
          <motion.div
            className="flex-1 flex flex-col justify-center gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {[
              { icon: <MapPin size={20} />, text: "123 Your Street, Ahmedabad, India" },
              { icon: <Phone size={20} />, text: "+91 12345 67890" },
              { icon: <Mail size={20} />, text: "contact@storly.in" },
            ].map((item, idx) => (
              <motion.div key={idx} className="flex items-center gap-4" whileHover={{ scale: 1.02 }}>
                <div className="w-10 h-10 rounded-full bg-[#E6F1FB] flex items-center justify-center text-[#1A56DB] shrink-0">
                  {item.icon}
                </div>
                <span className="text-gray-600 text-sm">{item.text}</span>
              </motion.div>
            ))}

            <div className="flex gap-3 mt-2">
              {socialLinks.map((link, idx) => (
                <motion.a key={idx} href={link.url} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#1A56DB] hover:bg-[#1A56DB] hover:text-white transition"
                  whileHover={{ scale: 1.1 }}>
                  {link.icon}
                </motion.a>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-4 w-full h-40 rounded-2xl bg-[#E6F1FB] flex items-center justify-center border border-[#1A56DB]/20">
              <div className="text-center">
                <MapPin size={28} className="text-[#1A56DB] mx-auto mb-2" />
                <p className="text-xs text-[#1A56DB] font-medium">Ahmedabad, Gujarat, India</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Mail, Phone, MapPin, Twitter, Linkedin, Instagram } from "lucide-react";

// const socialLinks = [
//   { icon: <Twitter size={22} />, url: "https://twitter.com" },
//   { icon: <Linkedin size={22} />, url: "https://linkedin.com" },
//   { icon: <Instagram size={22} />, url: "https://instagram.com" },
// ];

// const ContactSection = () => {
//   const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Thanks for reaching out! We'll respond shortly.");
//     setForm({ name: "", email: "", company: "", message: "" });
//   };

//   return (
//     <section id="contact" className="relative overflow-hidden scroll-mt-24 py-20">
//       <div className="absolute inset-0 -z-10 overflow-hidden">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.12),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.12),_transparent_28%)]" />
//         <motion.div className="absolute top-0 left-[-35px] h-52 w-52 md:h-80 md:w-80 rounded-full bg-purple-200/40 blur-3xl" animate={{ x: [0, 18, 0], y: [0, 14, 0] }} transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }} />
//         <motion.div className="absolute bottom-0 right-[-30px] h-48 w-48 md:h-72 md:w-72 rounded-full bg-pink-200/40 blur-3xl" animate={{ x: [0, -16, 0], y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }} />
//       </div>

//       <div className="max-w-6xl mx-auto px-4 sm:px-6">
//         <motion.h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Have Questions? Let's Chat</motion.h2>
//         <motion.p className="text-gray-600 text-base sm:text-lg md:text-xl mb-12 text-center" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Whether it's a question, idea, or feedback, we're all ears.</motion.p>

//         <div className="flex flex-col md:flex-row gap-8 md:gap-12">
//           <motion.form className="flex-1 bg-white rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl" onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
//               <input type="text" name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required className="rounded-xl border border-gray-300 p-4 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition" />
//               <input type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required className="rounded-xl border border-gray-300 p-4 w-full focus:outline-none focus:ring-2 focus:ring-purple-500 transition" />
//             </div>
//             <input type="text" name="company" placeholder="Company (optional)" value={form.company} onChange={handleChange} className="w-full rounded-xl border border-gray-300 p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition" />
//             <textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} required rows={5} className="w-full rounded-xl border border-gray-300 p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-500 transition resize-none" />
//             <motion.button type="submit" className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90 shadow-lg transition" animate={{ scale: [1, 1.03, 1] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>Reach Out</motion.button>
//           </motion.form>

//           <motion.div className="flex-1 flex flex-col justify-center items-start md:items-center gap-6 min-w-0" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
//             <motion.div className="flex items-start gap-3 text-gray-700 min-w-0" whileHover={{ scale: 1.03 }}><MapPin className="text-purple-500 shrink-0" /><span className="break-words">123 Your Street, Ahmedabad, India</span></motion.div>
//             <motion.div className="flex items-start gap-3 text-gray-700 min-w-0" whileHover={{ scale: 1.03 }}><Phone className="text-purple-500 shrink-0" /><span className="break-words">+91 12345 67890</span></motion.div>
//             <motion.div className="flex items-start gap-3 text-gray-700 min-w-0" whileHover={{ scale: 1.03 }}><Mail className="text-purple-500 shrink-0" /><span className="break-all">contact@yourcompany.com</span></motion.div>

//             <div className="flex gap-4 mt-4">
//               {socialLinks.map((link, idx) => (
//                 <motion.a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white shadow transition" whileHover={{ scale: 1.1 }}>
//                   {link.icon}
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactSection;
