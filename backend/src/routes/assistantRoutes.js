import express from "express";
import OpenAI from "openai";

const router = express.Router();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    const { message, context } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ reply: "Пустой запрос к ассистенту." });
    }

    const userContext = context?.user;
    const contextText = userContext
      ? `Информация о пользователе (может быть неполной):
Имя: ${userContext.username || "не указано"}
Город: ${userContext.city || "не указан"}
Роль: ${userContext.role || "не указана"}`
      : "Информация о пользователе не передана.";

    // Пытаемся обратиться к GPT
    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "Ты — дружелюбный ИИ-наставник DataBuddy. Помогаешь абитуриентам и студентам с выбором вуза, поступлением, грантами, обменами. Отвечай конкретно, по шагам и поддерживающе.",
        },
        { role: "system", content: contextText },
        { role: "user", content: message },
      ],
    });

    const answer =
      completion.choices?.[0]?.message?.content?.trim() ||
      "Я пока не знаю, как ответить, но обязательно научусь.";

    return res.json({ reply: answer });
  } catch (err) {
    console.error("Assistant route error:", err);

    // 🟥 ВАЖНО: если закончилась квота / лимит — делаем красивый оффлайн-ответ,
    // а НЕ кидаем 500. Тогда фронт не покажет "Ошибка", а покажет текст.
    if (err?.code === "insufficient_quota" || err?.status === 429) {
      return res.json({
        reply:
          "Сейчас мой ИИ-двигатель временно недоступен (исчерпан лимит запросов), " +
          "но я всё равно могу подсказать, как воспользоваться DataHub:\n\n" +
          "1️⃣ Откройте раздел «Все вузы» и отфильтруйте университеты по городу и направлению.\n" +
          "2️⃣ Зайдите в интересующий вуз — там есть: условия поступления, документы, языки обучения и отзывы.\n" +
          "3️⃣ Используйте раздел «Сравнение вузов», чтобы сравнить 2 варианта по стоимости, городу и туров.\n" +
          "4️⃣ В разделе «Международный обмен» посмотрите доступные программы для школьников и студентов.\n\n" +
          "Если напишете мне город и направление (например: «Алматы, IT»), я помогу подобрать несколько вариантов на основе каталога.",
      });
    }

    // Любая другая ошибка — честно говорим
    return res
      .status(500)
      .json({ reply: "Ошибка ИИ-ассистента на сервере." });
  }
});

export default router;
