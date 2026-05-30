
import Navbar from "@/component/nav";
import Footer from "@/component/footer";


export default function PrivacyPage() {
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-[#050505] text-white py-24 px-6">
      <div className="container mx-auto max-w-3xl border border-white/10 bg-white/5 p-8 md:p-12 rounded-2xl backdrop-blur-sm">
        <p className="text-xs font-mono text-blue-400 mb-2">LAST MODIFIED: MAY 31, 2026</p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Privacy Policy</h1>
        
        <div className="space-y-8 text-gray-400 text-sm leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Scope and Information We Collect</h2>
            <p>
              HingeOut collects critical identifier fields required to operate student matching services. This includes your name, email address, school information, academic backgrounds, and optional uploaded assets (e.g., profiles, performance metrics).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. Processing Operations</h2>
            <p>
              Your personal information is leveraged solely to verify profile claims and generate structured candidate packages for prospective destination pathways. We do not engage in targeted advertising profiles or trade records to outside brokers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Data Retention Boundaries</h2>
            <p>
              Accounts remain active along with internal metadata storage rules unless a complete erasure request is initiated. You retain full system privileges to audit, adjust, or completely purge your career profile structures directly at any moment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Contact Channels</h2>
            <p>
              For legal compliance audits or active concerns regarding automated processing safeguards, direct an authorized inquiry route straight to <span className="text-white underline">privacy@hingeout.com</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}