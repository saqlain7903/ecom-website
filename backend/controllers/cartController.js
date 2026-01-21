const Cart = require("../models/Cart");
exports.getCart = async (req, res) => {
  const cart = await Cart.find();
  res.json(cart);
};
exports.addToCart = async (req, res) => {
  const { product } = req.body;
  const existing = await Cart.findOne({ productId: product._id });
  if (existing) {
    existing.qty += 1;
    await existing.save();
    return res.json(existing);
  }
  const newItem = new Cart({
    productId: product._id,
    name: product.name,
    price: product.price,
    image: product.image,
    qty: 1,
  });

  await newItem.save();
  res.json(newItem);
};
exports.increaseQty = async (req, res) => {
  const item = await Cart.findById(req.params.id);
  item.qty += 1;
  await item.save();
  res.json(item);
};
exports.decreaseQty = async (req, res) => {
  const item = await Cart.findById(req.params.id);
  if (item.qty === 1) {
    await item.deleteOne();
    return res.json({ message: "Item removed" });
  }
  item.qty -= 1;
  await item.save();
  res.json(item);
};
exports.removeItem = async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id);
  res.json({ message: "Item removed" });
};
