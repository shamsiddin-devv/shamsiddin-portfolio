export const SKILLS = {
  backend: ["JavaScript", "TypeScript", "Node.js", "NestJS", "Express", "REST API", "JWT", "Socket.IO"],
  data: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Drizzle", "Sequelize", "TypeORM"],
  frontend: ["HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  tools: ["Git", "GitHub", "Docker", "Linux", "Postman", "Swagger", "Render", "Telegram Bot API", "OpenAI API"],
};

export const SKILL_COUNT = Object.values(SKILLS).reduce((count, group) => count + group.length, 0);
