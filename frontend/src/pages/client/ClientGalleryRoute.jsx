import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../api/client';
import ClientGalleryPage from './ClientGalleryPage';

export default function ClientGalleryRoute() {
  const { userId } = useParams();
  const [payload, setPayload] = useState(null);

  useEffect(() => {
    api.get(`/gallery/public/${userId}`).then((res) => setPayload(res.data));
  }, [userId]);

  if (!payload) return <p className="p-6">Loading gallery...</p>;
  return <ClientGalleryPage payload={payload} />;
}
