import api from "../api/axios";

const sendSMS = async (data) => {
  const res = await api.post("/sms/send", data);
  return res.data;
};

export default { sendSMS };
