exports.handler = async (event) => {
  const params = new URLSearchParams(event.body);
  const user = params.get("choice");

  const options = ["rock", "paper", "scissors"];
  const computer = options[Math.floor(Math.random() * 3)];

  let result = "Draw";
  if (
    (user === "rock" && computer === "scissors") ||
    (user === "paper" && computer === "rock") ||
    (user === "scissors" && computer === "paper")
  ) {
    result = "You Win";
  } else if (user !== computer) {
    result = "You Lose";
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      you: user,
      computer,
      result
    })
  };
};
