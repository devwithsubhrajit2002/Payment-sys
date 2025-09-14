const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const API_KEY = process.env.API_KEY;
const AUTH_TOKEN = process.env.AUTH_TOKEN;

console.log('API_KEY:', API_KEY); // Debug: Log API Key
console.log('AUTH_TOKEN:', AUTH_TOKEN); // Debug: Log Auth Token

app.get('/', (req, res) => {
  res.send('<form action="/pay" method="POST"><button type="submit">Pay Now</button></form>');
});

app.post('/pay', async (req, res) => {
  try {
    console.log('Initiating payment request...'); // Debug: Log before request

    const response = await axios.post(
      'https://test.instamojo.com/api/1.1/payment-requests/',
      {
        purpose: 'Test Payment',
        amount: '10',
        phone: '9999999999',
        buyer_name: 'John Doe',
        redirect_url: 'http://localhost:3000/callback',
        send_email: true,
        webhook: 'http://www.example.com/webhook/',
        send_sms: true,
        email: 'foo@example.com',
        allow_repeated_payments: false
      },
      {
        headers: {
          'X-Api-Key': API_KEY,
          'X-Auth-Token': AUTH_TOKEN
        }
      }
    );

    const paymentRequest = response.data;
    console.log('Payment request successful:', paymentRequest); // Debug: Log success response
    res.redirect(paymentRequest.payment_request.longurl);
  } catch (error) {
    console.error('Error occurred:', error.response ? error.response.data : error.message); // Debug: Log error details
    res.send('Error occurred: ' + error.message);
  }
});

app.get('/callback', (req, res) => {
  res.send('Payment successful!');
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
