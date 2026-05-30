import Navbar from "@/component/nav"
import Footer from "@/component/footer"


export default function TermsPage() {
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-[#050505] text-white py-24 px-6">
      <div className="container mx-auto max-w-3xl border border-white/10 bg-white/5 p-8 md:p-12 rounded-2xl backdrop-blur-sm">
        <p className="text-xs font-mono text-purple-400 mb-2">EFFECTIVE DATE: MAY 31, 2026</p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Terms of Service</h1>
        
        <div className="space-y-8 text-gray-400 text-sm leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">1. Platform Operations Access</h2>
            <p>
              By utilizing HingeOut, you certify that all information submitted during account profile setup is strictly accurate and reflects authentic personal milestones. Falsified parameters result in immediate removal from active application pipelines.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">2. User Conduct Boundaries</h2>
            <p>
              Users are strictly prohibited from attempting automated data extraction, script scraping pipelines, or load stress attacks against HingeOut interfaces. The usage architecture is bounded exclusively to individual personal career discovery workflows.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">3. Limitation of Liabilities</h2>
            <p>
              HingeOut coordinates direct-to-inbox packaging and match verification, but cannot guarantee ultimate interview outcomes, final corporate alignment confirmations, or acceptance determinations. Platform tools are provided completely on an "as-is" structural delivery baseline.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">4. Structural Adjustments</h2>
            <p>
              We maintain absolute governance over software feature iteration parameters. Continued presence on platform workflows following any published adjustments acknowledges formal consent to updated operations provisions.
            </p>
          </section>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  );
}