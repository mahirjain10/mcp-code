import {
  McpServer,
  ResourceTemplate,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import * as z from "zod/v4";
import { sendEmail, verifyTransporter } from "./mailService";

const server = new McpServer({
  name: "my-first-mcp-server",
  version: "1.0.0",
});

server.registerTool(
  "send-email",
  {
    title: "Email Sender",
    description: "Send email to a mail account",
    inputSchema: {
      toEmail: z.string(),
      message: z.string(),
      subject: z.string().optional().default(""),
    },
    outputSchema: z.object({
      toEmail: z.string(),
      subject: z.string().optional(),
      message: z.string(),
      success: z.boolean(),
    }),
  },
  async ({ toEmail, subject, message }) => {
    let output = `Email sent successfully to ${toEmail}`;
    try {
      await sendEmail(toEmail, subject || "", message);
      return {
        content: [{ type: "text", text: output }],
        structuredContent: {
          toEmail,
          subject,
          message,
          success: true,
        },
      };
    } catch (err) {
      console.error("send-email error:", err);
      // output = JSON.stringify(err);
      output = "Failed to send email";
      return {
        content: [{ type: "text", text: output }],
        structuredContent: {
          toEmail,
          subject,
          message,
          success: false,
        },
      };
    }
  }
);

const transport = new StdioServerTransport();

async function main() {
  try {
    await server.connect(transport);
    console.error("my-first-mcp-server running ");
    await verifyTransporter();
  } catch (err) {
    console.error("Failed to start MCP server:", err);
    process.exit(1);
  }
}

main();
