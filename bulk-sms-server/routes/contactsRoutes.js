const router = require("express").Router();
const contactsController = require("../controllers/contactsController");
const { verifyToken } = require("../middleware/auth.middleware");
const multer = require("multer");
const path = require("path"); // ✅ Add this

// ✅ Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"), // make sure uploads/ exists
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

// ✅ Bulk upload
router.post(
  "/bulk-upload",
  verifyToken,
  upload.single("file"), // 'file' must match frontend FormData
  contactsController.bulkUploadContactsExcel
);

// ✅ CRUD operations
router.get("/", verifyToken, contactsController.getAllContacts);
router.get("/:id", verifyToken, contactsController.getContactById);
router.post("/", verifyToken, contactsController.createContact);
router.put("/:id", verifyToken, contactsController.updateContact);
router.delete("/:id", verifyToken, contactsController.deleteContact);

module.exports = router;
