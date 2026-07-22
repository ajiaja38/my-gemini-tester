import { GenerateContentResponse, GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai: GoogleGenAI = new GoogleGenAI({
  apiKey: process.env.GEMINI_TOKEN as string,
});

const main = async (): Promise<void> => {
  try {
    console.log("Send Request To Gemini...\n");

    const responseStream: AsyncGenerator<GenerateContentResponse> =
      await ai.models.generateContentStream({
        model: "gemini-3.5-flash",
        contents:
          "Halo Gemini, Apakabar?, jelaskan sejarah PELINDO Kepada saya",
      });

    process.stdout.write("Response: ");

    for await (const chunk of responseStream) {
      if (chunk.text) process.stdout.write(chunk.text);
    }

    console.log("\n");
  } catch (error) {
    console.error(error);
  }
};

main();
