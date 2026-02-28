const express = require("express");
const app = express();

app.use(express.json())

let productsList = [
  {
    id: 1,
    title: "IPhone 5 S",
    price: "30 AZN"
  },
  {
    id: 2,
    title: "Range Rover",
    price: "30 AZN"
  }
]

// GET
// POST
// PUT
// DELETE
// PATCH

app.get("/", (_, res) => {
  res.json(productsList)
})


app.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const foundPro = productsList.find(item => item.id === id)
  if (!foundPro) {
    return res.status(404).json({
      message: "Product not found"
    })
  }

  res.status(200).json(foundPro)
})

app.post("/", (req, res) => {
  const { title, price } = req.body;

  const newPro = {
    id: productsList[productsList.length - 1].id + 1,
    title,
    price
  }

  productsList.push(newPro);

  res.status(201).json({
    message: "new product create success",
    newProduct: productsList.slice(-1)
  })
})

app.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, price } = req.body;
  const foundProd = productsList.find(item => item.id === id);
  if (!foundProd) {
    return res.status(404).json({
      message: "Product not found"
    })
  }
  foundProd.title = title;
  foundProd.price = price;

  res.status(200).json({
    message: "Product update successfully",
    product: foundProd
  })
})

app.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const foundProd = productsList.find(item => item.id === id);
  if (!foundProd) {
    return res.status(404).json({
      message: "Product not found"
    })
  }
  productsList = productsList.filter(item => item.id !== id)
  res.json({
    message: "Product delete successfully"
  })
})

app.listen(3000)

// http://localhost:3000/   REQ (GET) => RES(LIST)
// http://localhost:3000/46 REQ(GET) => RES(single Pro)
// http://localhost:3000/  REQ(POST) => RES(Message)
// http://localhost:3000/45 REQ(PUT) = > RES( edit PRO)
// http://localhost:3000/45 REQ(DELETE) = > RES(message)