const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: true,
      enum: ["Electronics", "Clothing", "Food", "Other"],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Custom Instance Method (As mentioned in experiment)
productSchema.methods.applyDiscount = function (discountPercent) {
  this.price = this.price - (this.price * discountPercent) / 100;
  return this.price;
};

module.exports = mongoose.model("Product", productSchema);