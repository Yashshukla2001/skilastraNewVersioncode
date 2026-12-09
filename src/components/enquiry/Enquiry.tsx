import { isEnquiryConfigured } from "@/lib/enquiry-server";
import { EnquiryForm, type EnquiryFormProps } from "./EnquiryForm";

/** Server wrapper: reads whether submissions are configured without exposing env to the client. */
export function Enquiry(props: Omit<EnquiryFormProps, "configured">) {
  return <EnquiryForm {...props} configured={isEnquiryConfigured()} />;
}
