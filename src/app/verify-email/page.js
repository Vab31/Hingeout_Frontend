// "use client";
// import { useEffect, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { motion } from "framer-motion";

// export default function VerifyEmail() {
//   const [status, setStatus] = useState("verifying"); // 'verifying', 'success', 'error'
//   const [message, setMessage] = useState("Validating your verification link...");
  
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const token = searchParams.get("token");

//   useEffect(() => {
//     if (!token) {
//       setStatus("error");
//       setMessage("Verification token is missing from the link.");
//       return;
//     }

//     // Ping your backend GET /api/auth/verify-email?token=...
//     fetch(`http://localhost:5000/api/auth/verify-email?token=${token}`)
//       .then(async (res) => {
//         const data = await res.json();
//         if (res.ok || data.success) {
//           setStatus("success");
//           setMessage(data.message || "Email verified successfully!");
//         } else {
//           setStatus("error");
//           setMessage(data.message || "Verification failed.");
//         }
//       })
//       .catch((err) => {
//         console.error("Verification error:", err);
//         setStatus("error");
//         setMessage("A network error occurred. Please try again later.");
//       });
//   }, [token]);

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-slate-100 text-center"
//       >
//         {/* Loading / Verifying State */}
//         {status === "verifying" && (
//           <div className="space-y-4">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
//             <h1 className="text-2xl font-bold text-slate-800">Verifying your email</h1>
//             <p className="text-slate-500 text-sm">{message}</p>
//           </div>
//         )}

//         {/* Success State */}
//         {status === "success" && (
//           <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="space-y-6">
//             <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
//               ✓
//             </div>
//             <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Account Activated!</h1>
//             <p className="text-slate-600 text-sm">{message}</p>
//             <button 
//               onClick={() => router.push("/login")}
//               className="w-full py-3 rounded-lg font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
//             >
//               Go to Login
//             </button>
//           </motion.div>
//         )}

//         {/* Error State */}
//         {status === "error" && (
//           <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="space-y-6">
//             <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
//               ✕
//             </div>
//             <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Verification Failed</h1>
//             <p className="text-rose-600 text-sm font-medium p-3 bg-rose-50/50 border border-rose-100 rounded-xl">
//               {message}
//             </p>
//             <button 
//               onClick={() => router.push("/login")}
//               className="w-full py-3 rounded-lg font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-all"
//             >
//               Back to Login
//             </button>
//           </motion.div>
//         )}
//       </motion.div>
//     </div>
//   );
// }



import { Suspense } from "react";
import VerifyEmailClient from "./VerifyEmailClient";

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-slate-500 font-medium text-sm">Loading verification portal...</div>
      </div>
    }>
      <VerifyEmailClient />
    </Suspense>
  );
}