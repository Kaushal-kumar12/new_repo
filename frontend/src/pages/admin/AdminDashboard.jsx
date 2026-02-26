import { useEffect, useState } from 'react';
import { api } from '../../api/client';
import { HeroBanner } from '../../components/HeroBanner';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ clientCount: 0, photoCount: 0, pendingApprovals: 0 });
  const [clients, setClients] = useState([]);

  useEffect(() => {
    api.get('/admin/stats').then((res) => setStats(res.data));
    api.get('/admin/clients').then((res) => setClients(res.data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      <HeroBanner title="Photographer Control Room" subtitle="Client onboarding, QR albums, approvals" />
      <div className="grid sm:grid-cols-3 gap-4">
        {[['Clients', stats.clientCount], ['Photos', stats.photoCount], ['Pending', stats.pendingApprovals]].map(([label, value]) => (
          <div key={label} className="bg-white rounded-2xl p-6 shadow-md border border-amber-100">
            <p className="text-zinc-500">{label}</p>
            <h2 className="text-3xl font-semibold">{value}</h2>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 shadow-md">
        <h3 className="font-display text-2xl mb-4">Client Accounts</h3>
        <div className="overflow-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-zinc-500 border-b">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Last Login</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c._id} className="border-b">
                  <td className="py-3">{c.name}</td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.lastLoginAt ? new Date(c.lastLoginAt).toLocaleString() : 'Never'}</td>
                  <td>{c.isActive ? 'Active' : 'Disabled'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
