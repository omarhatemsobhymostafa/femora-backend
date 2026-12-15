
const mongoose = require('mongoose')

// Define the content fields stored for each pregnancy-week record.
const weeksSchema = new mongoose.Schema({
    weekNumber: {
      type: Number,
      required: true,
      unique: true,
      min: 1,
    },
    month: {
      type: Number,
      required: true,
      min: 1,
    },
    trimester: {
      type: Number,
      required: true,
      enum: [1, 2, 3],
    },
    babySize: {
      type: String,
      trim: true,
    },
    babyLooks: {
      type: String,
      trim: true,
    },
    WhappenInBody: {
      type: String,
      trim: true,
    },
    sympotyms: {
      type: String,
      trim: true,
    },
    option1: {
      type: String,
      trim: true,
    },
    option2: {
      type: String,
      trim: true,
    },
  },
  {
    collection: "weeks",
    timestamps: false,
  }
)

// Register the schema as the model used to query the Weeks collection.
const weeksModel = mongoose.model("Weeks", weeksSchema)

module.exports = weeksModel;