import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, project, message, recaptchaToken } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "الرجاء ملء جميع الحقول المطلوبة" },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "الرجاء التحقق من أنك لست روبوت" },
        { status: 400 }
      );
    }

    const recaptchaResponse = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `secret=${process.env.RECAPTCHA_SECRET_KEY}&response=${recaptchaToken}`,
      }
    );

    const recaptchaData = await recaptchaResponse.json();

    if (!recaptchaData.success) {
      return NextResponse.json(
        { error: "فشل التحقق من reCAPTCHA. الرجاء المحاولة مرة أخرى." },
        { status: 400 }
      );
    }

    // Send email
    const data = await resend.emails.send({
      from: "MONARK IT <onboarding@resend.dev>", // Change this to your verified domain
      to: process.env.NEXT_CONTACT_EMAIL?.split(',') || [],
      replyTo: email,
      subject: `رسالة جديدة من ${name} - ${project || "استفسار عام"}`,
      html: `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              direction: rtl;
              text-align: right;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background-color: #f9f9f9;
            }
            .header {
              background: linear-gradient(135deg, #0066ff 0%, #00d4ff 100%);
              color: white;
              padding: 20px;
              border-radius: 8px 8px 0 0;
              text-align: center;
            }
            .content {
              background: white;
              padding: 30px;
              border-radius: 0 0 8px 8px;
            }
            .field {
              margin-bottom: 20px;
              padding: 15px;
              background: #f5f5f5;
              border-radius: 5px;
            }
            .label {
              font-weight: bold;
              color: #0066ff;
              margin-bottom: 5px;
            }
            .value {
              color: #333;
            }
            .footer {
              text-align: center;
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              color: #666;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>رسالة جديدة من موقع MONARK IT</h1>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">الاسم:</div>
                <div class="value">${name}</div>
              </div>
              
              <div class="field">
                <div class="label">البريد الإلكتروني:</div>
                <div class="value">${email}</div>
              </div>
              
              ${
                phone
                  ? `
              <div class="field">
                <div class="label">رقم الهاتف:</div>
                <div class="value">${phone}</div>
              </div>
              `
                  : ""
              }
              
              ${
                project
                  ? `
              <div class="field">
                <div class="label">نوع المشروع:</div>
                <div class="value">${project}</div>
              </div>
              `
                  : ""
              }
              
              <div class="field">
                <div class="label">الرسالة:</div>
                <div class="value">${message}</div>
              </div>
              
              <div class="footer">
                <p>تم إرسال هذه الرسالة من نموذج الاتصال على موقع MONARK IT</p>
                <p>للرد، يمكنك الرد مباشرة على هذا البريد الإلكتروني</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    });

    return NextResponse.json(
      { message: "تم إرسال رسالتك بنجاح!", data },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: "حدث خطأ أثناء إرسال الرسالة. الرجاء المحاولة مرة أخرى." },
      { status: 500 }
    );
  }
}
