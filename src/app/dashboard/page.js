// "use client";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Dashboard() {
//   const [user, setUser] = useState(null);
//   const router = useRouter();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return router.push("/login");

//     fetch("http://localhost:5000/api/auth/profile", {
//       headers: { "Authorization": `Bearer ${token}` }
//     })
//     .then(res => res.json())
//     .then(data => data.success ? setUser(data.user) : router.push("/login"));
//   }, []);

//   if (!user) return <p className="p-10">Loading...</p>;

//   return (
//     <div className="p-10 max-w-2xl mx-auto">
//       <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
//       <div className="mt-4 p-4 bg-white shadow rounded">
//         <p><strong>Email:</strong> {user.email}</p>
//         <p><strong>Interests:</strong> {user.jobTypes?.join(", ")}</p>
//         <a href={`http://localhost:5000/${user.resumePath}`} target="_blank" className="text-blue-600 underline">View My Resume</a>
//       </div>
//       <button onClick={() => { localStorage.clear(); router.push("/login"); }} className="mt-4 text-red-500">Logout</button>
//     </div>
//   );
// }


// "use client";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { motion } from "framer-motion";

// export default function Dashboard() {
//   const [user, setUser] = useState(null);
//   const router = useRouter();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return router.push("/login");

//     fetch("http://localhost:5000/api/auth/profile", {
//       headers: { "Authorization": `Bearer ${token}` }
//     })
//     .then(async (res) => {
//       if (!res.ok) throw new Error("Auth failed");
//       return res.json();
//     })
//     // Handles both structures: { success: true, user: {...} } OR just the direct user object
//     .then(data => {
//       const userData = data.user || (data.success !== false ? data : null);
//       if (userData) {
//         setUser(userData);
//       } else {
//         router.push("/login");
//       }
//     })
//     .catch(() => {
//       localStorage.removeItem("token");
//       router.push("/login");
//     });
//   }, [router]);

//   const handleLogout = () => {
//     localStorage.clear();
//     router.push("/login");
//   };

//   if (!user) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-50">
//         <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-3xl mx-auto">
        
//         {/* Top Navigation / Header Panel */}
//         <div className="flex justify-between items-center mb-8 pb-5 border-b border-slate-200">
//           <div>
//             <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
//               User Portal
//             </span>
//             <h1 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
//               Welcome back, {user.name || "User"}!
//             </h1>
//           </div>
//           <motion.button 
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={handleLogout}
//             className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-600 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all"
//           >
//             Logout
//           </motion.button>
//         </div>

//         {/* Main Content Profile Card */}
//         <motion.div 
//           initial={{ opacity: 0, y: 15 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.4 }}
//           className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
//         >
//           {/* Decorative Card Header Banner */}
//           <div className="h-2 bg-gradient-to-r border-b border-indigo-100 from-indigo-500 to-purple-600" />
          
//           <div className="p-8 space-y-6">
//             <h2 className="text-lg font-bold text-slate-800">Profile Details</h2>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {/* Email Section */}
//               <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100">
//                 <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">Email Address</span>
//                 <span className="text-slate-800 font-medium mt-1 block break-all">{user.email}</span>
//               </div>

//               {/* Interests/Job Types Section */}
//               <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100">
//                 <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">Interests</span>
//                 <div className="flex flex-wrap gap-1.5 mt-2">
//                   {user.jobTypes && user.jobTypes.length > 0 ? (
//                     user.jobTypes.map((interest, idx) => (
//                       <span key={idx} className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 font-medium px-2 py-0.5 rounded-md">
//                         {interest}
//                       </span>
//                     ))
//                   ) : (
//                     <span className="text-sm text-slate-500 italic">No interests selected</span>
//                   )}
//                 </div>
//               </div>
//             </div>

//        {/* Resume Action Banner */}
// {user.resumePath && (
//   <div className="mt-8 flex flex-col sm:flex-row items-center justify-between p-4 bg-indigo-50/40 rounded-xl border border-indigo-100/60 gap-4">
//     <div className="flex items-center gap-3">
//       <div className="p-2.5 bg-indigo-600 rounded-lg text-white">
//         <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//         </svg>
//       </div>
//       <div>
//         <h4 className="text-sm font-semibold text-slate-800">Curriculum Vitae</h4>
//         <p className="text-xs text-slate-500">Your uploaded job application resume</p>
//       </div>
//     </div>
    
//     <a 
//       // 👇 FIX: Checks if it's already a full link; replaces '/raw/' with '/image/' for clean browser opening
//       href={
//         user.resumePath.startsWith("http")
//           ? user.resumePath.replace("/raw/upload/", "/image/upload/")
//           : `http://localhost:5000/${user.resumePath}`
//       } 
//       target="_blank" 
//       rel="noopener noreferrer"
//       className="w-full sm:w-auto inline-flex justify-center items-center px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-100 hover:shadow-indigo-200 transition-all text-center"
//     >
//       View My Resume
//     </a>
//   </div>
// )}
            
//           </div>
//         </motion.div>

//       </div>
//     </div>
//   );
// }









// https://api.cloudinary.com/v1_1/dau0novmz/raw/download?api_key=472986756828584&attachment=true&audit_context=eyJhY3Rvcl90eXBlIjoidXNlciIsImFjdG9yX2lkIjoiYTllNzM1MjBhODRiN2FiNGU1ZmU0Nzc5NjhiMDZkMzIiLCJ1c2VyX2V4dGVybmFsX2lkIjoiZDdjYWVmMGZhNWQ1NGZmMmVmOGFmYzUzNWMyYTAyIiwidXNlcl9jdXN0b21faWQiOiJkaGFyYW5hc3R1ZHlAZ21haWwuY29tIiwiY29tcG9uZW50IjoiY29uc29sZSJ9&public_id=student_resumes%2F1779847464347-Diwakar_Kumar_Resume_%281%29_-_MANJHI.pdf&signature=079ab541e2939a9a55a19507839b69dbaa29a99e&source=ml&target_filename=1779847464347-Diwakar_Kumar_Resume_%281%29_-_MANJHI.pdf&timestamp=1779849248&type=upload



"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return router.push("/login");
    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const API_URL = rawApiUrl.replace(/\/api\/?$/, "");

    fetch(`${API_URL}/api/auth/profile`, {
      headers: { "Authorization": `Bearer ${token}` }
    })
    .then(async (res) => {
      if (!res.ok) throw new Error("Auth failed");
      return res.json();
    })
    .then(data => {
      const userData = data.user || (data.success !== false ? data : null);
      if (userData) {
        setUser(userData);
      } else {
        router.push("/login");
      }
    })
    .catch(() => {
      localStorage.removeItem("token");
      router.push("/login");
    });
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  // Helper function to build the correct download link dynamically
  const getDownloadUrl = (path) => {
    if (!path) return "#";
    
    if (path.startsWith("http")) {
      // 1. Ensure it targets the asset as an 'image' resource type if it's currently raw
      let cleanUrl = path.replace("/raw/upload/", "/image/upload/");
      
      // 2. Inject Cloudinary's 'fl_attachment' flag right after /upload/ to force download
      return cleanUrl.replace("/upload/", "/upload/fl_attachment/");
    }
    
    const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
    const API_URL = rawApiUrl.replace(/\/api\/?$/, "");
    return `${API_URL}/${path}`;
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Top Navigation / Header Panel */}
        <div className="flex justify-between items-center mb-8 pb-5 border-b border-slate-200">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
              User Portal
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Welcome back, {user.name || "User"}!
            </h1>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-600 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            Logout
          </motion.button>
        </div>

        {/* Main Content Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden"
        >
          {/* Decorative Card Header Banner */}
          <div className="h-2 bg-gradient-to-r border-b border-indigo-100 from-indigo-500 to-purple-600" />
          
          <div className="p-8 space-y-6">
            <h2 className="text-lg font-bold text-slate-800">Profile Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email Section */}
              <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">Email Address</span>
                <span className="text-slate-800 font-medium mt-1 block break-all">{user.email}</span>
              </div>

              {/* Interests/Job Types Section */}
              <div className="bg-slate-50/70 p-4 rounded-xl border border-slate-100">
                <span className="text-xs font-medium text-slate-400 block uppercase tracking-wider">Interests</span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {user.jobTypes && user.jobTypes.length > 0 ? (
                    user.jobTypes.map((interest, idx) => (
                      <span key={idx} className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-700 font-medium px-2 py-0.5 rounded-md">
                        {interest}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-slate-500 italic">No interests selected</span>
                  )}
                </div>
              </div>
            </div>

            {/* Resume Action Banner */}
            {user.resumePath && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between p-4 bg-indigo-50/40 rounded-xl border border-indigo-100/60 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-600 rounded-lg text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">Curriculum Vitae</h4>
                    <p className="text-xs text-slate-500">Your uploaded job application resume</p>
                  </div>
                </div>
                
                {/* <a 
                  href={getDownloadUrl(user.resumePath)} 
                  download // Triggers browser-level fallback download mechanics
                  className="w-full sm:w-auto inline-flex justify-center items-center px-4 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md shadow-indigo-100 hover:shadow-indigo-200 transition-all text-center"
                >
                  Download Resume
                </a> */}
              </div>
            )}
            
          </div>
        </motion.div>

      </div>
    </div>
  );
}