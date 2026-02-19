const XLSX = require("xlsx");
const { sql, pool, poolConnect } = require("../config/db");

exports.uploadContacts = async (req, res) => {
  try {
    await poolConnect;

    if (!req.file)
      return res.status(400).json({ message: "No file uploaded" });

    // Read Excel
    const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    // Map headers explicitly
    const rows = XLSX.utils.sheet_to_json(sheet, { header: ["name","phone"], range: 1 });
    console.log("Total rows:", rows.length);

    const batchSize = 500;
    let inserted = 0;

    for (let i = 0; i < rows.length; i += batchSize) {
      const batch = rows.slice(i, i + batchSize);

      // Create SQL Table for bulk insert
      const table = new sql.Table("contacts");
      table.create = false; // table must exist in DB
      table.columns.add("name", sql.NVarChar(150), { nullable: true });
      table.columns.add("phone", sql.NVarChar(20), { nullable: false });

      batch.forEach(row => {
        // Make sure phone exists and is valid
        if (!row.phone) return;

        let phone = String(row.phone).replace(/\D/g, "").trim(); // keep only digits
        if (!phone) return;

        const name = row.name ? String(row.name).substring(0, 150) : "";

        table.rows.add(name, phone);
      });

      if (table.rows.length === 0) continue;

      await new sql.Request(pool).bulk(table);
      inserted += table.rows.length;

      console.log(`Inserted ${inserted} rows`);
    }

    res.json({ message: "Contacts uploaded successfully", totalInserted: inserted });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
};
