const router = require("express").Router();
const Registration = require("../models/Registration");
const User = require("../models/User");
const Event = require("../models/Event");
const { protect, adminOnly } = require("../middleware/auth");
router.use(protect, adminOnly);

router.get("/dashboard", async (req, res, next) => {
  try {
    const [students, events, registrations, activeRegistrations] = await Promise.all([
      User.countDocuments({ role: "student" }), Event.countDocuments(),
      Registration.countDocuments(), Registration.countDocuments({ status: "registered" })
    ]);
    res.json({ stats: { students, events, registrations, activeRegistrations } });
  } catch (err) { next(err); }
});
router.get("/registrations", async (req, res, next) => {
  try {
    const registrations = await Registration.find().populate("student", "name registerNumber department email").populate("event", "title eventDate venue").sort({ registeredAt: -1 });
    res.json({ registrations });
  } catch (err) { next(err); }
});
module.exports = router;