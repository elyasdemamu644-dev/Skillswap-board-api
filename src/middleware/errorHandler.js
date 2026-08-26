export function notFound(req, res) {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  console.error(error);

  if (error.code === "P2002") {
    return res.status(409).json({ error: "A unique constraint was violated." });
  }

  if (error.code === "P2025") {
    return res.status(404).json({ error: "The requested record was not found." });
  }

  if (error.code === "P2003") {
    return res.status(400).json({ error: "A referenced record does not exist." });
  }

  res.status(500).json({ error: "Internal server error." });
}
