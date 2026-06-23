export function verifyIncident(analysis) {

  let fakeProbability = 5;

  if (
    JSON.stringify(analysis)
      .toLowerCase()
      .includes("alien")
  ) {
    fakeProbability = 95;
  }

  return {
    confidence: 92,
    verified: fakeProbability < 50,
    fakeReportProbability: fakeProbability
  };
}