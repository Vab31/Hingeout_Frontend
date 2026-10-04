// "use client";
// import { useState } from 'react';
// import { adminLogin, sendJobLink } from '@/lib/api';

// export default function AdminPage() {
//   const [token, setToken] = useState(null);
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
  
//   // Job Form State
//   const [job, setJob] = useState({ title: '', url: '', category: 'tech' });

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     const data = await adminLogin({ email, password });
//     if (data.success) {
//       setToken(data.token);
//       alert("Admin Access Granted");
//     } else {
//       alert(data.message);
//     }
//   };

//   const handleSendJob = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const data = await sendJobLink(job, token);
//     setLoading(false);
    
//     if (data.success) {
//       alert(`Sent to ${data.count} students!`);
//       setJob({ title: '', url: '', category: 'tech' }); // Reset
//     } else {
//       alert(data.message);
//     }
//   };

//   if (!token) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-gray-100">
//         <form onSubmit={handleLogin} className="p-8 bg-white shadow-md rounded-lg w-96">
//           <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin Login</h1>
//           <input 
//             type="email" placeholder="Admin Email" className="w-full p-2 mb-4 border rounded"
//             onChange={(e) => setEmail(e.target.value)} required 
//           />
//           <input 
//             type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded"
//             onChange={(e) => setPassword(e.target.value)} required 
//           />
//           <button className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700">
//             Login
//           </button>
//         </form>
//       </div>
//     );
//   }

//   return (
//     <div className="p-8 max-w-2xl mx-auto">
//       <h1 className="text-3xl font-bold mb-8">Post a New Job</h1>
//       <form onSubmit={handleSendJob} className="space-y-4 bg-white p-6 shadow rounded">
//         <div>
//           <label className="block text-sm font-medium">Job Title</label>
//           <input 
//             type="text" className="w-full p-2 border rounded"
//             value={job.title} onChange={(e) => setJob({...job, title: e.target.value})} required 
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium">Job URL</label>
//           <input 
//             type="url" className="w-full p-2 border rounded"
//             value={job.url} onChange={(e) => setJob({...job, url: e.target.value})} required 
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium">Target Category</label>
//           <select 
//             className="w-full p-2 border rounded"
//             value={job.category} onChange={(e) => setJob({...job, category: e.target.value})}
//           >
//             <option value="tech">Tech</option>
//             <option value="non-tech">Non-Tech</option>
//             <option value="internship">Internship</option>
//             <option value="job">Full-time Job</option>
//           </select>
//         </div>
//         <button 
//           disabled={loading}
//           className="w-full bg-green-600 text-white p-3 rounded font-bold hover:bg-green-700 disabled:bg-gray-400"
//         >
//           {loading ? 'Sending Emails...' : 'Send Job Notifications'}
//         </button>
//       </form>
//     </div>
//   );
// }


"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminLogin } from '@/lib/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    const data = await adminLogin({ email, password });
    
    if (data.success) {
      // Save token in localStorage and cookie
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('token', data.token);
      document.cookie = `authToken=${data.token}; path=/; max-age=86400; SameSite=Lax`;
      
      // Redirect to the secure admin dashboard
      router.push('/admin/dashboard');
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form onSubmit={handleLogin} className="p-8 bg-white shadow-md rounded-lg w-96">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">Admin Login</h1>
        <input 
          type="email" placeholder="Admin Email" className="w-full p-2 mb-4 border rounded"
          onChange={(e) => setEmail(e.target.value)} required 
        />
        <input 
          type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded"
          onChange={(e) => setPassword(e.target.value)} required 
        />
        <button className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700">
          Login
        </button>
      </form>
    </div>
  );
}