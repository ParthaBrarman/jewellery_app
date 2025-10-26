import Brands from "../models/Brands";

// @Desc Create A new brands
// @Route POST /api/brands
export const createBrands = async (req, resp) => {
    try {
        const { brand, buttonLink } = req.body;

        if (!brand || buttonLink) {
            return resp.status(400).json({ message: "Image URL and buton are Required" });
        }

        const newBarnd = new Brands({ brand, buttonLink });
        const saveBrand = await newBarnd.save();

        resp.status(201).json({
            message: "Brand created successfully",
            brand: saveBrand
        });

    } catch (err) {
        console.error("Error creating brand:", err);
        return resp.status(500).json({ message: "server Error", err: err.message });
    }
}