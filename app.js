const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.render('index', { result: null, num1: '', num2: '', operation: '' });
});

app.post('/calculate', (req, res) => {
    const { expression } = req.body;
    let result;

    if (!expression) {
        return res.render('index', { result: null, num1: '', num2: '', operation: '' });
    }

    try {
        const sanitizedExpression = expression.replace(/[^-+*/%()0-9.]/g, '');
        result = eval(sanitizedExpression);
        
        if (!Number.isInteger(result)) {
            result = parseFloat(result.toFixed(4));
        }
    } catch (e) {
        result = "Operasi tidak valid";
    }

    res.render('index', { 
        result: result, 
        num1: expression.replace(/\*/g, "×").replace(/\//g, "÷"),
        num2: '', 
        operation: '' 
    });
});

app.listen(PORT, () => {
    console.log(`Server is running!`);
});