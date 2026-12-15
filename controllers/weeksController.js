
const weeksModel = require('../models/weeksModel');

// Fetch all week documents and return the plain records as JSON.

const getAllWeeks =  async (req , res)=>{
    try {
        const weeks = await weeksModel.find().sort({weekNumber: 1}).lean();
        res.json(weeks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// Find one week using the number supplied in the URL.

const getWeekByNumber = async (req , res) =>{
    try {
        const weekNumber = req.params.weekNumber;
        const weekData = await weeksModel.findOne({weekNumber: weekNumber}).lean();
        res.json(weekData)
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// Edit a week using its URL number and the submitted request body.
const editWeekByNumber = async (req, res) => {
  try {
    const { _id, ...updatedData } = req.body;

    const updatedWeek = await weeksModel
      .findOneAndUpdate({ weekNumber: req.params.weekNumber }, updatedData, {
        new: true,
        runValidators: true,
      })
      .lean();

    if (!updatedWeek) {
      return res.status(404).json({ error: 'Week not found' });
    }

    res.json(updatedWeek);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'weekNumber already exists' });
    }
    res.status(error.name === 'ValidationError' ? 400 : 500).json({ error: error.message });
  }
};
module.exports = {
    getAllWeeks,
    getWeekByNumber,
    editWeekByNumber
}
