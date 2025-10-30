import  express from 'express';
import {PORT}  from "./config/env.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();


app.use(express.json());//json data sent-in request
app.use(express.urlencoded({ extended: false })); //processing html form data
app.use(cookieParser());//reads cookies from incoming requests for storing user data


app.use('/api/v1/auth', authRouter);

app.use('/api/v1/users', userRouter);

app.use('/api/v1/subscriptions', subscriptionRouter);


app.use(errorMiddleware) //custom middleware

app.get('/',(req,res)=>{
  res.send('Welcome to subscription tracker API');
})

app.listen(PORT, async ()=>{
    console.log(`subscription tracker API is running on http://localhost:${PORT}`)

    await connectToDatabase()
})

export default app