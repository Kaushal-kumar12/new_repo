import { motion } from 'framer-motion';

export function PhotoMasonry({ photos, onOpen }) {
  return (
    <div className="masonry mt-6">
      {photos.map((photo, index) => (
        <motion.button
          key={photo._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.04 }}
          className="masonry-item w-full rounded-2xl overflow-hidden shadow-md"
          onClick={() => onOpen(index)}
        >
          <img src={photo.imageUrl} alt={photo.section} className="w-full object-cover" loading="lazy" />
        </motion.button>
      ))}
    </div>
  );
}
