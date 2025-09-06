// 2. Set up the Express Server
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// 3. Define the POST Endpoint
app.post('/ticketing-agent', (req, res) => {
  const { customers, concerts, priority } = req.body;

  const results = {};

  customers.forEach(customer => {
    const { name, vip_status, location, credit_card } = customer;
    let bestConcert = null;
    let maxPoints = -1;

    concerts.forEach(concert => {
      const { name: concertName, booking_center_location } = concert;
      const distance = Math.sqrt(
        Math.pow(location[0] - booking_center_location[0], 2) +
        Math.pow(location[1] - booking_center_location[1], 2)
      );

      // Calculate points
      let points = 0;

      // Factor 1: VIP status
      points += vip_status ? 100 : 0;

      // Factor 2: Credit Card Priority
      if (credit_card in priority && priority[credit_card] === concertName) {
        points += 50;
      }

      // Factor 3: Latency
      if (distance <= 30) {
        points += Math.max(30 - distance, 0);
      }

      // Determine the best concert
      if (points > maxPoints) {
        maxPoints = points;
        bestConcert = concertName;
      }
    });

    results[name] = bestConcert;
  });

  res.json(results);
});

// 4. const express = require('express');

// Middleware to parse JSON requests
app.use(express.json());

app.post('/ticketing-agent', (req, res) => {
  const { customers, concerts, priority } = req.body;

  const results = {};

  customers.forEach(customer => {
    const { name, vip_status, location, credit_card } = customer;
    let bestConcert = null;
    let maxPoints = -1;

    concerts.forEach(concert => {
      const { name: concertName, booking_center_location } = concert;
      const distance = Math.sqrt(
        Math.pow(location[0] - booking_center_location[0], 2) +
        Math.pow(location[1] - booking_center_location[1], 2)
      );

      // Calculate points
      let points = 0;

      // Factor 1: VIP status
      points += vip_status ? 100 : 0;

      // Factor 2: Credit Card Priority
      if (credit_card in priority && priority[credit_card] === concertName) {
        points += 50;
      }

      // Factor 3: Latency
      if (distance <= 30) {
        points += Math.max(30 - distance, 0);
      }

      // Determine the best concert
      if (points > maxPoints) {
        maxPoints = points;
        bestConcert = concertName;
      }
    });

    results[name] = bestConcert;
  });

  res.json(results);
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});



