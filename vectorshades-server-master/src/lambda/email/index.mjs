import nodemailer from 'nodemailer';

// Set EMAIL and EMAIL_PASSWORD in the Lambda's environment variables (Configuration > Environment variables).
const EMAIL = process.env.EMAIL;
const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;

const sendEmail = (to, subject, html) => {
    if (!EMAIL || !EMAIL_PASSWORD) return Promise.reject(new Error('EMAIL and EMAIL_PASSWORD environment variables must be set'));
    return new Promise((resolve, reject) => {
        const transporter = nodemailer.createTransport({
            host: 'smtp.office365.com',
            port: 587,
            secure: false,
            auth: {
                user: EMAIL,
                pass: EMAIL_PASSWORD
            }
        });

        const mailOptions = {
            from: `"Vectorshades Management" <${EMAIL}>`,
            to,
            subject,
            html
        };

        transporter.sendMail(mailOptions, (err, info) => {
            if (err) reject(err);
            else resolve(info);
        });
    });
};

export const handler = async (event) => {
    let body;

    try {
        body = JSON.parse(event.body);
    } catch (error) {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: 'Invalid JSON in request body' })
        };
    }

    const { to, subject, html } = body;

    if (!to || !subject || !html) {
        return {
            statusCode: 400,
            body: JSON.stringify({ message: 'Missing required fields: to, subject, html' })
        };
    }

    try {
        const result = await sendEmail(to, subject, html);
        return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Email sent successfully', result })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({ message: 'Email sending failed', error: error.message })
        };
    }
};
