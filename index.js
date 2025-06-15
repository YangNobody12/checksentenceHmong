const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs'); // Import file system module
const app = express();
const port = 3200;

let sentences = []; // In-memory storage for sentences

// Function to save sentences to data.json
const saveData = () => {
    fs.writeFile('data.json', JSON.stringify(sentences, null, 2), 'utf8', (err) => {
        if (err) {
            console.error('Error writing to data.json:', err);
        } else {
            console.log('Data saved to data.json');
        }
    });
};

// Read data from data.json when the server starts
fs.readFile('data.json', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading data.json:', err);
        // If data.json doesn't exist or is empty, initialize with an empty array
        sentences = []; 
        saveData(); // Create an empty data.json if it doesn't exist
        return;
    }
    try {
        sentences = JSON.parse(data);
        console.log('Data loaded from data.json');
    } catch (parseErr) {
        console.error('Error parsing data.json:', parseErr);
        sentences = []; // Fallback to empty array if JSON is invalid
    }
});

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
// Make sure your add_sentence.html and check_sentences.html are in a 'public' folder
app.use(express.static('public'));

// API Endpoints

// Get all sentences
app.get('/api/sentences', (req, res) => {
    res.json(sentences);
});

// Get a specific sentence by ID
app.get('/api/sentences/:id', (req, res) => {
    const sentence = sentences.find(s => s.id === parseInt(req.params.id));
    if (!sentence) {
        return res.status(404).json({ message: 'Sentence not found' });
    }
    res.json(sentence);
});

// Add a new sentence
app.post('/api/sentences', (req, res) => {
    if (!req.body.hmong || !req.body.thai) {
        return res.status(400).json({ message: 'Hmong and Thai sentences are required' });
    }

    const newSentence = {
        id: sentences.length > 0 ? Math.max(...sentences.map(s => s.id)) + 1 : 1, // Ensures unique ID
        hmong: req.body.hmong,
        thai: req.body.thai,
        verified: false
    };
    sentences.push(newSentence);
    saveData(); // Save changes to file
    res.status(201).json(newSentence);
});

// Update a sentence
app.put('/api/sentences/:id', (req, res) => {
    const sentence = sentences.find(s => s.id === parseInt(req.params.id));
    if (!sentence) {
        return res.status(404).json({ message: 'Sentence not found' });
    }
    
    // Use '!== undefined' to allow updating fields to empty string if desired
    sentence.hmong = req.body.hmong !== undefined ? req.body.hmong : sentence.hmong;
    sentence.thai = req.body.thai !== undefined ? req.body.thai : sentence.thai;
    sentence.verified = req.body.verified !== undefined ? req.body.verified : sentence.verified;
    
    saveData(); // Save changes to file
    res.json(sentence);
});

// Verify a sentence
app.patch('/api/sentences/:id/verify', (req, res) => {
    const sentence = sentences.find(s => s.id === parseInt(req.params.id));
    
    
    if (!sentence) {
        return res.status(404).json({ message: 'Sentence not found' });
    }
    
    sentence.verified = true;
    saveData(); // Save changes to file
    res.json(sentence);
});

// Delete a sentence
app.delete('/api/sentences/:id', (req, res) => {
    const initialLength = sentences.length;
    sentences = sentences.filter(s => s.id !== parseInt(req.params.id));
    
    if (sentences.length === initialLength) {
        return res.status(404).json({ message: 'Sentence not found' });
    }
    
    saveData(); // Save changes to file
    res.status(204).send(); // 204 No Content for successful deletion
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});