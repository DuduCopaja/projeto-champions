import express, { json } from "express";
import router from "./routs";
import cors from "cors";
function creatApp() {
  const app = express();

  app.use(json());
  app.use("/api", router);

  const corsOptions = {
    oringin: ["http://dudu.sistem.com"],
    methods: ["GET"],
  };
  app.use(cors());
  return app;
}

export default creatApp;
