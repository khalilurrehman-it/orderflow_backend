import { proxyActivities } from "@temporalio/workflow";

// Declare proxy functions (no direct imports from activities)
const { checkInventory, processPayment, calculateShipping } = proxyActivities({
  startToCloseTimeout: "1 minute",
});

async function ProcessOrderWorkflow(orderData) {
  const inventoryResult = await checkInventory({
    workflowId: orderData.workflowId, // ✅ Pass workflowId for DB update
    productId: orderData.productId,
    quantity: orderData.quantity,
  });

  if (!inventoryResult.available) {
    throw new Error("Inventory shortage");
  }

  const paymentResult = await processPayment({
    workflowId: orderData.workflowId, // ✅ Pass workflowId for DB update
    reservedQuantity: inventoryResult.reservedQuantity,
    unitPrice: inventoryResult.unitPrice,
    customerId: orderData.customerId,
  });

  if (!paymentResult.paymentSuccessful) {
    throw new Error("Payment failed");
  }

  const shippingResult = await calculateShipping({
    workflowId: orderData.workflowId, // ✅ Pass workflowId for DB update
    reservedQuantity: inventoryResult.reservedQuantity,
    totalAmount: paymentResult.totalAmount,
    customerAddress: orderData.customerAddress,
  });

  return { inventoryResult, paymentResult, shippingResult };
}

export { ProcessOrderWorkflow };
