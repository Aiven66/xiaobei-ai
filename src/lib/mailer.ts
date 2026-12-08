import nodemailer from "nodemailer";

const host = process.env.SMTP_HOST ?? "smtp.126.com";
const port = Number(process.env.SMTP_PORT ?? 465);
const user = process.env.SMTP_USER ?? "";
const pass = process.env.SMTP_PASS ?? "";

export const mailerReady = Boolean(user && pass);

type MailTransporter = ReturnType<typeof nodemailer.createTransport>;

let transporter: MailTransporter | null = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
  }
  return transporter;
}

export async function sendMail({ to, subject, html }: { to: string; subject: string; html: string }) {
  if (!mailerReady) throw new Error("邮件服务未配置");
  await getTransporter().sendMail({
    from: `"小北学AI" <${user}>`,
    to,
    subject,
    html,
  });
}

export function codeEmailHtml(code: string, purpose: string) {
  const action = purpose === "login" ? "登录" : "注册";
  return `<!doctype html><html><body style="margin:0;background:#0a0b0c;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC',sans-serif">
  <div style="max-width:520px;margin:0 auto;padding:40px 24px">
    <div style="color:#EDEAE3;font-size:20px;letter-spacing:.02em">小北学AI</div>
    <div style="margin-top:6px;color:#8b8b86;font-size:12px;letter-spacing:.14em;text-transform:uppercase">Learn AI, practically</div>
    <div style="margin-top:28px;background:#101214;border:1px solid #edeae31f;border-radius:10px;padding:28px">
      <p style="margin:0;color:#b9b6ad;font-size:14px">你正在${action}小北学AI账号，请在页面输入以下验证码：</p>
      <div style="margin:20px 0 8px;font-size:34px;letter-spacing:.32em;color:#FF6A3D;font-weight:600">${code}</div>
      <p style="margin:0;color:#77776f;font-size:12px">验证码 10 分钟内有效，请勿转发给他人。</p>
    </div>
    <p style="margin-top:20px;color:#5f5f5a;font-size:11px">如果不是你本人操作，忽略此邮件即可。</p>
  </div></body></html>`;
}
