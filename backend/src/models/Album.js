import mongoose from 'mongoose';

const subsectionSchema = new mongoose.Schema({
  name: { type: String, required: true }
});

const sectionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subsections: [subsectionSchema]
});

const albumSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    sections: [sectionSchema],
    qrCodeDataUrl: String,
    shareToken: String,
    shareExpiry: Date
  },
  { timestamps: true }
);

export default mongoose.model('Album', albumSchema);
