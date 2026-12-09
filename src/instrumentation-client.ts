import { captureReferral } from "@/lib/referral";

// Runs before React hydrates and before analytics load: a shared ?ref=Name link is stored
// for the enquiry form and tidied out of the address bar first, so the name never reaches
// analytics page views and the router starts from the clean URL.
captureReferral();
