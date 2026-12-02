import mongoose, { Schema, Document } from "mongoose";

export type RevisionStatus = "active" | "completed";

export interface IDocument extends Document {
  title: string;
  link: string;
  revisionStage: number;
  status: RevisionStatus;
  nextReviewAt?: Date;   
  createdAt: Date;
  updatedAt: Date;
}

const documentSchema = new Schema<IDocument>(
  {
    title: { type: String, required: true, trim: true },
    link: { type: String, required: true, trim: true },
    revisionStage: { type: Number, default: 0, required: true },
    nextReviewAt: { type: Date },
    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active",
    },
  },
  { timestamps: true }
);

const problemModel = mongoose.model<IDocument>("problems", documentSchema);
export default problemModel;