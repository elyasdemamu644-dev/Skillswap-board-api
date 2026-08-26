import { getSkills } from "../services/skillService.js";

export async function listSkills(req, res, next) {
  try {
    res.json({ data: await getSkills() });
  } catch (error) {
    next(error);
  }
}
