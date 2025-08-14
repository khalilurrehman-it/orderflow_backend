import { getTemporalClient } from "../temporal/TemporalClient.js";
import { Order } from "../models/order.model.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const startOrder = AsyncHandler(async (req, res) => {
  console.log("Order Api Endpoint hit");
  const { productId, quantity, customerId, customerAddress } = req.body;

  // Validate request body
  if (!productId || !quantity || !customerId || !customerAddress) {
    return ApiError(res, 400, "Missing required order fields");
  }

  try {
    // Connect to Temporal
    const client = await getTemporalClient();

    // Start workflow
    // const handle = await client.workflow.start("ProcessOrderWorkflow", {
    //   args: [{ productId, quantity, customerId, customerAddress }],
    //   taskQueue: "ORDER_TASK_QUEUE",
    //   workflowId: `order-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    //   workflowExecutionTimeout: "10 minutes",
    // });

    const workflowId = `order-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}`;

    const handle = await client.workflow.start("ProcessOrderWorkflow", {
      args: [{ workflowId, productId, quantity, customerId, customerAddress }], // ✅ added workflowId
      taskQueue: "ORDER_TASK_QUEUE",
      workflowId, // ✅ matches Temporal's ID
      workflowExecutionTimeout: "10 minutes",
    });

    // Save order in DB
    const order = await Order.create({
      productId,
      quantity,
      customerId,
      customerAddress,
      workflowId: handle.workflowId,
      status: "RUNNING",
    });

    // Send success response
    return ApiResponse(res, 201, "Order workflow started successfully", {
      workflowId: handle.workflowId,
      orderId: order._id,
    });
  } catch (err) {
    console.error("Error starting workflow:", err);
    return ApiError(res, 500, "Failed to start order workflow", [err.message]);
  }
});

export const getAllOrders = AsyncHandler(async (req, res) => {
  console.log("Get All Orders Api Endpoint hit");
  const orders = await Order.find().sort({ createdAt: -1 });
  return ApiResponse(res, 200, "Orders fetched successfully", orders);
});

export const getOrderStatus = AsyncHandler(async (req, res) => {
  console.log("Get Order Status Api Endpoint hit");
  const { workflowId } = req.params;

  if (!workflowId) {
    return ApiError(res, 400, "Workflow ID is required");
  }

  const order = await Order.findOne({ workflowId });

  if (!order) {
    return ApiError(res, 404, "Order not found");
  }

  return ApiResponse(res, 200, "Order status fetched successfully", order);
});
