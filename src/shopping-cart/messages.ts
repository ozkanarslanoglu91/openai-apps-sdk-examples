const en = {
  language: "en",
  eyebrow: "Simple cart",
  heading: "Pick a few essentials",
  instructions: "Update your cart through the chat or tap to add a suggestion or adjust quantities.",
  suggested: "Suggested items",
  add: "Add",
  cart: "Cart",
  count: (count: number) => `${count} ${count === 1 ? "item" : "items"}`,
  quantity: "Qty",
  decrease: (name: string) => `Decrease ${name}`,
  increase: (name: string) => `Increase ${name}`,
  empty: "Your cart is empty. Add a few items to get started.",
  checkout: "Check out",
  state: "Widget state & output",
  debug: "Debug view",
  products: {
    Eggs: ["Eggs", "Breakfast basics"],
    Bread: ["Bread", "Fresh and toasty"],
    Tomatoes: ["Tomatoes", "Juicy and bright"],
    Avocados: ["Avocados", "Perfectly ripe"],
  },
};

const tr: typeof en = {
  language: "tr",
  eyebrow: "Alışveriş sepeti",
  heading: "Günlük ihtiyaçlarını seç",
  instructions: "Sepetini sohbetten güncelleyebilir, aşağıdan ürün ekleyebilir veya ürünlerin miktarını değiştirebilirsin.",
  suggested: "Önerilen ürünler",
  add: "Ekle",
  cart: "Sepet",
  count: (count) => `${count} ürün`,
  quantity: "Adet",
  decrease: (name) => `${name} miktarını azalt`,
  increase: (name) => `${name} miktarını artır`,
  empty: "Sepetin boş. Başlamak için birkaç ürün ekle.",
  checkout: "Ödemeye geç",
  state: "Bileşen durumu ve araç çıktısı",
  debug: "Hata ayıklama görünümü",
  products: {
    Eggs: ["Yumurta", "Kahvaltılık"],
    Bread: ["Ekmek", "Taze ve çıtır"],
    Tomatoes: ["Domates", "Sulu ve canlı renkli"],
    Avocados: ["Avokado", "Tam kıvamında"],
  },
};

export type SuggestedName = keyof typeof en.products;

export function cartMessages(locale: string) {
  return /^tr(?:[-_]|$)/i.test(locale) ? tr : en;
}

export function cartItemLabel(name: string, messages: typeof en) {
  if (Object.prototype.hasOwnProperty.call(messages.products, name)) {
    return messages.products[name as SuggestedName][0];
  }
  return name;
}
