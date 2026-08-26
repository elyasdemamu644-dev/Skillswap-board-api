import * as service from "../services/listingService.js";

export async function listListings(req, res, next) {
  try {
    const result = await service.getListings({
      type: req.query.type,
      skill: req.query.skill,
      search: req.query.search,
      ...req.pagination
    });
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function getListing(req, res, next) {
  try {
    const listing = await service.getListingById(req.validatedId);
    if (!listing) return res.status(404).json({ error: "Listing not found." });
    res.json({ data: listing });
  } catch (error) {
    next(error);
  }
}

export async function createListing(req, res, next) {
  try {
    const listing = await service.createListing({
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      type: req.body.type,
      authorName: req.body.authorName.trim(),
      contact: req.body.contact?.trim() || null,
      skillIds: [...new Set(req.body.skillIds)]
    });
    res.status(201).json({ data: listing });
  } catch (error) {
    next(error);
  }
}

export async function updateListing(req, res, next) {
  try {
    const data = { ...req.body };
    for (const key of ["title", "description", "authorName", "contact"]) {
      if (data[key] !== undefined && typeof data[key] === "string") {
        data[key] = data[key].trim();
      }
    }

    const listing = await service.updateListing(req.validatedId, data);
    res.json({ data: listing });
  } catch (error) {
    next(error);
  }
}

export async function deleteListing(req, res, next) {
  try {
    await service.deleteListing(req.validatedId);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

export async function listResponses(req, res, next) {
  try {
    const listing = await service.getListingById(req.validatedId);
    if (!listing) return res.status(404).json({ error: "Listing not found." });

    const responses = await service.getResponses(req.validatedId);
    res.json({ data: responses });
  } catch (error) {
    next(error);
  }
}

export async function createResponse(req, res, next) {
  try {
    const listing = await service.getListingById(req.validatedId);
    if (!listing) return res.status(404).json({ error: "Listing not found." });

    const response = await service.createResponse(req.validatedId, {
      name: req.body.name.trim(),
      message: req.body.message.trim()
    });

    res.status(201).json({ data: response });
  } catch (error) {
    next(error);
  }
}
