const express = require('express');
const paymentController = require('../controllers/payment.controller');
const auth = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');

const router = express.Router();
const bindController = (handler) => handler.bind(paymentController);

// Thanh toán giả lập chỉ mở cho hội viên đã đăng nhập khi backend bật demo mode.
router.post('/demo/create', auth, authorize(['HoiVien']), bindController(paymentController.createDemoPayment));

// Routes cho MoMo Payment
router.post('/momo/create', bindController(paymentController.createMomoPayment));
router.post('/momo/callback', bindController(paymentController.handleMomoCallback));

// Routes cho ZaloPay Payment
router.post('/zalo/create', bindController(paymentController.createZaloPayment));
router.post('/zalo/callback', bindController(paymentController.handleZaloCallback));

// Route chung để kiểm tra trạng thái thanh toán
router.get('/status/:orderId', bindController(paymentController.checkPaymentStatus));

// Route để app confirm payment khi detect success từ URL
router.post('/confirm', bindController(paymentController.confirmPaymentFromApp));

// Route để manually update payment status (for testing)
router.post('/manual-update', bindController(paymentController.manualUpdatePaymentStatus));

module.exports = router;
