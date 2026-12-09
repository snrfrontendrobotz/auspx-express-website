interface ApplicationNotification {
  reference: string;
  applicantName: string;
  applicantEmail: string;
  areaOfInterest: string;
  experienceLevel: string;
  workPreference: string;
}

export async function sendAdminApplicationEmail(data: ApplicationNotification) {
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  const fromEmail =
    process.env.EMAIL_FROM || "Auspx Express <onboarding@resend.dev>";

  if (!apiKey || !adminEmail) {
    return { sent: false, reason: "Email environment variables not configured." };
  }

  const recipients = adminEmail
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return { sent: false, reason: "No admin recipient email configured." };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: recipients,
        subject: `New Job Application (${data.reference}) — ${data.applicantName}`,
        text: [
          `A new job application has been submitted on Auspx Express.`,
          ``,
          `Reference: ${data.reference}`,
          `Applicant: ${data.applicantName} (${data.applicantEmail})`,
          `Area of interest: ${data.areaOfInterest}`,
          `Experience level: ${data.experienceLevel}`,
          `Work preference: ${data.workPreference}`,
        ].join("\n"),
      }),
    });

    return { sent: response.ok };
  } catch {
    return { sent: false, reason: "Failed to send email notification." };
  }
}
