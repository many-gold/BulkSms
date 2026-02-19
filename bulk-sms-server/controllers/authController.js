// controllers/authController.js
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { sql, pool, poolConnect } = require("../config/smsdb"); // correct import

exports.login = async (req, res) => {
  try {
    await poolConnect; // wait until DB connection is ready

    const username = req.body.username?.trim();
    const password = req.body.password?.trim();

    if (!username || !password) {
      return res.status(400).json({ message: "Missing credentials" });
    }

    const result = await pool.request()
      .input("u", sql.NVarChar, username)
      .query("SELECT * FROM Users WHERE Username=@u");

    if (!result.recordset.length) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const user = result.recordset[0];
    const match = await bcrypt.compare(password, user.PasswordHash || "");

    if (!match) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign(
      { id: user.Id, username: user.Username },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.json({ token });

  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
