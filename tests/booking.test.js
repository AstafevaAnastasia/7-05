const puppeteer = require('puppeteer');

describe('Бронирование билетов в кино', () => {
  let browser;
  let page;

  beforeAll(async () => {
    browser = await puppeteer.launch({ headless: false });
    page = await browser.newPage();
    await page.goto('file://path/to/your/html/page.html'); // замените на реальный путь
  });

  afterAll(async () => {
    await browser.close();
  });

  test('Happy Path: Успешное бронирование билета на сеанс', async () => {
    // Act: Нажимаем на сеанс "13:00" фильма "Сталкер"
    await page.click('a[data-seance-id="217"][data-seance-start="780"]');

    // Assert: Проверяем, что перешли на страницу выбора мест
    await page.waitForNavigation({ timeout: 10000 });
    expect(page.url()).toContain('/seance');
  }, 15000);

  test('Happy Path: Проверка доступности сеансов для фильма', async () => {
    // Act: Нажимаем на сеанс "20:00" фильма "Ведьмак"
    await page.click('a[data-seance-id="223"][data-seance-start="1200"]');

    // Assert: Проверяем, что сеанс недоступен (кнопка disabled)
    const isDisabled = await page.$eval('a[data-seance-id="223"]', (el) =>
      el.classList.contains('acceptin-button-disabled')
    );
    expect(isDisabled).toBe(true);
  }, 10000);

  test('Sad Path: Нажатие на недоступный сеанс', async () => {
    // Act: Нажимаем на сеанс, который disabled
    await page.click('a[data-seance-id="223"][data-seance-start="1200"]');

    // Assert: Проверяем, что URL не изменился
    expect(page.url()).not.toContain('/seance');
  }, 10000);
});
