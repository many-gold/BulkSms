const router = require("express").Router();
const ctrl = require("../controllers/campaignController");
const { verifyToken } = require("../middleware/auth.middleware");

// All routes require token
router.get("/", verifyToken, ctrl.getAllCampaigns);
router.get("/:id", verifyToken, ctrl.getCampaignStatus);
router.post("/create", verifyToken, ctrl.createCampaign);

module.exports = router;
