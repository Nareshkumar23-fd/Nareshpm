export const contactEmailTemplate = ({ name, email, message }) => {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>Portfolio Contact</title>
</head>

<body style="
  margin: 0;
  padding: 0;
  background-color: #eef2f7;
  font-family: Arial, Helvetica, sans-serif;
">

  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="
      background-color: #eef2f7;
      padding: 40px 15px;
    "
  >
    <tr>
      <td align="center">

        <!-- MAIN CONTAINER -->
        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="
            max-width: 620px;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 8px 30px rgba(15, 23, 42, 0.12);
          "
        >

          <!-- HEADER -->
          <tr>
            <td style="
              padding: 35px;
              background: linear-gradient(
                135deg,
                #020617 0%,
                #0f2a5f 55%,
                #1d4ed8 100%
              );
              color: #ffffff;
            ">

              <div style="
                font-size: 13px;
                letter-spacing: 2px;
                text-transform: uppercase;
                color: #93c5fd;
                font-weight: bold;
                margin-bottom: 12px;
              ">
                Portfolio Contact
              </div>

              <div style="
                font-size: 28px;
                line-height: 36px;
                font-weight: 700;
                margin-bottom: 10px;
              ">
                New Message Received
              </div>

              <div style="
                font-size: 14px;
                line-height: 22px;
                color: #dbeafe;
              ">
                Someone has contacted you through your portfolio website.
              </div>

            </td>
          </tr>


          <!-- CONTENT -->
          <tr>
            <td style="padding: 35px;">

              <div style="
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 1px;
                text-transform: uppercase;
                color: #64748b;
                margin-bottom: 18px;
              ">
                Contact Details
              </div>


              <!-- NAME -->
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  margin-bottom: 14px;
                  background-color: #f8fafc;
                  border: 1px solid #e2e8f0;
                  border-radius: 10px;
                "
              >
                <tr>
                  <td style="padding: 15px 18px;">

                    <div style="
                      font-size: 12px;
                      color: #64748b;
                      margin-bottom: 5px;
                    ">
                      NAME
                    </div>

                    <div style="
                      font-size: 16px;
                      color: #0f172a;
                      font-weight: 600;
                    ">
                      ${name}
                    </div>

                  </td>
                </tr>
              </table>


              <!-- EMAIL -->
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  margin-bottom: 25px;
                  background-color: #f8fafc;
                  border: 1px solid #e2e8f0;
                  border-radius: 10px;
                "
              >
                <tr>
                  <td style="padding: 15px 18px;">

                    <div style="
                      font-size: 12px;
                      color: #64748b;
                      margin-bottom: 5px;
                    ">
                      EMAIL ADDRESS
                    </div>

                    <div style="
                      font-size: 16px;
                      font-weight: 600;
                    ">
                      <a
                        href="mailto:${email}"
                        style="
                          color: #2563eb;
                          text-decoration: none;
                        "
                      >
                        ${email}
                      </a>
                    </div>

                  </td>
                </tr>
              </table>


              <!-- MESSAGE -->
              <div style="
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 1px;
                text-transform: uppercase;
                color: #64748b;
                margin-bottom: 10px;
              ">
                Message
              </div>

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  background-color: #f8fafc;
                  border-left: 4px solid #2563eb;
                  border-radius: 8px;
                "
              >
                <tr>
                  <td style="
                    padding: 20px;
                    font-size: 15px;
                    line-height: 25px;
                    color: #334155;
                    white-space: pre-line;
                  ">
                    ${message}
                  </td>
                </tr>
              </table>


              <!-- REPLY BUTTON -->
              <div style="
                text-align: center;
                margin-top: 30px;
              ">

                <a
                  href="mailto:${email}"
                  style="
                    display: inline-block;
                    padding: 13px 28px;
                    background: linear-gradient(
                      135deg,
                      #1d4ed8,
                      #2563eb
                    );
                    color: #ffffff;
                    text-decoration: none;
                    border-radius: 8px;
                    font-size: 14px;
                    font-weight: 700;
                  "
                >
                  Reply to ${name}
                </a>

              </div>

            </td>
          </tr>


          <!-- FOOTER -->
          <tr>
            <td style="
              padding: 22px 35px;
              background-color: #f8fafc;
              border-top: 1px solid #e2e8f0;
              text-align: center;
            ">

              <div style="
                font-size: 13px;
                font-weight: 700;
                color: #0f172a;
                margin-bottom: 6px;
              ">
                Naresh — MERN Full Stack Developer
              </div>

              <div style="
                font-size: 12px;
                color: #64748b;
                line-height: 20px;
              ">
                This message was sent through your portfolio contact form.
              </div>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;
};