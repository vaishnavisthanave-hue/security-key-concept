import {Router } from "express";
import { CreateEmployee , getEmployee , getemployee , verify } from "../controller/EmployeeController";

const router = Router() ;
router.post("/",CreateEmployee);
router.get("/",getEmployee);
router.get("/getemp" , getemployee);
router.get(
  "/verify",
  verify
);
export default router;