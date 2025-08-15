import express from "express";
import cors from "cors";
import multer from 'multer'
import path from 'path';
import fs from 'fs';

const PORT = 3000;
const app = express()
app.use(cors());
app.use(express.json())

app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Serve uploaded files statically

interface mediaItem{
    
    text: 'text' | 'image' | 'video' | 'file';
    content: string;
    filename: string;
}

const pad = new Map<string,mediaItem[]>();

const uploadDir = path.join(__dirname,'/uploads');

if(!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

const upload = multer({dest: '/uploads'})

app.post('/profile',(req,res) => {

})

app.get('/',(req,res) => {
    res.send('hey from /')
} )


app.listen(PORT,() => {
    console.log(`listening at port 3000`)
})

