//create the html content that will be included with the mail 
function GenerateAcceptanceMail(username,orgname){

    const Content=`<!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Request Accepted</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #f0fdf4;
          color: #065f46;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          background-color: #d1fae5;
          border: 2px solid #10b981;
          border-radius: 10px;
          padding: 20px;
          margin: auto;
        }
        h2 {
          color: #047857;
        }
        .btn {
          display: inline-block;
          background-color: #10b981;
          color: white;
          padding: 10px 20px;
          margin-top: 15px;
          text-decoration: none;
          border-radius: 5px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>🎉 Welcome to ${orgname}!</h2>
        <p>Hi ${username},</p>
        <p>Your request to join <strong>${orgname}</strong> has been <strong>accepted</strong>.</p>
        <p>You're now officially part of the organization. We're excited to have you on board!</p>
        <a href="http://localhost:3000/user/profile" class="btn">Go to Dashboard</a>
        <p style="margin-top: 30px;">Best regards,<br><strong>TechShield Team</strong></p>
      </div>
    </body>
    </html>
    `
return Content;
}

//generate rejection Mail for the user 
function GenerateRejectionMail(username,orgname){

    const Content=`<!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Request Rejected</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          background-color: #fef2f2;
          color: #991b1b;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          background-color: #fee2e2;
          border: 2px solid #ef4444;
          border-radius: 10px;
          padding: 20px;
          margin: auto;
        }
        h2 {
          color: #b91c1c;
        }
        .btn {
          display: inline-block;
          background-color: #ef4444;
          color: white;
          padding: 10px 20px;
          margin-top: 15px;
          text-decoration: none;
          border-radius: 5px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>Update on Your Request – ${orgname}</h2>
        <p>Hi ${username},</p>
        <p>We regret to inform you that your request to join <strong>${orgname}</strong> has been <strong>rejected</strong>.</p>
        <p>This may be due to internal policies or criteria. You're welcome to reach out or apply again in the future.</p>
        <p style="margin-top: 30px;">Warm regards,<br><strong>TechShield Team</strong></p>
      </div>
    </body>
    </html>
    
    `
return Content;
}

module.exports={GenerateAcceptanceMail,
GenerateRejectionMail}