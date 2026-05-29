const app=require("./src/app")
const env=require("dotenv").config()
const connectDb=require("./src/db/db")

connectDb();

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})