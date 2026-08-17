const express = require("express");
require("dotenv").config();
// const sequelize = require("./config/database");
const pool = require("./config/database");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 3000;


// sequelize
//     .sync()
//     .then(() =>{
//         console.log("Database connected and tABLE Created");

//         app.listen(PORT, () =>{
//             console.log(`server runnning on port ${PORT}`);
//         });
//     })

//     .catch((error) =>{
//         console.error("Database connection failed:", error)
//     });
pool.connect()
    .then((client) => {
        client.release();

        console.log("Database connected successfully");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
    });