require('dotenv').config();
const URL = process.env.URL;

const ANAMNESA = [
    { action: 'goto', url: `${URL}/pasien/kunjungan/anamnesa` },
    { action: 'wait', ms: 3000 },
    { action: 'click', selector: 'a[title="Kunjungan"]:first-child' },
    { action: 'wait', ms: 5000 },
    { action: 'select', selector: '#dokter', value: '0' },
    { action: 'type', selector: '#keluhan', value: 'BOT TEST' },
    { action: 'type', selector: '#gol_darah', value: 'A' },
    { action: 'type', selector: '#sistole', value: '80' },
    { action: 'type', selector: '#diastole', value: '90' },
    { action: 'type', selector: '#spo2', value: '44' },
    { action: 'type', selector: '#resdiratory_rate', value: '33' },
    { action: 'type', selector: '#heart_rate', value: '30' },
    { action: 'type', selector: '#suhu_badan', value: '25' },
    { action: 'select', selector: '#status_kunjungan', value: 'IGD' },
    { action: 'click', selector: '#simpan_umum' },
    { action: 'wait', ms: 5000 },
]

const ASSESMEN = [
    { action: 'goto', url: `${URL}/pasien/igd` },
    { action: 'wait', ms: 2000 },
    { action: 'click', selector: 'a[class="assigned"]:first-child' },
    { action: 'wait', ms: 1500 },
    { action: 'click', selector: 'input[name="submit"]:first-child' },
    { action: 'wait', ms: 4000 },
]

const PEMERIKSAAN = [
    { action: 'type', selector: '#keluar_eye', value: '3' },
    { action: 'type', selector: '#keluar_verbal', value: '3' },
    { action: 'type', selector: '#keluar_motorik', value: '3' },
    { action: 'type', selector: '#keluar_sistole', value: '3' },
    { action: 'type', selector: '#keluar_diastole', value: '3' },
    { action: 'type', selector: '#keluar_suhu', value: '3' },
    { action: 'type', selector: '#keluar_respiratory_rate', value: '3' },
    { action: 'type', selector: '#keluar_heart_rate', value: '3' },
    { action: 'type', selector: '#keluar_spO2', value: '3' },
    { action: 'click', selector: '#submit_kondisi_saat_keluar' },
    { action: 'wait', ms: 2500 },
    { action: 'click', selector: '#submit-form' },
    { action: 'handleSwal' },
    { action: 'wait', ms: 1500 },
    { action: 'handleSwal' },
    { action: 'wait', ms: 500 },
    { action: 'click', selector: '#selesai_pemeriksaan' },
    { action: 'wait', ms: 6500 },
]

const IGD = [
    ...ANAMNESA,
    ...ASSESMEN,
    ...PEMERIKSAAN,
];

module.exports = { IGD };