const mongoose = require("mongoose");

const myChildSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
        index: true,
    },
    birthDate: {
        type: Date,
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },

})

// Register the schema as the MyChild model.
module.exports = mongoose.model(
    "childeren",
    myChildSchema
);