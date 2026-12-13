export interface AiChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export const STARTER_PROMPTS = [
  "Which oil is best for hair care?",
  "Tell me about Triphala Churna",
  "What is your shipping policy?",
];

/**
 * Placeholder AI assistant service.
 * Replace this implementation with your real AI backend/API call later.
 */
export async function sendAiMessage(prompt: string): Promise<string> {
  const q = prompt.toLowerCase();

  if (q.includes("oil") || q.includes("hair")) {
    return "Our Bhringraj Hair Oil (₹340 for 100ml) is prepared using classical taila pak vidhi with cold-pressed sesame oil, fresh Bhringraj leaves, and wild Amla. You can explore it in the Oils category on the Shop page.";
  }
  if (q.includes("triphala") || q.includes("churna")) {
    return "Triphala Churna (from ₹180 for 50g) is a classical blend of shade-dried Amla, Haritaki, and Bibhitaki, stone-ground in small batches in amber glass jars.";
  }
  if (q.includes("ship") || q.includes("deliver")) {
    return "We offer complimentary shipping across India on orders above ₹999 (₹60 standard shipping below ₹999). You can also use code WELCOME10 for 10% off orders above ₹499.";
  }

  return "Thank you for your question! Ask Gopal AI is currently in frontend preview mode—once connected to your backend AI service, I will be able to answer detailed questions about Gopal's products, ingredients, and orders.";
}
