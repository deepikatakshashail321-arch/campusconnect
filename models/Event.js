const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, required: true, trim: true },
  description: { type: String, required: true, maxlength: 2000 },
  eventDate: { type: Date, required: true },
  eventTime: { type: String, required: true },
  venue: { type: String, required: true, trim: true },
  capacity: { type: Number, required: true, min: 1 },
  isOpen: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);