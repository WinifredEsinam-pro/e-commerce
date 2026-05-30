import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './router/userRoutes.js';
import connectDB from './configuration/database.js';

dotenv.config();

connectDB();
const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use('/users', userRoutes);

app.get('/', (req, res) => {
  res.send('Hello, World!');
}
);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});