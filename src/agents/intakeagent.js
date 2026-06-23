import { analyzeWithPhi } from "../phi";

export async function intakeAgent(report) {
  const analysis = await analyzeWithPhi(report);

  return {
    status: "completed",
    analysis
  };
}