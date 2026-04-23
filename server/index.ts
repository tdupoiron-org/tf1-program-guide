import express from "express";
import cors from "cors";
import { CopilotClient, approveAll, defineTool } from "@github/copilot-sdk";
import { tf1Programs } from "../src/lib/mockData";

const app = express();
app.use(cors({ origin: ["http://localhost:5000", "http://localhost:5173", "http://localhost:4173"] }));
app.use(express.json());

const searchProgramsTool = defineTool("search_programs", {
  description:
    "Recherche des programmes TV du groupe TF1 selon les préférences de l'utilisateur (humeur, catégorie, chaîne, horaire, mots-clés). Retourne les programmes correspondants en JSON.",
  parameters: {
    type: "object",
    properties: {
      keywords: {
        type: "string",
        description: "Mots-clés à rechercher dans le titre, la description, les présentateurs ou le casting",
      },
      category: {
        type: "string",
        description:
          "Catégorie exacte: 'News & Current Affairs', 'Movies', 'Series & Drama', 'Entertainment & Variety', 'Sports', 'Documentary', 'Kids & Family'",
      },
      channel: {
        type: "string",
        description:
          "Nom de la chaîne: TF1, TMC, TFX, TF1 Séries Films, LCI, TV Breizh, Histoire TV, Ushuaïa TV, Serieclub",
      },
      timeSlot: {
        type: "string",
        description: "Créneau horaire: 'morning' (6h-12h), 'afternoon' (12h-18h), 'primetime' (18h-23h), 'latenight' (23h-6h)",
      },
      date: {
        type: "string",
        description: "Date au format YYYY-MM-DD. Si non précisé, utilise aujourd'hui.",
      },
    },
  },
  handler: async (args: {
    keywords?: string;
    category?: string;
    channel?: string;
    timeSlot?: string;
    date?: string;
  }) => {
    const targetDate = args.date ? new Date(args.date) : new Date();

    let results = tf1Programs.filter((p) => {
      const programDate = new Date(p.startTime);

      if (
        programDate.getFullYear() !== targetDate.getFullYear() ||
        programDate.getMonth() !== targetDate.getMonth() ||
        programDate.getDate() !== targetDate.getDate()
      ) {
        return false;
      }

      if (args.channel && p.channel.toLowerCase() !== args.channel.toLowerCase()) {
        return false;
      }

      if (args.category && p.category !== args.category) {
        return false;
      }

      if (args.timeSlot) {
        const hour = programDate.getHours();
        switch (args.timeSlot) {
          case "morning":
            if (hour < 6 || hour >= 12) return false;
            break;
          case "afternoon":
            if (hour < 12 || hour >= 18) return false;
            break;
          case "primetime":
            if (hour < 18 || hour >= 23) return false;
            break;
          case "latenight":
            if (hour < 23 && hour >= 6) return false;
            break;
        }
      }

      if (args.keywords) {
        const q = args.keywords.toLowerCase();
        const matches =
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.hosts?.some((h) => h.toLowerCase().includes(q)) ?? false) ||
          (p.cast?.some((c) => c.toLowerCase().includes(q)) ?? false);
        if (!matches) return false;
      }

      return true;
    });

    results = results.slice(0, 5);

    return {
      count: results.length,
      programs: results.map((p) => ({
        id: p.id,
        title: p.title,
        channel: p.channel,
        category: p.category,
        startTime: p.startTime,
        endTime: p.endTime,
        duration: p.duration,
        description: p.description,
        hosts: p.hosts,
        isLive: p.isLive,
        isFeatured: p.isFeatured,
      })),
    };
  },
});

app.post("/api/smart-search", async (req, res) => {
  const { query } = req.body as { query?: string };

  if (!query?.trim()) {
    res.status(400).json({ error: "Query is required" });
    return;
  }

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  const sendEvent = (data: object) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  let client: CopilotClient | null = null;

  try {
    client = new CopilotClient();

    const session = await client.createSession({
      onPermissionRequest: approveAll,
      model: "gpt-4.1",
      streaming: true,
      tools: [searchProgramsTool],
      systemMessage: {
        content: `Tu es un assistant passionné de télévision pour le groupe TF1. Tu aides les utilisateurs à trouver le programme parfait selon leur humeur du moment.

Tu as accès à l'outil search_programs pour chercher parmi les programmes disponibles aujourd'hui.

Règles :
- Réponds toujours en français, avec chaleur et enthousiasme
- Utilise search_programs pour trouver des programmes pertinents
- Explique pourquoi tu recommandes ce programme en lien avec la demande de l'utilisateur
- Sois concis (3-5 phrases max) mais personnalisé
- Commence directement par ta recommandation sans te présenter`,
      },
    });

    const matchedProgramIds: string[] = [];

    session.on((event) => {
      if (event.type === "assistant.message_delta") {
        sendEvent({ type: "delta", content: event.data.deltaContent });
      }
      if (event.type === "tool.execution_complete") {
        try {
          const result = JSON.parse(event.data.result ?? "{}") as {
            programs?: Array<{ id: string }>;
          };
          if (result.programs?.length) {
            result.programs.forEach((p) => {
              if (!matchedProgramIds.includes(p.id)) {
                matchedProgramIds.push(p.id);
              }
            });
            sendEvent({ type: "programs", programIds: matchedProgramIds });
          }
        } catch {
          // ignore parse errors
        }
      }
    });

    await session.sendAndWait({ prompt: query });

    sendEvent({ type: "done", programIds: matchedProgramIds });
  } catch (err) {
    sendEvent({
      type: "error",
      message: err instanceof Error ? err.message : "Erreur inconnue",
    });
  } finally {
    if (client) {
      await client.stop();
    }
    res.end();
  }
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT ?? 3001;
app.listen(PORT, () => {
  console.log(`🎬 Smart Search server running on http://localhost:${PORT}`);
});
