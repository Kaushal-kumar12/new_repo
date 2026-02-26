import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../contexts/AuthContext';
import AdminDashboard from './admin/AdminDashboard';
import ClientGalleryPage from './client/ClientGalleryPage';

export default function DashboardRouter() {
  const { user } = useAuth();
  const [payload, setPayload] = useState(null);

  useEffect(() => {
    if (user?.role === 'user') {
      api.get('/gallery/my').then((res) => setPayload({ ...res.data, client: user }));
    }
  }, [user]);

  if (user?.role === 'admin') return <AdminDashboard />;
  if (!payload) return <p className="p-6">Loading your memories...</p>;
  return <ClientGalleryPage payload={payload} />;
}
