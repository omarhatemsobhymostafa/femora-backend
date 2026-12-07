
const mongoose = require("mongoose");

// Define a growth record and associate it with the user who owns it.
const growthSchema = new mongoose.Schema(
    {
        // Reference the owning account and index it for user-scoped lookups.
        id: {
            type: Number,
            required: true,
            unique: true
        },
        year: {
            type: String,
            required: true,
            trim: true
        },
        monthWeek: {
            type: String,
            required: true,
            trim: true,
            alias: 'month-week'
        },
        timeUnit: {
            type: String,
            required: true,
            trim: true,
            alias: 'time-unit'
        },
        levelTitle: {
            type: String,
            required: true,
            trim: true,
            alias: 'level-title'
        },
        intro: {
            type: String,
            trim: true
        },
        physicalUpgrade: {
            type: String,
            trim: true,
            alias: 'physical-upgrade'
        },
        sensoryUpgrade: {
            type: String,
            trim: true,
            alias: 'sensory-upgrade'
        },
        socialUpgrade: {
            type: String,
            trim: true,
            alias: 'social-upgrade'
        },
        growth: {
            type: String,
            trim: true
        },
        breastfeeding: {
            type: String,
            trim: true
        },
        sleeping: {
            type: String,
            trim: true
        },
        recommendedActivity: {
            type: String,
            trim: true,
            alias: 'recommended-activity'
        },
        health: {
            type: String,
            trim: true
        },
        care: {
            type: String,
            trim: true
        },
        faqs: {
            type: String,
            trim: true
        },
        finalMessage: {
            type: String,
            trim: true,
            alias: 'final-message'
        }
    },
    // Track when each growth document is created and updated.
    { timestamps: true, collection: "growth" }
);

// Register the schema as the Growth model.
module.exports = mongoose.model("growth", growthSchema);
