// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const router = useRouter();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     if (email !=="admin@yourfoundation.com"){
   
    
//     var res = await fetch("http://localhost:5000/api/auth/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });
//   }else{
//  var res = await fetch("http://localhost:5000/api/admin/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password }),
//     });
//   }
//     const data = await res.json();
//     if (data.success) {
//       localStorage.setItem("token", data.token);
//       // Logic: If email matches your hardcoded admin email, go to admin dash
//       if (email === "admin@yourfoundation.com") {
//         router.push("/admin/dashboard");
//       } else {
//         router.push("/dashboard");
//       }
//     } else {
//       alert(data.message);
//     }
//   };

//   return (
//     <div className="max-w-sm mx-auto my-20 p-6 bg-white rounded shadow text-center">
//       <h1 className="text-xl font-bold mb-4">Login</h1>
//       <form onSubmit={handleLogin} className="space-y-4">
//         <input type="email" placeholder="Email" className="w-full border p-2" onChange={e => setEmail(e.target.value)} />
//         <input type="password" placeholder="Password" className="w-full border p-2" onChange={e => setPassword(e.target.value)} />
//         <button className="w-full bg-indigo-600 text-white p-2 rounded">Sign In</button>
//       </form>
//     </div>
//   );
// }


// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { motion } from "framer-motion";
// import Navbar from "@/component/nav";
// import Footer from "@/component/footer";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const router = useRouter();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const endpoint = email === "admin@yourfoundation.com" 
//         ? "http://localhost:5000/api/admin/login" 
//         : "http://localhost:5000/api/auth/login";

//       const res = await fetch(endpoint, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();

//       if (data.success) {
//         localStorage.setItem("token", data.accessToken);
//         if (email === "admin@yourfoundation.com") {
//           router.push("/admin/dashboard");
//         } else {
//           router.push("/dashboard");
//         }
//       } else {
//         alert(data.message);
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <>
//     <Navbar/>
//     <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-slate-100"
//       >
//         <div className="text-center mb-8">
//           <motion.h1 
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             className="text-3xl font-extrabold text-slate-900 tracking-tight"
//           >
//             Welcome Back
//           </motion.h1>
//           <p className="text-slate-500 mt-2">Please enter your details to sign in</p>
//         </div>

//         <form onSubmit={handleLogin} className="space-y-5">
//           <motion.div
//             initial={{ x: -10, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ delay: 0.3 }}
//           >
//             <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
//             <input 
//               type="email" 
//               placeholder="name@company.com" 
//               required
//               className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50/50 focus:bg-white" 
//               onChange={e => setEmail(e.target.value)} 
//             />
//           </motion.div>

//           <motion.div
//             initial={{ x: -10, opacity: 0 }}
//             animate={{ x: 0, opacity: 1 }}
//             transition={{ delay: 0.4 }}
//           >
//             <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
//             <input 
//               type="password" 
//               placeholder="••••••••" 
//               required
//               className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50/50 focus:bg-white" 
//               onChange={e => setPassword(e.target.value)} 
//             />
//           </motion.div>

//           <motion.button 
//             whileHover={{ scale: 1.01 }}
//             whileTap={{ scale: 0.98 }}
//             disabled={isLoading}
//             className={`w-full py-3 rounded-lg font-semibold text-white shadow-lg transition-all ${
//               isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
//             }`}
//           >
//             {isLoading ? "Signing in..." : "Sign In"}
//           </motion.button>
//         </form>

//         <motion.div 
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.6 }}
//           className="mt-6 text-center text-sm text-slate-500"
//         >
//           Don't have an account? <span className="text-indigo-600 font-medium cursor-pointer hover:underline">Contact Admin</span>
//         </motion.div>
//       </motion.div>
//     </div>
//     <Footer/>
//     </>
//   );
// }



"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/component/nav";
import Footer from "@/component/footer";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  const API_URL = rawApiUrl.replace(/\/api\/?$/, "");

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success && data.accessToken) {
        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("authToken", data.accessToken);
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        const role = data.user?.role;
        if (role === "admin" || email === "admin@hingeout.com" || email === "admin@yourfoundation.com") {
          router.push("/admin/dashboard");
        } else if (role === "creator") {
          router.push("/creator/dashboard");
        } else {
          router.push("/jobs");
        }
      } else {
        alert(data.message || "Invalid login credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Unable to connect to backend server. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen mt-8 flex items-center justify-center bg-slate-50 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-slate-100"
      >
        <div className="text-center mb-8">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-extrabold text-slate-900 tracking-tight"
          >
            Welcome Back
          </motion.h1>
          <p className="text-slate-500 mt-2">Please enter your details to sign in</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <motion.div
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="name@company.com" 
              required
              className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50/50 focus:bg-white" 
              onChange={e => setEmail(e.target.value)} 
            />
          </motion.div>

          <motion.div
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <span 
                onClick={() => router.push("/forget-password")}
                className="text-xs font-medium text-indigo-600 hover:underline cursor-pointer"
              >
                Forgot password?
              </span>
            </div>
            <input 
              type="password" 
              placeholder="••••••••" 
              required
              className="w-full border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-indigo-500 transition-all bg-slate-50/50 focus:bg-white" 
              onChange={e => setPassword(e.target.value)} 
            />
          </motion.div>

          <motion.button 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-semibold text-white shadow-lg transition-all ${
              isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
            }`}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </motion.button>
        </form>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-center text-sm text-slate-500 space-y-2"
        >
          <div>
            Don't have an account?{" "}
            <span 
              onClick={() => router.push("/register")}
              className="text-indigo-600 font-semibold cursor-pointer hover:underline"
            >
              Create Account
            </span>
          </div>
          <div className="text-xs text-slate-400">
            or <span className="cursor-pointer hover:underline" onClick={() => router.push("/contact")}>Contact Admin</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
    <Footer/>
    </>
  );
}