// Stands in for the Resend API so browser tests never send real email.
import { createServer } from "node:http";

createServer((request, response) => {
  let body = "";
  request.on("data", (chunk) => (body += chunk));
  request.on("end", () => {
    const fail = body.includes("fail@example.com");
    response.writeHead(fail ? 422 : 200, { "Content-Type": "application/json" });
    response.end(
      JSON.stringify(
        fail ? { name: "validation_error", message: "Rejected", statusCode: 422 } : { id: "test" },
      ),
    );
  });
}).listen(3199, "127.0.0.1");
