const express = require("express")
const app = express();

require("dotenv").config();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const blog = require("./routes/blog")
app.use("/api/v1", blog);

app.listen(PORT, () =>{
    console.log(
        "Server is running successfully!"
    );
})

const dbConnect = require("./config/database");
dbConnect();

app.get(("/"), (req, res)=>{
    res.send(`<h1>This is my HOMEPAGE!!</h1>`);
});