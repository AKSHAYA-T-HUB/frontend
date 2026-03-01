import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock API for CrewAI Backend Bridge
  // In a real scenario, this would proxy to the actual CrewAI server
  app.post("/api/mission", (req, res) => {
    const { goal } = req.body;
    console.log("New Mission Goal Received:", goal);
    res.json({ status: "mission_started", missionId: Date.now().toString() });
  });

  app.get("/api/agent-updates", (req, res) => {
    // This would ideally be a WebSocket or SSE, but for this demo we'll provide a polling endpoint
    // or just a static response that the frontend can use to simulate flow if needed.
    res.json({ message: "Agent updates endpoint active" });
  });

  // API routes for AI Orchestration OS
  app.get("/api/mission/:id", (req, res) => {
    res.json({ id: req.params.id, status: "active", progress: 65 });
  });

  app.get("/api/workflow/:id", (req, res) => {
    res.json({
      missionId: req.params.id,
      nodes: [
        { id: "researcher", status: "completed" },
        { id: "writer", status: "working" },
        { id: "designer", status: "idle" }
      ]
    });
  });

  app.get("/api/memory/:id", (req, res) => {
    res.json({
      missionId: req.params.id,
      entries: [
        { agent: "Researcher", type: "observation", content: "Verified 12 leads" },
        { agent: "Writer", type: "decision", content: "Selected Startup tone" }
      ]
    });
  });

  app.post("/api/review", (req, res) => {
    const { id, action, notes } = req.body;
    console.log(`Review received for ${id}: ${action}. Notes: ${notes}`);
    res.json({ status: "success", reviewId: id });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fest-Flow Server running on http://localhost:${PORT}`);
  });
}

startServer();
