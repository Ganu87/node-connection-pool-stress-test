const express = require("express");
const {connectDB,getDB} = require('./db');

const app = express();
app.use(express.json());

let activeRequests=0;

app.get("/user",async (req,res) => {
    activeRequests++;
    console.log(`Total Active Requests : ${activeRequests}`);
    try {
        const db =getDB();
        const user= await db.collection("User").findOne({});

        res.json({
            message:"Request Successful",
            user,
            activeRequests
        });
    } catch (err) {
        console.log(`DB Query Error : `,err.message);
        res.status(500).json({
            error:"DB Error",
            details:err.message
        });
    } finally{
        activeRequests --;
    }

});

async function startServer() {
    await connectDB();
    app.listen(3001,()=>console.log(`app connected to server 3001`));
}

startServer();
