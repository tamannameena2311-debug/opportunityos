"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Target, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-[calc(100vh-4rem)]">
      
      {/* Decorative backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      <div className="max-w-4xl mx-auto text-center mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-8"
        >
          <Sparkles size={16} />
          <span>The AI-Native Opportunity Engine</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6"
        >
          Stop searching. <br className="hidden md:block" />
          <span className="gradient-text">Start matching.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          OpportunityOS converts scattered opportunity data into personalized action plans. Discover the perfect internships, fellowships, and jobs tailored entirely to your profile and skills.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/profile" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:-translate-y-0.5">
            Create Your Profile <ArrowRight size={18} />
          </Link>
          <Link href="/opportunities" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition-all hover:-translate-y-0.5">
            Explore Opportunities
          </Link>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-24 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full pb-20"
      >
        <FeatureCard 
          icon={<Target className="text-blue-500" size={24} />}
          title="Smart Matching"
          description="We analyze your skills, projects, and goals to score and recommend opportunities with precise fit metrics."
        />
        <FeatureCard 
          icon={<Zap className="text-purple-500" size={24} />}
          title="AI Gap Analysis"
          description="Know exactly why you match or don't. Get actionable advice on missing skills and what to build before applying."
        />
        <FeatureCard 
          icon={<Sparkles className="text-amber-500" size={24} />}
          title="Outreach Copilot"
          description="Automatically generate personalized referral requests and application messages based on your exact profile."
        />
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass p-8 rounded-2xl flex flex-col items-start hover:-translate-y-1 transition-transform duration-300">
      <div className="p-3 bg-white/50 rounded-xl mb-4 shadow-sm border border-slate-100">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}
