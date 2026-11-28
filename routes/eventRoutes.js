const router = require("express").Router();
const Event = require("../models/Event");
const Registration = require("../models/Registration");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/", async (req, res, next) => {
  try {
    const events = await Event.find({}).sort({ eventDate: 1 });
    const counts = await Registration.aggregate([{ $match: { status: "registered" } }, { $group: { _id: "$event", count: { $sum: 1 } } }]);
    const countMap = new Map(counts.map(x => [String(x._id), x.count]));
    res.json({ events: events.map(e => ({ ...e.toObject(), registeredCount: countMap.get(String(e._id)) || 0 })) });
  } catch (err) { next(err); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found." });
    const registeredCount = await Registration.countDocuments({ event: event._id, status: "registered" });
    res.json({ event: { ...event.toObject(), registeredCount } });
  } catch (err) { next(err); }
});
router.post("/", protect, adminOnly, async (req, res, next) => {
  try {
    const { title, category, description, eventDate, eventTime, venue, capacity } = req.body;
    const event = await Event.create({ title, category, description, eventDate, eventTime, venue, capacity, createdBy: req.user._id });
    res.status(201).json({ message: "Event created successfully.", event });
  } catch (err) { next(err); }
});
router.put("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const allowed = ["title", "category", "description", "eventDate", "eventTime", "venue", "capacity", "isOpen"];
    const updates = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) updates[k] = req.body[k]; });
    const event = await Event.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!event) return res.status(404).json({ message: "Event not found." });
    res.json({ message: "Event updated.", event });
  } catch (err) { next(err); }
});
router.delete("/:id", protect, adminOnly, async (req, res, next) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found." });
    await Registration.deleteMany({ event: event._id });
    res.json({ message: "Event and its registrations deleted." });
  } catch (err) { next(err); }
});
module.exports = router;