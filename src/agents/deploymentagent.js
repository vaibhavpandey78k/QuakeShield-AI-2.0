import { allocateResources } from "../tools/resourceTool";

export async function deploymentAgent(prediction) {

  const deployment = allocateResources(prediction);

  return {
    status: "completed",
    deployment
  };
}