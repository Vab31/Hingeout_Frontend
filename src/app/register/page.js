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





"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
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
    if (!file) return alert("Please upload a resume.");

    setIsLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    data.append("resume", file);
    data.append("jobTypes", JSON.stringify(jobTypes));

    try {
      const res = await fetch("https://hingeout-backend.vercel.app/api/auth/register", {
      // const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (res.ok || result.success) {
        // Track the successful email target to show on-screen context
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
    <div className="min-h-screen mt-20 bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all">
        {/* Header Decor */}
        <div className="bg-indigo-600 p-6">
          <h1 className="text-3xl font-extrabold text-white text-center">Join Hingeout</h1>
          <p className="text-indigo-100 text-center mt-2">Create your student profile today</p>
        </div>

        {!isRegistered ? (
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            {/* Input Group */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" placeholder="John Doe" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  onChange={e => setFormData({...formData, name: e.target.value})} required 
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" placeholder="name@email.com" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                  onChange={e => setFormData({...formData, email: e.target.value})} required 
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Phone</label>
                  <input 
                    type="text" placeholder="+123..." 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                    onChange={e => setFormData({...formData, phone: e.target.value})} required 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                  <input 
                    type="password" placeholder="••••••••" 
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                    onChange={e => setFormData({...formData, password: e.target.value})} required 
                  />
                </div>
              </div>
            </div>

            {/* Interests */}
          <div>
  <span className="block text-sm font-semibold text-gray-700 mb-2">
    I'm interested in:
  </span>

  <div className="grid grid-cols-2 gap-2">
    {[
      'Tech',
      'Non-Tech',
      'Design',
      'Product',
      'Core-Engineering',
      'Finance',
      'Research',
      'Freelance-Creator'
    ].map(t => (
      <label
        key={t}
        className="flex items-center p-2 rounded-md bg-gray-50 border border-gray-200 cursor-pointer hover:bg-indigo-50 transition"
      >
        <input
          type="checkbox"
          className="w-4 h-4 text-indigo-600 rounded"
          onChange={() => handleCheck(t.toLowerCase())}
        />

        <span className="ml-2 text-sm text-gray-600">
          {t}
        </span>
      </label>
    ))}
  </div>
</div>

            {/* File Upload */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-indigo-400 transition bg-gray-50">
              <label className="cursor-pointer">
                <span className="text-sm font-medium text-indigo-600 block mb-1">Upload Resume (PDF)</span>
                <input 
                  type="file" accept=".pdf" className="text-xs text-gray-500"
                  onChange={e => setFile(e.target.files[0])} required 
                />
              </label>
            </div>

            {/* Submit Button */}
            <button 
              disabled={isLoading}
              className={`w-full text-white font-bold py-3 px-4 rounded-xl shadow-lg transform transition-all active:scale-95 ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 hover:-translate-y-1'
              }`}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
        ) : (
          /* Email Verification Notice UI Panel */
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="p-8 text-center space-y-6"
          >
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              ✉️
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Verify your email</h2>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                We sent an account activation link to <strong className="text-slate-800 break-all">{registeredEmail}</strong>.
              </p>
            </div>

            <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl text-left flex gap-3">
              <span className="text-lg select-none">⚠️</span>
              <p className="text-xs text-amber-800 font-medium leading-relaxed">
                Can't find the verification message? Please check your <strong>Spam</strong>, <strong>Junk</strong>, or <strong>Promotions</strong> folder. Links expire within 24 hours.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-col gap-3">
              <button 
                onClick={() => router.push("/login")}
                className="w-full py-3 rounded-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-100 hover:shadow-indigo-200 transition-all"
              >
                Go to Login Screen
              </button>
              
              <button 
                onClick={() => setIsRegistered(false)}
                className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
              >
                Back / Fix Email Address
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
    <Footer />
    </>
  );
}