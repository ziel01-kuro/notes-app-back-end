import 'dotenv/config';

import e from "express";
import routes from '../routes/index.js';
import ErrorHandler from "../middlewares/error.js";

const app = e();

app.use(e.json());
app.use(routes);
app.use(ErrorHandler);

export default app;