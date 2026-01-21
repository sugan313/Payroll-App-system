const express = require("express");
const router = express.Router();
const controller = require("../controllers/payrollProfileController");
const { protect, authorizeHR } = require("../middleware/authMiddleware");

router.post("/", protect, authorizeHR, controller.createPayrollProfile);
router.get("/:id", protect, authorizeHR, controller.getPayrollProfile);
router.put("/:id", protect, authorizeHR, controller.updatePayrollProfile);
router.delete("/:id", protect, authorizeHR, controller.deletePayrollProfile);

module.exports = router;
