"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import Link from 'next/link';

export default function ApplicationTracker() {
  const [apps, setApps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentId = localStorage.getItem('student_id') || '1';
    api.get(`/applications/${studentId}`)
      .then(res => {
        setApps(res.data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 w-full">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Application Tracker</h1>
      <p className="text-slate-600 font-medium text-lg mb-10">Track and manage your saved opportunities and ongoing applications.</p>
      
      {loading ? (
        <div className="text-center p-12 text-slate-500">Loading your tracker...</div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {apps.map((app, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }} 
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              key={app.id} 
              className="glass p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition border border-white/50"
            >
              <div>
                <h3 className="font-extrabold text-xl text-slate-900 mb-1">{app.opportunity?.title}</h3>
                <p className="text-slate-600 font-semibold">{app.opportunity?.organization}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="bg-slate-800 text-white px-4 py-1.5 rounded-lg font-bold uppercase text-xs tracking-wider shadow-sm">
                  {app.status}
                </span>
                <Link href={`/opportunities/${app.opportunity_id}`} className="text-blue-600 font-bold hover:underline text-sm">
                  View Detail
                </Link>
              </div>
            </motion.div>
          ))}
          {apps.length === 0 && (
            <div className="text-center p-16 glass rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-500 font-medium text-lg mb-4">You haven't saved any applications yet.</p>
              <Link href="/opportunities" className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold shadow-md hover:bg-blue-700 transition">
                Explore Opportunities
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
