import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: [120, 'Title is limited to 120 characters'] },
    content: { type: String, required: [true, 'Content is required'], trim: true, maxlength: [20000, 'Content is limited to 20000 characters'] },
    isPinned: { type: Boolean, default: false },
    isArchived: { type: Boolean, default: false },
    isTrashed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Note', noteSchema);
