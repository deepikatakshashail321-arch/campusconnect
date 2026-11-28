const router = require("express").Router();
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const { protect } = require("../middleware/auth");

router.post("/:eventId", protect, async (req, res, next) => {
  try {
    if (req.user.role !== "student") return res.status(403).json({ message: "Only students can register for events." });
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ message: "Event not found." });
    if (!event.isOpen || new Date(event.eventDate) < new Date()) return res.status(400).json({ message: "Registration is closed for this event." });
    const existing = await Registration.findOne({ student: req.user._id, event: event._id });
    if (existing?.status === "registered") return res.status(409).json({ message: "You have already registered for this event." });
    const count = await Registration.countDocuments({ event: event._id, status: "registered" });
    if (count >= event.capacity) return res.status(400).json({ message: "This event has reached its registration limit." });
    let registration;
    if (existing) {
      existing.status = "registered"; existing.registeredAt = new Date(); registration = await existing.save();
    } else registration = await Registration.create({ student: req.user._id, event: event._id });
    res.status(201).json({ message: "Registration successful!", registration });
  } catch (err) { next(err); }
});
router.get("/mine/list", protect, async (req, res, next) => {
  try {
    const registrations = await Registration.find({ student: req.user._id }).populate("event").sort({ registeredAt: -1 });
    res.json({ registrations });
  } catch (err) { next(err); }
});
router.patch("/:id/cancel", protect, async (req, res, next) => {
  try {
    const registration = await Registration.findOne({ _id: req.params.id, student: req.user._id });
    if (!registration) return res.status(404).json({ message: "Registration not found." });
    if (registration.status === "cancelled") return res.status(400).json({ message: "Registration is already cancelled." });
    registration.status = "cancelled";
    await registration.save();
    res.json({ message: "Registration cancelled." });
  } catch (err) { next(err); }
});
module.exports = router;