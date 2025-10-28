// Belle Food - Centralized Products Database
// This file serves as the single source of truth for all products

const PRODUCTS_DB = [
    // SWALLOWS (Staple Foods)
    { id: 1, name: "Pounded Yam", category: "swallows", price: 800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: true, onSale: false, bestSeller: true },
    { id: 2, name: "Eba (Garri)", category: "swallows", price: 500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: true },
    { id: 3, name: "Amala", category: "swallows", price: 600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: true, bestSeller: true },
    { id: 4, name: "Semo", category: "swallows", price: 600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: false, featured: false, onSale: false, bestSeller: false },
    { id: 5, name: "Fufu", category: "swallows", price: 700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: true },
    { id: 6, name: "Wheat", category: "swallows", price: 600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 7, name: "Tuwo Shinkafa", category: "swallows", price: 700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 8, name: "Lafun", category: "swallows", price: 650, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 9, name: "Plantain Fufu", category: "swallows", price: 750, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 10, name: "Cocoyam Fufu", category: "swallows", price: 700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // SOUPS & STEWS
    { id: 11, name: "Egusi Soup", category: "soups", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: true, onSale: false, bestSeller: true },
    { id: 12, name: "Ogbono Soup", category: "soups", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 13, name: "Efo Riro", category: "soups", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 14, name: "Edikang Ikong", category: "soups", price: 1800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 15, name: "Afang Soup", category: "soups", price: 1800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 16, name: "Okra Soup", category: "soups", price: 1200, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 17, name: "Oha Soup", category: "soups", price: 1700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 18, name: "Nsala (White Soup)", category: "soups", price: 1600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 19, name: "Bitterleaf Soup", category: "soups", price: 1600, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 20, name: "Groundnut Soup", category: "soups", price: 1400, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 21, name: "Banga Soup", category: "soups", price: 2000, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 22, name: "Atama Soup", category: "soups", price: 1700, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 23, name: "Gbegiri Soup", category: "soups", price: 1300, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 24, name: "Ewedu Soup", category: "soups", price: 1000, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 25, name: "Pepper Soup", category: "soups", price: 2500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 26, name: "Ofada Stew", category: "soups", price: 1800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 27, name: "Local Stew", category: "soups", price: 1500, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // RICE DISHES
    { id: 28, name: "Jollof Rice", category: "rice", price: 1500, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500", inStock: true, featured: true, onSale: false, bestSeller: true },
    { id: 29, name: "Fried Rice", category: "rice", price: 1500, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500", inStock: true, featured: true, onSale: false, bestSeller: true },
    { id: 30, name: "Coconut Rice", category: "rice", price: 1600, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500", inStock: true, featured: false, onSale: true, bestSeller: false },
    { id: 31, name: "Ofada Rice", category: "rice", price: 1800, image: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 32, name: "White Rice", category: "rice", price: 1000, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500", inStock: false, featured: false, onSale: false, bestSeller: false },
    { id: 33, name: "Native Rice", category: "rice", price: 1700, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 34, name: "Rice & Beans", category: "rice", price: 1200, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500", inStock: false, featured: false, onSale: false, bestSeller: false },

    // PROTEINS
    { id: 35, name: "Beef", category: "protein", price: 1000, image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=500", inStock: false, featured: false, onSale: false, bestSeller: false },
    { id: 36, name: "Chicken", category: "protein", price: 1500, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500", inStock: true, featured: true, onSale: false, bestSeller: true },
    { id: 37, name: "Fish (Catfish)", category: "protein", price: 2000, image: "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=500", inStock: true, featured: true, onSale: false, bestSeller: true },
    { id: 38, name: "Fish (Tilapia)", category: "protein", price: 1800, image: "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 39, name: "Goat Meat", category: "protein", price: 1500, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500", inStock: false, featured: false, onSale: false, bestSeller: false },
    { id: 40, name: "Turkey", category: "protein", price: 2000, image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 41, name: "Assorted Meat", category: "protein", price: 2500, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 42, name: "Snail", category: "protein", price: 3000, image: "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 43, name: "Croaker Fish", category: "protein", price: 2500, image: "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 44, name: "Fried Goat Meat", category: "protein", price: 1800, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 45, name: "Cow Leg (Ponmo)", category: "protein", price: 500, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 46, name: "Shaki", category: "protein", price: 800, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 47, name: "Cow Tail", category: "protein", price: 1200, image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // SNACKS & SMALL CHOPS
    { id: 48, name: "Puff Puff", category: "snacks", price: 200, image: "https://images.unsplash.com/photo-1586511925558-a4c6376fe65f?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 49, name: "Meat Pie", category: "snacks", price: 300, image: "https://images.unsplash.com/photo-1619537376930-e8d5e48a7a24?w=500", inStock: true, featured: false, onSale: true, bestSeller: false },
    { id: 50, name: "Chin Chin", category: "snacks", price: 500, image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=500", inStock: true, featured: false, onSale: true, bestSeller: false },
    { id: 51, name: "Spring Rolls", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1619537376930-e8d5e48a7a24?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 52, name: "Samosa", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 53, name: "Fish Roll", category: "snacks", price: 400, image: "https://images.unsplash.com/photo-1619537376930-e8d5e48a7a24?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 54, name: "Akara (Bean Cake)", category: "snacks", price: 200, image: "https://images.unsplash.com/photo-1586511925558-a4c6376fe65f?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 55, name: "Buns", category: "snacks", price: 300, image: "https://images.unsplash.com/photo-1586511925558-a4c6376fe65f?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 56, name: "Doughnut", category: "snacks", price: 300, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 57, name: "Plantain Chips", category: "snacks", price: 500, image: "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 58, name: "Fried Plantain", category: "snacks", price: 500, image: "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 59, name: "Yam Porridge", category: "snacks", price: 800, image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 60, name: "Gizdodo (Gizzard & Plantain)", category: "snacks", price: 1500, image: "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // DRINKS
    { id: 61, name: "Zobo", category: "drinks", price: 500, image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 62, name: "Chapman", category: "drinks", price: 800, image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 63, name: "Kunnu", category: "drinks", price: 400, image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 64, name: "Palm Wine", category: "drinks", price: 1000, image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 65, name: "Fresh Juice (Orange)", category: "drinks", price: 600, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 66, name: "Fresh Juice (Pineapple)", category: "drinks", price: 600, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 67, name: "Fresh Juice (Watermelon)", category: "drinks", price: 600, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 68, name: "Smoothie", category: "drinks", price: 1000, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 69, name: "Soft Drinks (Coke, Fanta, Sprite)", category: "drinks", price: 300, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 70, name: "Bottled Water", category: "drinks", price: 200, image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 71, name: "Malt Drinks", category: "drinks", price: 400, image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // SIDES & EXTRAS
    { id: 72, name: "Fried Egg", category: "sides", price: 300, image: "https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 73, name: "Boiled Egg", category: "sides", price: 200, image: "https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 74, name: "Coleslaw", category: "sides", price: 500, image: "https://images.unsplash.com/photo-1604909052743-94e838986d24?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 75, name: "Garden Salad", category: "salad", price: 800, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 76, name: "Boiled Plantain", category: "sides", price: 400, image: "https://images.unsplash.com/photo-1589365278144-c9e705f843ba?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 77, name: "Yam Fries", category: "sides", price: 600, image: "https://images.unsplash.com/photo-1573081219229-14688d8f0e4e?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // PASTA
    { id: 78, name: "Spaghetti Jollof", category: "pasta", price: 1200, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 79, name: "Macaroni", category: "pasta", price: 1000, image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 80, name: "Indomie Noodles", category: "pasta", price: 800, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // DESSERTS
    { id: 81, name: "Pounded Yam Cake", category: "desserts", price: 1500, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 82, name: "Chocolate Cake", category: "desserts", price: 2000, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },
    { id: 83, name: "Ice Cream", category: "desserts", price: 800, image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500", inStock: true, featured: false, onSale: false, bestSeller: false },

    // PACKAGING
    { id: 1001, name: "Takeaway Pack", category: "packaging", price: 250, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500", inStock: true, featured: false, onSale: false, bestSeller: true },
    { id: 1002, name: "Extra Sauce Container", category: "packaging", price: 100, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500", inStock: true, featured: false, onSale: false, bestSeller: false }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PRODUCTS_DB;
}
