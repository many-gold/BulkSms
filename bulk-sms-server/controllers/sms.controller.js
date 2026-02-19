const multer = require("multer");
const XLSX = require("xlsx");
const { sql, poolConnect, pool } = require("../config/smsdb");

// multer config
const upload = multer({ dest: "uploads/" });

exports.uploadExcel = [
  upload.single("file"),
  async (req, res) => {
    try {
      await poolConnect;

      const workbook = XLSX.readFile(req.file.path);
      const rows = XLSX.utils.sheet_to_json(
        workbook.Sheets[workbook.SheetNames[0]]
      );

      const table = new sql.Table("SmsQueue");
      table.create = false;
      table.columns.add("Phone", sql.NVarChar(20), { nullable: false });
      table.columns.add("Status", sql.Int, { nullable: false });

      rows.forEach(r => {
        table.rows.add(r.Phone,  0);
      });

      await pool.request().bulk(table);

      res.json({
        success: true,
        inserted: rows.length
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Upload failed" });
    }
  }
];

exports.getPendingSMS = async (req, res) => {
  await poolConnect;
  const result = await pool.request().query(
    "SELECT COUNT(*) total FROM SmsQueue WHERE Status=0"
  );
  res.json(result.recordset[0]);
};
