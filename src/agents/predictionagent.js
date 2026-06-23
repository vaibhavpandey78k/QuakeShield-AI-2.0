import { predictImpact } from "../tools/predictionTool";

export async function predictionAgent(data) {

  const prediction = predictImpact(data);

  return {
    status: "completed",
    prediction
  };
}