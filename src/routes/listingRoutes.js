import { Router } from "express";
import {
  listListings, getListing, createListing, updateListing, deleteListing,
  listResponses, createResponse
} from "../controllers/listingController.js";
import {
  validateId, validateListingCreate, validateListingUpdate,
  validateResponseCreate, validatePagination
} from "../middleware/validation.js";

const router = Router();

router.get("/", validatePagination, listListings);
router.post("/", validateListingCreate, createListing);
router.get("/:id", validateId, getListing);
router.patch("/:id", validateId, validateListingUpdate, updateListing);
router.delete("/:id", validateId, deleteListing);
router.get("/:id/responses", validateId, listResponses);
router.post("/:id/responses", validateId, validateResponseCreate, createResponse);

export default router;
