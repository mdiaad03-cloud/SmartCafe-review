import icedSpanishLatte from "../assets/drinks/iced-spanish-latte.jpg";
import v60EthiopianGuji from "../assets/drinks/v60-ethiopian-guji.jpg";
import karkadehBerryCooler from "../assets/drinks/karkadeh-berry-cooler.jpg";
import icedMatchaLatte from "../assets/drinks/iced-matcha-latte.jpg";
import freshMangoCooler from "../assets/drinks/fresh-mango-cooler.jpg";
import icedAmericano from "../assets/drinks/iced-americano.jpg";
import defaultDrink from "../assets/drinks/default-drink.jpg";
const drinkImages = {
  "iced spanish latte": icedSpanishLatte,
  "v60 · ethiopian guji": v60EthiopianGuji,
  "karkadeh berry cooler": karkadehBerryCooler,
  "iced matcha latte": icedMatchaLatte,
  "fresh mango cooler": freshMangoCooler,
  "iced americano": icedAmericano,
  "latte": icedSpanishLatte,
};
export function getDrinkImage(name) {
  if (!name) {
    return defaultDrink;
  }
  const key = name.trim().toLowerCase();
  return drinkImages[key] || defaultDrink;
}
export function resolveDrinkImage(item) {
  if (item && item.image && (item.image.startsWith("http") || item.image.startsWith("/"))) {
    return item.image;
  }
  return getDrinkImage(item ? item.name : "");
}
export default drinkImages;
