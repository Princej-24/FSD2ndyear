import express from 'express';
import products from './product.json';
import cors from 'cors';
import fs from 'fs';
import { json } from 'stream/consumers';
const app = express();

// cors : cross origin resource sharing 
app.use(cors());
app.use(express.json());

// get product
app.get("/products", (req,res) => {
    const data = fs.readFile("product.json");
    const products = json.parse(data);
    res.json(products);
});

// Update product
app.post("api/products", () => {
    const data = fs.readFile("product.json", "utf-8");
    const products = json.parse(data);
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price,
        description: req.body.description
    }
});

products.push(newProduct);
fs.writeFile("product.json", json.stringify(newProduct));
res.json(newProduct)

app.listen(5000, () => {
    console.log("Server is running on port 5000");
})