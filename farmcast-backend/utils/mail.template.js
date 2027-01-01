const path = require("path");


const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const siteUrl = () =>
  (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");


const LOGO_CID = "farmcast-logo";
const logoAttachment = {
  filename: "farmcast-logo.png",
  path: path.join(__dirname, "..", "assets", "logo.png"),
  cid: LOGO_CID,
};


const TIME_ZONE = "Africa/Lagos";
const formatNow = (options) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, ...options }).format(new Date());

const signInDate = () => formatNow({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const signInClock = () => formatNow({ hour: "2-digit", minute: "2-digit", hour12: false });
const signInTime = () => `${signInDate()}, ${signInClock()}`;
const joinedDate = () => formatNow({ day: "numeric", month: "short", year: "numeric" });


const INK = "#0b0b0b";
const BODY = "#333333";
const MUTED = "#6e6e6e";
const FAINT = "#9a9a9a";
const LINE = "#e0e0e0";
const SOFT = "#f7f7f7";
const PAGE = "#f2f2f2";
const GREEN = "#1f7a3a";
const SANS = "Inter, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";


const eyebrow = (text, color = MUTED) =>
  `<p style="margin:0 0 12px; color:${color}; font-family:${MONO}; font-size:11px; letter-spacing:2.5px; text-transform:uppercase;">${text}</p>`;


const layout = ({ title, preview, hero, content, footer }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${title}</title>
</head>
<body style="margin:0; padding:0; background-color:${PAGE};">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">${preview}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${PAGE};">
    <tr>
      <td align="center" style="padding:32px 12px 40px;">
        <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px; width:100%; font-family:${SANS};">

          <tr>
            <td style="padding:0 4px 18px;">
              <img src="cid:${LOGO_CID}" width="154" height="44" alt="FarmCast"
                   style="display:block; border:0; outline:none; text-decoration:none; color:${INK}; font-family:${MONO}; font-size:16px; font-weight:700; letter-spacing:3px;">
            </td>
          </tr>

          <tr>
            <td style="background-color:#ffffff; border:1px solid ${LINE}; border-radius:14px; overflow:hidden;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background-color:${INK}; padding:40px 36px 0; border-radius:13px 13px 0 0;">
                    ${hero}
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:32px; border-top:1px solid #2a2a2a;">
                      <tr>
                        <td style="padding:14px 0 16px; color:${FAINT}; font-family:${MONO}; font-size:11px; letter-spacing:2.5px; text-transform:uppercase;">
                          Plant &nbsp;&middot;&nbsp; Spray &nbsp;&middot;&nbsp; Harvest
                        </td>
                        <td align="right" style="padding:14px 0 16px; color:${FAINT}; font-family:${MONO}; font-size:11px; letter-spacing:2.5px; text-transform:uppercase;">
                          FarmCast
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding:34px 36px 36px;">
                    ${content}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:22px 4px 0;">
              <p style="margin:0 0 14px; color:${MUTED}; font-size:12px; line-height:1.6;">${footer}</p>
              <p style="margin:0; color:${FAINT}; font-family:${MONO}; font-size:11px; letter-spacing:2.5px; text-transform:uppercase;">
                FarmCast &middot; Plan field work around the weather
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

const heroBlock = ({ label, heading, text }) => `
                    ${eyebrow(label, FAINT)}
                    <h1 style="margin:0 0 14px; color:#ffffff; font-size:30px; line-height:1.2; font-weight:700; letter-spacing:-0.5px;">${heading}</h1>
                    <p style="margin:0; color:#bdbdbd; font-size:16px; line-height:1.6;">${text}</p>`;

const button = (href, label) => `
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="background-color:${INK}; border-radius:8px;">
                          <a href="${href}" target="_blank"
                             style="display:inline-block; padding:14px 28px; color:#ffffff; font-family:${SANS}; font-size:15px; font-weight:600; text-decoration:none;">
                            ${label} &nbsp;&rarr;
                          </a>
                        </td>
                      </tr>
                    </table>`;

const outlineButton = (href, label) => `
                    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="border:1px solid ${INK}; border-radius:8px;">
                          <a href="${href}" target="_blank"
                             style="display:inline-block; padding:10px 18px; color:${INK}; font-family:${SANS}; font-size:14px; font-weight:600; text-decoration:none;">
                            ${label}
                          </a>
                        </td>
                      </tr>
                    </table>`;

// A dashed "ticket" with mono label / value rows.
const ticket = (heading, rows) => `
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px dashed #c4c4c4; border-radius:10px; background-color:${SOFT}; margin:0 0 30px;">
                      <tr>
                        <td style="padding:14px 20px; border-bottom:1px dashed #c4c4c4;">
                          <span style="color:${INK}; font-family:${MONO}; font-size:11px; font-weight:700; letter-spacing:2.5px; text-transform:uppercase;">${heading}</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:6px 20px 10px;">
                          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                            ${rows
                              .map(
                                ([label, value], i) => `
                            <tr>
                              <td valign="top" style="padding:13px 0 10px; ${i ? `border-top:1px solid ${LINE};` : ""} color:${MUTED}; font-family:${MONO}; font-size:11px; letter-spacing:2px; text-transform:uppercase; white-space:nowrap;">${label}</td>
                              <td valign="top" align="right" style="padding:10px 0 10px 16px; ${i ? `border-top:1px solid ${LINE};` : ""} color:${INK}; font-size:15px; font-weight:600;">${value}</td>
                            </tr>`,
                              )
                              .join("")}
                          </table>
                        </td>
                      </tr>
                    </table>`;

const statusDot = (text) =>
  `<span style="color:${GREEN};">&#9679;</span>&nbsp; ${text}`;

const step = (number, heading, text, last) => `
                      <tr>
                        <td valign="top" width="48" style="padding:0;">
                          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                            <tr>
                              <td width="30" height="30" align="center" valign="middle" style="background-color:${INK}; border-radius:8px; color:#ffffff; font-family:${MONO}; font-size:12px; font-weight:700;">${number}</td>
                            </tr>
                          </table>
                        </td>
                        <td valign="top" style="padding:4px 0 ${last ? "4px" : "20px"};">
                          <p style="margin:0 0 4px; color:${INK}; font-size:15px; font-weight:600;">${heading}</p>
                          <p style="margin:0; color:${BODY}; font-size:14px; line-height:1.55;">${text}</p>
                        </td>
                      </tr>`;

const signOff = () => `
                    <p style="margin:30px 0 0; padding-top:22px; border-top:1px solid ${LINE}; color:${BODY}; font-size:15px; line-height:1.6;">
                      Here's to a good season,<br>
                      <strong style="color:${INK};">The FarmCast team</strong>
                    </p>`;



const welcomeTemplate = (firstname) => {
  const name = escapeHtml(firstname);

  return layout({
    title: "Welcome to FarmCast",
    preview: `Your account is ready, ${name}. Here is how to get your farm set up.`,
    footer: "You are receiving this email because a FarmCast account was just created with this address. If that wasn't you, you can ignore this email.",
    hero: heroBlock({
      label: "Step 01 &mdash; Account created",
      heading: `Welcome to the field, ${name}.`,
      text: "FarmCast reads the forecast for your exact farm and marks the days that are good for field work.",
    }),
    content: `
                    ${ticket("Your field pass", [
                      ["Grower", name],
                      ["Member since", escapeHtml(joinedDate())],
                      ["Status", statusDot("Active")],
                    ])}

                    ${eyebrow("Get set up in three steps")}
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 28px;">
                      ${step("01", "Add your farm", "Enter your farm name and location on your profile, so every forecast is for your land.")}
                      ${step("02", "Check the 7-day forecast", "See highs, lows, rain chance and wind for the week, with the good field days marked.")}
                      ${step("03", "Save the best days", "Keep the days you pick in your calendar, with your own notes on what to do.", true)}
                    </table>

                    ${button(`${siteUrl()}/profile`, "Set up my farm")}
                    ${signOff()}`,
  });
};

const welcomeText = (firstname) =>
  `Welcome to the field, ${firstname}.

Your FarmCast account is ready. FarmCast reads the forecast for your exact farm and marks the days that are good for field work.

YOUR FIELD PASS
Grower:       ${firstname}
Member since: ${joinedDate()}
Status:       Active

Get set up in three steps:

01. Add your farm
    Enter your farm name and location on your profile, so every forecast is for your land.

02. Check the 7-day forecast
    See highs, lows, rain chance and wind for the week, with the good field days marked.

03. Save the best days
    Keep the days you pick in your calendar, with your own notes on what to do.

Set up your farm: ${siteUrl()}/profile

Here's to a good season,
The FarmCast team

You are receiving this email because a FarmCast account was just created with this address. If that wasn't you, you can ignore this email.`;


const loginTemplate = (firstname) => {
  const name = escapeHtml(firstname);
  const date = escapeHtml(signInDate());
  const clock = escapeHtml(signInClock());
  const support = process.env.APP_EMAIL
    ? `mailto:${encodeURIComponent(process.env.APP_EMAIL).replace(/%40/g, "@")}?subject=${encodeURIComponent("Sign-in I don't recognise")}`
    : `${siteUrl()}/login`;

  return layout({
    title: "New sign-in to FarmCast",
    preview: `Your FarmCast account was signed in to on ${date} at ${clock} WAT.`,
    footer: "You are receiving this email because someone signed in to the FarmCast account registered with this address. We send one every time, to keep your account safe.",
    hero: heroBlock({
      label: "Security notice",
      heading: `Welcome back, ${name}.`,
      text: "Your FarmCast account was just signed in to. Here is the receipt.",
    }),
    content: `
                    ${ticket("Sign-in receipt", [
                      ["Account", name],
                      ["Date", date],
                      ["Time", `${clock} WAT`],
                      ["Result", statusDot("Signed in")],
                    ])}

                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 30px;">
                      <tr>
                        <td style="padding:0 0 16px;">
                          ${eyebrow("Was this you?")}
                          <p style="margin:0; color:${BODY}; font-size:15px; line-height:1.6;">Then you're all set. There's nothing else to do.</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:18px 20px; border-left:3px solid ${INK}; background-color:${SOFT}; border-radius:0 8px 8px 0;">
                          ${eyebrow("Wasn't you?", INK)}
                          <p style="margin:0 0 14px; color:${BODY}; font-size:15px; line-height:1.6;">Tell us straight away and we'll help you secure your account.</p>
                          ${outlineButton(support, "Report this sign-in")}
                        </td>
                      </tr>
                    </table>

                    ${button(`${siteUrl()}/dashboard`, "Open my dashboard")}`,
  });
};


const loginText = (firstname) =>
  `Welcome back, ${firstname}.

Your FarmCast account was just signed in to. Here is the receipt.

SIGN-IN RECEIPT
Account: ${firstname}
Date:    ${signInDate()}
Time:    ${signInClock()} WAT
Result:  Signed in

Was this you? Then you're all set. There's nothing else to do.
Wasn't you? Reply to this email straight away and we'll help you secure your account.

Open your dashboard: ${siteUrl()}/dashboard

You are receiving this email because someone signed in to the FarmCast account registered with this address. We send one every time, to keep your account safe.`;

module.exports = {
  welcomeTemplate,
  welcomeText,
  loginTemplate,
  loginText,
  logoAttachment,
  signInTime,
};
