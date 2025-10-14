import { Resend } from "resend";

// Allow Resend to be optional - it will log a warning if emails are sent without config
export const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;
