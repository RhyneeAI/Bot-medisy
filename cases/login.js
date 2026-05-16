require('dotenv').config();
const URL = process.env.URL;

const LOGIN = [
    { action: 'goto', url: `${URL}/login` },
    { action: 'type', selector: '#username', value: 'admin' },
    { action: 'type', selector: '#password-field', value: 'admin2303' },
    { action: 'click', selector: 'button[name="login"]' },
    { action: 'wait', ms: 3000 },
]

module.exports = { LOGIN };
