const XLSX = require("xlsx");
const { sql, pool, poolConnect } = require("../config/smsdb");

exports.uploadExcel = async (req, res) => {
  try {
    await poolConnect;

    const wb = XLSX.readFile(req.file.path);
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);

    if (!rows.length) return res.status(400).json({ message: "No data found" });

    const uniquePhones = new Set();

    // Filter valid phones
    rows.forEach(r => {
      if (r.Phone && r.Phone.toString().trim() !== "") {
        uniquePhones.add(r.Phone.toString().trim());
      }
    });

    const phoneArray = Array.from(uniquePhones);

    // Use batch insert
    const batchSize = 5000;
    for (let i = 0; i < phoneArray.length; i += batchSize) {
      const batch = phoneArray.slice(i, i + batchSize);
      const table = new sql.Table("SmsQueue");
      table.create = false;
      table.columns.add("Phone", sql.NVarChar(20));
      table.columns.add("Status", sql.Int(0));

      batch.forEach(p => table.rows.add(p));

      await pool.request().bulk(table);
    }

    res.json({ inserted: phoneArray.length, insertedPhones: phoneArray });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
};
