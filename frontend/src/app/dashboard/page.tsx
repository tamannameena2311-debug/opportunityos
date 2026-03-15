"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Target, Star, Bookmark } from 'lucide-react';
import api from '@/lib/api';
import Link from 'next/link';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  
  useEffect(() => {
    const studentId = localStorage.getItem('student_id') || '1';
    api.get(`/dashboard/${studentId}`).then(res => setStats(res.data)).catch(console.error);
  }, []);

  if (!stats) return <div className="p-12 text-center text-slate-500">Loading your opportunity intelligence...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 w-full">
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Here is a quick overview of your opportunity pipeline.</p>
        </div>
        <Link href="/recommendations" className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition shadow">
          View Matches
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard icon={<Star className="text-amber-500" size={28}/>} title="Strong Matches" value={stats.recommended_opportunities} />
        <StatCard icon={<Briefcase className="text-blue-500" size={28}/>} title="Total Aggregated" value={stats.total_opportunities} />
        <StatCard icon={<Bookmark className="text-purple-500" size={28}/>} title="Saved Roles" value={stats.saved_opportunities} />
        <StatCard icon={<Target className="text-emerald-500" size={28}/>} title="Applied" value={stats.applications} />
      </div>

      <div className="glass p-8 rounded-3xl">
        <h2 className="text-xl font-bold mb-4 text-slate-800">Platform Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 bg-white/50 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-sm font-medium text-slate-500 mb-1">Student Profiles</div>
            <div className="text-2xl font-bold text-slate-800">{stats.metrics.student_profiles}+</div>
          </div>
          <div className="p-5 bg-white/50 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-sm font-medium text-slate-500 mb-1">Opportunities Analyzed</div>
            <div className="text-2xl font-bold text-slate-800">{stats.metrics.opportunities_aggregated}+</div>
          </div>
          <div className="p-5 bg-white/50 rounded-2xl border border-slate-100 shadow-sm">
            <div className="text-sm font-medium text-slate-500 mb-1">Avg Time Saved</div>
            <div className="text-2xl font-bold text-slate-800">{stats.metrics.average_time_saved}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value }: { icon: React.ReactNode, title: string, value: number }) {
  return (
    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass p-6 rounded-3xl flex items-center gap-5">
      <div className="p-4 bg-white/80 rounded-2xl shadow-sm border border-slate-100">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold text-slate-500 mb-0.5">{title}</div>
        <div className="text-3xl font-extrabold text-slate-900">{value}</div>
      </div>
    </motion.div>
  );
}
