exports.handler = async (event) => {
  const params = new URLSearchParams(event.body);
  const a = Number(params.get("a"));
  const b = Number(params.get("b"));

  return {
    statusCode: 200,
    body: JSON.stringify({
      a,
      b,
      result: a + b,
      status: "success"
    })
  };
};
