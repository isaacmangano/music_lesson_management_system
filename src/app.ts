console.log("hello world")
import express from "express"

import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';

const db = drizzle(process.env.DATABASE_URL!);

const app = express();
const PORT = 3000;

app.listen(PORT, (error: Error | undefined) => {
  if (!error) {
    console.log(`express server running on port ${PORT}`)
  } else {
    console.error(`failed to run server on port ${PORT}`)
  }
})
