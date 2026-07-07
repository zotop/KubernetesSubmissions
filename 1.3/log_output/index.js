const { randomUUID } = require("crypto");

const value = randomUUID();

const logValue = () => {
  console.log(`${new Date().toISOString()}: ${value}`);
};

logValue();
setInterval(logValue, 5000);

