import express from "express";
import { Prisma } from "@repo/db";
import { prisma } from "@repo/db/client";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});

app.post("/signup", async (req, res) => {
  const { email, name } = req.body as {
    email?: string;
    name?: string;
  };

  if (!email || typeof email !== "string") {
    return res.status(400).json({ error: "email is required" });
  }

  try {
    const user = await prisma.user.create({
      data: {
        email,
        name: typeof name === "string" ? name : null,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
      },
    });

    return res.status(201).json({ user });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return res.status(409).json({ error: "email already exists" });
    }

    return res.status(500).json({ error: "failed to create user" });
  }
});

app.listen(port, () => {
  console.log(`backend listening on http://localhost:${port}`);
});
