import 'dotenv/config';
import cookieParser from 'cookie-parser';
import express from 'express';
import { errorMW } from './middlewares/errorMW.js';
import assetRouter from './routes/asset.js';
import authRouter from './routes/auth.js';
import categoryRouter from './routes/category.js';
import deptRouter from './routes/department.js';
import personRouter from './routes/person.js';
import dashboardRouter from './routes/dashboard.js';

const app = express();
const port = Number(process.env['PORT']) || 3000;
const frontendUrl = process.env['FRONTEND_URL'] || 'http://localhost:5173';

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin === frontendUrl) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader(
      'Access-Control-Allow-Methods',
      'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    );
  }

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

app.use(express.json());
app.use(cookieParser());

app.use('/', authRouter);
app.use("/dashboard", dashboardRouter);
app.use('/department', deptRouter);
app.use('/category', categoryRouter);
app.use('/person', personRouter);
app.use('/asset', assetRouter);

app.use(errorMW);

app.listen(port, () => {
  console.log(`listening to port: ${port}`);
});
