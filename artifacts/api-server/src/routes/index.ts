import { Router, type IRouter } from "express";
import healthRouter from "./health";
import memoriesRouter from "./memories";

const router: IRouter = Router();

router.use(healthRouter);
router.use(memoriesRouter);

export default router;
