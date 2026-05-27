const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();

const BACKEND_URL = "http://backend:9000";

// Set EJS as template engine
app.set('view engine', 'ejs');

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Home Route
app.get('/', (req, res) => {

    const now = new Date();

    const day_of_week = now.toLocaleDateString('en-US', {
        weekday: 'long'
    });

    const current_time = now.toLocaleTimeString('en-US', {
        hour12: false
    });

    res.render('index', {
        day_of_week,
        current_time
    });
});

// Submit Route
app.post('/submit', async (req, res) => {

    const form_data = req.body;

    try {

        await axios.post(
            BACKEND_URL + '/submit',
            form_data
        );

        res.send("Data submitted successfully!");

    } catch (error) {

        res.send(`Error submitting data: ${error.message}`);
    }
});

// Start Server
app.listen(8000, '0.0.0.0', () => {
    console.log('Frontend server running on http://0.0.0.0:8000');
});
