import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import axios from "axios";
import dotenv from "dotenv";
import Search from "./models/Search.js";

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI,{
    useNewUrlParser:true,
    useUnifiedTopology:true,
})
.then(() => console.log("MongoDb connected"))
.catch(err => console.log(err));

app.get("/api/word/:word", async (req,res) => {
    try {
        const{ word }=req.params;
        const response = await axios.get(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );

        await Search.create({ word });

        res.json(response.data[0]);
    } catch (err) {
        res.status(404).json({error:"Word not found"});
    }
});

const PORT=process.env.PORT || 5000;
app.listen(PORT,() => console.log(`server running on port ${PORT}`));