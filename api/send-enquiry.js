// Vercel serverless function: POST /api/send-enquiry
// Requires RESEND_API_KEY in Vercel Environment Variables.
// Verify jupiterail.com in Resend and add its DNS records before live sending.
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const { name, company = "", email, service, message } = req.body || {};
  const clean = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
  const customerName = clean(name, 120);
  const customerCompany = clean(company, 160);
  const customerEmail = clean(email, 254);
  const requestedService = clean(service, 120);
  const requirement = clean(message, 5000);

  if (!customerName || !customerEmail || !requestedService || !requirement) {
    return res.status(400).json({ error: "Please complete all required fields." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Email service is not configured. Please contact us by phone or email." });
  }

  const text = [
    "New website enquiry — Jupiter Railtech Infra",
    "",
    "Name: " + customerName,
    "Company: " + (customerCompany || "Not provided"),
    "Customer email: " + customerEmail,
    "Service: " + requestedService,
    "",
    "Requirement:",
    requirement
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "Jupiter Railtech Infra <website@jupiterail.com>",
        to: ["Jupiterailtech@gmail.com"],
        reply_to: customerEmail,
        subject: "Website enquiry: " + requestedService,
        text
      })
    });

    const result = await resendResponse.json().catch(() => ({}));
    if (!resendResponse.ok) {
      console.error("Resend API error:", result);
      return res.status(502).json({ error: "We couldn't deliver your enquiry right now. Please email Jupiterailtech@gmail.com or call our team." });
    }

    return res.status(200).json({ ok: true, id: result.id });
  } catch (error) {
    console.error("Enquiry delivery error:", error);
    return res.status(502).json({ error: "Email service is temporarily unavailable. Please try again later." });
  }
};
