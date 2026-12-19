import express from "express";

const app = express();
const PORT = 3005;

app.set('view engine', 'ejs');

// app.get('/',(req,res)=>{
//     res.render('index',{title: "home page", message:"Welcome to the home page"});
// })

app.get('/user/:username',(req,res)=>{
    const username = req.params.username;
    res.render("index", {title:"User page",message:`wellcome, ${username}`});
})
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});