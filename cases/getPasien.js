require('dotenv').config();
const URL = process.env.URL;

const GetPasien = [
    { action: 'goto', url: `${URL}/pasien/antrian` },
    { action: 'click', selector: 'a[title="Kunjungan"]:first-child' },
    { action: 'wait', ms: 3000 },
    { action: 'click', selector: 'a[class="proses"]:first-child' },
    { action: 'wait', ms: 1000 },
    { action: 'click', selector: '#submit_modal_anamanesa' },
    { action: 'wait', ms: 5000 },
];

module.exports = { GetPasien };