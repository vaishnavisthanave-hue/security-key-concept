import { Router } from "express";

import {
  createData,
  getData
} from "../controller/SecureDataController";

const router = Router();


router.post(
  "/",
  createData
);


router.get(
  "/",
  getData
);


export default router;