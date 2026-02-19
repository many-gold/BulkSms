const fs = require("fs");
const XLSX = require("xlsx");
const { sql, poolConnect , pool} = require("../config/smsdb");

// campaign functions here ONLY

// GET all contacts
exports.getAllContacts = async (req, res) => {
  try {
    await poolConnect;
    const result = await pool.request().query("SELECT * FROM Contacts");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// GET contact by ID
exports.getContactById = async (req, res) => {
  try {
    await poolConnect;
    const result = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("SELECT * FROM Contacts WHERE Id=@id");

    if (!result.recordset.length) return res.status(404).json({ message: "Contact not found" });
    res.json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE new contact
exports.createContact = async (req, res) => {
  try {
    await poolConnect;
    const { name, phone } = req.body;
    if (!name || !phone) return res.status(400).json({ message: "Name and phone required" });
console.log(req.body)
    const result = await pool.request()
      .input("name", sql.NVarChar, name)
      .input("PhoneNumber", sql.NVarChar, phone)
      .query("INSERT INTO Contacts (Name, PhoneNumber) OUTPUT INSERTED.* VALUES (@name,@PhoneNumber)");

    res.status(201).json({ message: "Contact created", contact: result.recordset[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE contact
exports.updateContact = async (req, res) => {
  try {
    await poolConnect;
    const { name, phone } = req.body;

    const result = await pool.request()
      .input("id", sql.Int, req.params.id)
      .input("name", sql.NVarChar, name)
      .input("phone", sql.NVarChar, phone)
      .query(`
        UPDATE Contacts
        SET Name=@name, Phone=@phone
        OUTPUT INSERTED.*
        WHERE Id=@id
      `);

    if (!result.recordset.length) return res.status(404).json({ message: "Contact not found" });
    res.json({ message: "Contact updated", contact: result.recordset[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE contact
exports.deleteContact = async (req, res) => {
  try {
    await poolConnect;
    const result = await pool.request()
      .input("id", sql.Int, req.params.id)
      .query("DELETE FROM Contacts OUTPUT DELETED.* WHERE Id=@id");

    if (!result.recordset.length) return res.status(404).json({ message: "Contact not found" });
    res.json({ message: "Contact deleted", contact: result.recordset[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
// controllers/contactsController.js





// Bulk upload contacts from Excel


exports.bulkUploadContactsExcel = async (req, res) => {
  if (!req.file)
    return res.status(400).json({ message: "Excel file required" });

  try {
    await poolConnect;

    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
console.log(req.body)
    if (!data.length)
      return res.status(400).json({ message: "No valid contacts found" });

    // Remove duplicates inside Excel file
    const uniqueNumbers = new Set();
    const filteredData = data.filter((row) => {
      if (!row.Name || !row.PhoneNumber) return false;
      if (uniqueNumbers.has(row.PhoneNumber)) return false;
      uniqueNumbers.add(row.PhoneNumber);
      return true;
    });

    const table = new sql.Table("Contacts");
    table.create = false;

    table.columns.add("Name", sql.NVarChar(100), { nullable: false });
    table.columns.add("PhoneNumber", sql.NVarChar(20), { nullable: false });

    filteredData.forEach((row) => {
      table.rows.add(row.Name, row.PhoneNumber);
    });

    try {
      await pool.request().bulk(table);
      fs.unlinkSync(req.file.path);

      res.json({
        message: `${filteredData.length} contacts uploaded successfully`,
      });
    } catch (err) {
      fs.unlinkSync(req.file.path);
      console.error(err);
      res.status(500).json({
        message:
          "Upload failed. Some phone numbers may already exist in database.",
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
