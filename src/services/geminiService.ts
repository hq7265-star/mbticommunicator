
import { GoogleGenAI, Type } from "@google/genai";
import { MBTITypeInfo } from "../lib/mbtiData";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function translateMBTIMessage(
  sourceType: MBTITypeInfo,
  targetType: MBTITypeInfo,
  message: string,
  requirement?: string
) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  const prompt = `
你是一位精通心理学和荣格八维（Jungian Cognitive Functions）的专家。
现在的任务是将一段由一位 ${sourceType.type} (${sourceType.name}) 说的话，“翻译”成一位 ${targetType.type} (${targetType.name}) 更容易理解和接受的形式，以消除潜在的沟通误会。

背景信息：
- 发言者 (${sourceType.type}) 的主要认知功能：${sourceType.functions.join(', ')}。
- 听者 (${targetType.type}) 的主要认知功能：${targetType.functions.join(', ')}。

原始话语：
"${message}"

${requirement ? `用户的额外要求：
"${requirement}"
` : ''}

翻译要求：
1. **深度解析**：分析原始话语背后的心理动机和所使用的认知功能。
2. **话语翻译**：根据接收者的认知偏好（如 Ni 需要大局观，Te 需要逻辑目标，Fe 需要情感连接等），重构这句话。要求：如果内容较长，请务必将其切分为自然的短分段，使用换行符分隔，以提高阅读体验。
${requirement ? `必须满足用户的额外要求：${requirement}` : ''}
3. **消除误解**：解释为什么直接说原话可能会让接收者产生误解，以及翻译后的版本如何避免这些误解。
4. **语气建议**：给出发言者的语气建议。

请返回 JSON 格式。
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING, description: "背景解析" },
            translatedText: { type: Type.STRING, description: "翻译后的建议表达" },
            explanation: { type: Type.STRING, description: "翻译逻辑与误解消除说明" },
            toneAdvice: { type: Type.STRING, description: "语气建议" },
          },
          required: ["analysis", "translatedText", "explanation", "toneAdvice"],
        }
      },
    });

    let text = response.text || "";
    
    // Safety check: sometimes the model output contains markdown code blocks even with JSON mime type
    if (text.includes("```json")) {
      text = text.split("```json")[1].split("```")[0];
    } else if (text.includes("```")) {
      text = text.split("```")[1].split("```")[0];
    }

    // Further safety: extract only the content between the first { and last }
    text = text.trim();
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      text = text.substring(firstBrace, lastBrace + 1);
    }

    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    throw error;
  }
}
