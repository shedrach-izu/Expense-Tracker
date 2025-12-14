import Category from "../models/category_schema.js";

// Create category
export const createCategory = async (req, res) => {
  try {
    const { name, icon } = req.body;

    if (!name)
      return res.status(400).json({ success: false, message: "Category name is required" });

    const existing = await Category.findOne({ name });
    if (existing)
      return res.status(400).json({ success: false, message: "Category already exists" });

    const category = await Category.create({ name, icon });

    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all categories
export const fetchCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update category
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const updated = await Category.findByIdAndUpdate(id, req.body, { new: true });

    if (!updated)
      return res.status(404).json({ success: false, message: "Category not found" });

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete category
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await Category.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
