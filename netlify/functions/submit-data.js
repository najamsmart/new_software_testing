exports.handler = async () => {
  await new Promise(r => setTimeout(r, Math.random() * 2000));

  return {
    statusCode: 200,
    body: JSON.stringify({
      status: "success",
      message: "Data submitted successfully"
    })
  };
};
