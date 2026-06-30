import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", // Using a highly stable model ID
        messages: [
          { role: "system", content: "You are a helpful assistant. Keep responses very short." },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();

    // If Groq returns an error (like 401 or 400), it won't have 'choices'
    if (!response.ok) {
      console.error("Groq API Error Detail:", data); // THIS IS THE KEY LINE
      return NextResponse.json({ error: data.error?.message || "Groq Error" }, { status: response.status });
    }

    return NextResponse.json({ text: data.choices[0].message.content });
  } catch (error) {
    console.error("Server Crash Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}