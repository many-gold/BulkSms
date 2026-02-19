const { sql, poolConnect, pool } = require("../config/smsdb");

// Get all campaigns
exports.getAllCampaigns = async (req, res) => {
  try {
    await poolConnect;

    const result = await pool.request().query("SELECT * FROM Campaigns");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get campaign by ID
exports.getCampaignStatus = async (req, res) => {
  try {
    await poolConnect;

    const id = req.params.id;
    const result = await pool.request()
      .input("id", sql.Int, id)
      .query("SELECT * FROM Campaigns WHERE Id = @id");

    if (!result.recordset.length)
      return res.status(404).json({ message: "Campaign not found" });

    res.json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Create a new campaign
exports.createCampaign = async (req, res) => {
  try {
    await poolConnect;

    const { name, message } = req.body;
    const result = await pool.request()
      .input("name", sql.NVarChar, name)
      .input("message", sql.NVarChar, message)
      .query("INSERT INTO Campaigns (Name, Message) VALUES (@name, @message)");

    res.status(201).json({ message: "Campaign created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
