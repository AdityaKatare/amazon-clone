const {setGlobalOptions} = require("firebase-functions");
const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");
const stripe = require("stripe")(
    process.env.STRIPE_SECRET_KEY
);


setGlobalOptions({maxInstances: 10});

// App Config
const app = express();

// Middleware
app.use(cors({origin: true}));
app.use(express.json());

// API Routes
app.post("/payments/create", async (request, response) => {
  const total = request.query.total;
  console.log("Payment request received for", total);

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: total,
      currency: "usd",
    });

    response.status(201).send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error("Stripe error:", error);
    response.status(500).send({error: error.message});
  }
});

// Listen command
exports.api = functions.https.onRequest(app);


