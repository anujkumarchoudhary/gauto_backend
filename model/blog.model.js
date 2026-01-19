import mongoose, { Schema } from "mongoose";

const descriptionSchema = new Schema(
  {
    heading: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
    },
    description: {
      type: String,
      required: true,
    },
  },
  { _id: false },
);

const blogSchema = new Schema(
  {
    image: {
      type: String,
    },

    title: {
      type: String,
      required: true,
      unique: true,
    },

    // 🔥 THIS IS THE FIX
    description: {
      type: [descriptionSchema], // ARRAY OF OBJECTS
      required: true,
    },

    comments: {
      type: String,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Blog", blogSchema);
