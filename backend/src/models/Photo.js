import mongoose from 'mongoose';

const photoSchema = new mongoose.Schema(
  {
    album: { type: mongoose.Schema.Types.ObjectId, ref: 'Album', required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    section: { type: String, default: 'All Photos' },
    subsection: String,
    imageUrl: { type: String, required: true },
    cloudinaryPublicId: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    isApproved: { type: Boolean, default: false },
    isFavorite: { type: Boolean, default: false },
    watermarkApplied: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Photo', photoSchema);
