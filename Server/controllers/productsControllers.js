import Products from "../models/Products.js";

// @desc   Image Upload
// @route  POST /api/products/imageupload
export const imageUpload = async (req, resp) => {
  try {
    if (!req.file) {
      return resp.status(400).json({ error: "No file uploaded" });
    }

    resp.json({
      success: true,
      filename: req.file.filename,
      path: `/uploads/${req.file.filename}`
    });
  } catch (err) {
    resp.status(400).json({ error: err.message });
  }
};

// @Desc   Create A new Product
// @Route  POST /api/products
export const createProduct = async (req, resp) => {
  try {
    const { name, price, category } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const product = new Products({
      name,
      price,
      category,
      image
    });

    await product.save();
    resp.status(201).json(product);
  } catch (err) {
    resp.status(400).json({ error: err.message });
  }
};

// @Desc   Get All Products
// @Route  GET /api/products
export const getProducts = async (req, resp) => {
  try {
    const products = await Products.find();
    resp.json(products);
  } catch (err) {
    resp.status(500).json({ error: err.message });
  }
};

// @Desc   Get Single Product by id
// @Route  GET /api/products/:id
export const getProductById = async (req, resp) => {
  try {
    const product = await Products.findById(req.params.id);
    if (!product) return resp.status(404).json({ error: "Product Not Found!" });
    resp.json(product);
  } catch (err) {
    resp.status(500).json({ error: err.message });
  }
};

// @desc   Update product
// @route  PUT /api/products/:id
export const updateProduct = async (req, resp) => {
  try {
    const { name, price, category } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    const updateData = { name, price, category };
    if (image) updateData.image = image;

    const product = await Products.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) return resp.status(404).json({ error: "Product Not Found!" });
    resp.json(product);
  } catch (err) {
    resp.status(400).json({ error: err.message });
  }
};

// @desc   Delete product
// @route  DELETE /api/products/:id
export const deleteProduct = async (req, resp) => {
  try {
    const product = await Products.findByIdAndDelete(req.params.id);
    if (!product) return resp.status(404).json({ error: "Product Not Found" });
    resp.json({ message: "Product deleted!" });
  } catch (err) {
    resp.status(500).json({ error: err.message });
  }
};
