import { WebSocketServer } from "ws"
import { prisma } from "@repo/db/client";

const server = new WebSocketServer({port: 8080})

server.on("connection", async (socket) => {
    await prisma.user.create({
        data: {
            email: Math.random().toString(),
            name: Math.random().toString()
        }
    })

    socket.send("u are connected to the ws server!")
})