const { sql, pool, poolConnect } = require("../config/db");

exports.findByEmail = async (email) => {
  await poolConnect; // ⭐ VERY IMPORTANT

  const result = await pool
    .request()
    .input("email", sql.VarChar, email)
    .query("SELECT * FROM Users WHERE email = @email");

  return result.recordset[0];
};

exports.create = async (user) => {
  await poolConnect;

  const result = await pool
    .request()
    .input("name", sql.VarChar, user.name)
    .input("email", sql.VarChar, user.email)
    .input("password", sql.VarChar, user.password)
    .input("role", sql.VarChar, user.role)
    .query(`
      INSERT INTO Users (name, email, password, role)
      OUTPUT INSERTED.id
      VALUES (@name, @email, @password, @role)
    `);

  return result.recordset[0].id;
};

exports.findById = async (id) => {
  await poolConnect;

  const result = await pool
    .request()
    .input("id", sql.Int, id)
    .query("SELECT id, name, email, role FROM Users WHERE id=@id");

  return result.recordset[0];
};
