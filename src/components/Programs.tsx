/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Flame, Dumbbell, Trophy, Heart, Zap, Users, ArrowRight } from "lucide-react";

interface ProgramsProps {
  onSelectPlan: (programName: string) => void;
}

export default function Programs({ onSelectPlan }: ProgramsProps) {
  const programsData = [
    {
      id: "weight-loss",
      title: "Weight Loss Program",
      description: "Accelerate your metabolism and burn body fat through high-intensity strength circuits and cardio strategies.",
      icon: Flame,
      badge: "High Energy",
      glowClass: "group-hover:shadow-[0_0_25px_rgba(255,107,53,0.2)]",
      gradient: "from-rose-500 to-amber-500"
    },
    {
      id: "muscle-building",
      title: "Muscle Building Program",
      description: "Pack on premium lean mass. Focused hypertrophy workouts utilizing targeted biomechanical exercises.",
      icon: Dumbbell,
      badge: "Max Growth",
      glowClass: "group-hover:shadow-[0_0_25px_rgba(229,57,53,0.2)]",
      gradient: "from-red-500 to-rose-600"
    },
    {
      id: "strength-training",
      title: "Strength Training",
      description: "Unlock absolute raw power. Compound lifts and progressive overload systems coached by certified lifters.",
      icon: Trophy,
      badge: "Powerlifting",
      glowClass: "group-hover:shadow-[0_0_25px_rgba(255,107,53,0.2)]",
      gradient: "from-amber-500 to-orange-600"
    },
    {
      id: "general-fitness",
      title: "General Fitness",
      description: "Enhance mobility, dynamic endurance, and cardiovascular health to stay active, energetic, and healthy.",
      icon: Heart,
      badge: "Healthy Life",
      glowClass: "group-hover:shadow-[0_0_25px_rgba(229,57,53,0.15)]",
      gradient: "from-emerald-400 to-teal-500"
    },
    {
      id: "body-transformation",
      title: "Body Transformation",
      description: "A complete step-by-step introduction. Zero intimidation guidance to consistently build gym habits.",
      icon: Zap,
      badge: "Habit Builder",
      glowClass: "group-hover:shadow-[0_0_25px_rgba(255,107,53,0.2)]",
      gradient: "from-orange-500 to-yellow-500"
    },
    {
      id: "personal-training",
      title: "Personal Training",
      description: "1-on-1 personalized attention. Goal-based workout programs, posture corrections, and meal recommendations.",
      icon: Users,
      badge: "1:1 Coaching",
      glowClass: "group-hover:shadow-[0_0_25px_rgba(229,57,53,0.25)]",
      gradient: "from-red-600 to-pink-500"
    }
  ];

  return (
    <section id="programs" className="py-24 bg-black relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-orange-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-400 text-xs font-black tracking-widest uppercase">
            CHOOSE YOUR DISCIPLINE
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white mt-1 tracking-tight">
            Our Premium Fitness Programs
          </h2>
          <div className="h-1.5 w-24 bg-emerald-500 mx-auto mt-4 rounded-full" />
          <p className="font-sans text-gray-400 mt-4 leading-relaxed font-light">
            We provide highly structured, results-driven programs tailored to both beginners and advanced strength athletes in Jammu.
          </p>
        </div>

        {/* Grid of Programs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programsData.map((prog, index) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between p-8 rounded-3xl bg-zinc-950/80 border border-white/5 hover:border-emerald-500/20 transition-all duration-300 backdrop-blur-md overflow-hidden cursor-pointer"
                onClick={() => onSelectPlan(prog.title)}
              >
                {/* Visual Glow Accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${prog.gradient} opacity-0 group-hover:opacity-[0.03] blur-2xl transition-opacity duration-500 rounded-full`} />

                <div>
                  {/* Badge & Icon Row */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[9px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 group-hover:text-white transition-colors duration-300">
                      {prog.badge}
                    </span>
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${prog.gradient} flex items-center justify-center text-black shadow-md group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-5 h-5 stroke-[2.2]" />
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="font-display font-extrabold text-xl text-white group-hover:text-emerald-400 transition-colors duration-300 mb-3">
                    {prog.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300 leading-relaxed font-light mb-8">
                    {prog.description}
                  </p>
                </div>

                {/* Card CTA */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
                  <span>Enquire Program Details</span>
                  <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 group-hover:bg-gradient-to-br group-hover:from-emerald-400 group-hover:to-teal-500 group-hover:border-transparent flex items-center justify-center transition-all duration-300">
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:text-black transition-colors duration-300" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
