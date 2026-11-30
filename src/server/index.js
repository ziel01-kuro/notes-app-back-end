import 'dotenv/config';

import e from "express";
import cors from "cors";
import routes from '../routes/index.js';
import ErrorHandler from "../middlewares/error.js";

const app = e();

app.use(cors());
app.use(e.json());
app.use(routes);
app.use(ErrorHandler);

export default app;