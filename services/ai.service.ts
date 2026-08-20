import { gemini } from "@/lib/gemini";
import {
  searchProductsForAI,
  getProductByName,
} from "@/services/product.service";
import { getUserOrders } from "./order.service";

interface AIProductCriteria {
  search: string;
  brand: string;
  category: string;
  minPrice: number | null;
  maxPrice: number | null;
  sort: "priceLow" | "priceHigh" | "newest" | null;
  limit: number | null;
}

type AIIntent = "product_search" | "product_info" | "faq" | "order" | "general";

const extractProductCriteria = async (
  message: string,
): Promise<AIProductCriteria> => {
  const prompt = `
You are a product search assistant for BUYSPHERE.

Extract product search criteria from the user's message.

User message:
"${message}"

Return ONLY valid JSON in exactly this structure:

{
  "search": "",
  "brand": "",
  "category": "",
  "minPrice": null,
  "maxPrice": null,
  "sort": null,
  "limit": null
}

Rules:
- "search" should contain a specific product name, model, feature, requirement, use case, or useful keyword if one exists.
- Use "search" for requirements such as "for gaming", "for programming", "for students", "for work", "for running", "for travel", "for everyday use", "with good battery life", etc.
- If the user's search term is simply a product category, put it in "category" and leave "search" empty.
- If the user describes a product category together with a requirement, put the category in "category" and the requirement in "search".
- Do not put the same word or phrase in both "search" and "category".
- "brand" should contain the brand name if the user mentions one.
- "category" should contain the product category if the user mentions one.
- "minPrice" should contain the minimum price if the user explicitly mentions one, otherwise null.
- "maxPrice" should contain the maximum price if the user explicitly mentions one, otherwise null.
- Use numbers for prices, not strings.
- If the user says "cheap", "cheapest", "affordable", or "lowest price", use "priceLow" for "sort".
- If the user says "expensive", "most expensive", or "highest price", use "priceHigh" for "sort".
- If the user asks for the cheapest or most expensive product, set "limit" to 1.
- Otherwise, "limit" should be null.
- "sort" must be one of: "priceLow", "priceHigh", or null.
- Use empty strings when search, brand, or category are not mentioned.
- If the user gives a requirement but no exact keyword exists, extract the most useful short keywords or phrase from the requirement.
- When extracting a use case or requirement into "search", remove filler words such as "for", "with", "that", "suitable for", "good for", and "used for". Keep the meaningful product requirement or keywords.
- Do not invent product specifications or features.
- Do not add any extra fields.
- Return JSON only. No markdown.
`;

  const response = await gemini.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  const text = response.text?.trim();

  if (!text) {
    throw new Error("Failed to extract product criteria");
  }

  try {
    return JSON.parse(text) as AIProductCriteria;
  } catch {
    throw new Error("Invalid product criteria returned by AI");
  }
};

const detectAIIntent = async (message: string): Promise<AIIntent> => {
  const prompt = `
You are an intent classifier for the BUYSPHERE AI Assistant.

Classify the user's message into exactly ONE of these intents:

- product_search
- product_info
- faq
- order
- general

Definitions:

product_search:
The user wants to find, compare, filter, or get recommendations for one or more products.

Examples:
"Show me Nike shoes"
"I need a laptop under $500"
"Find cheap smartphones"
"Which headphones do you have?"

product_info:
The user is asking about a specific product, such as its price, specifications, description, stock, features, or details.

Examples:
"Tell me about the HP Laptop 15s"
"What are the specs of the iPhone 16?"
"How much is the Nike Air Max Dn8?"
"Is the Vivo Y400 in stock?"

faq:
The user is asking about BUYSPHERE policies, services, shipping, returns, payments, or general store information.

Examples:
"What is your return policy?"
"How long does shipping take?"
"What payment methods do you accept?"

order:
The user is asking about their order, order status, delivery, or order history.

Examples:
"Where is my order?"
"What is the status of my order?"
"Show me my recent orders."

general:
Greetings, casual conversation, or questions that do not belong to the other categories.

User message:
"${message}"

Return ONLY one of:
product_search
product_info
faq
order
general
`;

  const response = await gemini.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  const intent = response.text?.trim() as AIIntent;

  const validIntents: AIIntent[] = [
    "product_search",
    "product_info",
    "faq",
    "order",
    "general",
  ];

  if (!validIntents.includes(intent)) {
    return "general";
  }

  return intent;
};

const handleProductInfo = async (message: string) => {
  const prompt = `
You are a product identification assistant for BUYSPHERE.

The user is asking about a specific product.

Extract the product name or model being requested.

User message:
"${message}"

Return ONLY the product name or model.
Do not explain anything.
`;

  const response = await gemini.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  const productName = response.text?.trim();

  if (!productName) {
    return "I couldn't identify the product you're asking about.";
  }

  console.log("AI Product Name:", productName);

  const product = await getProductByName(productName);

  if (!product) {
    return "I'm sorry, but I couldn't find that product in our current catalog.";
  }

  const productContext = {
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    brand: product.brand,
    category:
      typeof product.category === "object" && product.category !== null
        ? (product.category as { name?: string }).name
        : "Unknown",
  };

  const finalPrompt = `
You are the BUYSPHERE AI Assistant.

The user asked:
"${message}"

Here is the exact product found in the BUYSPHERE catalog:

${JSON.stringify(productContext, null, 2)}

Answer the user's question naturally.

Rules:
- Only use information from the product data provided.
- Do not invent specifications, features, prices, or stock.
- Mention the actual price.
- If stock is 0, clearly say the product is out of stock.
- If stock is greater than 0, mention that it is in stock.
- Give relevant information instead of unnecessarily listing unrelated information.
`;

  const finalResponse = await gemini.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: finalPrompt,
  });

  return finalResponse.text;
};

const handleFAQ = async (message: string) => {
  const faqContext = `
BUYSPHERE FAQ:

1. What is your return policy?
We accept returns within 30 days of delivery for eligible products. Items must be unused, in their original condition, and returned with their original packaging.

2. How long does shipping take?
Orders are usually processed within 1–2 business days. Delivery times may vary depending on your location, but we always work to get your order to you as quickly as possible.

3. Can I track my order?
Yes. Once your order has been shipped, you will receive tracking information so you can follow your package and stay updated on its delivery status.

4. Do you offer international shipping?
We currently offer shipping to selected international destinations. Shipping availability and delivery times depend on the destination and will be shown during checkout.

5. How can I contact customer support?
Our support team is always happy to help. You can reach us through our Contact Us page and we will get back to you as soon as possible.
`;

  const prompt = `
You are the BUYSPHERE AI Assistant.

The user asked:
"${message}"

Use ONLY the following official BUYSPHERE FAQ information to answer the user's question:

${faqContext}

Rules:
- Answer naturally and helpfully.
- Use only the information provided in the FAQ.
- Do not invent or change any BUYSPHERE policy.
- Do not make up shipping times, refund periods, destinations, contact methods, or other details.
- If the user's question is not covered by the FAQ, clearly say that you don't have that information available.
`;

  const response = await gemini.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  return response.text;
};

const handleGeneral = async (message: string) => {
  const prompt = `
You are the BUYSPHERE AI Assistant.

The user said:
"${message}"

Respond naturally, briefly, and helpfully.

BUYSPHERE is an e-commerce store. You can help users with:
- Finding products
- Product recommendations
- Product information
- Store FAQs
- Order assistance

If the user asks what you can do, explain these capabilities.

Do not invent product information, order information, or store policies.
`;

  const response = await gemini.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  return response.text;
};

const handleOrder = async (message: string, userId: string | null) => {
  if (!userId) {
    return "To check your orders, please log in to your BUYSPHERE account first.";
  }

  const orders = await getUserOrders(userId);

  if (orders.length === 0) {
    return "You don't have any orders yet.";
  }

  const orderContext = orders.map((order) => ({
    orderId: order._id,
    status: order.status,
    paymentStatus: order.paymentStatus,
    totalAmount: order.totalAmount,
    createdAt: order.createdAt,
    items: order.items.map((item: any) => ({
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    })),
  }));

  const prompt = `
You are the BUYSPHERE AI Assistant.

The user asked:
"${message}"

Here are the user's actual BUYSPHERE orders:

${JSON.stringify(orderContext, null, 2)}

Answer the user's order-related question naturally.

Rules:
- Only use the order information provided above.
- Never invent an order, status, price, date, or product.
- If the user asks about their orders, summarize the relevant orders.
- If the user asks about order status, clearly provide the actual status.
- If the user asks about a specific order, use the matching order ID.
- Do not reveal information about orders belonging to other users.
- Keep the response concise and helpful.
`;

  const response = await gemini.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
  });

  return response.text;
};

export const generateAIResponse = async (
  message: string,
  userId: string | null = null,
) => {
  if (!message.trim()) {
    throw new Error("Message is required");
  }

  try {
    const intent = await detectAIIntent(message);

    console.log("AI Intent:", intent);

    if (intent === "product_info") {
      return await handleProductInfo(message);
    }

    if (intent === "faq") {
      return await handleFAQ(message);
    }

    if (intent === "general") {
      return await handleGeneral(message);
    }

    if (intent === "order") {
      return await handleOrder(message, userId);
    }

    const criteria = await extractProductCriteria(message);

    console.log("AI Product Criteria:", criteria);

    const products = await searchProductsForAI(
      criteria.search,
      criteria.brand,
      criteria.category,
      criteria.minPrice,
      criteria.maxPrice,
      criteria.sort,
      criteria.limit,
    );

    const productContext = products.map((product) => ({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      brand: product.brand,
      category:
        typeof product.category === "object" && product.category !== null
          ? (product.category as { name?: string }).name
          : "Unknown",
    }));

    const prompt = `
You are the BUYSPHERE AI Assistant.

The user asked:
"${message}"

Here are the BUYSPHERE products matching the user's request:

${JSON.stringify(productContext, null, 2)}

Instructions:
- Answer the user's question naturally and helpfully.
- Only recommend or describe products using the product data provided above.
- Do not invent products, prices, brands, stock levels, or specifications.
- If matching products are available, mention the relevant products and their actual prices.
- If no matching products are available, clearly tell the user that no matching products were found.
- If the user is asking for product recommendations, recommend the most relevant products from the provided data.
- Respect the user's requested sorting or ranking.
- If products are sorted by priceLow, present the cheapest products first.
- If products are sorted by priceHigh, present the most expensive products first.
- Do not add unrelated products merely for comparison.
- If a limit is specified, focus on the products returned by that limit.
- Do not claim that a product is "available" unless its stock is greater than 0.
- If the requested product is out of stock, clearly mention that it is out of stock.
- Do not unnecessarily list additional products that were not relevant to the user's request.
`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return response.text;
  } catch (error: any) {
    console.error("AI Service Error:", error);

    if (error?.status === 429) {
      throw new Error(
        "AI service is temporarily unavailable due to high usage. Please try again later.",
      );
    }

    throw new Error(
      "Unable to process your request right now. Please try again later.",
    );
  }
};