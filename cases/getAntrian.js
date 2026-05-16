require('dotenv').config();
const URL = process.env.URL;

const GetAntrian = [
    { action: 'goto', url: `${URL}/antrian` },
    { action: 'click', selector: '.get_number:first-child' },
    { action: 'wait', ms: 2000 },
]

module.exports = { GetAntrian };