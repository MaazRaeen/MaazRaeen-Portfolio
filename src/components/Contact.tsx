import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker, HiChevronRight } from 'react-icons/hi';
import { SiLinkedin, SiGithub, SiX, SiLeetcode, SiInstagram } from 'react-icons/si';

const contactInfo = [
  { icon: HiOutlineMail, title: 'Email', value: 'MaazRaeen42@gmail.com', color: 'bg-blue-500/10 text-blue-500' },
  { icon: HiOutlinePhone, title: 'Phone', value: '+91 9027729646', color: 'bg-emerald-500/10 text-emerald-500' },
  { icon: HiOutlineLocationMarker, title: 'Location', value: 'Greater Noida, Uttar Pradesh, India', color: 'bg-amber-500/10 text-amber-500' }
];

const socials = [
  { icon: SiLinkedin, link: 'https://www.linkedin.com/in/maazraeen/', name: 'LinkedIn' },
  { icon: SiGithub, link: 'https://github.com/MaazRaeen', name: 'GitHub' },
  { icon: SiX, link: 'https://x.com/MaazRaeen42044', name: 'X (Twitter)' },
  { icon: SiLeetcode, link: 'https://leetcode.com/u/Maaz001/', name: 'LeetCode' },
  { icon: SiInstagram, link: 'https://www.instagram.com/Maaz__510', name: 'Instagram' }
];

export default function Contact() {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        'service_wv0ogmi',
        'template_c2muxkn',
        form.current!,
        '5Z_JaR5TUW6fjrAYS'
      )
      .then(
        () => {
          setSuccess(true);
          setLoading(false);
          form.current?.reset();
          setTimeout(() => setSuccess(false), 5000);
        },
        (error) => {
          console.log(error.text);
          setLoading(false);
        }
      );
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
       {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="container relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="text-center text-slate-600 dark:text-slate-400 mb-20 max-w-2xl mx-auto">
            Ready to start a project together? Let's connect and build something amazing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
             {contactInfo.map((info, idx) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6 flex items-center gap-6 group hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-2xl ${info.color} flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                    <info.icon />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold uppercase tracking-widest text-slate-400 mb-1">{info.title}</h4>
                    <p className="text-lg font-bold text-slate-700 dark:text-slate-200">{info.value}</p>
                  </div>
                </motion.div>
             ))}

            <div className="mt-8">
               <h4 className="text-sm font-extrabold uppercase tracking-widest text-slate-400 mb-4 px-2">Follow Me</h4>
               <div className="flex gap-4">
                  {socials.map((social, idx) => (
                    <motion.a
                      key={social.name}
                      href={social.link}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="w-12 h-12 glass-card flex items-center justify-center text-xl hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                      title={social.name}
                    >
                      <social.icon />
                    </motion.a>
                  ))}
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 glass-card p-10"
          >
            <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-500 px-1">Full Name</label>
                  <input
                    type="text"
                    name="user_name"
                    required
                    placeholder="John Doe"
                    className="glass-card bg-slate-50/50 dark:bg-dark/50 border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-slate-500 px-1">Email Address</label>
                  <input
                    type="email"
                    name="user_email"
                    required
                    placeholder="john@example.com"
                    className="glass-card bg-slate-50/50 dark:bg-dark/50 border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-500 px-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Project Inquiry"
                  className="glass-card bg-slate-50/50 dark:bg-dark/50 border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-500 px-1">Message</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="glass-card bg-slate-50/50 dark:bg-dark/50 border-slate-200 dark:border-slate-800 p-4 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? 'Sending...' : 'Send Message'}
                  {!loading && <HiChevronRight className="group-hover:translate-x-1 transition-transform" />}
                </span>
                
                {/* Successful Alert */}
                {success && (
                   <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute inset-0 bg-emerald-500 flex items-center justify-center text-white"
                   >
                      Message Sent!
                   </motion.div>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}