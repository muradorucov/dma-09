const express = require("express")
const { v4: uidv4 } = require("uuid")
const app = express();
app.use(express.json());


let blogs = [
  {
    id: "1",
    title: "Lorem 1",
    desc: "Lorem lorem 1",
    img: "https://example.com/img1.jpg"
  },
  {
    id: "2",
    title: "Lorem 2",
    desc: "Lorem lorem 2",
    img: "https://example.com/img2.jpg"
  },
  {
    id: "3",
    title: "Lorem 3",
    desc: "Lorem lorem 3",
    img: "https://example.com/img3.jpg"
  },
  {
    id: "4",
    title: "Lorem 4",
    desc: "Lorem lorem 4",
    img: "https://example.com/img4.jpg"
  },
  {
    id: "5",
    title: "Lorem 5",
    desc: "Lorem lorem 5",
    img: "https://example.com/img5.jpg"
  },
  {
    id: "6",
    title: "Lorem 6",
    desc: "Lorem lorem 6",
    img: "https://example.com/img6.jpg"
  },
  {
    id: "7",
    title: "Lorem 7",
    desc: "Lorem lorem 7",
    img: "https://example.com/img7.jpg"
  },
  {
    id: "8",
    title: "Lorem 8",
    desc: "Lorem lorem 8",
    img: "https://example.com/img8.jpg"
  },
  {
    id: "9",
    title: "Lorem 9",
    desc: "Lorem lorem 9",
    img: "https://example.com/img9.jpg"
  },
  {
    id: "10",
    title: "Lorem 10",
    desc: "Lorem lorem 10",
    img: "https://example.com/img10.jpg"
  }
];



app.get("/blogs", (req, res) => {
  res.json(blogs)
})

app.post("/blogs", (req, res) => {
  const { title, img, desc } = req.body

  blogs.push({
    id: uidv4(),
    title,
    desc,
    img
  })

  res.status(201).json({
    message: "new blog created"
  })
})

app.get("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const foundBlog = blogs.find(blog => blog.id === id);
  if (!foundBlog) {
    res.status(404).json({
      message: "Blog notfound"
    })
  }
  res.json(foundBlog)
})


app.put("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const { title, desc, img } = req.body;

  const foundBlog = blogs.find(blog => blog.id === id);
  if (!foundBlog) {
    res.status(404).json({
      message: "Blog notfound"
    })
  }

  foundBlog.title = title || foundBlog.title;
  foundBlog.desc = desc || foundBlog.desc;
  foundBlog.img = img || foundBlog.img;

  res.json({
    message: "Blog edit successfully"
  })
})


app.delete("/blogs/:id", (req, res) => {
  const { id } = req.params;
  const foundBlog = blogs.find(blog => blog.id === id);
  if (!foundBlog) {
    res.status(404).json({
      message: "Blog notfound"
    })
  }

  blogs = blogs.filter(blog => blog.id !== id);

  res.json({
    message: "Blog delete successfully"
  })
})


app.listen(3300, () => {
  console.log("Server is runn...");
})

// http:localhost:3300/blogs GET=> all blog
// http:localhost:3300/blogs POST => create blog
// http:localhost:3300/blogs/:id GET => single blog
// http:localhost:3300/blogs/:id PUT => edit blog
// http:localhost:3300/blogs/:id DELETE => delete blog


