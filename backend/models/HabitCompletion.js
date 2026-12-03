import mongoose from "mongoose";

const habitCompletionSchema = new mongoose.Schema(
  {
    habit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Habit",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

habitCompletionSchema.index({ habit: 1, date: 1 }, { unique: true });

const HabitCompletion = mongoose.model(
  "HabitCompletion",
  habitCompletionSchema,
);

export default HabitCompletion;
