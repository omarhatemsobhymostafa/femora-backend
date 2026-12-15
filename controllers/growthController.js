
const growthModel = require('./../models/growthModel')

const getAllGrowth = async (req, res) => {
    try {
        const growth = await growthModel.find().sort({ id: 1 }).lean();
        res.json(growth);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

const getGrowthById = async (req, res) => {

    try {
        const growth = await growthModel.findOne({ id: req.params.id }).lean();
        if (!growth) {
            return res.status(404).json({ error: 'البينات غير موجودة' });
        }
        res.json(growth);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }

}


const getGrowthByTimeGroup = async (req, res) => {
    try {
        const growth = await growthModel.find({ timeGroup: req.params.timeGroup }).lean();

        res.json(growth);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}



const patchGrowthById = async (req, res) => {
    try {
        const growth = await growthModel.findOneAndUpdate({ id: req.params.id }, req.body, { new: true }).lean();
        if (!growth) {
            return res.status(404).json({ error: 'البينات غير موجودة' });
        }
        res.json(growth);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = {
    getAllGrowth,
    getGrowthById,
    patchGrowthById,
    getGrowthByTimeGroup
}