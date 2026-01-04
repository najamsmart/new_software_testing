exports.handler = async (event) => {
  await new Promise(r => setTimeout(r, Math.random() * 1000));

  const query = event.queryStringParameters?.query || "none";

  return {
    statusCode: 200,
    body: JSON.stringify({
      query: query,
      results: ["Item A", "Item B", "Item C"]
    })
  };
};
