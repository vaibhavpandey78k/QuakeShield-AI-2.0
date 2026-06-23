export async function reportingAgent(
  analysis,
  verification,
  prediction,
  deployment
) {

  return {
    status: "completed",

    briefing: `
Incident Analysis:
${analysis}

Verification:
${JSON.stringify(verification)}

Prediction:
${JSON.stringify(prediction)}

Deployment:
${JSON.stringify(deployment)}
`
  };
}