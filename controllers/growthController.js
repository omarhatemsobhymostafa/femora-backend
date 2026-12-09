
const growthModel = require('./../models/growthModel')

const editableFields = [
    'year',
    'monthWeek',
    'timeUnit',
    'levelTitle',
    'intro',
    'physicalUpgrade',
    'sensoryUpgrade',
    'socialUpgrade',
    'growth',
    'breastfeeding',
    'sleeping',
    'recommendedActivity',
    'health',
    'care',
    'faqs',
    'finalMessage'
];
const requiredFields = ['year', 'monthWeek', 'timeUnit', 'levelTitle'];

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
        const id = Number(req.params.id);
        if (!Number.isSafeInteger(id) || id < 1) {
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

const updateGrowthById = async (req, res, next) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id < 1) {
        return res.status(400).json({ message: 'Growth id must be a valid integer' });
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({ message: 'Growth data must be an object' });
    }

    const updates = {};
    for (const field of editableFields) {
        if (!Object.prototype.hasOwnProperty.call(req.body, field)) continue;

        const value = req.body[field];
        if (typeof value !== 'string' || value.length > 30000) {
            return res.status(400).json({ message: `Invalid value for ${field}` });
        }

        updates[field] = value.trim();
    }

    for (const field of requiredFields) {
        if (!updates[field]) {
            return res.status(400).json({ message: `${field} is required` });
        }
    }

    try {
        const updatedGrowth = await growthModel.findOneAndUpdate(
            { id },
            { $set: { ...updates, id } },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        ).lean();

        return res.json(updatedGrowth);
    } catch (error) {
        return next(error);
    }
}



module.exports = {
    getAllGrowth,
    getGrowthById,
        updateGrowthById
}
