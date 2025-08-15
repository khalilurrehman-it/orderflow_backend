import { Order } from "../../models/Order.model.js";

export async function processPayment({
  workflowId,
  reservedQuantity,
  unitPrice,
  customerId,
}) {
  console.log(
    `💳 Processing payment for ${reservedQuantity} units at ${unitPrice} each`
  );

  // Fake payment logic
  const paymentSuccessful = Math.random() > 0.2; // 80% success rate
  const totalAmount = reservedQuantity * unitPrice;

  const result = {
    paymentSuccessful,
    transactionId: paymentSuccessful ? `TXN-${Date.now()}` : null,
    totalAmount,
  };

  // ✅ Update order in MongoDB
  await Order.findOneAndUpdate(
    { workflowId },
    {
      $set: {
        paymentResult: result,
        status: paymentSuccessful ? "RUNNING" : "FAILED",
      },
    },
    { new: true }
  );

  return result;
}
