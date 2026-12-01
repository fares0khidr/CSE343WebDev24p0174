const express = require("express");

const app = express();

app.use(express.json());

// posts are stored here
const posts = [];

let postId = 1;
let commentId = 1;


// Home page
app.get("/", (req, res) => {
    res.send("Mini Twitter API is working!");
});


// CREATE A POST
app.post("/posts", (req, res) => {

    const post = {
        id: postId,
        title: req.body.title,
        content: req.body.content,
        comments: []
    };

    postId++;

    posts.push(post);

    res.status(201).json(post);
});


// GET ALL POSTS
app.get("/posts", (req, res) => {

    res.json(posts);

});


// GET ONE POST
app.get("/posts/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post);

});


// EDIT A POST
app.put("/posts/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    post.title = req.body.title;
    post.content = req.body.content;

    res.json(post);

});


// DELETE A POST
app.delete("/posts/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = posts.findIndex(p => p.id === id);

    if (index == -1) {
        return res.status(404).send("Post not found");
    }

    posts.splice(index, 1);

    res.send("Post deleted");

});


// ADD A COMMENT
app.post("/posts/:id/comments", (req, res) => {

    const id = parseInt(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    const comment = {
        id: commentId,
        text: req.body.text
    };

    commentId++;

    post.comments.push(comment);

    res.status(201).json(comment);

});


// GET COMMENTS OF A POST
app.get("/posts/:id/comments", (req, res) => {

    const id = parseInt(req.params.id);

    const post = posts.find(p => p.id === id);

    if (!post) {
        return res.status(404).send("Post not found");
    }

    res.json(post.comments);

});


// START SERVER
app.listen(3000, () => {

    console.log("Server running on http://localhost:3000");

});
