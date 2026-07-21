export const eateriesData = [
  {
    id: 1,
    name: "Underbelly (UB Canteen)",
    type: "Mess",
    specialty: "Burger & Fast Food",
    distance: 0.0,
    vegStatus: "Veg & Non-Veg",
    rating: 4.2,
    phone: "+91 98765 00001",
    coordinates: [23.0772, 76.8513],
    priceRange: "₹200 for two",
    estTime: "15-20 mins",
    hours: "9 AM - 1 AM",
    address: "Block 1 Cafeteria, VIT Bhopal University Campus, Kothri Kalan, Madhya Pradesh 466114",
    about: "Underbelly (UB) is the ultimate student hub on campus, famous for late-night cravings, crispy fries, loaded burgers, and rich milkshakes. It is the go-to spot for group study breaks and casual campus meetups.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571066811602-716837d681de?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Classic Veg Burger", price: 80, desc: "Crispy vegetable patty with cheese and lettuce" },
        { name: "Peri Peri French Fries", price: 90, desc: "Crispy fries tossed in hot peri peri spices" },
        { name: "Cheese Grilled Sandwich", price: 110, desc: "Stuffed with liquid cheese and roasted sweet corn" },
        { name: "Veg Maggi", price: 50, desc: "Classic instant noodles cooked with fresh chopped veggies" }
      ],
      nonVeg: [
        { name: "Crispy Chicken Burger", price: 110, desc: "Juicy fried chicken breast fillet with spicy mayo" },
        { name: "Chicken Nuggets", price: 120, desc: "6 pieces of golden fried crispy chicken chunks" },
        { name: "Spicy Chicken Sandwich", price: 130, desc: "Shredded chicken in hot sauce with cheddar cheese" }
      ],
      drinks: [
        { name: "Oreo Milkshake", price: 90, desc: "Thick creamy shake blended with Oreo cookies" },
        { name: "Iced Cold Coffee", price: 70, desc: "Refreshing espresso double shot over ice and vanilla" },
        { name: "Masala Chai", price: 20, desc: "Traditional Indian milk tea infused with cardamom and ginger" }
      ],
      desserts: [
        { name: "Chocolate Lava Cake", price: 80, desc: "Molten warm chocolate oozing from soft cocoa crust" },
        { name: "Vanilla Ice Cream Scoop", price: 40, desc: "Single scoop of classic madagascar vanilla" }
      ]
    }
  },
  {
    id: 2,
    name: "Ab Dakshin (On-Campus)",
    type: "Mess",
    specialty: "South Indian Breakfast",
    distance: 0.1,
    vegStatus: "Pure Veg",
    rating: 4.3,
    phone: "+91 98765 00002",
    coordinates: [23.0775, 76.8515],
    priceRange: "₹150 for two",
    estTime: "10-15 mins",
    hours: "7 AM - 9 PM",
    address: "Food Court, Main Academic Block, VIT Bhopal University Campus, Madhya Pradesh 466114",
    about: "Ab Dakshin serves authentic, piping hot South Indian cuisine. Popular for its crisp paper dosas, soft idlis, and traditional filter coffee, it is a healthy breakfast and light dinner favorite for students and faculty.",
    image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Ghee Podi Masala Dosa", price: 80, desc: "Crispy rice crepe coated in spicy lentil powder and pure ghee" },
        { name: "Steamed Idli (2 Pcs)", price: 40, desc: "Soft, fluffy rice cakes served with sambar and coconut chutney" },
        { name: "Medu Vada (2 Pcs)", price: 55, desc: "Deep-fried savory lentil doughnuts served with warm sambar" },
        { name: "Rava Onion Dosa", price: 75, desc: "Crisp semolina crepe stuffed with chopped green chillies and onion" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Filter Coffee", price: 30, desc: "Traditional South Indian chicory-blend frothed milk coffee" },
        { name: "Buttermilk", price: 25, desc: "Chilled yogurt drink seasoned with roasted cumin and coriander" }
      ],
      desserts: [
        { name: "Rava Kesari", price: 50, desc: "Traditional semolina dessert flavored with saffron and cardamom" }
      ]
    }
  },
  {
    id: 3,
    name: "Mayuri Canteen (On-Campus)",
    type: "Mess",
    specialty: "North Indian & Thali",
    distance: 0.1,
    vegStatus: "Pure Veg",
    rating: 3.9,
    phone: "+91 98765 00003",
    coordinates: [23.0768, 76.8510],
    priceRange: "₹180 for two",
    estTime: "12-18 mins",
    hours: "8 AM - 10 PM",
    address: "Girl's Hostel Block Canteen, VIT Bhopal University Campus, Madhya Pradesh 466114",
    about: "Mayuri Canteen specializes in daily thalis and homely North Indian meals. With a focus on comforting flavors, it offers rotating daily vegetable curries, dal, and soft rotis that feel just like home.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Executive North Indian Thali", price: 120, desc: "Includes Paneer, Seasonal Dry Veg, Dal, Rice, 3 Roti, and Sweet" },
        { name: "Paneer Butter Masala", price: 140, desc: "Cottage cheese cubes cooked in rich, sweet tomato butter gravy" },
        { name: "Dal Makhani", price: 110, desc: "Slow-cooked black lentils with cream, butter, and mild spices" },
        { name: "Tandoori Butter Roti", price: 15, desc: "Whole wheat bread baked in clay oven and brushed with butter" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Sweet Lassi", price: 40, desc: "Thick frothed sweet yogurt drink served in clay glass" },
        { name: "Masala Lemonade", price: 30, desc: "Squeezed lime juice with rock salt and roasted cumin" }
      ],
      desserts: [
        { name: "Gulab Jamun (2 Pcs)", price: 40, desc: "Warm deep-fried milk dumplings soaked in cardamom sugar syrup" }
      ]
    }
  },
  {
    id: 4,
    name: "The Healthy Cafe 2.0 (Gawakheda Road)",
    type: "Restaurant",
    specialty: "Salads & Smoothies",
    distance: 0.2,
    vegStatus: "Pure Veg",
    rating: 4.1,
    phone: "+91 76543 21098",
    coordinates: [23.0782, 76.8496],
    priceRange: "₹250 for two",
    estTime: "15-20 mins",
    hours: "10 AM - 10 PM",
    address: "Gawakheda Gate Road, Right Opposite VIT Gate No. 1, Kothri Kalan 466114",
    about: "For health-conscious students, The Healthy Cafe 2.0 offers refreshing options ranging from fresh fruit salads and whole wheat wraps to high-protein shakes, raw juice blends, and dietary bowls.",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Avocado & Quinoa Salad", price: 160, desc: "Fresh greens, diced avocado, organic quinoa with lime vinaigrette" },
        { name: "Paneer Protein Wrap", price: 120, desc: "Whole wheat flatbread stuffed with roasted paneer, bell peppers, and salsa" },
        { name: "Oatmeal Banana Bowl", price: 90, desc: "Warm rolled oats cooked in almond milk topped with chia and honey" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Green Detox Smoothie", price: 110, desc: "Blended spinach, green apple, cucumber, mint, and coconut water" },
        { name: "High-Protein Almond Shake", price: 130, desc: "Whey protein isolate blended with organic almonds and milk" }
      ],
      desserts: [
        { name: "Sugar-Free Date Brownie", price: 90, desc: "Healthy baked cocoa bar sweetened naturally with organic dates" }
      ]
    }
  },
  {
    id: 5,
    name: "Mantri Restaurant (Kothri Kalan)",
    type: "Restaurant",
    specialty: "24/7 Fast Food & North Indian",
    distance: 0.5,
    vegStatus: "Pure Veg",
    rating: 4.0,
    phone: "+91 99887 11223",
    coordinates: [23.0805, 76.8480],
    priceRange: "₹200 for two",
    estTime: "10-15 mins",
    hours: "Open 24 Hours",
    address: "Indore-Bhopal Main Road, Kothri Kalan Crossroad, Sehore, Madhya Pradesh 466114",
    about: "Mantri Restaurant is the lifeline for students pulled into all-night project marathons. Serving hot parathas, paneer curry, and tea 24 hours a day, it offers robust street-style flavors just a short walk from the campus main gate.",
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Aloo Pyaz Paratha (2 Pcs)", price: 80, desc: "Thick tandoori wheat parathas stuffed with potato, served with butter and pickle" },
        { name: "Paneer Kadhai Masala", price: 150, desc: "Cottage cheese chunks tossed in hot spices, onions, and capsicum" },
        { name: "Yellow Dal Fry", price: 100, desc: "Lentils tempered with garlic, tomato, red chilies, and pure ghee" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Tandoori Kulhad Chai", price: 20, desc: "Tea frothed inside a clay oven pot for a smoky earthen taste" },
        { name: "Sweet Buttermilk", price: 30, desc: "Creamy churned sweet yogurt drink served chilled" }
      ],
      desserts: [
        { name: "Hot Gulab Jamun", price: 40, desc: "Two pieces of fried condensed milk dessert in hot sugary syrup" }
      ]
    }
  },
  {
    id: 6,
    name: "Pahalwan Hotel & Restaurant (Kothri)",
    type: "Restaurant",
    specialty: "Samosas & Street Snacks",
    distance: 0.9,
    vegStatus: "Pure Veg",
    rating: 3.8,
    phone: "+91 77665 54433",
    coordinates: [23.0825, 76.8455],
    priceRange: "₹100 for two",
    estTime: "5-10 mins",
    hours: "6 AM - 8 PM",
    address: "Kothri Village Square, Near Bus Stand, Sehore 466114",
    about: "Known for serving the crispiest, largest samosas in the Kothri region. Pahalwan Hotel is the ultimate evening tapri spot where students flock for hot spicy poha, sweet jalebis, and tea.",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Kothri Special Samosa (2 Pcs)", price: 30, desc: "Crispy pastry pockets filled with spicy mashed potato and green peas" },
        { name: "Indori Poha", price: 25, desc: "Steamed flattened rice seasoned with turmeric, mustard, and crunchy sev" },
        { name: "Samosa Chaat", price: 50, desc: "Crushed samosas topped with hot yellow peas gravy, yogurt, and chutneys" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Special Cutting Chai", price: 10, desc: "Strong, sweet ginger and cardamom-infused hot milk tea" },
        { name: "Chilled Cold Drink", price: 20, desc: "Standard carbonated cold beverage bottles" }
      ],
      desserts: [
        { name: "Desi Ghee Jalebi (100g)", price: 40, desc: "Crispy spiral wheat batters deep-fried and soaked in warm cardamom syrup" }
      ]
    }
  },
  {
    id: 7,
    name: "Sawariya Seth Family Restaurant",
    type: "Restaurant",
    specialty: "Authentic Veg Curries",
    distance: 1.4,
    vegStatus: "Pure Veg",
    rating: 4.2,
    phone: "+91 88776 65544",
    coordinates: [23.0862, 76.8432],
    priceRange: "₹250 for two",
    estTime: "15-22 mins",
    hours: "11 AM - 11 PM",
    address: "Indore-Bhopal Highway, Near VIT Square, Gawakheda 466114",
    about: "A beautiful clean highway dining option featuring excellent service. Popular for its large family thalis and signature Paneer curries, it represents the best vegetarian-friendly food stop near the university.",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Paneer Sawariya Special", price: 160, desc: "Chef's special recipe containing tender cottage cheese cubes cooked in cashew-onion gravy" },
        { name: "Sev Tamatar Curry", price: 110, desc: "Indori-style savory sev noodles simmered in rich spicy tomato gravy" },
        { name: "Garlic Butter Naan", price: 45, desc: "Leavened flatbread topped with minced garlic, butter, baked in clay tandoor" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Spiced Masala Lassi", price: 50, desc: "Churned sweet yogurt seasoned with black salt, cumin, and dry mint" }
      ],
      desserts: [
        { name: "Kesar Kulfi", price: 50, desc: "Traditional Indian frozen dessert flavored with saffron and pistachio nuts" }
      ]
    }
  },
  {
    id: 8,
    name: "Koffee Wala (Near VIT Square)",
    type: "Restaurant",
    specialty: "Italian & Beverages",
    distance: 1.5,
    vegStatus: "Veg & Non-Veg",
    rating: 4.3,
    phone: "+91 90088 77665",
    coordinates: [23.0880, 76.8420],
    priceRange: "₹300 for two",
    estTime: "12-18 mins",
    hours: "11 AM - 10:30 PM",
    address: "Shop No 4, Highway Plaza, Near VIT Square, Kothri Kalan 466114",
    about: "A chic, Instagram-worthy cafe close to the campus. Koffee Wala is where students chill for aromatic French press coffee, hot paninis, thin-crust Italian pizzas, and creamy pasta bowls.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571066811602-716837d681de?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1534790566855-4cb788d389ec?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Thin Crust Margherita Pizza", price: 180, desc: "Topped with premium mozzarella cheese, sweet basil, and tomato sauce" },
        { name: "Creamy White Sauce Pasta", price: 160, desc: "Penne pasta tossed in garlic-butter parmesan cheese cream white sauce" },
        { name: "Garlic Bread Stuffed", price: 120, desc: "Baked baguettes stuffed with sweet corn, jalapenos, and mozzarella" }
      ],
      nonVeg: [
        { name: "Chicken Tikka Pizza", price: 220, desc: "Spiced tandoori chicken bits on a cheese-loaded thin crust base" },
        { name: "Chicken Penne Alfredo", price: 190, desc: "Creamy white sauce penne pasta loaded with tender grilled chicken slices" }
      ],
      drinks: [
        { name: "Caramel Macchiato", price: 120, desc: "Rich espresso combined with hot milk and vanilla syrup topped with caramel" },
        { name: "Virgin Mint Mojito", price: 90, desc: "Refreshing mixture of mint leaves, fresh lime wedges, brown sugar, and soda" },
        { name: "Frazier Strawberry Shake", price: 110, desc: "Delicious shake blended with real strawberry fruit pulp and vanilla cream" }
      ],
      desserts: [
        { name: "New York Cheesecake Slice", price: 140, desc: "Classic rich, dense baked cream cheese dessert on graham cracker crust" },
        { name: "Warm Chocolate Fudgy Brownie", price: 90, desc: "Thick fudgy chocolate bar served warm with hot chocolate syrup drizzle" }
      ]
    }
  },
  {
    id: 9,
    name: "Classic Restaurant (VIT Jod)",
    type: "Restaurant",
    specialty: "Dal Bafla Traditional Thali",
    distance: 1.6,
    vegStatus: "Pure Veg",
    rating: 4.4,
    phone: "+91 91234 56789",
    coordinates: [23.0895, 76.8405],
    priceRange: "₹250 for two",
    estTime: "18-24 mins",
    hours: "11 AM - 11 PM",
    address: "Bhopal-Indore National Highway, Near VIT Square Jod, Sehore 466114",
    about: "Highly famous for serving traditional Malwi Dal Bafla, Classic Restaurant is a massive culinary attraction. Students and tourists stop here to relish baked wheat baflas dunked in pure ghee and spicy yellow dal.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Traditional Dal Bafla Thali", price: 150, desc: "Includes 2 Ghee-dunked Baflas, Spicy Dal, Ladoo, Chutney, and Rice" },
        { name: "Paneer Kadhai Gravy", price: 150, desc: "Cottage cheese pieces cooked in onion-tomato base with bell peppers" },
        { name: "Dal Fry Tadka", price: 100, desc: "Pigeon pea soup tempered in dry red chillies, mustard, and garlic" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Masala Chaach (Buttermilk)", price: 20, desc: "Traditional salted butter milk frothed with ginger and mint" },
        { name: "Cold Lemon Tea", price: 40, desc: "Iced black tea flavored with lime juice and sweet syrup" }
      ],
      desserts: [
        { name: "Churma Ladoo", price: 30, desc: "Sweet crumbly baked wheat powder roundels loaded with dry fruits" }
      ]
    }
  },
  {
    id: 10,
    name: "Shri Krishna Dhaba and Restaurant",
    type: "Restaurant",
    specialty: "Paneer Tikka & North Indian",
    distance: 4.5,
    vegStatus: "Pure Veg",
    rating: 4.2,
    phone: "+91 99112 23344",
    coordinates: [23.0980, 76.8150],
    priceRange: "₹200 for two",
    estTime: "20-25 mins",
    hours: "10 AM - 11:30 PM",
    address: "Indore-Bhopal Highway NH-46, Gawakheda Area, Madhya Pradesh 466114",
    about: "A traditional open-air highway dhaba that represents the rustic culinary identity of NH-46. Students frequently organize carpools to Krishna Dhaba to eat paneer and tandoori rotis on traditional charpais (cot beds).",
    image: "https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Tandoori Paneer Tikka (8 Pcs)", price: 160, desc: "Marinated cottage cheese and bell peppers grilled in tandoor" },
        { name: "Dal Makhani Krishna Special", price: 125, desc: "Rich slow-simmered black lentils frothed with butter and spices" },
        { name: "Tandoori Butter Naan", price: 40, desc: "Indian flatbread baked in clay oven and topped with fresh butter" },
        { name: "Veg Biryani", price: 120, desc: "Aromatic basmati rice cooked with seasonal vegetables and mild spices" }
      ],
      nonVeg: [],
      drinks: [
        { name: "Kulhad Milk", price: 40, desc: "Hot sweetened milk boiled with almonds, saffron, served in clay pot" }
      ],
      desserts: [
        { name: "Rabdi Scoop", price: 60, desc: "Thickened sweetened condensed milk dessert topped with pistachios" }
      ]
    }
  },
  {
    id: 11,
    name: "Rajkumar Family Restaurant",
    type: "Restaurant",
    specialty: "Multi-Cuisine Veg & Non-Veg",
    distance: 6.8,
    vegStatus: "Veg & Non-Veg",
    rating: 4.1,
    phone: "+91 88223 34455",
    coordinates: [23.1180, 76.7950],
    priceRange: "₹350 for two",
    estTime: "25-30 mins",
    hours: "11 AM - 11 PM",
    address: "National Highway 46, Near Sehore Bypass Junction, Sehore 466001",
    about: "Rajkumar Family Restaurant offers a premium multi-cuisine dining experience. Featuring a clean, air-conditioned family hall, it serves high-quality Mughlai tandoori chicken, mutton curries, and paneer tikka starters.",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&auto=format&fit=crop&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1571066811602-716837d681de?w=600&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80"
    ],
    menu: {
      veg: [
        { name: "Paneer Lababdar", price: 180, desc: "Cottage cheese chunks cooked in rich creamy sweet onion tomato gravy" },
        { name: "Peshawari Chole Masala", price: 130, desc: "Spiced chickpeas cooked in traditional Peshawari brown curry" },
        { name: "Veg Chowmein Noodles", price: 110, desc: "Stir-fried noodles with fresh vegetables, cabbage, soy sauce, and garlic" }
      ],
      nonVeg: [
        { name: "Spicy Chicken Biryani", price: 200, desc: "Aromatic basmati rice layered with spiced chicken, mint, saffron, and ghee" },
        { name: "Mughlai Butter Chicken", price: 220, desc: "Boneless tandoori chicken chunks simmered in sweet creamy butter gravy" },
        { name: "Traditional Mutton Curry", price: 280, desc: "Tender goat meat slow-cooked in a spicy ginger-onion Kashmiri gravy" },
        { name: "Tandoori Chicken (Half)", price: 180, desc: "Spit-roasted chicken marinated in curd, tandoori spices, and lemon" }
      ],
      drinks: [
        { name: "Virgin Piña Colada", price: 110, desc: "Chilled mocktail made of pineapple juice blended with coconut cream" },
        { name: "Iced Cappuccino", price: 90, desc: "Rich espresso combined with milk foam and syrup served over ice" }
      ],
      desserts: [
        { name: "Hot Brownie with Vanilla", price: 120, desc: "Warm chocolate walnut brownie topped with a scoop of vanilla ice cream" }
      ]
    }
  }
];