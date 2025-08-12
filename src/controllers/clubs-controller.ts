import { Request, Response,} from "express";
import { getClubService } from "../services/clubs-service";

export const getClubs = async (req: Request, res: Response) => {
  const clubs = await getClubService();
  res.status(200).json(clubs);
};