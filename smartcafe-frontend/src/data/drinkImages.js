import icedSpanishLatte from "../assets/drinks/iced-spanish-latte.jpg";
import v60EthiopianGuji from "../assets/drinks/v60-ethiopian-guji.jpg";
import karkadehBerryCooler from "../assets/drinks/karkadeh-berry-cooler.jpg";
import icedMatchaLatte from "../assets/drinks/iced-matcha-latte.jpg";
import freshMangoCooler from "../assets/drinks/fresh-mango-cooler.jpg";
import icedAmericano from "../assets/drinks/iced-americano.jpg";
import defaultDrink from "../assets/drinks/default-drink.jpg";
// Maps lowercase drink names to local drink photos.
const drinkImages = {
  "iced spanish latte": icedSpanishLatte,
  "v60 · ethiopian guji": v60EthiopianGuji,
  "karkadeh berry cooler": karkadehBerryCooler,
  "iced matcha latte": icedMatchaLatte,
  "fresh mango cooler": freshMangoCooler,
  "iced americano": icedAmericano,
  "latte": icedSpanishLatte,
};
// Returns the matching drink photo or a neutral fallback image.
export function getDrinkImage(name) {
  if (!name) {
    return defaultDrink;
  }
  const key = name.trim().toLowerCase();
  return drinkImages[key] || defaultDrink;
}
export default drinkImages;
