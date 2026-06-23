import { verifyIncident } from "../tools/verificationTool";

export async function verificationAgent(analysis) {

  const verification = verifyIncident(analysis);

  return {
    status: "completed",
    verification
  };
}