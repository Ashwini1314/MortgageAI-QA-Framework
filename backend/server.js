const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());
// API health check
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        service: 'Mortgage API'
    });
});

// Mortgage LTV API
app.post('/api/mortgage/ltv', (req, res) => {

    const {
        borrowerName,
        loanAmount,
        propertyValue,
        loanPurpose
    } = req.body || {};

    // Validate mandatory fields
    if (
        typeof borrowerName !== 'string' ||
        borrowerName.trim() === '' ||
        !['purchase', 'refinance'].includes(loanPurpose) ||
        typeof loanAmount !== 'number' ||
        !Number.isFinite(loanAmount) ||
        loanAmount <= 0 ||
        typeof propertyValue !== 'number' ||
        !Number.isFinite(propertyValue) ||
        propertyValue <= 0
    ) {
        return res.status(400).json({
            error: 'Invalid or missing mortgage details'
        });
    }

    // Calculate LTV
    const ltv = (loanAmount / propertyValue) * 100;

    res.status(200).json({
        borrowerName,
        loanPurpose,
        ltv: Number(ltv.toFixed(2))
    });

});

// Start server
app.listen(PORT, () => {
    console.log(`Mortgage API running at http://localhost:${PORT}`);
});