"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';

export default function Recommendations() {
  const [recs, setRecs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentId = localStorage.getItem('student_id') || '1';
    api.get(`/recommendations/${studentId}`)
      .then(res => {
        setRecs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-20 text-center text-slate-500 text-lg">AI is analyzing your profile and scoring opportunities...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 w-full">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-3">Your Personalized Matches</h1>
        <p className="text-slate-600 text-lg">We analyzed hundreds of opportunities and scored them against your exact skills and experience.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recs.map((rec, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
            key={rec.id} 
            className="glass rounded-3xl p-6 flex flex-col hover:-translate-y-1 hover:shadow-lg transition-all"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {rec.opportunity?.opportunity_type}
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 ${rec.match_score > 75 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                <Star size={14} className="fill-current" /> {rec.match_score}% Match
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 line-clamp-2 mb-1">{rec.opportunity?.title}</h3>
            <div className="text-slate-500 font-medium mb-4">{rec.opportunity?.organization}</div>

            <p className="text-slate-600 text-sm mb-6 line-clamp-3">
              {rec.explanation?.split('###')[0]}
            </p>

            <div className="mt-auto pt-4 border-t border-slate-200">
              <Link href={`/opportunities/${rec.opportunity_id}`} className="flex items-center justify-between text-blue-600 font-semibold group">
                View AI Gap Analysis <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
              </Link>
            </div>
          </motion.div>
        ))}
        {recs.length === 0 && (
          <div className="col-span-3 text-center p-12 glass rounded-3xl">
            <p className="text-slate-600">No recommendations found. Make sure opportunities are added in the database.</p>
          </div>
        )}
      </div>
    </div>
  );
}
