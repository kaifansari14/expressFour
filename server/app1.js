import express from "express";
import dotenv from "dotenv";
dotenv.config()

const app = express();
const PORT = process.env.PORT;

app.get("/class", (req,res) => {
    try 
    {
        let kaif = "elle" 
        console.log(kaif);
        res.status(200).json({ mgs: "THIS IS CLASSROOM B25"})    
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: error})
    }
})

app.listen(PORT, () => {
    console.log(`server is live http://localhost:${PORT}`);
})

