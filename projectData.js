const restaurants = [
  {
    "images": "tenth",
    "name": "Saffron Kitchen",
    "rating": 2,
    "food_type": "Japanese",
    "price_for_two": 1631,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "5.0",
    "offers": 17,
    "alcohol": true,
    "restaurant_open_time": 13,
    "restaurant_close_time": 1
  },
  {
    "images": "seventh",
    "name": "The Curry House",
    "rating": 4,
    "food_type": "Mexican",
    "price_for_two": 1294,
    "location": "Janakpuri",
    "Distance_from_customer_house": "2.2",
    "offers": 14,
    "alcohol": false,
    "restaurant_open_time": 18,
    "restaurant_close_time": 6
  },
  {
    "images": "eigth",
    "name": "Urban Tandoor",
    "rating": 5,
    "food_type": "Mediterranean",
    "price_for_two": 476,
    "location": "Dwarka",
    "Distance_from_customer_house": "1.2",
    "offers": 25,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "images": "seventh",
    "name": "Savory Spot",
    "rating": 2,
    "food_type": "Continental",
    "price_for_two": 1758,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "9.3",
    "offers": 11,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "images": "fourth",
    "name": "The Spice Route",
    "rating": 2,
    "food_type": "Italian",
    "price_for_two": 944,
    "location": "Janakpuri",
    "Distance_from_customer_house": "2.5",
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 18,
    "restaurant_close_time": 6
  },
  {
    "images": "tenth",
    "name": "Tasty Treats",
    "rating": 5,
    "food_type": "Japanese",
    "price_for_two": 604,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "10.9",
    "offers": 15,
    "alcohol": false,
    "restaurant_open_time": 13,
    "restaurant_close_time": 1
  },
  {
    "images": "seventh",
    "name": "The Curry House",
    "rating": 1,
    "food_type": "Continental",
    "price_for_two": 1832,
    "location": "Chandni Chowk",
    "Distance_from_customer_house": "10.5",
    "offers": 22,
    "alcohol": false,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "ninth",
    "name": "Aroma Delight",
    "rating": 2,
    "food_type": "Thai",
    "price_for_two": 706,
    "location": "Dwarka",
    "Distance_from_customer_house": "3.5",
    "offers": 27,
    "alcohol": true,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "images": "second",
    "name": "Food Fiesta",
    "rating": 3,
    "food_type": "French",
    "price_for_two": 1349,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "3.6",
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "images": "first",
    "name": "The Rustic Plate",
    "rating": 4,
    "food_type": "Mexican",
    "price_for_two": 668,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "6.1",
    "offers": 0,
    "alcohol": false,
    "restaurant_open_time": 17,
    "restaurant_close_time": 5
  },
  {
    "images": "seventh",
    "name": "The Golden Spoon",
    "rating": 3,
    "food_type": "Mexican",
    "price_for_two": 908,
    "location": "Dwarka",
    "Distance_from_customer_house": "5.9",
    "offers": 21,
    "alcohol": false,
    "restaurant_open_time": 9,
    "restaurant_close_time": 21
  },
  {
    "images": "fourth",
    "name": "Spice Garden",
    "rating": 5,
    "food_type": "Continental",
    "price_for_two": 2035,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "7.3",
    "offers": 19,
    "alcohol": true,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "images": "third",
    "name": "Moonlight Diner",
    "rating": 1,
    "food_type": "Italian",
    "price_for_two": 1476,
    "location": "Saket",
    "Distance_from_customer_house": "7.6",
    "offers": 9,
    "alcohol": false,
    "restaurant_open_time": 4,
    "restaurant_close_time": 16
  },
  {
    "images": "sixth",
    "name": "Urban Tandoor",
    "rating": 5,
    "food_type": "American",
    "price_for_two": 1322,
    "location": "Janakpuri",
    "Distance_from_customer_house": "9.8",
    "offers": 29,
    "alcohol": false,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "images": "second",
    "name": "Saffron Kitchen",
    "rating": 4,
    "food_type": "Continental",
    "price_for_two": 1227,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "6.0",
    "offers": 0,
    "alcohol": true,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "second",
    "name": "Saffron Kitchen",
    "rating": 1,
    "food_type": "Chinese",
    "price_for_two": 870,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "7.1",
    "offers": 8,
    "alcohol": true,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "images": "ninth",
    "name": "Savory Spot",
    "rating": 4,
    "food_type": "Italian",
    "price_for_two": 1633,
    "location": "Rohini",
    "Distance_from_customer_house": "1.9",
    "offers": 12,
    "alcohol": false,
    "restaurant_open_time": 15,
    "restaurant_close_time": 3
  },
  {
    "images": "third",
    "name": "Urban Tandoor",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 1228,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "2.5",
    "offers": 7,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "images": "fifth",
    "name": "The Gourmet Corner",
    "rating": 4,
    "food_type": "Italian",
    "price_for_two": 2458,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "1.4",
    "offers": 18,
    "alcohol": false,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "sixth",
    "name": "Savory Spot",
    "rating": 1,
    "food_type": "Mediterranean",
    "price_for_two": 271,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "3.0",
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 14,
    "restaurant_close_time": 2
  },
  {
    "images": "seventh",
    "name": "The Gourmet Corner",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 908,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "10.2",
    "offers": 10,
    "alcohol": false,
    "restaurant_open_time": 16,
    "restaurant_close_time": 4
  },
  {
    "images": "fifth",
    "name": "Aroma Delight",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 835,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "1.1",
    "offers": 0,
    "alcohol": true,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "images": "eigth",
    "name": "The Curry House",
    "rating": 4,
    "food_type": "Chinese",
    "price_for_two": 1164,
    "location": "Chandni Chowk",
    "Distance_from_customer_house": "9.7",
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "fifth",
    "name": "Street Spice Café",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 1269,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "9.3",
    "offers": 24,
    "alcohol": false,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "images": "first",
    "name": "Heaven’s Kitchen",
    "rating": 4,
    "food_type": "Thai",
    "price_for_two": 2481,
    "location": "Saket",
    "Distance_from_customer_house": "3.6",
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "images": "ninth",
    "name": "The Hungry Fork",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 2286,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "5.0",
    "offers": 2,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "images": "ninth",
    "name": "Spice Garden",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 2456,
    "location": "Saket",
    "Distance_from_customer_house": "3.2",
    "offers": 21,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "images": "sixth",
    "name": "The Food Junction",
    "rating": 2,
    "food_type": "Italian",
    "price_for_two": 1798,
    "location": "Connaught Place",
    "Distance_from_customer_house": "2.8",
    "offers": 21,
    "alcohol": true,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "first",
    "name": "The Food Junction",
    "rating": 5,
    "food_type": "Mexican",
    "price_for_two": 521,
    "location": "Saket",
    "Distance_from_customer_house": "10.4",
    "offers": 14,
    "alcohol": false,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "images": "second",
    "name": "Moonlight Diner",
    "rating": 2,
    "food_type": "Mediterranean",
    "price_for_two": 904,
    "location": "Chandni Chowk",
    "Distance_from_customer_house": "9.7",
    "offers": 5,
    "alcohol": true,
    "restaurant_open_time": 4,
    "restaurant_close_time": 16
  },
  {
    "images": "eigth",
    "name": "Flavors of India",
    "rating": 5,
    "food_type": "French",
    "price_for_two": 689,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "8.5",
    "offers": 25,
    "alcohol": false,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "images": "first",
    "name": "Food Fiesta",
    "rating": 5,
    "food_type": "Thai",
    "price_for_two": 1031,
    "location": "Dwarka",
    "Distance_from_customer_house": "3.6",
    "offers": 5,
    "alcohol": false,
    "restaurant_open_time": 17,
    "restaurant_close_time": 5
  },
  {
    "images": "second",
    "name": "Food Fiesta",
    "rating": 2,
    "food_type": "Continental",
    "price_for_two": 392,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "4.2",
    "offers": 26,
    "alcohol": false,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "images": "tenth",
    "name": "Spice Garden",
    "rating": 1,
    "food_type": "Mexican",
    "price_for_two": 2404,
    "location": "Saket",
    "Distance_from_customer_house": "5.0",
    "offers": 20,
    "alcohol": false,
    "restaurant_open_time": 13,
    "restaurant_close_time": 1
  },
  {
    "images": "fifth",
    "name": "Moonlight Diner",
    "rating": 5,
    "food_type": "American",
    "price_for_two": 274,
    "location": "Saket",
    "Distance_from_customer_house": "2.3",
    "offers": 27,
    "alcohol": false,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "images": "fourth",
    "name": "Spice Garden",
    "rating": 3,
    "food_type": "Italian",
    "price_for_two": 862,
    "location": "Chandni Chowk",
    "Distance_from_customer_house": "2.6",
    "offers": 0,
    "alcohol": false,
    "restaurant_open_time": 17,
    "restaurant_close_time": 5
  },
  {
    "images": "seventh",
    "name": "Street Spice Café",
    "rating": 5,
    "food_type": "French",
    "price_for_two": 836,
    "location": "Connaught Place",
    "Distance_from_customer_house": "4.3",
    "offers": 25,
    "alcohol": false,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "images": "first",
    "name": "Savory Spot",
    "rating": 5,
    "food_type": "Japanese",
    "price_for_two": 2115,
    "location": "Rohini",
    "Distance_from_customer_house": "8.2",
    "offers": 6,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "images": "fifth",
    "name": "Food Fiesta",
    "rating": 1,
    "food_type": "Japanese",
    "price_for_two": 1819,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "3.1",
    "offers": 24,
    "alcohol": true,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "images": "fourth",
    "name": "The Hungry Fork",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 1867,
    "location": "Janakpuri",
    "Distance_from_customer_house": "7.1",
    "offers": 6,
    "alcohol": true,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "images": "fifth",
    "name": "Flavors of India",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 766,
    "location": "Dwarka",
    "Distance_from_customer_house": "4.1",
    "offers": 8,
    "alcohol": true,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "third",
    "name": "Aroma Delight",
    "rating": 3,
    "food_type": "Mediterranean",
    "price_for_two": 494,
    "location": "Rohini",
    "Distance_from_customer_house": "2.7",
    "offers": 24,
    "alcohol": false,
    "restaurant_open_time": 18,
    "restaurant_close_time": 6
  },
  {
    "images": "ninth",
    "name": "Flavors of India",
    "rating": 1,
    "food_type": "Mediterranean",
    "price_for_two": 711,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "7.3",
    "offers": 20,
    "alcohol": false,
    "restaurant_open_time": 13,
    "restaurant_close_time": 1
  },
  {
    "images": "sixth",
    "name": "The Golden Spoon",
    "rating": 2,
    "food_type": "Continental",
    "price_for_two": 466,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "1.4",
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "images": "seventh",
    "name": "Tasty Treats",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 1854,
    "location": "Dwarka",
    "Distance_from_customer_house": "7.4",
    "offers": 27,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "images": "first",
    "name": "Taste Haven",
    "rating": 2,
    "food_type": "French",
    "price_for_two": 116,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "5.5",
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "images": "second",
    "name": "Royal Bites",
    "rating": 2,
    "food_type": "American",
    "price_for_two": 584,
    "location": "Connaught Place",
    "Distance_from_customer_house": "9.2",
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "second",
    "name": "The Hungry Fork",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 1442,
    "location": "Chandni Chowk",
    "Distance_from_customer_house": "3.8",
    "offers": 26,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "images": "fifth",
    "name": "Royal Bites",
    "rating": 1,
    "food_type": "Chinese",
    "price_for_two": 1183,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "4.4",
    "offers": 13,
    "alcohol": false,
    "restaurant_open_time": 1,
    "restaurant_close_time": 13
  },
  {
    "images": "fifth",
    "name": "Street Spice Café",
    "rating": 2,
    "food_type": "Chinese",
    "price_for_two": 446,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "9.0",
    "offers": 9,
    "alcohol": false,
    "restaurant_open_time": 17,
    "restaurant_close_time": 5
  },
  {
    "images": "sixth",
    "name": "Spice Garden",
    "rating": 2,
    "food_type": "French",
    "price_for_two": 851,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "6.6",
    "offers": 26,
    "alcohol": false,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "third",
    "name": "Food Fiesta",
    "rating": 4,
    "food_type": "Mexican",
    "price_for_two": 2457,
    "location": "Connaught Place",
    "Distance_from_customer_house": "1.4",
    "offers": 26,
    "alcohol": false,
    "restaurant_open_time": 19,
    "restaurant_close_time": 7
  },
  {
    "images": "first",
    "name": "Tasty Treats",
    "rating": 4,
    "food_type": "Thai",
    "price_for_two": 2478,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "3.1",
    "offers": 8,
    "alcohol": false,
    "restaurant_open_time": 6,
    "restaurant_close_time": 18
  },
  {
    "images": "second",
    "name": "The Hungry Fork",
    "rating": 2,
    "food_type": "Chinese",
    "price_for_two": 1171,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "5.3",
    "offers": 26,
    "alcohol": true,
    "restaurant_open_time": 13,
    "restaurant_close_time": 1
  },
  {
    "images": "first",
    "name": "Urban Tandoor",
    "rating": 4,
    "food_type": "Mediterranean",
    "price_for_two": 2269,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "7.0",
    "offers": 25,
    "alcohol": false,
    "restaurant_open_time": 19,
    "restaurant_close_time": 7
  },
  {
    "images": "sixth",
    "name": "Food Fiesta",
    "rating": 1,
    "food_type": "Continental",
    "price_for_two": 1729,
    "location": "Connaught Place",
    "Distance_from_customer_house": "10.3",
    "offers": 0,
    "alcohol": false,
    "restaurant_open_time": 18,
    "restaurant_close_time": 6
  },
  {
    "images": "second",
    "name": "Food Fiesta",
    "rating": 3,
    "food_type": "Japanese",
    "price_for_two": 1141,
    "location": "Dwarka",
    "Distance_from_customer_house": "7.9",
    "offers": 21,
    "alcohol": false,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "images": "seventh",
    "name": "The Spice Route",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 2475,
    "location": "Saket",
    "Distance_from_customer_house": "7.3",
    "offers": 14,
    "alcohol": true,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "images": "sixth",
    "name": "The Curry House",
    "rating": 2,
    "food_type": "American",
    "price_for_two": 796,
    "location": "Janakpuri",
    "Distance_from_customer_house": "9.3",
    "offers": 18,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "eigth",
    "name": "Moonlight Diner",
    "rating": 3,
    "food_type": "Japanese",
    "price_for_two": 1569,
    "location": "Connaught Place",
    "Distance_from_customer_house": "3.7",
    "offers": 6,
    "alcohol": true,
    "restaurant_open_time": 14,
    "restaurant_close_time": 2
  },
  {
    "images": "first",
    "name": "Aroma Delight",
    "rating": 5,
    "food_type": "Thai",
    "price_for_two": 838,
    "location": "Dwarka",
    "Distance_from_customer_house": "9.5",
    "offers": 22,
    "alcohol": true,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "sixth",
    "name": "Aroma Delight",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 416,
    "location": "Dwarka",
    "Distance_from_customer_house": "4.2",
    "offers": 23,
    "alcohol": false,
    "restaurant_open_time": 20,
    "restaurant_close_time": 8
  },
  {
    "images": "third",
    "name": "The Spice Route",
    "rating": 3,
    "food_type": "American",
    "price_for_two": 2106,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "9.0",
    "offers": 11,
    "alcohol": true,
    "restaurant_open_time": 14,
    "restaurant_close_time": 2
  },
  {
    "images": "eigth",
    "name": "Aroma Delight",
    "rating": 3,
    "food_type": "Indian",
    "price_for_two": 1815,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "9.1",
    "offers": 20,
    "alcohol": false,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "images": "seventh",
    "name": "Spice Garden",
    "rating": 2,
    "food_type": "Mexican",
    "price_for_two": 1324,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "2.3",
    "offers": 20,
    "alcohol": false,
    "restaurant_open_time": 9,
    "restaurant_close_time": 21
  },
  {
    "images": "eigth",
    "name": "Food Fiesta",
    "rating": 4,
    "food_type": "American",
    "price_for_two": 2243,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "9.0",
    "offers": 20,
    "alcohol": false,
    "restaurant_open_time": 16,
    "restaurant_close_time": 4
  },
  {
    "images": "sixth",
    "name": "Taste Haven",
    "rating": 4,
    "food_type": "Japanese",
    "price_for_two": 2099,
    "location": "Chandni Chowk",
    "Distance_from_customer_house": "6.9",
    "offers": 4,
    "alcohol": true,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "tenth",
    "name": "Urban Tandoor",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 524,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "3.0",
    "offers": 21,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "images": "second",
    "name": "The Gourmet Corner",
    "rating": 1,
    "food_type": "Continental",
    "price_for_two": 2399,
    "location": "Janakpuri",
    "Distance_from_customer_house": "6.7",
    "offers": 18,
    "alcohol": false,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "images": "eigth",
    "name": "Royal Bites",
    "rating": 2,
    "food_type": "French",
    "price_for_two": 638,
    "location": "Saket",
    "Distance_from_customer_house": "4.6",
    "offers": 14,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "images": "fifth",
    "name": "The Food Junction",
    "rating": 3,
    "food_type": "Indian",
    "price_for_two": 1273,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "4.8",
    "offers": 13,
    "alcohol": true,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "images": "fifth",
    "name": "The Food Junction",
    "rating": 3,
    "food_type": "Thai",
    "price_for_two": 1652,
    "location": "Janakpuri",
    "Distance_from_customer_house": "3.0",
    "offers": 2,
    "alcohol": false,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "images": "second",
    "name": "Royal Bites",
    "rating": 1,
    "food_type": "Continental",
    "price_for_two": 1671,
    "location": "Lajpat Nagar",
    "Distance_from_customer_house": "1.5",
    "offers": 24,
    "alcohol": true,
    "restaurant_open_time": 22,
    "restaurant_close_time": 10
  },
  {
    "images": "eigth",
    "name": "Moonlight Diner",
    "rating": 1,
    "food_type": "Continental",
    "price_for_two": 1574,
    "location": "Janakpuri",
    "Distance_from_customer_house": "7.9",
    "offers": 20,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "third",
    "name": "Flavors of India",
    "rating": 2,
    "food_type": "Japanese",
    "price_for_two": 818,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "5.2",
    "offers": 24,
    "alcohol": true,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "images": "second",
    "name": "The Golden Spoon",
    "rating": 3,
    "food_type": "Mexican",
    "price_for_two": 1136,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "10.8",
    "offers": 20,
    "alcohol": true,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "images": "fifth",
    "name": "Spice Garden",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 692,
    "location": "Connaught Place",
    "Distance_from_customer_house": "3.1",
    "offers": 13,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "sixth",
    "name": "Heaven’s Kitchen",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 1214,
    "location": "Dwarka",
    "Distance_from_customer_house": "3.9",
    "offers": 8,
    "alcohol": false,
    "restaurant_open_time": 7,
    "restaurant_close_time": 19
  },
  {
    "images": "first",
    "name": "Urban Tandoor",
    "rating": 5,
    "food_type": "Indian",
    "price_for_two": 1582,
    "location": "Rohini",
    "Distance_from_customer_house": "4.7",
    "offers": 4,
    "alcohol": false,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "images": "ninth",
    "name": "Urban Tandoor",
    "rating": 2,
    "food_type": "Indian",
    "price_for_two": 2206,
    "location": "Rohini",
    "Distance_from_customer_house": "8.6",
    "offers": 14,
    "alcohol": false,
    "restaurant_open_time": 21,
    "restaurant_close_time": 9
  },
  {
    "images": "ninth",
    "name": "Taste Haven",
    "rating": 1,
    "food_type": "Continental",
    "price_for_two": 918,
    "location": "Dwarka",
    "Distance_from_customer_house": "2.0",
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 4,
    "restaurant_close_time": 16
  },
  {
    "images": "third",
    "name": "Aroma Delight",
    "rating": 4,
    "food_type": "Continental",
    "price_for_two": 1874,
    "location": "Dwarka",
    "Distance_from_customer_house": "9.0",
    "offers": 22,
    "alcohol": false,
    "restaurant_open_time": 8,
    "restaurant_close_time": 20
  },
  {
    "images": "fourth",
    "name": "The Hungry Fork",
    "rating": 1,
    "food_type": "Thai",
    "price_for_two": 267,
    "location": "Connaught Place",
    "Distance_from_customer_house": "11.0",
    "offers": 29,
    "alcohol": false,
    "restaurant_open_time": 17,
    "restaurant_close_time": 5
  },
  {
    "images": "ninth",
    "name": "Aroma Delight",
    "rating": 1,
    "food_type": "Indian",
    "price_for_two": 877,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "7.6",
    "offers": 16,
    "alcohol": false,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "tenth",
    "name": "Street Spice Café",
    "rating": 4,
    "food_type": "Thai",
    "price_for_two": 2398,
    "location": "Rohini",
    "Distance_from_customer_house": "2.2",
    "offers": 2,
    "alcohol": true,
    "restaurant_open_time": 12,
    "restaurant_close_time": 0
  },
  {
    "images": "sixth",
    "name": "Royal Bites",
    "rating": 2,
    "food_type": "Continental",
    "price_for_two": 1939,
    "location": "Saket",
    "Distance_from_customer_house": "2.8",
    "offers": 20,
    "alcohol": false,
    "restaurant_open_time": 5,
    "restaurant_close_time": 17
  },
  {
    "images": "second",
    "name": "Spice Garden",
    "rating": 5,
    "food_type": "Mediterranean",
    "price_for_two": 2472,
    "location": "Connaught Place",
    "Distance_from_customer_house": "7.8",
    "offers": 19,
    "alcohol": true,
    "restaurant_open_time": 3,
    "restaurant_close_time": 15
  },
  {
    "images": "second",
    "name": "Moonlight Diner",
    "rating": 5,
    "food_type": "Chinese",
    "price_for_two": 1645,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "7.3",
    "offers": 12,
    "alcohol": false,
    "restaurant_open_time": 11,
    "restaurant_close_time": 23
  },
  {
    "images": "second",
    "name": "Royal Bites",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 1763,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "10.0",
    "offers": 12,
    "alcohol": true,
    "restaurant_open_time": 19,
    "restaurant_close_time": 7
  },
  {
    "images": "tenth",
    "name": "The Gourmet Corner",
    "rating": 5,
    "food_type": "Italian",
    "price_for_two": 767,
    "location": "Dwarka",
    "Distance_from_customer_house": "5.8",
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 23,
    "restaurant_close_time": 11
  },
  {
    "images": "first",
    "name": "Saffron Kitchen",
    "rating": 1,
    "food_type": "French",
    "price_for_two": 2039,
    "location": "Hauz Khas",
    "Distance_from_customer_house": "9.5",
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 2,
    "restaurant_close_time": 14
  },
  {
    "images": "sixth",
    "name": "Flavors of India",
    "rating": 4,
    "food_type": "Indian",
    "price_for_two": 1296,
    "location": "Janakpuri",
    "Distance_from_customer_house": "2.7",
    "offers": 12,
    "alcohol": false,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "images": "second",
    "name": "The Food Junction",
    "rating": 5,
    "food_type": "French",
    "price_for_two": 630,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "2.2",
    "offers": 23,
    "alcohol": true,
    "restaurant_open_time": 15,
    "restaurant_close_time": 3
  },
  {
    "images": "sixth",
    "name": "The Curry House",
    "rating": 5,
    "food_type": "Mediterranean",
    "price_for_two": 1365,
    "location": "Karol Bagh",
    "Distance_from_customer_house": "10.1",
    "offers": 14,
    "alcohol": true,
    "restaurant_open_time": 10,
    "restaurant_close_time": 22
  },
  {
    "images": "second",
    "name": "Aroma Delight",
    "rating": 3,
    "food_type": "Indian",
    "price_for_two": 1927,
    "location": "Connaught Place",
    "Distance_from_customer_house": "10.2",
    "offers": 3,
    "alcohol": false,
    "restaurant_open_time": 6,
    "restaurant_close_time": 18
  },
  {
    "images": "second",
    "name": "Spice Garden",
    "rating": 2,
    "food_type": "Italian",
    "price_for_two": 2297,
    "location": "Chandni Chowk",
    "Distance_from_customer_house": "9.4",
    "offers": 17,
    "alcohol": false,
    "restaurant_open_time": 19,
    "restaurant_close_time": 7
  },
  {
    "images": "sixth",
    "name": "Street Spice Café",
    "rating": 4,
    "food_type": "Continental",
    "price_for_two": 1160,
    "location": "Rajouri Garden",
    "Distance_from_customer_house": "11.0",
    "offers": 23,
    "alcohol": false,
    "restaurant_open_time": 0,
    "restaurant_close_time": 12
  },
  {
    "images": "eigth",
    "name": "Food Fiesta",
    "rating": 4,
    "food_type": "Chinese",
    "price_for_two": 2370,
    "location": "Connaught Place",
    "Distance_from_customer_house": "6.7",
    "offers": 29,
    "alcohol": true,
    "restaurant_open_time": 17,
    "restaurant_close_time": 5
  },
  {
    "images": "ninth",
    "name": "Tasty Treats",
    "rating": 4,
    "food_type": "Indian",
    "price_for_two": 1459,
    "location": "Rohini",
    "Distance_from_customer_house": "10.4",
    "offers": 26,
    "alcohol": false,
    "restaurant_open_time": 16,
    "restaurant_close_time": 4
  },
  {
    "images": "second",
    "name": "Saffron Kitchen",
    "rating": 3,
    "food_type": "Indian",
    "price_for_two": 2190,
    "location": "Saket",
    "Distance_from_customer_house": "5.0",
    "offers": 16,
    "alcohol": true,
    "restaurant_open_time": 19,
    "restaurant_close_time": 7
  }
]

function getRestaurant(restaurants)
{
restaurants.forEach(restaurant=>{
  //create a card
  //1.Image
  //2.card content div
//     1:card_header (Name and rating)
//     2:Card footer(food type and price)
//     3:card_location(restaurant_location and distance )

const card = document.createElement('div');
card.classList.add('card');

//create image
const image = document.createElement('img');
image.src  = `./images/${restaurant.images}.png`;

//card_content
const card_content = document.createElement('div');
card_content.classList.add('card-content');

//card header
const card_header = document.createElement('div');
card_header.classList.add('top');

const h3 = document.createElement('h3');
h3.textContent = restaurant.name;

const rate = document.createElement('span');
rate.textContent = restaurant.rating;
rate.classList.add('rating');

card_header.appendChild(h3);
card_header.appendChild(rate);

//card footer
const card_footer = document.createElement('div');
card_footer.classList.add('card_footer');

const cuisine = document.createElement('span');
cuisine.textContent = restaurant.food_type;
cuisine.classList.add('cuisine');

const price = document.createElement('span')
price.textContent = ` Rs.${restaurant.price_for_two}`;
price.classList.add('price');

card_footer.appendChild(cuisine);
card_footer.appendChild(price);

//card location
const card_location = document.createElement('div');
card_location.classList.add('card_location');


const location = document.createElement('span')
location.textContent = restaurant.location;
location.classList.add('location');

const distance = document.createElement('span');
distance.textContent = restaurant.Distance_from_customer_house;
distance.classList.add('distance');

card_location.appendChild(location);
card_location.appendChild(distance);

card.append(image);
card_content.append(card_header);
card_content.append(card_footer);
card_content.append(card_location);
card.append(card_content);

const root = document.getElementById('root');
root.appendChild(card);

})
}

getRestaurant(restaurants);

//serves alcohol
const alcohol = document.getElementById('Alcohol');
alcohol.addEventListener('click',()=>{
  const root = document.getElementById('root');
  root.innerText = "";
const filteredR= restaurants.filter((obj)=> obj.alcohol)
getRestaurant(filteredR);
})

//Rating
const rating = document.getElementById('Rating');
rating.addEventListener('click',()=>{
  const root = document.getElementById('root');
  root.innerText = "";
const filterR= restaurants.filter((obj) =>obj.rating>4.5)
getRestaurant(filterR);
})

//open now
const open = document.getElementById('Open');
open.addEventListener('click',()=>{
  const root = document.getElementById('root');
  root.innerText = "";
  const current_hour = new Date().getHours();
const filterR= restaurants.filter((obj) =>{
  if(obj.restaurant_open_time<obj.restaurant_close_time)
  {
  return(current_hour>=obj.restaurant_open_time &&
    current_hour<obj.restaurant_close_time);
  }
  else{
return(current_hour>=obj.restaurant_close_time &&
    current_hour<obj.restaurant_open_time);
  } 
  }) 
getRestaurant(filterR);
})
//offers
const offer = document.getElementById('Offers');
offer.addEventListener('click',()=>{
  const root = document.getElementById('root');
  root.innerText = "";
const filterR= restaurants.filter((obj) =>obj.offers>20)
getRestaurant(filterR);
})

document.getElementById('Filters').addEventListener('click',()=>{
  document.getElementById('filterPopup').classList.remove('hidden');
})

document.getElementById('applyFilter').addEventListener('click',()=>{
  
  const element = document.querySelector('input[name="filterOption"]:checked');
  const answer = element.value;
const res = [...restaurants];
  if(answer === 'rating')
  {
    res.sort((a,b)=>b.rating-a.rating);
  }
  else if(answer ==='highLow')
  {
    res.sort((a,b)=>b.price_for_two - a.price_for_two);
  }
  else if(answer ==='costLowHigh')
  {
    res.sort((a,b)=>a.price_for_two - b.price_for_two);
  }
  else if(answer === 'distance'){
  res.sort((a,b)=>a.Distance_from_customer_house- b.Distance_from_customer_house);
  }  

  document.getElementById('root').replaceChildren();
  document.getElementById('filterPopup').classList.add('hidden');
  getRestaurant(res)

})

document.getElementById('closeFilter').addEventListener('click',()=>{
document.getElementById('root').replaceChildren();

getRestaurant(restaurants);

const selected = document.querySelector('input[name=filterOption]:checked')
if(selected){
  selected.checked=false;
}

 document.getElementById('filterPopup').classList.add('hidden');
})