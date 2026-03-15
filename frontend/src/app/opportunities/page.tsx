"use client";
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin, Building, Calendar, Search } from 'lucide-react';
import api from '@/lib/api';
import Link from 'next/link';

export default function Opportunities() {
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/opportunities/')
      .then(res => {
        setOpportunities(res.data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const filtered = opportunities.filter(o => 
    o.title.toLowerCase().includes(search.toLowerCase()) || 
    o.organization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">Explore Directory</h1>
          <p className="text-slate-600 text-lg font-medium">Browse all available internships, fellowships, and jobs.</p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search roles or companies..." 
            className="w-full pl-12 pr-4 py-3.5 rounded-full border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none shadow-sm transition font-medium text-slate-800"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center p-20 text-slate-500 font-medium">Loading opportunities...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((opp, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              key={opp.id} 
              className="glass p-6 rounded-3xl hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col border border-white"
            >
              <div className="flex justify-between items-start mb-5">
                <span className="bg-slate-800 text-white px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider">{opp.opportunity_type}</span>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-1 leading-tight">{opp.title}</h3>
              <div className="text-blue-600 font-bold mb-5 flex items-center gap-1.5">
                <Building size={16} /> {opp.organization}
              </div>
              
              <div className="space-y-2.5 mb-8 text-sm text-slate-600 font-semibold">
                <div className="flex items-center gap-2"><MapPin size={18} className="text-slate-400"/> {opp.location} ({opp.mode})</div>
                <div className="flex items-center gap-2"><Calendar size={18} className="text-slate-400"/> {opp.deadline ? new Date(opp.deadline).toLocaleDateString() : 'Rolling Application'}</div>
              </div>
              
              <div className="mt-auto pt-5 border-t border-slate-200 flex gap-3">
                <Link href={`/opportunities/${opp.id}`} className="flex-1 text-center bg-white border-2 border-slate-200 text-slate-700 py-2.5 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
                  View Analysis
                </Link>
              </div>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center p-16 text-slate-500 font-medium glass rounded-3xl border border-dashed border-slate-300">
              No opportunities found matching "{search}".
            </div>
          )}
        </div>
      )}
    </div>
  );
}
