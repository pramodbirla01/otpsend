import express  from "express";
import otpRouter from "./routes/otpRoutes";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());

app.use(otpRouter);

const PORT =process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})
