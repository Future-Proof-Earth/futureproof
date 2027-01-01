export const overflowing = page => page.evaluate(() => [...document.querySelectorAll('.main-container *')]
  .filter(el => el.getBoundingClientRect().right > innerWidth + 1 || el.getBoundingClientRect().left < -1).map(el => el.className || el.tagName))
