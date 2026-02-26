import User from '../models/User.js';
import Album from '../models/Album.js';
import Photo from '../models/Photo.js';
import { generateGalleryQr } from '../services/qrService.js';

const defaultSections = [
  { name: 'All Photos', subsections: [] },
  { name: 'Engagement', subsections: [{ name: 'Outdoor Shoot' }] },
  { name: 'Haldi', subsections: [{ name: 'Ceremony' }] },
  { name: 'Mehendi', subsections: [{ name: 'Bride Side' }] },
  { name: 'Wedding Ceremony', subsections: [{ name: 'Pheras' }] },
  { name: 'Reception', subsections: [{ name: 'Couple Stage' }] }
];

export const createClient = async (req, res) => {
  const { name, email, phone, userId, temporaryPassword, coupleName } = req.body;
  const finalUserId = userId || `CL${Date.now().toString().slice(-6)}`;

  const user = await User.create({
    name,
    email,
    phone,
    userId: finalUserId,
    password: temporaryPassword,
    role: 'user',
    coupleName
  });

  const album = await Album.create({ user: user._id, sections: defaultSections });
  const galleryUrl = `${process.env.CLIENT_URL}/client/gallery/${user.userId}`;
  album.qrCodeDataUrl = await generateGalleryQr(galleryUrl);
  await album.save();

  return res.status(201).json({ user, album });
};

export const listClients = async (_req, res) => {
  const clients = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
  return res.json(clients);
};

export const toggleClientStatus = async (req, res) => {
  const client = await User.findById(req.params.clientId);
  client.isActive = !client.isActive;
  await client.save();
  res.json(client);
};

export const resetClientPassword = async (req, res) => {
  const { newPassword } = req.body;
  const client = await User.findById(req.params.clientId);
  client.password = newPassword;
  await client.save();
  res.json({ message: 'Password reset complete' });
};

export const approvePhoto = async (req, res) => {
  const photo = await Photo.findById(req.params.photoId);
  photo.isApproved = true;
  await photo.save();
  res.json(photo);
};

export const dashboardStats = async (_req, res) => {
  const [clientCount, photoCount, pendingApprovals] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Photo.countDocuments(),
    Photo.countDocuments({ isApproved: false })
  ]);

  res.json({ clientCount, photoCount, pendingApprovals });
};
