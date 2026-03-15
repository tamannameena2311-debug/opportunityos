"use client";
import { useState } from 'react';
import api from '@/lib/api';

export default function AdminAdd() {
  const [formData, setFormData] = useState({
    title: '', organization: '', opportunity_type: 'job', location: '', mode: 'onsite',
    required_skills: '', description: ''
  });

  const submit = async (e: any) => {
    e.preventDefault();
    try {
      await api.post('/opportunities/', {
        ...formData,
        required_skills: formData.required_skills.split(',').map(s=>s.trim())
      });
      alert('Opportunity successfully added!');
      setFormData({
        title: '', organization: '', opportunity_type: 'job', location: '', mode: 'onsite',
        required_skills: '', description: ''
      });
    } catch (e: any) {
      alert(e.response?.data?.detail || 'Error adding opportunity');
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 w-full">
      <div className="glass p-8 rounded-3xl">
        <h1 className="text-2xl font-bold mb-6 text-slate-900">Add New Opportunity</h1>
        <form onSubmit={submit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Title</label>
            <input required className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Frontend Engineer" value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Organization</label>
            <input required className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Google" value={formData.organization} onChange={e=>setFormData({...formData, organization: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Type</label>
              <select className="w-full border border-slate-200 p-3 rounded-xl bg-white outline-none" value={formData.opportunity_type} onChange={e=>setFormData({...formData, opportunity_type: e.target.value})}>
                <option value="job">Job</option>
                <option value="internship">Internship</option>
                <option value="fellowship">Fellowship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">Mode</label>
              <select className="w-full border border-slate-200 p-3 rounded-xl bg-white outline-none" value={formData.mode} onChange={e=>setFormData({...formData, mode: e.target.value})}>
                <option value="onsite">Onsite</option>
                <option value="remote">Remote</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Location</label>
            <input className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. San Francisco, CA" value={formData.location} onChange={e=>setFormData({...formData, location: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Required Skills (comma separated)</label>
            <input required className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="React, TypeScript, Next.js" value={formData.required_skills} onChange={e=>setFormData({...formData, required_skills: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">Description</label>
            <textarea required rows={5} className="w-full border border-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Job description..." value={formData.description} onChange={e=>setFormData({...formData, description: e.target.value})} />
          </div>
          <button className="bg-slate-900 text-white p-4 rounded-xl font-bold mt-2 hover:bg-slate-800 transition shadow">Add Opportunity to Database</button>
        </form>
      </div>
    </div>
  )
}
