import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    productId: {
        type: String,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    customerId: {
        type: String,
        required: true
    },
    customerAddress: {
        type: String,
        required: true
    },
    workflowId: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['PENDING', 'RUNNING', 'COMPLETED', 'FAILED'],
        default: 'PENDING'
    },
    inventoryResult: {
        available: Boolean,
        reservedQuantity: Number,
        unitPrice: Number
    },
    paymentResult: {
        paymentSuccessful: Boolean,
        transactionId: String,
        totalAmount: Number
    },
    shippingResult: {
        shippingCost: Number,
        estimatedDelivery: String,
        finalTotal: Number
    }
}, { timestamps: true });

export const Order = mongoose.model("Order", OrderSchema);
