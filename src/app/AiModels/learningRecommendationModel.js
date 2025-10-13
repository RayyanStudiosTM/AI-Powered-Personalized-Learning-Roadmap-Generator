import { GoogleGenerativeAI } from "@google/generative-ai";
import { learningPathSchema } from "./commonSchemas";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

// Configure the model
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  generationConfig: {
    responseMimeType: "application/json",
    responseSchema: learningPathSchema,
  },
});

// Example usage
const GenerateLearningPath = async (assessmentData) => {
  const aData = JSON.stringify(assessmentData);
  console.log("GenerateLearningPath called");

  try {
    const result = await model.generateContent(
      `${aData} understand given data of user, and Generate Personalized Learning Path for given schema`
    );
    return result.response.text();
  } catch (error) {
    console.error("Error Generating learning path:", error);
    throw error;
  }
};

export default GenerateLearningPath;