const axios = require("axios");

exports.sendSMS = async (phone,message)=>{
   const res = await axios.post("https://provider-api/send",{
      to: phone,
      message
   });

   return res.data;
};
