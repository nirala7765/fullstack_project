require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const AWS = require("aws-sdk");
const serverless = require("serverless-http");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// DynamoDB configuration
AWS.config.update({ region: process.env.AWS_REGION || "eu-north-1" });
const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = "Meetings";

// Test route (optional)
app.get("/", (req, res) => {
  res.send("Lambda + API Gateway + Express is working 🚀");
});

// POST route
app.post("/submit", async (req, res) => {
  const { name, email, phone, timeSlot, requirements } = req.body;
  const params = {
    TableName: TABLE_NAME,
    Item: {
      id: Date.now().toString(),
      name,
      email,
      phone,
      timeSlot,
      requirements,
    },
  };

  try {
    await dynamo.put(params).promise();
    res.status(200).json({ message: "Form data saved successfully!" });
  } catch (err) {
    console.error("DynamoDB error:", err);
    res.status(500).json({ error: "Failed to save data" });
  }
});

// Export Lambda handler
module.exports.handler = serverless(app);
