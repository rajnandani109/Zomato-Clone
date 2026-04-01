
const fs = require("fs");

const restaurant = [];
const images = ['first','second','third','fourth','fifth','sixth','seventh','eigth','ninth','tenth'];

const restaurantNames = [
  "The Golden Spoon","Spice Garden","Urban Tandoor","Royal Bites","Flavors of India",
  "The Hungry Fork","Taste Haven","Saffron Kitchen","Street Spice Café","The Food Junction",
  "Aroma Delight","The Curry House","Savory Spot","Moonlight Diner","The Spice Route",
  "Tasty Treats","Food Fiesta","The Rustic Plate","Heaven’s Kitchen","The Gourmet Corner"
];

const foodTypes = [
  "Indian","Chinese","Continental","Italian","Mexican",
  "Thai","Japanese","Mediterranean","French","American"
];

const delhiLocations = [
  "Connaught Place","Chandni Chowk","Karol Bagh","Hauz Khas","Dwarka",
  "Saket","Rohini","Lajpat Nagar","Janakpuri","Rajouri Garden"
];

for(let i = 0; i < 100; i++) {
    const obj = {};

    obj['images'] = images[Math.floor(Math.random()*10)];
    obj['name'] = restaurantNames[Math.floor(Math.random()*20)];
    obj['rating'] = Math.floor(Math.random()*5 + 1);
    obj['food_type'] = foodTypes[Math.floor(Math.random()*10)];
    obj['price_for_two'] = Math.floor(Math.random()*2401 + 100);
    obj['location'] = delhiLocations[Math.floor(Math.random()*10)];
    obj['Distance_from_customer_house'] = (Math.random()*10 + 1).toFixed(1);
    obj['offers'] = Math.floor(Math.random()*30);
    obj['alcohol'] = Math.random() > 0.7;
    obj['restaurant_open_time'] = Math.floor(Math.random()*24);
    obj['restaurant_close_time'] = (obj["restaurant_open_time"] + 12) % 24;

    restaurant.push(obj);
}

const jsonData = JSON.stringify(restaurant, null, 2); // pretty JSON

fs.writeFileSync("restaurants.json", jsonData);

console.log("JSON file created successfully!");