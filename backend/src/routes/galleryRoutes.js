import express from 'express';
import {
  createExpiringShareLink,
  getClientGallery,
  getMyAlbum,
  getSharedAlbum,
  toggleFavorite,
  uploadPhotos
} from '../controllers/galleryController.js';
import { protect } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/public/:userId', getClientGallery);
router.get('/shared/:token', getSharedAlbum);

router.use(protect);
router.get('/my', getMyAlbum);
router.post('/upload', upload.array('photos', 30), uploadPhotos);
router.patch('/photos/:photoId/favorite', toggleFavorite);
router.post('/share-link', createExpiringShareLink);

export default router;
