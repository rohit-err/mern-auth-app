const VERIFICATION_EMAIL_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email</title>
</head>
<body style="margin:0; padding:0; background: linear-gradient(135deg, #e0f7fa, #fff); font-family: 'Segoe UI', sans-serif;">
  <div style="max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 20px; padding: 40px; box-shadow: 0 8px 20px rgba(0,0,0,0.1); text-align: center;">
    <h1 style="font-size: 32px; color: #00bcd4;">Verify Your Email</h1>
    <p style="font-size: 17px; color: #555;">Thank you for signing up! Your verification code is:</p>
    <div style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #4CAF50; margin: 30px 0;">{verificationCode}</div>
    <p style="font-size: 16px; color: #555;">Enter this code on the verification page to complete your registration.</p>
    <p style="font-size: 16px; color: #555;">This code will expire in 15 minutes for security reasons.</p>
    <p style="font-size: 14px; color: #999; margin-top: 30px;">Didn’t sign up? No worries. Just ignore this email.</p>
  </div>
</body>
</html>
`;

const PASSWORD_RESET_SUCCESS_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset Successful</title>
</head>
<body style="margin:0; padding:0; background: linear-gradient(135deg, #e0f7fa, #fff); font-family: 'Segoe UI', sans-serif;">
  <div style="max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 20px; padding: 40px; box-shadow: 0 8px 20px rgba(0,0,0,0.1); text-align: center;">
    <h1 style="font-size: 32px; color: #00bcd4;">Password Reset Successful</h1>
    <div style="margin: 30px auto;">
      <div style="background-color: #4CAF50; color: white; width: 60px; height: 60px; line-height: 60px; border-radius: 50%; display: inline-block; font-size: 32px;">✓</div>
    </div>
    <p style="font-size: 16px; color: #555;">Your password has been reset successfully.</p>
    <ul style="text-align: left; margin-top: 20px; font-size: 15px; color: #555;">
      <li>Use a strong, unique password</li>
      <li>Enable two-factor authentication if available</li>
      <li>Avoid using the same password across multiple sites</li>
    </ul>
    <p style="font-size: 14px; color: #999; margin-top: 30px;">Didn’t reset password? Contact our support team immediately.</p>
  </div>
</body>
</html>
`;

const PASSWORD_RESET_REQUEST_TEMPLATE = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
</head>
<body style="margin:0; padding:0; background: linear-gradient(135deg, #e0f7fa, #fff); font-family: 'Segoe UI', sans-serif;">
  <div style="max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 20px; padding: 40px; box-shadow: 0 8px 20px rgba(0,0,0,0.1); text-align: center;">
    <h1 style="font-size: 32px; color: #00bcd4;">Reset Your Password</h1>
    <p style="font-size: 17px; color: #555;">Click the button below to reset your password:</p>
    <a href="{resetURL}" style="display: inline-block; margin-top: 30px; padding: 14px 28px; background-color: #00bcd4; color: white; font-size: 16px; border-radius: 40px; text-decoration: none; font-weight: bold;">Reset Password</a>
    <p style="font-size: 14px; color: #999; margin-top: 30px;">Link expires in 1 hour. Didn’t request this? Ignore it.</p>
  </div>
</body>
</html>

`;

const WELCOME_EMAIL_TEMPLATE = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>Welcome to apna AI</title>
  </head>
  <body style="margin:0; padding:0; background: linear-gradient(135deg, #e0f7fa, #fff); font-family: 'Segoe UI', sans-serif;">
    <div style="max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 20px; padding: 40px; box-shadow: 0 8px 20px rgba(0,0,0,0.1); text-align: center;">
      
      <h1 style="font-size: 38px; color: #00bcd4; margin-bottom: 10px;">Hey {{name}} 👋</h1>
      
      <h2 style="font-size: 24px; color: #333;">Welcome to <span style="color: #00796b;">apna AI</span> 🤖</h2>
      
      <p style="font-size: 17px; color: #555; margin: 25px 0;">
        You’ve just joined the most chill and powerful AI gang on the internet.<br />
        Smart tools. Real vibes. Made just for you.
      </p>

      <a href="https://apna.ai" style="display: inline-block; margin-top: 30px; padding: 14px 28px; background-color: #00bcd4; color: white; font-size: 16px; border-radius: 40px; text-decoration: none; font-weight: bold; transition: background 0.3s ease;">
        🚀 Explore apna AI
      </a>

      <p style="margin-top: 40px; font-size: 13px; color: #999;">
        Didn’t sign up? No worries. Chill and ignore this email 🧘‍♂️
      </p>
    </div>
  </body>
</html>

`

module.exports = { VERIFICATION_EMAIL_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE, PASSWORD_RESET_REQUEST_TEMPLATE, WELCOME_EMAIL_TEMPLATE }