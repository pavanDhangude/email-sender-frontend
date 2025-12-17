import { customAxios } from "../helper";

export async function sendEmail(emailData) {
  const response = await customAxios.post("/email/send", emailData);
  return response.data;
}
