// src/temporal/activities/CalculateShipping.js
import { Order } from "../../models/Order.model.js";

export async function calculateShipping({
  workflowId,
  reservedQuantity,
  totalAmount,
  customerAddress,
}) {
  console.log(
    `🚚 Calculating shipping for ${reservedQuantity} items to ${customerAddress}`
  );

  const shippingCost = reservedQuantity * 10;
  const estimatedDelivery = "3-5 business days";
  const finalTotal = totalAmount + shippingCost;

  const result = { shippingCost, estimatedDelivery, finalTotal };

  await Order.findOneAndUpdate(
    { workflowId },
    { $set: { shippingResult: result, status: "COMPLETED" } },
    { new: true }
  );

  return result;
}
