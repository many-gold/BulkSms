const { sql, poolConnect, pool } = require("../config/smsdb");
const { sendSMS } = require("../services/smsService");

async function processQueue(){

 await poolConnect;

 const messages = await pool.request().query(`
   SELECT TOP 20 *
   FROM CampaignMessages
   WHERE Status='Queued'
   ORDER BY Id
 `);

 for(const msg of messages.recordset){

   try{
      const result = await sendSMS(msg.PhoneNumber,"test");

      await pool.request()
        .input("id",sql.BigInt,msg.Id)
        .query(`
          UPDATE CampaignMessages
          SET Status='Sent', SentAt=GETDATE()
          WHERE Id=@id
        `);

   }catch(err){

      await pool.request()
        .input("id",sql.BigInt,msg.Id)
        .input("err",sql.NVarChar,err.message)
        .query(`
          UPDATE CampaignMessages
          SET Status='Failed', ErrorMessage=@err
          WHERE Id=@id
        `);
   }
 }

 setTimeout(processQueue,2000);
}

processQueue();
