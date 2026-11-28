function notFound(req, res) {
  res.status(404).json({ message: "API route not found." });
}
function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: "This record already exists." });
  if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
  res.status(err.status || 500).json({ message: err.message || "Server error." });
}
module.exports = { notFound, errorHandler };