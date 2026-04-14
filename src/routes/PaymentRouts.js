const paymentController=require("../controllers/PaymentController")
 
const router=require("express").Router()
router.post("/newpayment",paymentController.newPayment);
router.get("/allpayment",paymentController.getAllPayments);
router.delete("/deletepayment/:id",paymentController.deletePayment);
router.put("/updatepayment/:id",paymentController.updatePayment);

// Razorpay routes
router.post("/create-order", paymentController.createRazorpayOrder);
router.post("/verify-payment", paymentController.verifyRazorpayPayment);

module.exports=router