const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const contactController = require("../controllers/contact.controller");

router.post("/upload", upload.single("file"), contactController.uploadContacts);

module.exports = router;
