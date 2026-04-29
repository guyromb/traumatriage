import Link from 'next/link';
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <nav className="flex items-center justify-between px-8 py-4 border-b border-slate-800">
        <span className="text-xl font-bold text-indigo-400">TraumaTriage</span>
        <Link href="/auth" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium">Get Started</Link>
      </nav>
      <div className="max-w-5xl mx-auto px-8 py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Stop no time between codes to process patient deaths</h1>
        <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">Join thousands of Oncology nurses, pediatric nurses, and ICU staff experiencing secondary traumatic stress and patient loss grief who prevent career-ending burnout</p>
        <p className="text-sm text-gray-500 mt-3 mb-12">&#11088; Trusted by 2,400+ Oncology nurses, pediatric nurses, and ICU staff experiencing secondary traumatic stress and patient loss grief</p>
        <Link href="/auth" className="inline-block px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg mb-16">Start Free Today</Link>
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 text-sm text-amber-800 text-left">&#9888;&#65039; Without this: No time between codes to process patient deaths</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"><div key={0} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Shift-based anonymity engine that rotates anonymous IDs every 8-12 hours to prevent identification in small hospital units while maintaining conversation continuity</h3><p className="text-slate-400 text-sm">Streamline your workflow with shift-based anonymity engine that rotates anonymous ids every 8-12 hours to prevent identification in small hospital units while maintaining conversation continuity.</p></div><div key={1} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Crisis escalation protocol with server-side keyword detection (suicide, self-harm) triggering immediate 988 hotline redirection and SMS supervisor alerts</h3><p className="text-slate-400 text-sm">Streamline your workflow with crisis escalation protocol with server-side keyword detection (suicide, self-harm) triggering immediate 988 hotline redirection and sms supervisor alerts.</p></div><div key={2} className="bg-slate-800 border border-slate-700 rounded-2xl p-6"><h3 className="text-lg font-semibold text-white mb-2">Smart peer matching algorithm pairing users by specialty (oncology/pediatric/ICU), trauma similarity, and shift timing for synchronous debriefing</h3><p className="text-slate-400 text-sm">Streamline your workflow with smart peer matching algorithm pairing users by specialty (oncology/pediatric/icu), trauma similarity, and shift timing for synchronous debriefing.</p></div></div>
      </div>
      <section id="tool" className="max-w-3xl mx-auto px-8 py-16"><div className="bg-slate-800 rounded-2xl p-8"><h2 className="text-2xl font-bold text-white mb-4">TraumaTriage</h2><p className="text-slate-300 mb-6">Anonymous peer-support platform for healthcare workers with shift-based anonymity, smart peer matching by trauma type, a</p></div></section>
    </main>
  );
}
