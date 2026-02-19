const axios = require("axios");
const { sql, pool, poolConnect } = require("../config/smsdb");

async function sendSMS() {
  await poolConnect;

  const result = await pool.request().query(`
    SELECT TOP 500 * FROM SmsQueue WHERE Status=0
  `);

  for (const sms of result.recordset) {
    try {
      await axios.get(process.env.KANNEL_URL, {
        params: {
          username: process.env.KANNEL_USER,
          password: process.env.KANNEL_PASS,
          to: sms.Phone,
          // text: sms.Message
        },
        timeout: 5000
      });

      await pool.request()
        .input("id", sql.BigInt, sms.Id)
        .query("UPDATE SmsQueue SET Status=1 WHERE Id=@id");

    } catch {
      await pool.request()
        .input("id", sql.BigInt, sms.Id)
        .query("UPDATE SmsQueue SET Status=2 WHERE Id=@id");
    }
  }
}

setInterval(sendSMS, 1000);
