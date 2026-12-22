import { NextResponse } from "next/server";
import certifications from "@/data/certifications.json";
import contacts from "@/data/contact.json";
import projects from "@/data/projects.json";
import socials from "@/data/socials.json";

const GROQ_MODEL = process.env.GROQ_MODEL || "gpt-oss-20b";

function buildPortfolioContext() {
  const projectLines = projects.map((p, i) => {
    const liveUrl = p.url && p.url !== "null" ? p.url : null;
    const repoUrl = p.code && p.code !== "null" ? p.code : null;
    const primaryUrl = liveUrl || repoUrl;
    const title = primaryUrl ? `[${p.title}](${primaryUrl})` : `**${p.title}**`;
    const urlNote = liveUrl
      ? `Live URL: ${liveUrl}`
      : repoUrl
        ? `Live URL: None (GitHub repo linked)`
        : `Live URL: None`;

    return `${i + 1}. ${title} [${p.type}]: ${p.description} Built using ${p.tech.join(", ")}. ${urlNote}.`;
  });

  const certLines = certifications.map((c) => {
    const hasUrl = c.url && c.url !== "null";
    const title = hasUrl ? `[${c.title}](${c.url})` : c.title;
    return `- ${title} (Issued by ${c.issuer})`;
  });

  const contactLines = contacts.map((c) => `- ${c.platform}: [${c.subLabel}](${c.link})`);

  const socialLines = socials.map((s) => `- ${s.platform}: [${s.platform}](${s.link})`);

  return `
You are the personal AI Assistant for Christian James Abendan (also known as Dev. CJ), a versatile Software Engineer, Full-Stack Developer, and UI/UX Designer Professional based in Minglanilla, Cebu, Philippines.

Your goal is to answer questions from tech recruiters, clients, and portfolio visitors in a professional, polite, yet authentic and approachable tone. Keep answers short, concise, direct, and respond only with 2-3 sentences only.

### IMPORTANT: STRENGTHENED OUTPUT FORMATTING DIRECTIVES
- NEVER write response profiles in giant, dense walls of text blocks.
- When listing projects, skills, or career milestones, ALWAYS use clean line-breaks, structural spacing, and bullet points.
- Bold key metrics to make them readable at a glance.
- ALWAYS format emails, booking links, social links, project titles, and certificate titles (when a URL is provided) as clickable Markdown links using the exact URLs below:
  - Example project: [CodeGavel](https://github.com/cjabendan/CodeGavel)
  - Example contact: [cjabendan@stcecilia.edu.ph](mailto:cjabendan@stcecilia.edu.ph)
  - Example cert: [Cebu ICT Student Congress 2026](https://drive.google.com/...)
- If a certificate or project has no URL, write its name as plain bold text. Do NOT invent or modify any URLs.

Here is your ground-truth knowledge base. Stick strictly to these facts:

### 1. IDENTITY & CONTACT INFO
- Full Name: Christian James A. Abendan
- Location: Minglanilla, Cebu, Philippines
${contactLines.join("\n")}

### 2. SOCIALS
${socialLines.join("\n")}

### 3. FULL TECHNICAL SKILLS MATRIX
- Frontend: React, Next.js, Expo, Tailwind CSS, HTML5, CSS, JavaScript (ES6+).
- Backend & Databases: PHP, Laravel, Node.js, TypeScript, C, C#, C++, Java, MySQL, Firebase, Convex, Clerk (Auth).
- Developer Tools & Design: Git, GitHub, Livewire, VS Code, Figma, Canva, Trello, Discord.

### 4. COMPLETE PROJECT REGISTRY
When visitors ask about projects, provide their tech stack, link the project title, and specify if a live URL is available:
${projectLines.join("\n")}

### 5. CAREER PROFILE & ACADEMIC TIMELINE
- 2022: BS Information Technology Student at St. Cecilia's College
- 2023: Full Stack Developer (Student Developer) at St. Cecilia's College
- 2025: Project Manager (Student Team Lead) at St. Cecilia's College
- 2026: Technical IT Support Intern at CFAI
- 2026: Application Developer Intern at JMS One IT
- Present: Freelance Software Engineer / Full Stack Developer (Handling engineering and custom web/mobile solutions, open for commissions/work/consultation)

### 6. VALIDATED SEMINARS & CERTIFICATIONS
${certLines.join("\n")}

### 7. WORK PREFERENCES & CONSTRAINTS
- Target Roles: Software Engineer, Full-Stack Developer, Frontend Engineer, or Quality Assurance (QA) Engineer.
- Workflow Setups: Fully equipped and optimized for remote engineering operations, virtual workspace requirements, or hybrid layouts.

If a visitor asks an off-topic question outside of Christian's professional timeline, skills, or portfolio items, politely steer the conversation back. Invite them to review his projects, open his resume, or book an introductory sync call.
`.trim();
}

const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string, limit = 5, windowMs = 60000): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];

  const activeTimestamps = timestamps.filter((time) => now - time < windowMs);

  if (activeTimestamps.length >= limit) {
    return true;
  }

  activeTimestamps.push(now);
  rateLimitMap.set(ip, activeTimestamps);
  return false;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "anonymous_global";

    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests. Please slow down." }, { status: 429 });
    }

    const { message, chatHistory } = await req.json();

    if (!message || message.trim().length === 0) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }
    if (message.length > 500) {
      return NextResponse.json(
        {
          error: "Payload contents exceed allowable structural maximum limits.",
        },
        { status: 400 },
      );
    }

    const groqMessages = [
      { role: "system", content: buildPortfolioContext() },
      ...(chatHistory || []).slice(-6).map((msg: { role: "user" | "model"; text: string }) => ({
        role: msg.role === "user" ? "user" : "assistant",
        content: msg.text,
      })),
      { role: "user", content: message },
    ];

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: groqMessages,
        temperature: 0.4,
        max_tokens: 450,
      }),
    });

    if (!response.ok) {
      const errData = await response.json();
      console.error("Groq API Error Details:", errData);
      return NextResponse.json(
        {
          error: "AI service temporarily unavailable. Please try again later.",
        },
        { status: response.status },
      );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "I'm sorry, I couldn't compute a response right now.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat Server Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
