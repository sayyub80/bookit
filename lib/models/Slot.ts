import mongoose, { Schema, Model } from 'mongoose';

export interface ISlot {
  date: string;
  startTime: string;
  endTime: string;
  spotsAvailable: number;
  totalSpots: number;
  price: number;
}

const SlotSchema = new Schema<ISlot>({
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  spotsAvailable: { type: Number, required: true, min: 0 },
  totalSpots: { type: Number, required: true, min: 1 },
  price: { type: Number, required: true, min: 0 },
});

// This is embedded in Experience model, not a standalone model
export default SlotSchema;