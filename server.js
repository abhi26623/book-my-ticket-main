import 'dotenv/config';
import app from "./src/app.js"
import pg from 'pg';
import { dirname } from "path";       
import { fileURLToPath } from "url";  


const __dirname = dirname(fileURLToPath(import.meta.url)); 

const port = process.env.PORT || 8080;



app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
