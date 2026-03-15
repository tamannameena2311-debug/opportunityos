import Link from 'next/link';
import { Compass, UserCircle, Briefcase, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass h-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-md shadow-blue-500/20">
            <Compass size={20} className="stroke-[2.5]" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-900">Opportunity<span className="text-blue-600">OS</span></span>
        </Link>
        
        <div className="flex items-center gap-6 text-sm font-semibold text-slate-600">
          <Link href="/opportunities" className="hover:text-blue-600 flex items-center gap-1.5 transition-colors">
            <Briefcase size={16} className="stroke-[2.5]" /> Explore
          </Link>
          <Link href="/dashboard" className="hover:text-blue-600 flex items-center gap-1.5 transition-colors">
            <LayoutDashboard size={16} className="stroke-[2.5]" /> Dashboard
          </Link>
          <Link href="/profile" className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-4 py-2 rounded-full hover:bg-blue-100 transition-colors shadow-sm">
            <UserCircle size={18} className="stroke-[2.5]" /> My Profile
          </Link>
        </div>
      </div>
    </nav>
  );
}
