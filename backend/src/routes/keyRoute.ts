import { Router } from "express";

import {
  create,
  verify,
} from "../controller/KeyController";

const router = Router();


router.post(
  "/generate",
  create
);


router.post(
  "/verify",
  verify
);


export default router;