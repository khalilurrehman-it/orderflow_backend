import { Order } from "../../models/Order.model.js";

// Inventory simulation
const inventoryData = {
  p1: { stock: 10, price: 100 },
  p2: { stock: 5, price: 200 },
  p3: { stock: 20, price: 50 },
};

export async function checkInventory({
  workflowId,
  productId,
  quantity,
}) {
  console.log(`🔍 Checking inventory for ${productId}, qty: ${quantity}`);

  const product = inventoryData[productId];
  let result = { available: false, reservedQuantity: 0, unitPrice: 0 };

  if (product) {
    const available = quantity <= product.stock;
    result = {
      available,
      reservedQuantity: available ? quantity : 0,
      unitPrice: product.price,
    };
  }

  // ✅ Update order in MongoDB
  await Order.findOneAndUpdate(
    { workflowId },
    {
      $set: {
        inventoryResult: result,
        status: result.available ? "RUNNING" : "FAILED",
      },
    },
    { new: true }
  );

  return result;
}
