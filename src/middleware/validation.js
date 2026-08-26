import { ListingType, ListingStatus } from "@prisma/client";

export function validateId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID must be a positive integer." });
  }

  req.validatedId = id;
  next();
}

export function validateListingCreate(req, res, next) {
  const { title, description, type, authorName, contact, skillIds } = req.body ?? {};

  if (!title?.trim() || !description?.trim() || !authorName?.trim()) {
    return res.status(400).json({
      error: "title, description, and authorName are required."
    });
  }

  if (!Object.values(ListingType).includes(type)) {
    return res.status(400).json({
      error: "type must be OFFERING or WANTED."
    });
  }

  if (contact !== undefined && contact !== null && typeof contact !== "string") {
    return res.status(400).json({ error: "contact must be a string." });
  }

  if (!Array.isArray(skillIds) || skillIds.length === 0 ||
      skillIds.some(id => !Number.isInteger(id) || id <= 0)) {
    return res.status(400).json({
      error: "skillIds must be a non-empty array of positive integers."
    });
  }

  next();
}

export function validateListingUpdate(req, res, next) {
  const allowed = ["title", "description", "type", "status", "authorName", "contact"];
  const keys = Object.keys(req.body ?? {});
  const invalid = keys.filter(key => !allowed.includes(key));

  if (invalid.length) {
    return res.status(400).json({ error: `Unknown editable field(s): ${invalid.join(", ")}` });
  }

  if (!keys.length) {
    return res.status(400).json({ error: "At least one editable field is required." });
  }

  if (req.body.title !== undefined && !req.body.title.trim()) {
    return res.status(400).json({ error: "title cannot be blank." });
  }

  if (req.body.description !== undefined && !req.body.description.trim()) {
    return res.status(400).json({ error: "description cannot be blank." });
  }

  if (req.body.authorName !== undefined && !req.body.authorName.trim()) {
    return res.status(400).json({ error: "authorName cannot be blank." });
  }

  if (req.body.type !== undefined && !Object.values(ListingType).includes(req.body.type)) {
    return res.status(400).json({ error: "type must be OFFERING or WANTED." });
  }

  if (req.body.status !== undefined && !Object.values(ListingStatus).includes(req.body.status)) {
    return res.status(400).json({ error: "status must be OPEN or CLOSED." });
  }

  next();
}

export function validateResponseCreate(req, res, next) {
  const { name, message } = req.body ?? {};

  if (!name?.trim() || !message?.trim()) {
    return res.status(400).json({
      error: "name and message are required."
    });
  }

  next();
}

export function validatePagination(req, res, next) {
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

  if (!Number.isInteger(page) || page < 1) {
    return res.status(400).json({ error: "page must be a positive integer." });
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({ error: "limit must be an integer between 1 and 100." });
  }

  req.pagination = { page, limit };
  next();
}
