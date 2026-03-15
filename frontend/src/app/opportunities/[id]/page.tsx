"use client";
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Star, CheckCircle2, AlertCircle, ArrowRight, Bookmark, Building, MapPin } from 'lucide-react';
import api from '@/lib/api';

export default function OpportunityDetail() {
  const params = useParams();
  const id = params.id;
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentId = localStorage.getItem('student_id') || '1';
    api.get(`/recommendations/${studentId}/opportunities/${id}/analysis`)
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-20 text-center text-slate-500">Loading AI Gap Analysis...</div>;
  if (!data) return <div className="p-20 text-center text-slate-500">Analysis not found. Ensure you have generated recommendations first.</div>;

  const opp = data.opportunity;
  const explanationParts = data.explanation.split('### Outreach Draft:');
  const fitSummary = explanationParts[0];
  const outreachDraft = explanationParts[1]?.trim();

  const handleSave = async () => {
    try {
      await api.post('/applications/', {
        student_id: 1,
        opportunity_id: opp.id,
        status: 'saved'
      });
      alert('Saved to application tracker!');
    } catch(e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 w-full">
      <div className="glass rounded-3xl p-8 md:p-10 mb-8 border-b-4 border-blue-500">
        <div className="flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-slate-800 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">{opp.opportunity_type}</span>
              <span className={`px-4 py-1.5 rounded-full text-sm font-extrabold flex items-center gap-1.5 ${data.match_score > 75 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                <Star size={16} className="fill-current" /> {data.match_score}% Match
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">{opp.title}</h1>
            <div className="flex flex-wrap gap-6 text-slate-600 font-medium text-lg">
              <span className="flex items-center gap-2"><Building size={20} className="text-slate-400"/> {opp.organization}</span>
              <span className="flex items-center gap-2"><MapPin size={20} className="text-slate-400"/> {opp.location} ({opp.mode})</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <button onClick={handleSave} className="flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-full font-bold hover:bg-slate-50 transition shadow-sm w-full md:w-auto">
              <Bookmark size={20} /> Save Role
            </button>
            <a href={opp.application_link || "#"} target="_blank" className="flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition shadow-md shadow-blue-500/20 w-full md:w-auto">
              Apply Now <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="glass rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">AI Fit Analysis</h2>
            <div className="text-slate-700 text-lg leading-relaxed whitespace-pre-wrap">{fitSummary}</div>
          </section>

          <section className="glass rounded-3xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Target size={120} />
            </div>
            <h2 className="text-2xl font-bold mb-8 text-slate-900">Gap Analysis & Strategy</h2>
            
            <div className="mb-8">
              <h3 className="font-bold text-emerald-700 flex items-center gap-2 mb-4">
                <CheckCircle2 size={20}/> Matched Skills
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {data.matched_skills.map((s:string, i:number) => (
                  <span key={i} className="px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-semibold border border-emerald-100">{s}</span>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <h3 className="font-bold text-rose-700 flex items-center gap-2 mb-4">
                <AlertCircle size={20}/> Missing Skills
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {data.missing_skills.length > 0 ? data.missing_skills.map((s:string, i:number) => (
                  <span key={i} className="px-4 py-1.5 bg-rose-50 text-rose-700 rounded-xl text-sm font-semibold border border-rose-100">{s}</span>
                )) : <span className="text-slate-500 italic font-medium">None identified! You are perfectly aligned.</span>}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-4 text-lg">Suggested Preparation Plan</h3>
              <ul className="space-y-4">
                {data.suggested_actions.map((act:string, i:number) => (
                  <li key={i} className="flex gap-4 text-slate-700 font-medium">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-extrabold mt-0.5">{i+1}</span>
                    <span className="leading-relaxed pt-1">{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="glass rounded-3xl p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-6 text-slate-900">Job Description</h2>
            <div className="text-slate-600 leading-relaxed whitespace-pre-wrap">{opp.description}</div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="glass rounded-3xl p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 shadow-inner">
            <h2 className="text-xl font-bold mb-4 text-slate-900 flex items-center gap-2">
              <Star className="text-blue-500 fill-current" size={24}/> Outreach Copilot
            </h2>
            <p className="text-slate-600 mb-6 font-medium">Use this AI-generated draft to reach out to recruiters or alumni for referrals.</p>
            <div className="bg-white p-6 rounded-2xl text-slate-700 shadow-sm border border-white/50 whitespace-pre-wrap leading-relaxed relative group font-medium">
              {outreachDraft || "No draft generated."}
              <button className="absolute top-3 right-3 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition shadow-sm" onClick={() => navigator.clipboard.writeText(outreachDraft)}>Copy Draft</button>
            </div>
          </div>

          <div className="glass rounded-3xl p-8">
            <h2 className="text-xl font-bold mb-6 text-slate-900">Key Details</h2>
            <ul className="space-y-6">
              <li>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Stipend/Salary</div>
                <div className="font-semibold text-slate-900 text-lg">{opp.stipend || "Not disclosed"}</div>
              </li>
              <li>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Eligibility</div>
                <div className="font-semibold text-slate-900 text-lg">{opp.eligibility || "Standard"}</div>
              </li>
              <li>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">Deadline</div>
                <div className="font-bold text-rose-600 text-lg">{opp.deadline ? new Date(opp.deadline).toLocaleDateString() : "Rolling"}</div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
