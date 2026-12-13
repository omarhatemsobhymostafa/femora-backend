
const mongoose = require("mongoose");

// Define a growth record and associate it with the user who owns it.
const growthSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    year: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    monthWeek: {
      type: String,
      required: true,
      trim: true,
      alias: 'month-week',
    },
    timeUnit: {
      type: String,
      required: true,
      enum: ['days', 'weeks', 'months', 'years'],
      alias: 'time-unit',
    },
    timeGroup: {
      type: String,
      required: true,
      trim: true,
      alias: 'time-group',
    },
    levelTitle: {
      type: String,
      required: true,
      trim: true,
      alias: 'level-title',
    },
    intro: {
      type: String,
      default: '',
    },
    physicalUpgrade: {
      type: String,
      default: '',
      alias: 'physical-upgrade',
    },
    sensoryUpgrade: {
      type: String,
      default: '',
      alias: 'sensory-upgrade',
    },
    socialUpgrade: {
      type: String,
      default: '',
      alias: 'social-upgrade',
    },
    growth: {
      type: String,
      default: '',
    },
    breastfeeding: {
      type: String,
      default: '',
    },
    sleeping: {
      type: String,
      default: '',
    },
    recommendedActivity: {
      type: String,
      default: '',
      alias: 'recommended-activity',
    },
    health: {
      type: String,
      default: '',
    },
    care: {
      type: String,
      default: '',
    },
    faqs: {
      type: String,
      default: '',
    },
    finalMessage: {
      type: String,
      default: '',
      alias: 'final-message',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Register the schema as the Growth model.
module.exports = mongoose.model("growth", growthSchema , "growth");
