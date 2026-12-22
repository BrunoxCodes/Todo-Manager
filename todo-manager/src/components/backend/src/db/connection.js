import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({
    log:
    process.env.NODE_ENV === "development" ? ["query","info","warn","error"] : ["error"],
    adapter
});

const con = async() => {
    try {
        await prisma.$connect();
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Error connecting to postgres",error.message);
        process.exit(1);
    }
}

export { prisma, con }