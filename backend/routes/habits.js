import express from "express";
import Habit from "../models/Habit.js";
import HabitCompletion from "../models/HabitCompletion.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Create habit
router.post("/", protect, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Habit name is required" });
    }

    const habit = await Habit.create({
      user: req.user._id,
      name: name.trim(),
    });

    res.status(201).json(habit);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/", protect, async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    const habitsWithCompletions = await Promise.all(
      habits.map(async (habit) => {
        const completions = await HabitCompletion.find({
          habit: habit._id,
          user: req.user._id,
        });

        return {
          ...habit.toObject(),
          completions: completions.map((completion) => completion.date),
        };
      }),
    );

    res.status(200).json(habitsWithCompletions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete habit
router.delete("/:id", protect, async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    await HabitCompletion.deleteMany({ habit: habit._id });
    await habit.deleteOne();

    res.status(200).json({ message: "Habit deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Complete habit
router.post("/:id/completions", protect, async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    const { date } = req.body;

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res
        .status(400)
        .json({ message: "Valid date is required (YYYY-MM-DD)" });
    }

    const completion = await HabitCompletion.findOneAndUpdate(
      { habit: habit._id, date },
      { $setOnInsert: { user: req.user._id } },
      { new: true, upsert: true },
    );

    res.status(200).json(completion);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Undo habit completion
router.delete("/:id/completions/:date", protect, async (req, res) => {
  try {
    const habit = await Habit.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    await HabitCompletion.deleteOne({
      habit: habit._id,
      user: req.user._id,
      date: req.params.date,
    });

    res.status(200).json({ message: "Completion removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
