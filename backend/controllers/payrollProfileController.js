const PayrollProfile = require("../models/PayrollProfile");

exports.createPayrollProfile = async (req, res) => {
  try {
    console.log(req.body);

    const { employeeId, salaryStructure, bankDetails, taxRegime } = req.body;

    if (!employeeId) {
      return res.status(400).json({ message: "Employee ID is required" });
    }

    const existing = await PayrollProfile.findOne({ employeeId });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Payroll profile already exists" });
    }

    const profile = await PayrollProfile.create({
      employeeId,
      salaryStructure,
      bankDetails,
      taxRegime,
    });

    res.status(201).json(profile);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

exports.getPayrollProfile = async (req, res) => {
  try {
    const profile = await PayrollProfile.findOne({
      employeeId: req.params.id,
    });

    if (!profile) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePayrollProfile = async (req, res) => {
  try {
    const updated = await PayrollProfile.findOneAndUpdate(
      { employeeId: req.params.id },
      req.body,
      { new: true },
    );

    if (!updated) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deletePayrollProfile = async (req, res) => {
  try {
    const deleted = await PayrollProfile.findOneAndDelete({
      employeeId: req.params.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Payroll profile not found" });
    }

    res.json({ message: "Payroll profile deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
