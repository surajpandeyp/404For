const { error } = require("console");
const express = require("express");
const path = require("path")
const fs = require("fs");
const { fileURLToPath } = require("url");

const FilePath = path.join(__dirname,"user.json")

const dbRead = () =>{
    if(!fs.existsSync(FilePath,"utf-8")){
        return [];
    }

    const data = fs.readFileSync(FilePath,"utf8");
    return JSON.parse(data ||  '[]');
}

const wrightDb = (data) =>{
    fs.writeFileSync(FilePath, JSON.stringify(data,null,2),"utf-8")
}


const app = express();
app.use(express.urlencoded({ extended: true }));

const auth = (correctedReq, res, next) => {
    // Yahan spelling 'forwardedHeader' honi chahiye bilkul exact
    const forwardedHeader = correctedReq.headers['x-forwarded-for'];

    if (!forwardedHeader) {
        return res.status(403).json({ 
            error: 'Access denied' 
        });
    }

    const clientIp = forwardedHeader.split(',')[0].trim();

    if (clientIp === '127.0.0.1' || clientIp === '::1') {
        return next();
    }

    return res.status(403).json({ 
        error: 'Access denied. Invalid IP address in header.' 
    });
};
app.get("/",  auth,(req,res) => {

    res.sendFile(path.join(__dirname, "protecteed","login.html"))
})


app.post("/login", (req,res) =>{
    const {username,password} = req.body;

    if(!username || !password){
        return res.send("enter user name or passwrd")
    }

    if(username === "admin" || password === "admin123"){
        return res.redirect("/home")
    }else{
        return res.json({
            message:"invalid credentials"
        })
    }
})
app.get("/home",auth,(req,res) =>{
    res.sendFile(path.join(__dirname,"protecteed","home.html"))
})

app.get("/profile", (req,res) => {
    
    res.sendFile(path.join(__dirname,"protecteed","profile.html"))
    
})


// Backend GET route jo users ka data JSON me dega
app.get('/api/get-users', (req, res) => {
    // Yahan aap apne JSON database ya file se data nikal sakte ho
    const usersList = [
        { id: 1, name: "John Doe", email: "john@example.com" },
        { id: 2, name: "Sarah Smith", email: "sarah@example.com" },
        { id: 3, name: "Thomas", email: "michael@example.com" , Remark:"dear thomas pls update your ssh passwrd using this old passwrd Thomas@_asp2027" }
    ];

    res.json(usersList); // Data JSON format me bhej diya
});

app.listen(3000,"0.0.0.0", (req,res) =>{
    console.log("server runing on 30000");
    
})