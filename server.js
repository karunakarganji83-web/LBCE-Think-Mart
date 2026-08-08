const express = require("express");
const app = express();
const env = require("dotenv");
const cors = require("cors");

env.config();

const port = process.env.PORT || 5000;

// CORS Configuration
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());

// Database Connection
const DbConnection = require("./config/db");
DbConnection();

// Routes
const userRouter = require("./routers/userRouter");
const productRouter = require("./routers/productRouter");
const cartRouter = require("./routers/cartRouter");

app.use("/api", userRouter);
app.use("/api", productRouter);
app.use("/api/cart", cartRouter);

// Server Start
app.listen(port, () => {
    console.log(`Server listening on port: ${port}`);
});