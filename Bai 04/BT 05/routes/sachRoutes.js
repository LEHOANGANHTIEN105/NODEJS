const express = require('express');
const router = express.Router();

const sachController = require('../controllers/sachController');

// Danh sách
router.get('/', sachController.getAll);

// Tìm kiếm
router.get('/tim-kiem', sachController.search);

// Thêm sách
router.get('/them', sachController.createForm);
router.post('/them', sachController.create);

// Chi tiết
router.get('/:id', sachController.getDetail);

// Sửa
router.get('/:id/sua', sachController.editForm);
router.post('/:id/sua', sachController.update);

// Xóa
router.post('/:id/xoa', sachController.delete);

module.exports = router;