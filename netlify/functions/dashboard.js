exports.handler = async () => {
  await new Promise(r => setTimeout(r, Math.random() * 3000));

  return {
    statusCode: 200,
    body: JSON.stringify({
      users: 250,
      alerts: 18,
      performance: "Normal",
      status: "Dashboard Loaded"
    })
  };
};
