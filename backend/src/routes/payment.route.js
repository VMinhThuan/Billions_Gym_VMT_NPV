const express = require('express');
const paymentController = require('../controllers/payment.controller');
const auth = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');

const router = express.Router();

// Thanh toán giả lập chỉ mở cho hội viên đã đăng nhập khi backend bật demo mode.
router.post('/demo/create', auth, authorize(['HoiVien']), paymentController.createDemoPayment);

// Routes cho MoMo Payment
router.post('/momo/create', paymentController.createMomoPayment);
router.post('/momo/callback', paymentController.handleMomoCallback);

// Routes cho ZaloPay Payment
router.post('/zalo/create', paymentController.createZaloPayment);
router.post('/zalo/callback', paymentController.handleZaloCallback);

// Route chung để kiểm tra trạng thái thanh toán
router.get('/status/:orderId', paymentController.checkPaymentStatus);

// Route để app confirm payment khi detect success từ URL
router.post('/confirm', paymentController.confirmPaymentFromApp);

// Route để manually update payment status (for testing)
router.post('/manual-update', paymentController.manualUpdatePaymentStatus);

module.exports = router;
