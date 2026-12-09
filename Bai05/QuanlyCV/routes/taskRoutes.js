const express = require("express");

const router = express.Router();

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// Lấy danh sách và thêm công việc
router.route("/")
    .get(getTasks)
    .post(createTask);

// Xem, cập nhật và xóa công việc
router.route("/:id")
    .get(getTaskById)
    .put(updateTask)
    .delete(deleteTask);

module.exports = router;