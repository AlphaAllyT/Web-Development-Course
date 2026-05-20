import express from "express";
import fs from "fs";
import path from "path";
import { marked } from "marked";

const app = express();
const port = 3000;

const __dirname = path.resolve();
const filePath = path.join(__dirname, "data.json");

const raw = fs.readFileSync("data.json", "utf8");
const articles = JSON.parse(raw); 

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true })); //bodepaser code
app.use(express.json());
app.set("view engine", "ejs");



//link for my articles
app.get("/articles/:slug", (req, res) => {
  const slug = req.params.slug;

  // Find the article by slug
  const article = articles.find(a => a.slug === slug);
  const contentHtml = marked(article.content);

  if (!article) {
    return res.status(404).send("Article not found");
  }

  // Render the article page
  res.render("pages/article", { article : {...article, content: contentHtml } });
});
// link code ends here



//this codes is for all my pages
app.get("/", (req, res)=>{    
     const latestArticles = [...articles].reverse().slice(0, 5);
    res.render("home", {articles: latestArticles});
});

app.get("/blog", (req, res)=>{
    res.render("pages/blog", {articles});
});

app.get("/about", (req, res)=>{
    res.render("pages/about", {articles});
});
//pages code ends here



//this is my get and post code for my email submit
app.get("/newsletter", (req, res)=>{
    res.render("pages/newsletter", { articles, message: null });
});

app.post("/subscribe", (req,res)=>{
    const valEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const email = req.body.email;

    if(valEmail.test(email)){
        res.render("pages/newsletter", {
            articles, 
            message :"✔ You’re subscribed! Check your inbox for updates."
        })
    } else {
        res.render("pages/newsletter", {
            articles,
            message: "Invalid email address. Please try again."
        });
    }
});
//form code ends here

//code for my new blog post
app.get("/newblog", (req, res)=>{
    res.render("pages/newblog", {articles});
});

app.post("/newBlogUpdate", (req, res)=>{
    const {title, description, content} = req.body;

    const slug = title
        .toLowerCase()
        .replace(/[^\w ]+/g, '')
        .replace(/ +/g, '-');

    const newPost = {
        title,
        slug,
        publishedAt: new Date().toISOString(),
        description,
        content
    };

    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading blog data');

        let blogs = JSON.parse(data);

        blogs.push(newPost);


        fs.writeFile(filePath, JSON.stringify(blogs, null, 2), (err) => {
            if (err) return res.status(500).send('Error saving new post');
            res.redirect('/');
        });
    });

});
//code ends here


//codes for all my settings - (this is process)
app.get('/editv2/:slug', (req, res) => {
    
  const slug = req.params.slug;

  // Read and parse the data.json file
  const blogs = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // Find the article by slug
  const article = blogs.find(blog => blog.slug === slug);

  // If not found, show a 404 error
  if (!article) {
    return res.status(404).send("Blog not found");
  }

  // ✅ Pass 'article' to the view
  res.render("pages/editv2", { article });
});


app.post('/delete/:slug', (req, res) => {
  const slug = req.params.slug;

  // Read existing articles
  let blogs = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // Remove the blog with matching slug
  blogs = blogs.filter(blog => blog.slug !== slug);

  // Save the updated blog list
  fs.writeFileSync(filePath, JSON.stringify(blogs, null, 2));

  // Redirect to blog list page
  res.redirect('/blog');
});
//code ends here

//update code

app.post('/updated/:slug', (req, res) => {
  // Get slug from URL
  const slug = req.params.slug;

  // Get new form data
  const { title, content } = req.body;

  // Read all blog posts from file
  let blogs = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // Find the blog to update
  const blogIndex = blogs.findIndex(b => b.slug === slug);

  // If not found, send 404
  if (blogIndex === -1) {
    return res.status(404).send("Blog not found");
  }

  // Update the blog with new data (or keep old if nothing new)
  blogs[blogIndex].title = title || blogs[blogIndex].title;
  blogs[blogIndex].content = content || blogs[blogIndex].content;

  // Save updated blogs to file
  fs.writeFileSync(filePath, JSON.stringify(blogs, null, 2));

  // Redirect to the updated article page
  res.redirect(`/articles/${slug}`);
});

//code ends here


//server code
app.listen(port, ()=>{
    console.log(`Server running on ${port}.`)
});
