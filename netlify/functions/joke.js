exports.handler = async () => {
  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");
    const joke = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify({
        setup: joke.setup,
        punchline: joke.punchline
      })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Joke API failed" })
    };
  }
};
