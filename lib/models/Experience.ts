import mongoose, { Schema, Model } from 'mongoose';
import { IExperience } from '@/types/experience';

const SlotSchema = new Schema({
  time: { type: String, required: true },
  spotsAvailable: { type: Number, required: true },
  totalSpots: { type: Number, required: true },
  price: { type: Number, required: true },
});

const AvailableDateSchema = new Schema({
  date: { type: String, required: true },
  slots: [SlotSchema],
});

const ExperienceSchema = new Schema<IExperience>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    longDescription: { type: String },
    location: { type: String, required: true },
    category: { type: String, required: true },
    rating: { type: Number, required: true, min: 0, max: 5 },
    reviewCount: { type: Number, required: true, default: 0 },
    duration: { type: String, required: true },
    image: { type: String, required: true },
    images: [{ type: String }],
    highlights: [{ type: String }],
    included: [{ type: String }],
    notIncluded: [{ type: String }],
    basePrice: { type: Number, required: true },
    availableDates: [AvailableDateSchema],
  },
  {
    timestamps: true,
  }
);

const Experience: Model<IExperience> =
  mongoose.models.Experience || mongoose.model<IExperience>('Experience', ExperienceSchema);

export default Experience;