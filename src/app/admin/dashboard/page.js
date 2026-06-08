// "use client";
// import { useState } from "react";

// export default function AdminDashboard() {
//   const [job, setJob] = useState({ title: "", url: "", category: "tech" });
//   const [loading, setLoading] = useState(false);

//   const sendEmails = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     const token = localStorage.getItem("token");

//     const res = await fetch("https://hingeout-backend.vercel.app/api/admin/send-job", {
//     // const res = await fetch("http://localhost:5000/api/admin/send-job", {
//       method: "POST",
//       headers: { 
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${token}` 
//       },
//       body: JSON.stringify(job),
//     });

//     const data = await res.json();
//     setLoading(false);
//     alert(data.success ? `Success! Notified ${data.count} students.` : data.message);
//   };

//   return (
//     <div className="p-10 max-w-xl mx-auto">
//       <h1 className="text-2xl font-bold mb-6">Admin: Blast Job Notification</h1>
//       <form onSubmit={sendEmails} className="space-y-4 bg-white p-6 rounded shadow">
//         <input type="text" placeholder="Job Title" className="w-full border p-2" onChange={e => setJob({...job, title: e.target.value})} />
//         <input type="url" placeholder="Application Link (URL)" className="w-full border p-2" onChange={e => setJob({...job, url: e.target.value})} />
//         <select className="w-full border p-2" onChange={e => setJob({...job, category: e.target.value})}>
//           <option value="tech">Tech</option>
//           <option value="non-tech">Non-Tech</option>
//           <option value="internship">Internship</option>
//           <option value="job">Full-time Job</option>
//         </select>
//         <button disabled={loading} className="w-full bg-green-600 text-white p-2 rounded">
//           {loading ? "Sending..." : "Send to Targeted Students"}
//         </button>
//       </form>
//     </div>
//   );
// }

import React from 'react'

export default function AdminDashboard() {
  return (
    <div>Admin Dashboard</div>
  )
}
