
const { mailtrapClient, sender } = require("../mailtrap/mailtrap.js");
const { VERIFICATION_EMAIL_TEMPLATE, WELCOME_EMAIL_TEMPLATE, PASSWORD_RESET_REQUEST_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE } = require("./emailTemplate.js");
const sendVerificationMail = async (email, verificationToken) => {
    console.log(verificationToken)
    const recipients = [{ email }];

    try {
        const response = await mailtrapClient.send({
            from: sender,
            to: recipients,
            subject: "Verify your email",
            html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", `${verificationToken}`),
            category: "Email verification",
        })
    } catch (error) {
        console.log(error)
        throw new Error(`Error sending verification email : ${error}`)
    }
}

const sendWelcomeEmail = async (email, name) => {
    const recipients = [{ email }]
    try {
        const response = await mailtrapClient.send({
            from: sender,
            to: recipients,
            subject: `Welcome ${name}`,
            html: WELCOME_EMAIL_TEMPLATE.replace("{{name}}", `${name}`),
            category: "Welcome email",
        })
    } catch (error) {
        console.log(error)
        throw new Error(`Error sending welcome email : ${error}`)
    }
}

const sendResetPasswordMail = async (email, resetURL) => {
    const recipients = [{ email }]
    try {
        const response = await mailtrapClient.send({
            from: sender,
            to: recipients,
            subject: "Reset your password",
            html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
            category: "Password reset email",
        })
    } catch (error) {
        console.log(error)
        throw new Error(`Error sending reset password email : ${error}`)
    }
}

const sendResetSuccessMail = async (email) => {
    const recipients = [{ email }]
    try {
        const response = await mailtrapClient.send({
            from: sender,
            to: recipients,
            subject: `Password reset successful`,
            html: PASSWORD_RESET_SUCCESS_TEMPLATE,
            category: "Password reset",
        })
    } catch (error) {
        console.log(error)
        throw new Error(`Error sending password reset email : ${error}`)
    }
}
module.exports = { sendVerificationMail, sendWelcomeEmail, sendResetPasswordMail, sendResetSuccessMail }