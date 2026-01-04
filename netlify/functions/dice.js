exports.handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      dice: Math.floor(Math.random() * 6) + 1
    })
  };
};
