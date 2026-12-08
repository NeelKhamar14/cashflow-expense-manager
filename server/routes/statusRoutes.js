import { Router } from "express";
import { demoMode } from "../config.js";

const router = Router();

router.get("/", (_request, response) => {
  response.json({
    mode: demoMode ? "demo" : "postgres",
  });
});

export default router;
