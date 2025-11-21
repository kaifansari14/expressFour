import express from "express"
import dotenv from "dotenv"
dotenv.config()


const app = express();
const PORT = process.env.PORT;

app.get("/", (req,res) => {
    try {
        let a = 15 
        console.log(a);
        res.status(200).json({ msg: "Hello Kaif and elle " , num: a}) 
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: error})
    }
})

app.listen(PORT, () =>{
    console.log(`SERVER IS LIVE AT http://localhost:${PORT}`);
})
