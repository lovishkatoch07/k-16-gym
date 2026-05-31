/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Shield, Sparkles, Award, Target, Flame, Heart, Instagram } from "lucide-react";

export default function Trainers() {
  const highlightPoints = [
    { text: "Professional Trainers", icon: Award, desc: "Certified expert coaching professionals." },
    { text: "Personalized Guidance", icon: Shield, desc: "1-on-1 daily form check and training support." },
    { text: "Strength Training", icon: Target, desc: "Compound lifting, barbells, and safety loops." },
    { text: "Weight Loss Programs", icon: Flame, desc: "Calorie burn and functional circuit strategies." },
    { text: "Fitness Coaching", icon: Sparkles, desc: "Structured endurance and mobility progression." },
    { text: "Workout Planning", icon: Heart, desc: "Custom plans customized to your unique goals." }
  ];

  const trainersData = [
    {
      id: "arif",
      name: "Coach Arif",
      role: "Certified Strength Coach",
      specialty: "Powerlifting & Barbell Biomechanics",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop",
      instagram: "https://instagram.com"
    },
    {
      id: "rocky",
      name: "Coach Rocky",
      role: "Hypertrophy Specialist",
      specialty: "Muscle Transformation & Diet Design",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop",
      instagram: "https://instagram.com"
    },
    {
      id: "neha",
      name: "Trainer Neha",
      role: "Unisex Transformation Coach",
      specialty: "Intense Fat Loss & High-Intensity Circuits",
      image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=600&auto=format&fit=crop",
      instagram: "https://instagram.com"
    }
  ];

  return (
    <section id="trainers" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-red-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            ELITE MENTORS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            Meet Our Professional Coaches
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-400 mt-4 leading-relaxed font-light">
            Train confidently under certified coaching experts dedicated to your safety, biomechanical discipline, and consistent transformation results.
          </p>
        </div>

        {/* Highlights summary grid */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-20">
          {highlightPoints.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-4 rounded-2xl bg-zinc-900/60 border border-white/5 text-center group hover:border-emerald-500/20 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-400 group-hover:text-black transition-colors duration-300">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <h4 className="font-display font-bold text-xs text-white leading-tight">{pt.text}</h4>
                <p className="font-sans text-[10px] text-gray-500 mt-1 font-light leading-snug">{pt.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Trainers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {trainersData.map((trainer, index) => {
            return (
              <motion.div
                key={trainer.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-emerald-500/20 transition-all duration-300 overflow-hidden"
              >
                {/* Visual Image container */}
                <div className="h-80 w-full overflow-hidden relative">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 saturate-50 group-hover:saturate-100 brightness-85 group-hover:brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                  
                  {/* Social Badge overlay */}
                  <a
                    href={trainer.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-white/10 backdrop-blur-md flex items-center justify-center text-gray-300 hover:text-emerald-400 hover:scale-110 transition-all duration-300"
                    aria-label="Instagram handle link"
                  >
                    <Instagram className="w-4.5 h-4.5" />
                  </a>
                </div>

                {/* Trainer card details */}
                <div className="p-6 text-center">
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full inline-block uppercase tracking-wider">
                    {trainer.role}
                  </span>
                  <h3 className="font-display font-black text-xl text-white mt-3 group-hover:text-emerald-400 transition-colors duration-300">
                    {trainer.name}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 font-light mt-1.5 leading-relaxed">
                    {trainer.specialty}
                  </p>
                </div>

                {/* Subtle border glow effect */}
                <div className="absolute -inset-px bg-gradient-to-br from-emerald-500/15 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl pointer-events-none transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
