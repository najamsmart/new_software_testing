exports.handler = async (event) => {
  const params = new URLSearchParams(event.body);
  const guess = Number(params.get("guess"));
  const secret = 7;

  return {
    statusCode: 200,
    body: JSON.stringify({
      yourGuess: guess,
      result: guess === secret ? "🎉 You Win" : "❌ Wrong Guess"
    })
  };
};
