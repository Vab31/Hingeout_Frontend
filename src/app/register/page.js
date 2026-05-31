// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Register() {
//   const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
//   const [jobTypes, setJobTypes] = useState([]);
//   const [file, setFile] = useState(null);
//   const router = useRouter();

//   const handleCheck = (type) => {
//     setJobTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!file) return alert("Please upload a resume.");

//     const data = new FormData();
//     Object.keys(formData).forEach(key => data.append(key, formData[key]));
//     data.append("resume", file);
//     data.append("jobTypes", JSON.stringify(jobTypes));

//     try {
//       const res = await fetch("http://localhost:5000/api/auth/register", {
//         method: "POST",
//         body: data,
//       });
//       const result = await res.json();
//       if (res.ok) {
//         alert("Success!");
//         router.push("/login");
//       } else {
//         alert(result.errors ? result.errors[0].message : result.message);
//       }
//     } catch (error) {
//       alert("Connection error");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all">
//         {/* Header Decor */}
//         <div className="bg-indigo-600 p-6">
//           <h1 className="text-3xl font-extrabold text-white text-center">Join Hingeout</h1>
//           <p className="text-indigo-100 text-center mt-2">Create your student profile today</p>
//         </div>

//         <form onSubmit={handleSubmit} className="p-8 space-y-5">
//           {/* Input Group */}
//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
//               <input 
//                 type="text" placeholder="John Doe" 
//                 className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
//                 onChange={e => setFormData({...formData, name: e.target.value})} required 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
//               <input 
//                 type="email" placeholder="name@email.com" 
//                 className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
//                 onChange={e => setFormData({...formData, email: e.target.value})} required 
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
//                 <input 
//                   type="text" placeholder="+123..." 
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                   onChange={e => setFormData({...formData, phone: e.target.value})} required 
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
//                 <input 
//                   type="password" placeholder="••••••••" 
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                   onChange={e => setFormData({...formData, password: e.target.value})} required 
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Interests */}
//           <div>
//             <span className="block text-sm font-semibold text-gray-700 mb-2">I'm interested in:</span>
//             <div className="grid grid-cols-2 gap-2">
//               {['Tech', 'Non-Tech', 'Internship', 'Job'].map(t => (
//                 <label key={t} className="flex items-center p-2 rounded-md bg-gray-50 border border-gray-200 cursor-pointer hover:bg-indigo-50 transition">
//                   <input 
//                     type="checkbox" className="w-4 h-4 text-indigo-600 rounded" 
//                     onChange={() => handleCheck(t.toLowerCase())} 
//                   />
//                   <span className="ml-2 text-sm text-gray-600">{t}</span>
//                 </label>
//               ))}
//             </div>
//           </div>

//           {/* File Upload */}
//           <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-indigo-400 transition bg-gray-50">
//             <label className="cursor-pointer">
//               <span className="text-sm font-medium text-indigo-600 block mb-1">Upload Resume (PDF)</span>
//               <input 
//                 type="file" accept=".pdf" className="text-xs text-gray-500"
//                 onChange={e => setFile(e.target.files[0])} required 
//               />
//             </label>
//           </div>

//           {/* Submit Button */}
//           <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transform hover:-translate-y-1 transition-all active:scale-95">
//             Create Account
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }





// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { motion } from "framer-motion";
// import Navbar from "@/component/nav";
// import Footer from "@/component/footer";

// export default function Register() {
//   const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
//   const [jobTypes, setJobTypes] = useState([]);
//   const [file, setFile] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isRegistered, setIsRegistered] = useState(false);
//   const [registeredEmail, setRegisteredEmail] = useState("");
//   const router = useRouter();

//   const handleCheck = (type) => {
//     setJobTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!file) return alert("Please upload a resume.");

//     setIsLoading(true);
//     const data = new FormData();
//     Object.keys(formData).forEach(key => data.append(key, formData[key]));
//     data.append("resume", file);
//     data.append("jobTypes", JSON.stringify(jobTypes));

//     try {
//       const res = await fetch("https://hingeout-backend.vercel.app/api/auth/register", {
//       // const res = await fetch("http://localhost:5000/api/auth/register", {
//         method: "POST",
//         body: data,
//       });
//       const result = await res.json();
//       if (res.ok || result.success) {
//         // Track the successful email target to show on-screen context
//         setRegisteredEmail(formData.email);
//         setIsRegistered(true);
//       } else {
//         alert(result.errors ? result.errors[0].message : result.message);
//       }
//     } catch (error) {
//       alert("Connection error");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <>
//     <Navbar />
//     <div className="min-h-screen mt-20 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all">
//         {/* Header Decor */}
//         <div className="bg-indigo-600 p-6">
//           <h1 className="text-3xl font-extrabold text-white text-center">Join Hingeout</h1>
//           <p className="text-indigo-100 text-center mt-2">Create your student profile today</p>
//         </div>

//         {!isRegistered ? (
//           <form onSubmit={handleSubmit} className="p-8 space-y-5">
//             {/* Input Group */}
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
//                 <input 
//                   type="text" placeholder="John Doe" 
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
//                   onChange={e => setFormData({...formData, name: e.target.value})} required 
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
//                 <input 
//                   type="email" placeholder="name@email.com" 
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
//                   onChange={e => setFormData({...formData, email: e.target.value})} required 
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
//                   <input 
//                     type="text" placeholder="+123..." 
//                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                     onChange={e => setFormData({...formData, phone: e.target.value})} required 
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
//                   <input 
//                     type="password" placeholder="••••••••" 
//                     className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                     onChange={e => setFormData({...formData, password: e.target.value})} required 
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Interests */}
//           <div>
//   <span className="block text-sm font-semibold text-gray-700 mb-2">
//     I'm interested in:
//   </span>

//   <div className="grid grid-cols-2 gap-2">
//     {[
//       'Tech',
//       'Non-Tech',
//       'Design',
//       'Product',
//       'Core-Engineering',
//       'Finance',
//       'Research',
//       'Freelance-Creator'
//     ].map(t => (
//       <label
//         key={t}
//         className="flex items-center p-2 rounded-md bg-gray-50 border border-gray-200 cursor-pointer hover:bg-indigo-50 transition"
//       >
//         <input
//           type="checkbox"
//           className="w-4 h-4 text-indigo-600 rounded"
//           onChange={() => handleCheck(t.toLowerCase())}
//         />

//         <span className="ml-2 text-sm text-gray-600">
//           {t}
//         </span>
//       </label>
//     ))}
//   </div>
// </div>

//             {/* File Upload */}
//             <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-indigo-400 transition bg-gray-50">
//               <label className="cursor-pointer">
//                 <span className="text-sm font-medium text-indigo-600 block mb-1">Upload Resume (PDF)</span>
//                 <input 
//                   type="file" accept=".pdf" className="text-xs text-gray-500"
//                   onChange={e => setFile(e.target.files[0])} required 
//                 />
//               </label>
//             </div>

//             {/* Submit Button */}
//             <button 
//               disabled={isLoading}
//               className={`w-full text-white font-bold py-3 px-4 rounded-xl shadow-lg transform transition-all active:scale-95 ${
//                 isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1'
//               }`}
//             >
//               {isLoading ? "Creating Account..." : "Create Account"}
//             </button>
//           </form>
//         ) : (
//           /* Email Verification Notice UI Panel */
//           <motion.div 
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.4 }}
//             className="p-8 text-center space-y-6"
//           >
//             <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto text-3xl">
//               ✉️
//             </div>
            
//             <div className="space-y-2">
//               <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Verify your email</h2>
//               <p className="text-sm text-slate-600 max-w-sm mx-auto">
//                 We sent an account activation link to <strong className="text-slate-800 break-all">{registeredEmail}</strong>.
//               </p>
//             </div>

//             <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-left flex gap-3">
//               <span className="text-lg select-none">⚠️</span>
//               <p className="text-xs text-amber-800 font-medium leading-relaxed">
//                 Can't find the verification message? Please check your <strong>Spam</strong>, <strong>Junk</strong>, or <strong>Promotions</strong> folder. Links expire within 24 hours.
//               </p>
//             </div>

//             <div className="pt-2 border-t border-slate-100 flex flex-col gap-3">
//               <button 
//                 onClick={() => router.push("/login")}
//                 className="w-full py-3 rounded-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-100 hover:shadow-indigo-200 transition-all"
//               >
//                 Go to Login Screen
//               </button>
              
//               <button 
//                 onClick={() => setIsRegistered(false)}
//                 className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
//               >
//                 Back / Fix Email Address
//               </button>
//             </div>
//           </motion.div>
//         )}
//       </div>
//     </div>
//     <Footer />
//     </>
//   );
// }
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Zap, Mail, Sparkles, UploadCloud, CheckCircle2, ArrowLeft, Link2 } from "lucide-react";
import Navbar from "@/component/nav";
import Footer from "@/component/footer";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });
  const [jobTypes, setJobTypes] = useState([]);
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const router = useRouter();

  const handleCheck = (type) => {
    setJobTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please upload your resume.");

    setIsLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    data.append("resume", file);
    data.append("jobTypes", JSON.stringify(jobTypes));

    try {
      const res = await fetch("https://hingeout-backend.vercel.app/api/auth/register", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (res.ok || result.success) {
        setRegisteredEmail(formData.email);
        setIsRegistered(true);
      } else {
        alert(result.errors ? result.errors[0].message : result.message);
      }
    } catch (error) {
      alert("Connection error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="relative min-h-screen bg-[#050505] text-white pt-28 pb-16 px-4 md:px-8 overflow-hidden flex items-center justify-center">
        {/* Ambient Site Glows */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[130px]" />
          <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[130px]" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE: Value Pitch Context focusing on direct inbox matching */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400 text-xs font-mono mb-4">
                <Sparkles size={12} className="animate-pulse" /> 1 of 100 Free Premium Slots
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400 leading-tight">
                Your CV. Your Inbox. <br />
                <span className="text-blue-500">Direct Application Links.</span>
              </h1>
              <p className="text-gray-400 mt-4 text-sm md:text-base leading-relaxed">
                Drop the endless searching. When you upload your CV, our AI instantly cross-references live pipelines to deliver custom matching opportunities straight to you.
              </p>
            </div>

            {/* Core Explanatory Value Points */}
            <div className="space-y-4">
              <div className="flex gap-4 p-4 border border-white/5 bg-white/[0.02] rounded-xl">
                <div className="p-2 h-fit bg-blue-500/10 text-blue-400 rounded-lg border border-blue-500/20">
                  <UploadCloud size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Smart CV Vector Parsing</h4>
                  <p className="text-xs text-gray-400 mt-1">Our system maps your exact skills, projects, and experiences to find roles looking for your specific profile.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 border border-white/5 bg-white/[0.02] rounded-xl">
                <div className="p-2 h-fit bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/20">
                  <Link2 size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Personalized Application Links</h4>
                  <p className="text-xs text-gray-400 mt-1">No generic text updates. You receive direct, actionable high-match opening shortcuts custom-fit for you.</p>
                </div>
              </div>

              <div className="flex gap-4 p-4 border border-white/5 bg-white/[0.02] rounded-xl">
                <div className="p-2 h-fit bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Straight To Your Student Email</h4>
                  <p className="text-xs text-gray-400 mt-1">Wake up to hand-picked career drops landing right in your regular daily inbox loop. Zero platform friction.</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Dynamic Registration Component Form */}
          <div className="lg:col-span-7 w-full max-w-xl mx-auto">
            <div className="bg-[#0b0b0c] border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
              
              <div className="border-b border-white/10 bg-white/[0.02] p-6 text-center">
                <h2 className="text-xl font-bold tracking-tight">Create Student Profile</h2>
                <p className="text-xs text-gray-400 mt-1">Submit your parameters to initiate automated email drop matching</p>
              </div>

              {!isRegistered ? (
                <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-5">
                  
                  {/* Inputs Architecture */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Full Name</label>
                      <input 
                        type="text" placeholder="John Doe" required
                        className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition text-white"
                        onChange={e => setFormData({...formData, name: e.target.value})} 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Email Address</label>
                      <input 
                        type="email" placeholder="name@university.edu" required
                        className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition text-white"
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Phone Number</label>
                        <input 
                          type="text" placeholder="+1 (555) 000-0000" required
                          className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition text-white"
                          onChange={e => setFormData({...formData, phone: e.target.value})} 
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Secure Password</label>
                        <input 
                          type="password" placeholder="••••••••" required
                          className="w-full bg-[#050505] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition text-white"
                          onChange={e => setFormData({...formData, password: e.target.value})} 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Sector Target Trackers */}
                  <div>
                    <span className="block text-xs font-mono font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Target Job Link Tracks:
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        'Tech', 'Non-Tech', 'Design', 'Product',
                        'Core-Engineering', 'Finance', 'Research', 'Freelance-Creator'
                      ].map(t => (
                        <label
                          key={t}
                          className="flex items-center p-2.5 rounded-xl bg-[#050505] border border-white/5 cursor-pointer hover:border-blue-500/40 select-none transition"
                        >
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded border-white/10 bg-[#050505] text-blue-600 focus:ring-0 focus:ring-offset-0 cursor-pointer"
                            onChange={() => handleCheck(t.toLowerCase())}
                          />
                          <span className="ml-2.5 text-xs text-gray-300 font-medium">{t}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Drag/Drop Document Module */}
                  <div className="border border-dashed border-white/10 hover:border-blue-500/40 rounded-xl p-5 text-center transition bg-[#050505] relative group">
                    <label className="cursor-pointer block w-full">
                      <UploadCloud className="mx-auto mb-2 text-gray-500 group-hover:text-blue-400 transition" size={24} />
                      <span className="text-xs font-semibold text-blue-400 block mb-1">
                        {file ? file.name : "Upload Master CV / Resume (PDF Only)"}
                      </span>
                      <p className="text-[10px] text-gray-500">This file will determine your personalized email recommendations</p>
                      <input 
                        type="file" accept=".pdf" required className="hidden"
                        onChange={e => setFile(e.target.files ? e.target.files[0] : null)} 
                      />
                    </label>
                  </div>

                  {/* Submission Interaction */}
                  <button 
                    disabled={isLoading}
                    className={`w-full text-black font-bold py-3.5 px-4 rounded-xl shadow-lg transition transform active:scale-[0.98] text-sm cursor-pointer ${
                      isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-white hover:opacity-90'
                    }`}
                  >
                    {isLoading ? "Analyzing CV Profiles..." : "Activate My Personalized Match Radar"}
                  </button>
                </form>
              ) : (
                /* Dispatched/Completed Notification Panel State */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 text-center space-y-6"
                >
                  <div className="w-14 h-14 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mx-auto text-xl border border-blue-500/20">
                    <Mail size={22} />
                  </div>
                  
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold tracking-tight text-white">Match System Initialized</h2>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                      We dispatched your profile activation link over to: <br />
                      <strong className="text-blue-400 break-all font-mono text-sm mt-1 block">{registeredEmail}</strong>
                    </p>
                  </div>

                  <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-xl text-left flex gap-3">
                    <span className="text-sm select-none mt-0.5">⚠️</span>
                    <p className="text-[11px] text-amber-200/80 font-medium leading-relaxed">
                      Can't verify the validation handshake link? Remember to check inside fallback filters such as your <strong>Spam</strong> or <strong>Promotions</strong> folders.
                    </p>
                  </div>

                  <div className="pt-2 border-t border-white/5 flex flex-col gap-3">
                    <button 
                      onClick={() => router.push("/login")}
                      className="w-full py-3 rounded-xl font-bold text-black bg-white hover:opacity-90 transition text-sm cursor-pointer"
                    >
                      Enter Platform Terminal
                    </button>
                    
                    <button 
                      onClick={() => setIsRegistered(false)}
                      className="text-xs font-mono font-semibold text-gray-500 hover:text-white transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ArrowLeft size={12} /> Re-verify Input Metadata / Alter Email
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

        </div>
      </div>
      <Footer />
    </>
  );
}