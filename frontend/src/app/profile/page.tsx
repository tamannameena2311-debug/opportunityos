"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Book, Briefcase, MapPin, Code, Save } from 'lucide-react';
import api from '@/lib/api';

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    name: '', email: '', college: '', degree: '', branch: '', graduation_year: 2025,
    skills: '', preferred_roles: '', preferred_location: '', experience: '', projects: ''
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()),
        preferred_roles: formData.preferred_roles.split(',').map(s => s.trim())
      };
      
      const res = await api.post('/students/', payload);
      setSaved(true);
      // For demonstration, mock a student ID of 1 if none is returned properly yet
      localStorage.setItem('student_id', res.data.id || '1');
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 w-full">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 bg-white/60">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Your Career Profile</h1>
          <p className="text-slate-600">The more detailed your profile, the better our AI can match you with the perfect opportunities.</p>
        </div>

        {saved && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-8 flex items-center justify-center gap-2 border border-green-200">
            <Save size={18} /> Profile saved successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-800 border-b pb-2"><User size={18} className="text-blue-500"/> Personal Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input required type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input required type="email" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-800 border-b pb-2"><Book size={18} className="text-blue-500"/> Education</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">College / University</label>
                <input required type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={formData.college} onChange={e => setFormData({...formData, college: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Degree & Branch</label>
                <input required type="text" placeholder="e.g. B.Tech Computer Science" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={formData.degree} onChange={e => setFormData({...formData, degree: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-semibold flex items-center gap-2 text-slate-800 border-b pb-2"><Code size={18} className="text-blue-500"/> Skills & Experience</h3>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Skills (comma separated)</label>
                <input type="text" placeholder="Python, React, Machine Learning, UI/UX" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Experience & Projects</label>
                <textarea rows={4} placeholder="Describe your key projects and internships..." className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all" value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})}></textarea>
              </div>
            </div>
          </div>

          <div className="pt-4 text-right">
            <button disabled={loading} type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-md hover:shadow-lg disabled:opacity-70">
              {loading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
