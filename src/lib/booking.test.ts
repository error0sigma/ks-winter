import test from "node:test";
import assert from "node:assert/strict";
import {
  buildMessengerGreeting,
  buildTelegramPhoneUrl,
  buildWhatsAppUrl,
  formatFormatLabel,
} from "./booking";
import {
  getNextGalleryIndex,
  getPrevGalleryIndex,
  getVisiblePhotosCount,
  orderGalleryPhotos,
} from "./gallery";

test("formatFormatLabel maps known format IDs", () => {
  assert.equal(formatFormatLabel("wedding"), "Свадьба");
  assert.equal(formatFormatLabel("anniversary"), "Юбилей");
  assert.equal(formatFormatLabel("corporate"), "Корпоратив");
  assert.equal(formatFormatLabel("private"), "Частное событие");
});

test("messenger link helpers generate phone-based Telegram and WhatsApp URLs", () => {
  assert.equal(buildTelegramPhoneUrl("+79269003052"), "https://t.me/+79269003052");
  const waUrl = buildWhatsAppUrl("+7 926 900 30-52", "wedding");
  assert.ok(waUrl.startsWith("https://wa.me/79269003052?text="));
  assert.match(buildMessengerGreeting("corporate"), /корпоратив/i);
});

test("gallery index helpers wrap cleanly in both directions", () => {
  assert.equal(getNextGalleryIndex(0, 22), 1);
  assert.equal(getNextGalleryIndex(21, 22), 0);
  assert.equal(getPrevGalleryIndex(0, 22), 21);
  assert.equal(getPrevGalleryIndex(5, 22), 4);
  assert.equal(getNextGalleryIndex(0, 0), -1);
  assert.equal(getVisiblePhotosCount(false, 22, 8), 8);
  assert.equal(getVisiblePhotosCount(true, 22, 8), 22);
});

test("orderGalleryPhotos places preferred clean photos first without dropping items", () => {
  const sample = ["/assets/01.webp", "/assets/q22.webp", "/assets/q15.webp", "/assets/03.webp"];
  const ordered = orderGalleryPhotos(sample);
  assert.equal(ordered[0], "/assets/q15.webp");
  assert.equal(ordered[1], "/assets/q22.webp");
  assert.equal(ordered.length, sample.length);
});
