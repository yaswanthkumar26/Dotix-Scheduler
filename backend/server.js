const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios'); // Import axios for Webhooks
const db = require('./db'); 

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// PASTE YOUR WEBHOOK.SITE URL HERE
const WEBHOOK_URL = 'https://webhook.site/bc5d89f2-c8d4-4504-bab4-39372599f708'; 

// 1. GET ALL JOBS
app.get('/jobs', (req, res) => {
  const sql = 'SELECT * FROM jobs ORDER BY createdAt DESC';
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// 2. CREATE A JOB
app.post('/jobs', (req, res) => {
  const { taskName, payload, priority } = req.body;
  const status = 'pending'; 

  const sql = 'INSERT INTO jobs (taskName, payload, priority, status) VALUES (?, ?, ?, ?)';
  db.query(sql, [taskName, JSON.stringify(payload), priority, status], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Job created!', id: result.insertId });
  });
});

// 3. RUN JOB (The Logic Engine)
app.post('/run-job/:id', (req, res) => {
  const jobId = req.params.id;

  // Step A: Update status to "running" immediately
  const sqlRunning = 'UPDATE jobs SET status = ? WHERE id = ?';
  db.query(sqlRunning, ['running', jobId], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });

    // Step B: Send response to Frontend IMMEDIATELY (Don't make user wait)
    res.json({ message: `Job ${jobId} is now running in the background` });

    // Step C: Simulate 3-second delay (Background Processing)
    setTimeout(() => {
      
      // Step D: After 3 seconds, update status to "completed"
      const sqlComplete = 'UPDATE jobs SET status = ?, updatedAt = NOW() WHERE id = ?';
      db.query(sqlComplete, ['completed', jobId], (err, result) => {
        if (err) console.error('DB Update Failed:', err);
        
        console.log(`✅ Job ${jobId} Completed! Sending Webhook...`);

        // Step E: Trigger Webhook
        // We first fetch the job details to send them
        db.query('SELECT * FROM jobs WHERE id = ?', [jobId], (err, jobs) => {
          if(!err && jobs.length > 0) {
            const jobData = jobs[0];
            
            // Send Data to Webhook.site
            axios.post(WEBHOOK_URL, jobData)
              .then(() => console.log('🚀 Webhook sent successfully!'))
              .catch(err => console.error('❌ Webhook failed:', err.message));
          }
        });

      });

    }, 3000); // 3000ms = 3 seconds delay
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});