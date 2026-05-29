// "use client";
// import { useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { motion } from "framer-motion";

// export default function ResetPassword() {
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
  
//   const router = useRouter();
//   const searchParams = useSearchParams();
  
//   // This automatically grabs the ?token=... from the URL bar!
//   const token = searchParams.get("token");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (password !== confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     if (!token) {
//       alert("Reset token is missing or invalid.");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       // Sending both the token and the new password to your backend
//     //   const res = await fetch(`http://localhost:5000/api/auth/reset-password/${token}`, {
//     //     method: "POST",
//     //     headers: { "Content-Type": "application/json" },
//     //     body: JSON.stringify({ password }),
//     //   });

//     // ⚡ FIX: Remove the token from the URL path, send it in the JSON body instead
// const res = await fetch("http://localhost:5000/api/auth/reset-password", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ 
//     token: token,      // <-- Token goes here now!
//     password: password 
//   }),
// });

//       const data = await res.json();

//       if (res.ok || data.success) {
//         setIsSuccess(true);
//         setTimeout(() => {
//           router.push("/login");
//         }, 3000); // Redirects to login after 3 seconds
//       } else {
//         alert(data.message || "Failed to reset password.");
//       }
//     } catch (error) {
//       console.error("Reset password error:", error);
//       alert("Network error. Please try again.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-slate-100"
//       >
//         <div className="text-center mb-6">
//           <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
//             Create New Password
//           </h1>
//           <p className="text-slate-500 mt-2 text-sm">
//             {!isSuccess ? "Please enter your new secure password below." : "Password updated successfully!"}
//           </p>
//         </div>

//         {!isSuccess ? (
//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
//               <input 
//                 type="password" 
//                 placeholder="••••••••" 
//                 required
//                 className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50/50" 
//                 onChange={e => setPassword(e.target.value)} 
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1">Confirm New Password</label>
//               <input 
//                 type="password" 
//                 placeholder="••••••••" 
//                 required
//                 className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50/50" 
//                 onChange={e => setConfirmPassword(e.target.value)} 
//               />
//             </div>

//             <motion.button 
//               whileHover={{ scale: 1.01 }}
//               whileTap={{ scale: 0.98 }}
//               disabled={isLoading}
//               className={`w-full py-3 rounded-lg font-semibold text-white shadow-lg transition-all bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200`}
//             >
//               {isLoading ? "Updating..." : "Reset Password"}
//             </motion.button>
//           </form>
//         ) : (
//           <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center text-sm font-medium text-emerald-800">
//             Your password has been changed. Redirecting you to the login page...
//           </div>
//         )}
//       </motion.div>
//     </div>
//   );
// }

import { Suspense } from "react";
import ResetPasswordClient from "./ResetPasswordClient";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-slate-500 font-medium text-sm">Loading...</div>
      </div>
    }>
      <ResetPasswordClient />
    </Suspense>
  );
}