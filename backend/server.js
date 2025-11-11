import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import bodyParser from "body-parser";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

console.log("OpenAI API Key loaded?", !!process.env.OPENAI_API_KEY);

app.get("/", (req, res) => {
  res.send("backend is running");
});

// app.post("/generate", async (req, res) => {
//   console.log("Received request body:", req.body);
//   try {
//     const { prompt } = req.body;

//     const response = await openai.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [
//         {
//           role: "system",
//           content:
//             "You are a helpful assistant that generates creative content.",
//         },
//         {
//           role: "user",
//           content: prompt,
//         },
//       ],
//       max_tokens: 300,
//       temperature: 0.8,
//     });

//     res.json({ result: response.choices[0].message.content });
//   } catch (error) {
//     console.error("Error generating content:", error);
//     res.status(500).json({ error: "Failed to generate content" });
//   }
// });

app.post("/generate", async (req, res) => {
  console.log("OpenAI API key loaded?", !!process.env.OPENAI_API_KEY);

  try {
    console.log("Received request body:", req.body);
    const { prompt } = req.body;
    console.log("Received prompt:", prompt);

    //Call Hugging Face Inference API
    const response = await axios.post(
      "https://router.huggingface.co/hf-inference/models/gpt2",
      {
        inputs: prompt,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Hugging Face response data:", response.data);
    console.log("Hugging face response firt array:", response.data[0]);
    console.log("Hugging face response status:", response.status);

    if (response.data.error) {
      throw new Error(response.data.error);
    }

    res.json({ result: response.data[0].generated_text });
  } catch (error) {
    console.error("Error generating content:", error);
    res.status(500).json({ error: "Failed to generate content" });
  }
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
