import http from "node:http";

const PORT = process.env.PORT || 3000;

const htmlPage = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>EC2 Node Demo</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 600px; margin: 40px auto; padding: 0 16px; }
    button { padding: 8px 14px; cursor: pointer; margin-right: 8px; }
    input { padding: 8px; width: 240px; }
    pre { background: #f4f4f4; padding: 12px; border-radius: 6px; }
  </style>
</head>
<body>
  <h2>EC2 Node Server</h2>
  <p>Simple page to test the 2 backend APIs.</p>

  <button id="healthBtn">Test GET /health</button>
  <br /><br />

  <input id="msgInput" type="text" placeholder="Type message for /echo" value="Hello EC2" />
  <button id="echoBtn">Test POST /echo</button>

  <h3>Response:</h3>
  <pre id="output">Click a button to test...</pre>

  <script>
    const output = document.getElementById("output");

    document.getElementById("healthBtn").addEventListener("click", async () => {
      const res = await fetch("/health");
      const data = await res.json();
      output.textContent = JSON.stringify(data, null, 2);
    });

    document.getElementById("echoBtn").addEventListener("click", async () => {
      const message = document.getElementById("msgInput").value;
      const res = await fetch("/echo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      output.textContent = JSON.stringify(data, null, 2);
    });
  </script>
</body>
</html>`;

const server = http.createServer((req, res) => {
    // Simple HTML page for browser testing
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(htmlPage);
    }

    res.setHeader("Content-Type", "application/json");

    // API 1: Health check
    if (req.method === "GET" && req.url === "/health") {
        res.writeHead(200);
        return res.end(JSON.stringify({ status: "ok", uptime: process.uptime() }));
    }

    // API 2: Echo payload
    if (req.method === "POST" && req.url === "/echo") {
        let body = "";

        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const parsed = body ? JSON.parse(body) : {};
                res.writeHead(200);
                res.end(
                    JSON.stringify({
                        received: parsed,
                        timestamp: new Date().toISOString(),
                    })
                );
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({ error: "Invalid JSON body" }));
            }
        });
        return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});