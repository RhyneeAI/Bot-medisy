const puppeteer = require('puppeteer');
const cases = require("./cases");

const steps = [
    ...cases.LOGIN,
    ...cases.GetAntrian,
    ...cases.GetPasien,
    ...cases.IGD
];

async function runSteps(steps) {
  const browser = await puppeteer.launch({
    headless: false,
    executablePath: '/usr/bin/brave-browser'
  });
  const page = await browser.newPage();

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    console.log(`▶️ Step ${i+1}: ${step.action}`);

    switch (step.action) {
      case 'goto':
        await page.goto(step.url, { waitUntil: 'networkidle2' });
        break;
      case 'click':
        await page.waitForSelector(step.selector);
        await page.click(step.selector);
        break;
      case 'type':
        await page.waitForSelector(step.selector);
        await page.type(step.selector, step.value);
        break;
    case 'select':
        await page.waitForSelector(step.selector);
        await page.select(step.selector, step.value);
        break;
      case 'wait':
        await new Promise(resolve => setTimeout(resolve, step.ms));
        break;
    case 'handleSwal':
        await page.waitForSelector('.swal2-confirm', { timeout: 5000 });
        await page.click('.swal2-confirm');
        break;
    }
  }

  console.log('✅ SUKSES');
  // await browser.close();
}

runSteps(steps);