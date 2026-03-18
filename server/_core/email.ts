import { ENV } from "./env";

export type EmailPayload = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

/**
 * Send an email via SMTP using nodemailer (if configured).
 * Silently logs a warning if SMTP is not configured.
 */
export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  if (!ENV.smtpHost || !ENV.smtpUser) {
    console.warn("[Email] SMTP not configured – skipping email to:", payload.to);
    return false;
  }

  try {
    // Dynamic import to avoid load errors when nodemailer is not installed
    const nodemailer = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host: ENV.smtpHost,
      port: ENV.smtpPort,
      secure: ENV.smtpPort === 465,
      auth: {
        user: ENV.smtpUser,
        pass: ENV.smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Communauté Burkinabè du CESAG" <${ENV.smtpFrom}>`,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    });

    console.log("[Email] Sent to:", payload.to, "| Subject:", payload.subject);
    return true;
  } catch (error) {
    console.error("[Email] Failed to send to:", payload.to, error);
    return false;
  }
}

export function buildWelcomeEmail(firstName: string, lastName: string, email: string): EmailPayload {
  return {
    to: email,
    subject: "Bienvenue dans la Communauté Burkinabè du CESAG !",
    text: `Bonjour ${firstName} ${lastName},\n\nVotre inscription à la Communauté Burkinabè du CESAG a été confirmée.\n\nNous sommes ravis de vous accueillir parmi nous.\n\nCordialement,\nL'équipe CBS`,
    html: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Bienvenue CBS</title></head>
<body style="font-family:Arial,sans-serif;background:#f5f5f5;margin:0;padding:20px">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1)">
    <div style="background:linear-gradient(135deg,#CE1126,#007A5E);padding:30px;text-align:center">
      <h1 style="color:#fff;margin:0;font-size:24px">Communauté Burkinabè du CESAG</h1>
    </div>
    <div style="padding:30px">
      <h2 style="color:#CE1126">Bienvenue, ${firstName} ${lastName} !</h2>
      <p style="color:#333;line-height:1.6">
        Nous sommes ravis de vous accueillir au sein de la <strong>Communauté Burkinabè du CESAG</strong>.
        Votre inscription a bien été enregistrée.
      </p>
      <p style="color:#333;line-height:1.6">
        En tant que membre, vous pouvez désormais :
      </p>
      <ul style="color:#333;line-height:2">
        <li>Participer à nos événements culturels et académiques</li>
        <li>Accéder aux ressources partagées par la communauté</li>
        <li>Rejoindre notre réseau d'entraide</li>
      </ul>
      <div style="background:#FCD116;border-radius:6px;padding:15px;margin:20px 0">
        <p style="margin:0;color:#333;font-weight:bold">Connectez-vous à votre espace membre pour accéder à toutes les fonctionnalités.</p>
      </div>
      <p style="color:#666;font-size:14px">
        Votre adresse e-mail enregistrée : <strong>${email}</strong>
      </p>
    </div>
    <div style="background:#333;padding:15px;text-align:center">
      <p style="color:#aaa;font-size:12px;margin:0">
        Communauté Burkinabè du CESAG – jeanilboudo@cesag.edu.sn – +221 78 539 77 78
      </p>
    </div>
  </div>
</body>
</html>`,
  };
}

export function buildAdminNewMemberEmail(
  firstName: string,
  lastName: string,
  email: string,
  department?: string
): EmailPayload {
  return {
    to: ENV.adminEmail,
    subject: `[CBS] Nouvelle inscription : ${firstName} ${lastName}`,
    text: `Nouvelle inscription reçue.\n\nNom : ${firstName} ${lastName}\nEmail : ${email}\nDépartement : ${department ?? "Non précisé"}\n`,
    html: `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><title>Nouvelle inscription</title></head>
<body style="font-family:Arial,sans-serif;background:#f5f5f5;margin:0;padding:20px">
  <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1)">
    <div style="background:#CE1126;padding:20px;text-align:center">
      <h2 style="color:#fff;margin:0">Nouvelle Inscription Membre</h2>
    </div>
    <div style="padding:25px">
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:8px;font-weight:bold;color:#555;width:140px">Nom complet</td><td style="padding:8px;color:#333">${firstName} ${lastName}</td></tr>
        <tr style="background:#f9f9f9"><td style="padding:8px;font-weight:bold;color:#555">Email</td><td style="padding:8px;color:#333">${email}</td></tr>
        <tr><td style="padding:8px;font-weight:bold;color:#555">Département</td><td style="padding:8px;color:#333">${department ?? "Non précisé"}</td></tr>
        <tr style="background:#f9f9f9"><td style="padding:8px;font-weight:bold;color:#555">Date</td><td style="padding:8px;color:#333">${new Date().toLocaleString("fr-FR")}</td></tr>
      </table>
    </div>
    <div style="background:#333;padding:12px;text-align:center">
      <p style="color:#aaa;font-size:12px;margin:0">Panneau d'administration CBS</p>
    </div>
  </div>
</body>
</html>`,
  };
}
