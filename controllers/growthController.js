
const growthModel = require('./../models/growthModel')


const getAllGrowth = async (req, res) => {
    try {
        const growth = await growthModel.find().lean();
        res.json(growth);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


const getGrowthById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isSafeInteger(id)) {
            return res.status(400).json({ error: 'Growth id must be a valid integer' });
        }

        const growth = await growthModel.findOne({ id }).lean();
        if (!growth) {
            return res.status(404).json({ error: 'Growth record not found' });
        }

        return res.json(growth);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}



module.exports = {
    getAllGrowth,
    getGrowthById
}
