const myChildModel = require('../models/myChildModel');
const growthModel = require('../models/growthModel');
const getGrowthId = (birthDate, now = new Date()) => {
    const birth = new Date(birthDate);
    let months =
        (now.getFullYear() - birth.getFullYear()) * 12 +
        (now.getMonth() - birth.getMonth());
    // Not a full month yet if the day of month hasn't been reached.
    if (now.getDate() < birth.getDate()) months -= 1;
    return Math.max(months + 1, 1);
};
const createChild = async (req, res) => {
    try {
        const { birthDay, name } = req.body;

        if (!name || !birthDay) {
            return res.status(400).json({ message: "الاسم وتاريخ الميلاد مطلوبان" });
        }
        const birthDayDate = new Date(birthDay);
        if (isNaN(birthDayDate.getTime())) {
            return res.status(400).json({ message: "تاريخ الميلاد غير صالح" });
        }
        if (birthDayDate > new Date()) {
            return res.status(400).json({ message: "تاريخ الميلاد لا يمكن أن يكون في المستقبل" });
        }

        const newChild = await myChildModel.create({
            user: req.user._id,
            birthDate: birthDayDate,
            name: name
        });

        res.status(201).json({ message: "تم إنشاء الطفل بنجاح", child: newChild });
    } catch (error) {
        res.status(500).json({ message: "حدث خطأ أثناء إنشاء الطفل", error: error.message });
    }
};

const getChild = async (req, res) => {
    try {
        const children = await myChildModel.find({ user: req.user._id }).lean();
        if (!children.length) {
            return res.status(404).json({ message: "لا يوجد أطفال" });
        }

        const result = await Promise.all(children.map(async (child) => {
            const id = getGrowthId(child.birthDate);
            let growthData = await growthModel.findOne({ id }).lean();
            // Fall back to the closest stage at or below the child's age.
            if (!growthData) {
                growthData = await growthModel
                    .findOne({ id: { $lte: id } })
                    .sort({ id: -1 })
                    .lean();
            }
            return { ...child, growthData: growthData || null };
        }));

        res.status(200).json({ message: "تم جلب بيانات الطفل بنجاح", children: result });
    } catch (error) {
        res.status(500).json({ message: "حدث خطأ أثناء جلب بيانات الطفل", error: error.message });
    }
};
module.exports = {
    createChild,
    getChild,
    getGrowthId
};
