const { Given, When, Then } = require('cucumber');
const puppeteer = require('puppeteer');

let browser;
let page;

Given('Я нахожусь на странице выбора сеансов', async () => {
  browser = await puppeteer.launch({ headless: false });
  page = await browser.newPage();
  await page.goto('file://path/to/your/html/page.html');
});

When(
  'Я нажимаю на доступный сеанс {string} фильма {string}',
  async (time, movie) => {
    // Найти сеанс по времени и фильму
    await page.click(`a[data-seance-start="${time === '13:00' ? 780 : 1200}"]`);
  }
);

Then('Я перехожу на страницу выбора мест', async () => {
  await page.waitForNavigation({ timeout: 10000 });
  expect(page.url()).toContain('/seance');
});

When(
  'Я нажимаю на недоступный сеанс {string} фильма {string}',
  async (time, movie) => {
    await page.click(
      `a[data-seance-start="${time === '20:00' ? 1200 : 1020}"]`
    );
  }
);

Then('Я остаюсь на той же странице', () => {
  expect(page.url()).not.toContain('/seance');
});

Then('Я получаю сообщение об ошибке', async () => {
  const error = await page.$eval(
    '.notification--error',
    (el) => el.textContent
  );
  expect(error).toContain('Недоступно');
});

after(async () => {
  await browser.close();
});
