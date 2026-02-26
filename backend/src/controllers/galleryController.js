import fs from 'fs/promises';
import crypto from 'crypto';
import Album from '../models/Album.js';
import Photo from '../models/Photo.js';
import User from '../models/User.js';
import cloudinary from '../config/cloudinary.js';

const ensureAccess = (requestUser, targetOwnerId) =>
  requestUser.role === 'admin' || requestUser._id.toString() === targetOwnerId.toString();

export const getMyAlbum = async (req, res) => {
  const album = await Album.findOne({ user: req.user._id });
  const photos = await Photo.find({ owner: req.user._id, isApproved: true }).sort({ createdAt: -1 });
  res.json({ album, photos });
};

export const getClientGallery = async (req, res) => {
  const client = await User.findOne({ userId: req.params.userId, isActive: true }).select('-password');
  if (!client) return res.status(404).json({ message: 'Gallery not found' });

  const album = await Album.findOne({ user: client._id });
  const photos = await Photo.find({ owner: client._id, isApproved: true }).sort({ createdAt: -1 });
  res.json({ album, client, photos });
};

export const uploadPhotos = async (req, res) => {
  const { ownerId, section, subsection } = req.body;
  if (!ownerId) return res.status(400).json({ message: 'ownerId is required' });
  if (!ensureAccess(req.user, ownerId)) return res.status(403).json({ message: 'Forbidden' });

  const album = await Album.findOne({ user: ownerId });
  const uploaded = [];

  for (const file of req.files || []) {
    const result = await cloudinary.uploader.upload(file.path, { folder: `wedding-albums/${ownerId}` });
    await fs.unlink(file.path);

    const photo = await Photo.create({
      album: album._id,
      owner: ownerId,
      section: section || 'All Photos',
      subsection,
      imageUrl: result.secure_url,
      cloudinaryPublicId: result.public_id,
      uploadedBy: req.user._id,
      isApproved: req.user.role === 'admin'
    });

    uploaded.push(photo);
  }

  res.status(201).json(uploaded);
};

export const toggleFavorite = async (req, res) => {
  const photo = await Photo.findById(req.params.photoId);
  if (!photo) return res.status(404).json({ message: 'Photo not found' });
  if (!ensureAccess(req.user, photo.owner)) return res.status(403).json({ message: 'Forbidden' });

  photo.isFavorite = !photo.isFavorite;
  await photo.save();
  res.json(photo);
};

export const createExpiringShareLink = async (req, res) => {
  const album = await Album.findOne({ user: req.user._id });
  const token = crypto.randomBytes(16).toString('hex');
  const expiry = new Date(Date.now() + Number(req.body.hours || 24) * 3600000);
  album.shareToken = token;
  album.shareExpiry = expiry;
  await album.save();

  res.json({ shareLink: `${process.env.CLIENT_URL}/shared/${token}`, expiry });
};

export const getSharedAlbum = async (req, res) => {
  const album = await Album.findOne({ shareToken: req.params.token });
  if (!album || album.shareExpiry < new Date()) {
    return res.status(404).json({ message: 'Link expired or invalid' });
  }

  const photos = await Photo.find({ album: album._id, isApproved: true });
  res.json({ album, photos });
};
