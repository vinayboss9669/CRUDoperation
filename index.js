const express = require('express');
const app = express();
const port = 3000;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require('method-override')

// Correctly set the static directories
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "view")));

let posts=[
    {
      id:uuidv4(),
      username:"apnacollge",
      content:"hello jee kase hu",
    },
    {
      id:uuidv4(),
      username:"Hello",
      content:"hello jee kase hu",
    },
    {
      id:uuidv4(),
      username:"ApnaCol",
      content:"hello jee kase hu",
    },
]


app.get('/posts', (req, res) => {
    res.render("index.ejs", { posts });
});
app.get("/posts/new",(req,res)=>{
     res.render("new.ejs");
})
app.post("/posts",(req,res)=>{
   let {username,content}=req.body;
   let id=uuidv4();
   posts.push({id,username,content});
   res.redirect("/posts");
})

app.get("/posts/:id", (req, res) => {
    let id = req.params.id; // Extract the id as a string
    let post = posts.find((p) => p.id === id); // Compare the id correctly
    if (post) {
        res.render("show.ejs", { post });
    } else {
        res.status(404).send("Post not found");
    }
});


app.patch("/posts/:id",(req,res)=>{
  let id = req.params.id; 
  let newcontent=req.body.content;
  let post = posts.find((p) => p.id === id);
  post.content=newcontent;
  res.redirect("/posts");
})

app.get("/posts/:id/edit",(req,res)=>{
    let id = req.params.id; 
    let post = posts.find((p) => p.id === id);
    res.render("edit.ejs",{post});
})



app.delete("/posts/:id",(req,res)=>{
    let id = req.params.id;  
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
  
});