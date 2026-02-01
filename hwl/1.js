const jwt = require("jsonwebtoken");

const user = { id: "123", email: "test@example.com" };
const secretKey = "mySecretKey";

// Generate a token that expires in 10 seconds
const token = jwt.sign(user, secretKey, { expiresIn: "10s" });

console.log("Generated JWT:", token);
