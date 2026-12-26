const recipes = [
    { name: "Medu Vada", category: "Breakfast" },
    { name: "Rava Dosa", category: "Breakfast" },
    { name: "Vegetable Uttapam", category: "Breakfast" },
    { name: "Sabudana Khichdi", category: "Breakfast" },
    { name: "Thalipeeth", category: "Breakfast" },
    { name: "Ghavan", category: "Breakfast" },
    { name: "Misal Pav", category: "Breakfast" },
    { name: "Dhokla", category: "Breakfast" },
    { name: "Khaman", category: "Breakfast" },
    { name: "Bread Upma", category: "Breakfast" },
    { name: "Vegetable Sandwich", category: "Breakfast" },
    { name: "Cheese Sandwich", category: "Breakfast" },
    { name: "Bread Pizza", category: "Breakfast" },
    { name: "Paneer Roll", category: "Breakfast" },
    { name: "Vegetable Maggi", category: "Breakfast" },
    { name: "Vegetable Dalia", category: "Breakfast" },
    { name: "Oats", category: "Breakfast" },
    { name: "Sprouts Chaat", category: "Breakfast" },
    { name: "Sabudana Vada", category: "Breakfast" },
    { name: "Appe (Paniyaram)", category: "Breakfast" },
    { name: "Methi Thepla", category: "Breakfast" },
    { name: "Corn Chaat", category: "Breakfast" },

    { name: "Dal Rice", category: "Lunch" },
    { name: "Rajma Chawal", category: "Lunch" },
    { name: "Chole Chawal", category: "Lunch" },
    { name: "Vegetable Pulao", category: "Lunch" },
    { name: "Roti Sabzi", category: "Lunch" },
    { name: "Paneer Butter Masala", category: "Lunch" },
    { name: "Aloo Gobi", category: "Lunch" },
    { name: "Baingan Bharta", category: "Lunch" },
    { name: "Kadhi Chawal", category: "Lunch" },
    { name: "Masala Khichdi", category: "Lunch" },
    { name: "Pav Bhaji", category: "Lunch" },
    { name: "Veg Biryani", category: "Lunch" },
    { name: "Palak Paneer", category: "Lunch" },
    { name: "Bhindi Masala", category: "Lunch" },
    { name: "Matki Usal", category: "Lunch" },
    { name: "Varan Bhaat", category: "Lunch" },
    { name: "Pithla Bhakri", category: "Lunch" },
    { name: "Matar Paneer", category: "Lunch" },
    { name: "Fried Rice Manchurian", category: "Lunch" },
    { name: "Special Veg Thali", category: "Lunch" },

    { name: "Aloo Matar", category: "Vegetables" },
    { name: "Paneer Bhurji", category: "Vegetables" },
    { name: "Mix Veg", category: "Vegetables" },
    { name: "Cabbage Sabzi", category: "Vegetables" },
    { name: "Cauliflower Sabzi", category: "Vegetables" },
    { name: "Beans Sabzi", category: "Vegetables" },
    { name: "Gawar Sabzi", category: "Vegetables" },
    { name: "Methi Aloo", category: "Vegetables" },
    { name: "Lauki Sabzi", category: "Vegetables" },
    { name: "Bharwa Baingan", category: "Vegetables" },
    { name: "Bharwa Bhindi", category: "Vegetables" },
    { name: "Sev Tamatar", category: "Vegetables" },
    { name: "Karela Sabzi", category: "Vegetables" },
    { name: "Pumpkin Sabzi", category: "Vegetables" },
    { name: "Capsicum Masala", category: "Vegetables" },

    { name: "Plain Chapati", category: "Roti & Paratha" },
    { name: "Ghee Roti", category: "Roti & Paratha" },
    { name: "Tandoori Roti", category: "Roti & Paratha" },
    { name: "Butter Roti", category: "Roti & Paratha" },
    { name: "Missi Roti", category: "Roti & Paratha" },
    { name: "Bajra Roti", category: "Roti & Paratha" },
    { name: "Jowar Bhakri", category: "Roti & Paratha" },
    { name: "Makki Ki Roti", category: "Roti & Paratha" },
    { name: "Ragi Roti", category: "Roti & Paratha" },
    { name: "Rumali Roti", category: "Roti & Paratha" },
    { name: "Aloo Paratha", category: "Roti & Paratha" },
    { name: "Paneer Paratha", category: "Roti & Paratha" },
    { name: "Gobi Paratha", category: "Roti & Paratha" },
    { name: "Mooli Paratha", category: "Roti & Paratha" },
    { name: "Methi Paratha", category: "Roti & Paratha" },
    { name: "Onion Paratha", category: "Roti & Paratha" },
    { name: "Mix Veg Paratha", category: "Roti & Paratha" },
    { name: "Dal Paratha", category: "Roti & Paratha" },
    { name: "Lachha Paratha", category: "Roti & Paratha" },
    { name: "Cheese Paratha", category: "Roti & Paratha" },

    { name: "Kachori", category: "Snacks" },
    { name: "Bread Pakora", category: "Snacks" },
    { name: "Onion Pakoda", category: "Snacks" },
    { name: "Aloo Tikki", category: "Snacks" },
    { name: "Veg Cutlet", category: "Snacks" },
    { name: "Paneer Pakoda", category: "Snacks" },
    { name: "Dahi Vada", category: "Snacks" },
    { name: "Pani Puri", category: "Snacks" },
    { name: "Bhel Puri", category: "Snacks" },
    { name: "Sev Puri", category: "Snacks" },
    { name: "Vada Pav", category: "Snacks" },
    { name: "Dabeli", category: "Snacks" },
    { name: "Spring Roll", category: "Snacks" },
    { name: "French Fries", category: "Snacks" },
    { name: "Cheese Balls", category: "Snacks" },
    { name: "Veg Momos", category: "Snacks" },
    { name: "Bread Roll", category: "Snacks" },
    { name: "Potato Wedges", category: "Snacks" },
    { name: "Hara Bhara Kabab", category: "Snacks" },
    { name: "Cheese Toast", category: "Snacks" },
    { name: "Masala Papad", category: "Snacks" },
    { name: "Chilli Paneer", category: "Snacks" },
    { name: "Veg Manchurian", category: "Snacks" },
    { name: "Aloo Chaat", category: "Snacks" },

    { name: "Mango Shake", category: "Drinks & Beverages" },
    { name: "Banana Shake", category: "Drinks & Beverages" },
    { name: "Chocolate Shake", category: "Drinks & Beverages" },
    { name: "Cold Coffee", category: "Drinks & Beverages" },
    { name: "Masala Tea", category: "Drinks & Beverages" },
    { name: "Lemonade", category: "Drinks & Beverages" },
    { name: "Jaljeera", category: "Drinks & Beverages" },
    { name: "Buttermilk (Chaas)", category: "Drinks & Beverages" },
    { name: "Sweet Lassi", category: "Drinks & Beverages" },
    { name: "Mango Lassi", category: "Drinks & Beverages" },
    { name: "Rose Milk", category: "Drinks & Beverages" },
    { name: "Badam Milk", category: "Drinks & Beverages" },
    { name: "Coconut Water", category: "Drinks & Beverages" },
    { name: "Orange Juice", category: "Drinks & Beverages" },
    { name: "Watermelon Juice", category: "Drinks & Beverages" },

    { name: "Gulab Jamun", category: "Sweets & Desserts" },
    { name: "Rasgulla", category: "Sweets & Desserts" },
    { name: "Jalebi", category: "Sweets & Desserts" },
    { name: "Kaju Katli", category: "Sweets & Desserts" },
    { name: "Rasmalai", category: "Sweets & Desserts" },
    { name: "Gajar Ka Halwa", category: "Sweets & Desserts" },
    { name: "Moong Dal Halwa", category: "Sweets & Desserts" },
    { name: "Besan Ladoo", category: "Sweets & Desserts" },
    { name: "Motichoor Ladoo", category: "Sweets & Desserts" },
    { name: "Kheer", category: "Sweets & Desserts" },
    { name: "Shrikhand", category: "Sweets & Desserts" },
    { name: "Basundi", category: "Sweets & Desserts" },
    { name: "Rabdi", category: "Sweets & Desserts" },
    { name: "Malpua", category: "Sweets & Desserts" },
    { name: "Puran Poli", category: "Sweets & Desserts" },
    { name: "Modak", category: "Sweets & Desserts" },
    { name: "Kulfi", category: "Sweets & Desserts" },
    { name: "Chocolate Cake", category: "Sweets & Desserts" },
    { name: "Brownie", category: "Sweets & Desserts" },
    { name: "Fruit Custard", category: "Sweets & Desserts" }
];


// Recipe images
const recipeImages = {
    "Medu Vada": "https://b.zmtcdn.com/data/dish_photos/b2e/0607da4896ce46f24e11392bb068bb2e.jpg",
        "Medu Vada": "https://b.zmtcdn.com/data/dish_photos/b2e/0607da4896ce46f24e11392bb068bb2e.jpg",
    "Rava Dosa": "https://dy3rma73kowlp.cloudfront.net/uploads/2025/05/rava-dosa.jpg",
    "Vegetable Uttapam": "https://images.slurrp.com/prodarticles/hb6p3nag4x.webp?height=900&impolicy=slurrp-20210601&q=75&width=1200",
    "Sabudana Khichdi": "https://static-01.daraz.com.bd/p/250db0cc71d9296f1038287ba93c04d2.jpg",
    "Thalipeeth": "https://cookingfromheart.com/wp-content/uploads/2019/08/Bhajani-Thalipeeth-5-500x500.jpg",
    "Ghavan": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Ghavan_-_Malvani_Dish.jpg/960px-Ghavan_-_Malvani_Dish.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail&_=20240214113619",
    "Misal Pav": "https://i0.wp.com/cookingfromheart.com/wp-content/uploads/2021/03/Moong-Misal-Pav-3.jpg?w=684&ssl=1",
    "Dhokla": "https://www.secondrecipe.com/wp-content/uploads/2020/06/instant-dhokla-2.jpg",
    "Bread Upma": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Upma_India.jpg",
    "Appe (Paniyaram)": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Hot_Paniyaram.jpg",
    "Oats": "https://upload.wikimedia.org/wikipedia/commons/0/0a/MASALA_OATS.JPG",
    "Poha": "https://b.zmtcdn.com/data/pictures/chains/5/21832315/17434924117f2506d4-ae45-46d2-80a7-16e564d3a23a.jpeg",
    "Upma": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Ce_grayscale%2Cc_fit/h3xvytpo4dxkiebnrtfu",
    "Idli": "https://jaiindiankitchen.com/media/products/idli-jai-indian-kitchen.jpeg",
    "Veg Pulao": "https://dineout-media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_600%2Ch_468/DINEOUT_ALL_RESTAURANTS/IMAGES/RESTAURANT_IMAGE_SERVICE/2024/4/1/72ae0afb-f305-4d10-8f2a-fa9ba57dbcf9_za2b1513ff7e9e74b32a6ed098f6a6b0875.JPG",
    "Jeera Rice": "https://d1w7312wesee68.cloudfront.net/F5krd33cSPKq6_nWbu5oRU0IpqIAhDzA1Ld_acT_Xxk/resize%3Afit%3A720%3A720/plain/s3%3A/toasttab/restaurants/restaurant-176719000000000000/menu/items/1/item-900000022837412081_1772756111.jpg",
   "Dal Tadka": "https://commons.wikimedia.org/wiki/Special:FilePath/Dal_Tadka.jpg?width=800",
    "Rajma Masala": "https://images.squarespace-cdn.com/content/v1/65903c4616345c144c2ac699/c8734e44-7bcc-4ae9-b2d9-7959952d1824/RajmaMasala.jpg",
    "Chole": "https://images.indianexpress.com/2020/04/chole-tips_759.jpg?w=1200",
    "Veg Biryani": "https://indiagatesac.com/menu/vegetable-biryani.webp",
    "Paneer Butter Masala": "https://commons.wikimedia.org/wiki/Special:FilePath/Paneer_Butter_Masala.jpg?width=800",
    "Paneer Pulao": "https://dms.mydukaan.io/original/jpeg/4420984/58dfd4d9-6975-4e74-9027-758740ffcbf6/paneer-pulao-1-3-3b324aa7-d8bc-49a3-893e-506e7750e297.jpg",
    "Aloo Gobi": "https://www.indianweekender.co.nz/hubfs/WhatsApp%20Image%202026-09-16%20at%2011.39.44%20AM.jpeg",
    "Bhindi Masala": "https://cdn.prod.website-files.com/64931d2aee18510b47f4bb1f/69efd1d6c14f5139d9162ffd_Bhindi%20Masala%20-%20Web.jpg",
    "Baingan Bharta": "https://s3.us-east-2.amazonaws.com/pfimg1/013/a7/67/a767feab805971a07abb7b8f62cfc4d1_1280m.jpg",
    "Mix Veg": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2024/6/3/e2c5b788-f7de-46ad-bc28-6eb0648fcdbc_9033c71b-2a45-443e-bdc3-30072d9a208f.jpg",
    "Palak Paneer": "https://www.finedininglovers.com/sites/default/files/2026-02/palak-paneer.jpg",
    "Capsicum Masala": "https://b.zmtcdn.com/data/dish_photos/5e3/77019ecfe7537a36f98ee5a617bc25e3.jpeg",
    "Plain Chapati": "https://img.theweek.in/content/dam/week/news/2020/images/2022/7/2/soft-chewy-chapathi-staple-food--india--foosd-roti-shut.jpg",
    "Missi Roti": "https://i.pinimg.com/736x/d3/a2/bf/d3a2bf77e5ff3eeca674bd78e8a8f577.jpg",
    "Tandoori Roti": "https://thaliflavoursofindia.co.uk/uploads/1764763104_2015a16d220e07e97f63.png",
    "Bajra Roti": "https://cdn.shopify.com/s/files/1/0517/5391/0426/files/Bajra_Roti_img.webp?v=1752226443",
    "Jowar Bhakri": "https://static.wixstatic.com/media/784341_90f6a066976a4522ac93ebe5022ee655~mv2.jpg/v1/fill/w_480%2Ch_480%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/784341_90f6a066976a4522ac93ebe5022ee655~mv2.jpg",
    "Aloo Paratha": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2026/1/19/28fb48f9-fe87-447c-b623-f5f9cfcd8b48_2e142958-9ab1-44c0-a89d-f1d0b0f4624e.jpg",
    "Paneer Paratha": "https://gayatristore.co.uk/cdn/shop/articles/Paneer_Paratha_Recipe_2.png?v=1778577299&width=1600",
    "Onion Pakoda": "https://boracay.delivery/uploads/products/c02d367dda3488d917d119bf5c3f00d9.jpg",
    "Veg Cutlet": "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/06/cutlet-recipe-veg-cutlet.jpg",
    "Aloo Tikki": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto%2Cw_300%2Ch_300%2Cc_fit/FOOD_CATALOG/IMAGES/CMS/2025/7/10/6d06efad-67a1-4531-9af1-e367eb7cbbc2_b85906b4-9d0d-4b8b-a001-d7a200592dec.jpg",
    "Pani Puri": "https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/RX_THUMBNAIL/IMAGES/VENDOR/2025/12/26/9aebbf34-90b8-44e2-9224-8ec634192fbb_1276764.jpg",
  "Vada Pav": "https://commons.wikimedia.org/wiki/Special:FilePath/VaDa_PaV.jpg?width=800",
    "Dabeli": "https://b.zmtcdn.com/data/pictures/chains/2/21606172/ae4a68f6311c81bb0f49f9b8d9d13fc8.png",
    "Hara Bhara Kabab": "https://www.hercircle.in/hcm/EngageImage/1C7134BB-1C2C-43F1-8EDB-41F9117DCA38/D/0957FC99-5B67-4E67-A532-A8359646C297.jpg",
    "Mango Shake": "https://bizknow.in/RoadSideMomosCafe/images/Tempting-Food/Bevereges/Mango-Shake-hake-road-side-momos-cafe-bizknow.in-5.jpg",
    "Banana Shake": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2025/7/7/f524549c-9ee9-4577-b745-540bc111f612_c7674821-fc16-4f8c-a24d-7b87c2279154.jpg",
    "Chocolate Shake": "https://www.bazarontips.com/image_product/00069003.jpg",
    "Cold Coffee": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2025/7/23/1291dac9-e761-4d18-989a-158298914210_4ebb2966-6a7b-498c-af5c-01cbaeca36ef.png_compressed",
   "Masala Tea": "https://b.zmtcdn.com/data/dish_photos/f0f/01c37999c52a14299484f2e52addff0f.jpeg",
    "Sweet Lassi": "https://www.sharmispassions.com/wp-content/uploads/2023/08/sweet-lassi3.jpg",
    "Buttermilk (Chaas)": "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy%2Cf_auto%2Cq_auto/FOOD_CATALOG/IMAGES/CMS/2026/3/20/2420b834-4a6f-4c11-890e-3fe73bd92790_735617ba-f20b-4f52-8b1d-605a9c008275.jpg",
    "Gulab Jamun": "https://www.cadburydessertscorner.com/hubfs/dc-website-2022/articles/soft-gulab-jamun-recipe-for-raksha-bandhan-from-dough-to-syrup-all-you-need-to-know/method.webp",
    "Jalebi": "https://arorasweets.co.in/images/jalebi.webp",
    "Gajar Ka Halwa": "https://images.slurrp.com/prod/recipe_images/transcribe/dessert/Gujrela.webp",
    "Besan Ladoo": "https://easydaysupermarket.com.au/cdn/shop/files/BES1.png?v=1743735754",
    "Kheer": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Dessert_of_India_-_Kheer.jpg/500px-Dessert_of_India_-_Kheer.jpg",
    "Shrikhand": "https://spicecravings.com/wp-content/uploads/2024/03/Shrikhand-LS.jpg",
    "Modak": "https://www.indiaathome.com.au/cdn/shop/articles/Modak_Recipe.png?v=1724388777"
};

// Automatically add image URLs to matching recipes
recipes.forEach(recipe => {
  if (recipeImages[recipe.name]) {
    recipe.image = recipeImages[recipe.name];
  }
});


const recipeDetails = {
    "Medu Vada": {
        image: "images/medu-vada.jpg",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Urad dal - 1 cup", "Green chilli - 1", "Ginger - 1 tsp", "Cumin seeds - 1/2 tsp", "Curry leaves - 6", "Salt and oil as needed"],
            hi: ["उड़द दाल - 1 कप", "हरी मिर्च - 1", "अदरक - 1 छोटा चम्मच", "जीरा - 1/2 छोटा चम्मच", "करी पत्ता - 6", "नमक और तेल आवश्यकतानुसार"],
            mr: ["उडीद डाळ - 1 कप", "हिरवी मिरची - 1", "आले - 1 छोटा चमचा", "जिरे - 1/2 छोटा चमचा", "कढीपत्ता - 6", "मीठ आणि तेल आवश्यकतेनुसार"]
        },
        method: {
            en: ["Soak urad dal for 4-5 hours and drain.", "Grind into a thick batter and mix in spices and herbs.", "Shape the vadas and fry carefully until golden."],
            hi: ["उड़द दाल को 4-5 घंटे भिगोकर पानी निकाल दें।", "गाढ़ा घोल पीसकर मसाले और हरी सामग्री मिलाएं।", "वड़े बनाकर सावधानी से सुनहरा होने तक तलें।"],
            mr: ["उडीद डाळ 4-5 तास भिजवून पाणी काढा.", "घट्ट पीठ वाटून त्यात मसाले आणि हिरवी सामग्री मिसळा.", "वडे तयार करून सोनेरी होईपर्यंत तळा."]
        }
    },

    "Rava Dosa": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Rava - 1 cup", "Rice flour - 1/2 cup", "Maida - 1/4 cup", "Cumin - 1/2 tsp", "Green chilli - 1", "Water and salt as needed"],
            hi: ["सूजी - 1 कप", "चावल का आटा - 1/2 कप", "मैदा - 1/4 कप", "जीरा - 1/2 छोटा चम्मच", "हरी मिर्च - 1", "पानी और नमक आवश्यकतानुसार"],
            mr: ["रवा - 1 कप", "तांदळाचे पीठ - 1/2 कप", "मैदा - 1/4 कप", "जिरे - 1/2 छोटा चमचा", "हिरवी मिरची - 1", "पाणी आणि मीठ आवश्यकतेनुसार"]
        },
        method: {
            en: ["Mix the flours, cumin, chilli, salt and water into a thin batter.", "Rest for 15 minutes and stir again.", "Pour onto a hot greased pan and cook until crisp."],
            hi: ["सभी आटे, जीरा, मिर्च, नमक और पानी मिलाकर पतला घोल बनाएं।", "15 मिनट रखें और फिर मिलाएं।", "गर्म तवे पर घोल डालकर कुरकुरा होने तक पकाएं।"],
            mr: ["सर्व पीठ, जिरे, मिरची, मीठ आणि पाणी एकत्र करून पातळ पीठ तयार करा.", "15 मिनिटे ठेवून पुन्हा ढवळा.", "गरम तव्यावर पीठ पसरवून कुरकुरीत होईपर्यंत शिजवा."]
        }
    },

    "Vegetable Uttapam": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Dosa batter - 2 cups", "Onion - 1", "Tomato - 1", "Capsicum - 1/2", "Coriander - 2 tbsp", "Oil as needed"],
            hi: ["डोसा घोल - 2 कप", "प्याज - 1", "टमाटर - 1", "शिमला मिर्च - 1/2", "हरा धनिया - 2 बड़े चम्मच", "तेल आवश्यकतानुसार"],
            mr: ["डोश्याचे पीठ - 2 कप", "कांदा - 1", "टोमॅटो - 1", "ढोबळी मिरची - 1/2", "कोथिंबीर - 2 मोठे चमचे", "तेल आवश्यकतेनुसार"]
        },
        method: {
            en: ["Chop all vegetables finely.", "Spread a thick circle of batter on a greased pan and add vegetables.", "Cook both sides until golden and cooked through."],
            hi: ["सभी सब्जियों को बारीक काटें।", "चिकने तवे पर गाढ़ा घोल फैलाकर सब्जियां डालें।", "दोनों तरफ सुनहरा और अच्छी तरह पकने तक पकाएं।"],
            mr: ["सर्व भाज्या बारीक चिरा.", "तेल लावलेल्या तव्यावर जाडसर पीठ पसरवून भाज्या घाला.", "दोन्ही बाजूंनी सोनेरी होईपर्यंत शिजवा."]
        }
    },

    "Sabudana Khichdi": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Sabudana - 1 cup", "Peanuts - 1/2 cup", "Potato - 1", "Green chilli - 2", "Cumin - 1/2 tsp", "Ghee - 1 tbsp", "Salt as needed"],
            hi: ["साबूदाना - 1 कप", "मूंगफली - 1/2 कप", "आलू - 1", "हरी मिर्च - 2", "जीरा - 1/2 छोटा चम्मच", "घी - 1 बड़ा चम्मच", "नमक आवश्यकतानुसार"],
            mr: ["साबुदाणा - 1 कप", "शेंगदाणे - 1/2 कप", "बटाटा - 1", "हिरव्या मिरच्या - 2", "जिरे - 1/2 छोटा चमचा", "तूप - 1 मोठा चमचा", "मीठ आवश्यकतेनुसार"]
        },
        method: {
            en: ["Rinse and soak sabudana until soft, then drain well.", "Roast and crush peanuts. Heat ghee, add cumin, chilli and potato.", "Add sabudana, peanuts and salt; cook until the pearls turn translucent."],
            hi: ["साबूदाना धोकर नरम होने तक भिगोएं और पानी निकालें।", "मूंगफली भूनकर दरदरी पीसें। घी में जीरा, मिर्च और आलू पकाएं।", "साबूदाना, मूंगफली और नमक डालकर दाने पारदर्शी होने तक पकाएं।"],
            mr: ["साबुदाणा धुऊन मऊ होईपर्यंत भिजवा आणि पाणी काढा.", "शेंगदाणे भाजून जाडसर कुटा. तुपात जिरे, मिरची आणि बटाटा शिजवा.", "साबुदाणा, शेंगदाणे आणि मीठ घालून दाणे पारदर्शक होईपर्यंत शिजवा."]
        }
    },

    "Thalipeeth": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Bhajani flour - 1 cup", "Onion - 1", "Green chilli - 1", "Coriander - 2 tbsp", "Turmeric - 1/4 tsp", "Salt and oil as needed"],
            hi: ["भाजनी आटा - 1 कप", "प्याज - 1", "हरी मिर्च - 1", "हरा धनिया - 2 बड़े चम्मच", "हल्दी - 1/4 छोटा चम्मच", "नमक और तेल आवश्यकतानुसार"],
            mr: ["भाजणी पीठ - 1 कप", "कांदा - 1", "हिरवी मिरची - 1", "कोथिंबीर - 2 मोठे चमचे", "हळद - 1/4 छोटा चमचा", "मीठ आणि तेल आवश्यकतेनुसार"]
        },
        method: {
            en: ["Mix flour, chopped onion, chilli, coriander and spices with water.", "Pat the dough into a flat round on a greased sheet.", "Cook on a hot pan with a little oil on both sides."],
            hi: ["आटे में प्याज, मिर्च, धनिया, मसाले और पानी मिलाएं।", "चिकनी सतह पर हाथ से गोल और चपटा आकार दें।", "थोड़े तेल के साथ तवे पर दोनों तरफ पकाएं।"],
            mr: ["पीठात कांदा, मिरची, कोथिंबीर, मसाले आणि पाणी मिसळा.", "तेल लावलेल्या पृष्ठभागावर हाताने थापून गोल आकार द्या.", "थोडे तेल घालून तव्यावर दोन्ही बाजूंनी शिजवा."]
        }
    },

    "Ghavan": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Rice flour - 1 cup", "Water - about 1 1/2 cups", "Salt - 1/2 tsp", "Oil as needed"],
            hi: ["चावल का आटा - 1 कप", "पानी - लगभग 1 1/2 कप", "नमक - 1/2 छोटा चम्मच", "तेल आवश्यकतानुसार"],
            mr: ["तांदळाचे पीठ - 1 कप", "पाणी - साधारण 1 1/2 कप", "मीठ - 1/2 छोटा चमचा", "तेल आवश्यकतेनुसार"]
        },
        method: {
            en: ["Mix rice flour, water and salt into a thin smooth batter.", "Pour a ladleful onto a hot greased pan.", "Cook until set and lightly browned; fold and serve."],
            hi: ["चावल के आटे, पानी और नमक का पतला घोल बनाएं।", "गर्म चिकने तवे पर एक कलछी घोल डालें।", "घोल पकने और हल्का रंग आने पर मोड़कर परोसें।"],
            mr: ["तांदळाचे पीठ, पाणी आणि मीठ एकत्र करून पातळ पीठ तयार करा.", "गरम तेल लावलेल्या तव्यावर एक पळी पीठ घाला.", "पीठ शिजल्यावर आणि हलके सोनेरी झाल्यावर घडी करून वाढा."]
        }
    },

    "Misal Pav": {
        image: "",
        preparationTime: "20 minutes",
        cookingTime: "30 minutes",
        ingredients: {
            en: ["Sprouted moth beans - 1 cup", "Onion - 2", "Tomato - 1", "Ginger-garlic paste - 1 tbsp", "Misal masala - 2 tbsp", "Oil - 2 tbsp", "Pav - 4"],
            hi: ["अंकुरित मटकी - 1 कप", "प्याज - 2", "टमाटर - 1", "अदरक-लहसुन पेस्ट - 1 बड़ा चम्मच", "मिसल मसाला - 2 बड़े चम्मच", "तेल - 2 बड़े चम्मच", "पाव - 4"],
            mr: ["मोड आलेली मटकी - 1 कप", "कांदे - 2", "टोमॅटो - 1", "आले-लसूण पेस्ट - 1 मोठा चमचा", "मिसळ मसाला - 2 मोठे चमचे", "तेल - 2 मोठे चमचे", "पाव - 4"]
        },
        method: {
            en: ["Cook sprouted moth beans until tender.", "Prepare a spiced onion-tomato gravy and add the cooked beans.", "Simmer, adjust seasoning and serve with pav and toppings."],
            hi: ["अंकुरित मटकी को नरम होने तक पकाएं।", "प्याज-टमाटर और मसालों की ग्रेवी बनाकर मटकी मिलाएं।", "कुछ देर पकाएं और पाव व पसंदीदा टॉपिंग के साथ परोसें।"],
            mr: ["मोड आलेली मटकी मऊ होईपर्यंत शिजवा.", "कांदा, टोमॅटो आणि मसाल्यांचा रस्सा तयार करून त्यात मटकी घाला.", "थोडा वेळ उकळून पाव आणि आवडीच्या सजावटीसोबत वाढा."]
        }
    },

    "Dhokla": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Besan - 1 cup", "Curd - 1/4 cup", "Water - 1/2 cup", "Eno fruit salt - 1 tsp", "Sugar - 1 tsp", "Salt - 1/2 tsp"],
            hi: ["बेसन - 1 कप", "दही - 1/4 कप", "पानी - 1/2 कप", "ईनो - 1 छोटा चम्मच", "चीनी - 1 छोटा चम्मच", "नमक - 1/2 छोटा चम्मच"],
            mr: ["बेसन - 1 कप", "दही - 1/4 कप", "पाणी - 1/2 कप", "इनो - 1 छोटा चमचा", "साखर - 1 छोटा चमचा", "मीठ - 1/2 छोटा चमचा"]
        },
        method: {
            en: ["Mix besan, curd, water, sugar and salt into a smooth batter.", "Stir in Eno just before steaming and pour into a greased tin.", "Steam until cooked through, cool slightly and cut into pieces."],
            hi: ["बेसन, दही, पानी, चीनी और नमक मिलाकर घोल बनाएं।", "भाप में पकाने से ठीक पहले ईनो मिलाकर चिकने बर्तन में डालें।", "अच्छी तरह भाप में पकाएं, थोड़ा ठंडा करें और टुकड़े काटें।"],
            mr: ["बेसन, दही, पाणी, साखर आणि मीठ एकत्र करून पीठ तयार करा.", "वाफवण्यापूर्वी इनो मिसळून तेल लावलेल्या भांड्यात घाला.", "पूर्ण शिजेपर्यंत वाफवा, थोडे थंड करून तुकडे करा."]
        }
    },

    "Khaman": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Besan - 1 cup", "Lemon juice - 1 tbsp", "Sugar - 1 tsp", "Eno - 1 tsp", "Mustard seeds - 1/2 tsp", "Green chilli - 2"],
            hi: ["बेसन - 1 कप", "नींबू रस - 1 बड़ा चम्मच", "चीनी - 1 छोटा चम्मच", "ईनो - 1 छोटा चम्मच", "राई - 1/2 छोटा चम्मच", "हरी मिर्च - 2"],
            mr: ["बेसन - 1 कप", "लिंबाचा रस - 1 मोठा चमचा", "साखर - 1 छोटा चमचा", "इनो - 1 छोटा चमचा", "मोहरी - 1/2 छोटा चमचा", "हिरव्या मिरच्या - 2"]
        },
        method: {
            en: ["Mix besan, water, lemon juice and sugar into a smooth batter.", "Add Eno, transfer to a greased tin and steam until cooked.", "Temper mustard seeds and chillies in oil and pour over the cut khaman."],
            hi: ["बेसन, पानी, नींबू रस और चीनी मिलाकर घोल बनाएं।", "ईनो मिलाकर चिकने बर्तन में डालें और भाप में पकाएं।", "तेल में राई और मिर्च का तड़का लगाकर कटे खमण पर डालें।"],
            mr: ["बेसन, पाणी, लिंबाचा रस आणि साखर एकत्र करून पीठ तयार करा.", "इनो मिसळून तेल लावलेल्या भांड्यात वाफवून घ्या.", "तेलात मोहरी आणि मिरचीची फोडणी करून खमणावर घाला."]
        }
    },

    "Bread Upma": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "10 minutes",
        ingredients: {
            en: ["Bread slices - 6", "Onion - 1", "Tomato - 1", "Mustard seeds - 1/2 tsp", "Turmeric - 1/4 tsp", "Oil - 1 tbsp"],
            hi: ["ब्रेड स्लाइस - 6", "प्याज - 1", "टमाटर - 1", "राई - 1/2 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "तेल - 1 बड़ा चम्मच"],
            mr: ["ब्रेड स्लाइस - 6", "कांदा - 1", "टोमॅटो - 1", "मोहरी - 1/2 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "तेल - 1 मोठा चमचा"]
        },
        method: {
            en: ["Cut bread into small cubes.", "Heat oil, add mustard seeds, onion, tomato and turmeric.", "Add bread pieces and mix gently until heated through."],
            hi: ["ब्रेड को छोटे टुकड़ों में काटें।", "तेल में राई, प्याज, टमाटर और हल्दी पकाएं।", "ब्रेड डालकर हल्के हाथ से मिलाएं और गर्म होने तक पकाएं।"],
            mr: ["ब्रेडचे छोटे तुकडे करा.", "तेलात मोहरी, कांदा, टोमॅटो आणि हळद परतून घ्या.", "ब्रेड घालून हलक्या हाताने मिसळा आणि गरम होईपर्यंत शिजवा."]
        }
    },

    "Vegetable Sandwich": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "10 minutes",
        ingredients: {
            en: ["Bread slices - 4", "Boiled potato - 1", "Cucumber - 1/2", "Tomato - 1", "Butter - 2 tbsp", "Green chutney - 2 tbsp"],
            hi: ["ब्रेड स्लाइस - 4", "उबला आलू - 1", "खीरा - 1/2", "टमाटर - 1", "मक्खन - 2 बड़े चम्मच", "हरी चटनी - 2 बड़े चम्मच"],
            mr: ["ब्रेड स्लाइस - 4", "उकडलेला बटाटा - 1", "काकडी - 1/2", "टोमॅटो - 1", "लोणी - 2 मोठे चमचे", "हिरवी चटणी - 2 मोठे चमचे"]
        },
        method: {
            en: ["Spread butter and chutney on bread slices.", "Arrange sliced potato, cucumber and tomato.", "Cover with another slice and cut into triangles."],
            hi: ["ब्रेड पर मक्खन और हरी चटनी लगाएं।", "आलू, खीरा और टमाटर के स्लाइस रखें।", "दूसरी ब्रेड से ढककर तिकोने टुकड़े काटें।"],
            mr: ["ब्रेडवर लोणी आणि हिरवी चटणी लावा.", "बटाटा, काकडी आणि टोमॅटोचे काप ठेवा.", "दुसऱ्या ब्रेडने झाकून त्रिकोणी तुकडे करा."]
        }
    },

    "Cheese Sandwich": {
        image: "",
        preparationTime: "5 minutes",
        cookingTime: "10 minutes",
        ingredients: {
            en: ["Bread slices - 4", "Grated cheese - 1/2 cup", "Butter - 2 tbsp", "Black pepper - 1/4 tsp", "Tomato - 1/2"],
            hi: ["ब्रेड स्लाइस - 4", "कद्दूकस चीज़ - 1/2 कप", "मक्खन - 2 बड़े चम्मच", "काली मिर्च - 1/4 छोटा चम्मच", "टमाटर - 1/2"],
            mr: ["ब्रेड स्लाइस - 4", "किसलेले चीज - 1/2 कप", "लोणी - 2 मोठे चमचे", "काळी मिरी - 1/4 छोटा चमचा", "टोमॅटो - 1/2"]
        },
        method: {
            en: ["Spread butter on the bread and add grated cheese and pepper.", "Add thin tomato slices if desired and cover with bread.", "Toast on a pan until golden and the cheese melts."],
            hi: ["ब्रेड पर मक्खन लगाकर चीज़ और काली मिर्च डालें।", "चाहें तो टमाटर के पतले स्लाइस डालकर दूसरी ब्रेड रखें।", "तवे पर सुनहरा होने और चीज़ पिघलने तक सेकें।"],
            mr: ["ब्रेडवर लोणी लावून चीज आणि काळी मिरी घाला.", "हवे असल्यास टोमॅटोचे पातळ काप ठेवून दुसरी ब्रेड ठेवा.", "तव्यावर सोनेरी होईपर्यंत आणि चीज वितळेपर्यंत भाजा."]
        }
    },

    "Bread Pizza": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "10 minutes",
        ingredients: {
            en: ["Bread slices - 4", "Pizza sauce - 4 tbsp", "Grated cheese - 1/2 cup", "Capsicum - 1/2", "Onion - 1/2", "Sweet corn - 2 tbsp"],
            hi: ["ब्रेड स्लाइस - 4", "पिज़्ज़ा सॉस - 4 बड़े चम्मच", "कद्दूकस चीज़ - 1/2 कप", "शिमला मिर्च - 1/2", "प्याज - 1/2", "स्वीट कॉर्न - 2 बड़े चम्मच"],
            mr: ["ब्रेड स्लाइस - 4", "पिझ्झा सॉस - 4 मोठे चमचे", "किसलेले चीज - 1/2 कप", "ढोबळी मिरची - 1/2", "कांदा - 1/2", "स्वीट कॉर्न - 2 मोठे चमचे"]
        },
        method: {
            en: ["Spread pizza sauce over each bread slice.", "Add chopped vegetables and grated cheese.", "Cook covered on a pan over low heat until cheese melts."],
            hi: ["हर ब्रेड स्लाइस पर पिज़्ज़ा सॉस लगाएं।", "कटी सब्जियां और कद्दूकस चीज़ डालें।", "ढककर धीमी आंच पर चीज़ पिघलने तक पकाएं।"],
            mr: ["प्रत्येक ब्रेड स्लाइसवर पिझ्झा सॉस लावा.", "चिरलेल्या भाज्या आणि किसलेले चीज घाला.", "झाकण ठेवून मंद आचेवर चीज वितळेपर्यंत शिजवा."]
        }
    },

    "Paneer Roll": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Paneer - 200 g", "Chapatis - 4", "Onion - 1", "Capsicum - 1/2", "Curd - 2 tbsp", "Roll masala - 1 tsp"],
            hi: ["पनीर - 200 ग्राम", "चपाती - 4", "प्याज - 1", "शिमला मिर्च - 1/2", "दही - 2 बड़े चम्मच", "रोल मसाला - 1 छोटा चम्मच"],
            mr: ["पनीर - 200 ग्रॅम", "पोळ्या - 4", "कांदा - 1", "ढोबळी मिरची - 1/2", "दही - 2 मोठे चमचे", "रोल मसाला - 1 छोटा चमचा"]
        },
        method: {
            en: ["Cut paneer and vegetables into strips.", "Cook them with curd and spices in a pan.", "Fill warm chapatis with the mixture and roll tightly."],
            hi: ["पनीर और सब्जियों को लंबा काटें।", "इन्हें दही और मसालों के साथ पैन में पकाएं।", "गर्म चपाती में मिश्रण भरकर रोल बनाएं।"],
            mr: ["पनीर आणि भाज्यांचे लांब तुकडे करा.", "दही आणि मसाल्यांसोबत पॅनमध्ये शिजवा.", "गरम पोळीत मिश्रण भरून घट्ट रोल करा."]
        }
    },

    "Vegetable Maggi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "10 minutes",
        ingredients: {
            en: ["Instant noodles - 2 packs", "Carrot - 1/2", "Capsicum - 1/2", "Peas - 1/4 cup", "Onion - 1/2", "Seasoning - as supplied"],
            hi: ["इंस्टेंट नूडल्स - 2 पैकेट", "गाजर - 1/2", "शिमला मिर्च - 1/2", "मटर - 1/4 कप", "प्याज - 1/2", "मसाला - पैकेट के अनुसार"],
            mr: ["इन्स्टंट नूडल्स - 2 पाकिटे", "गाजर - 1/2", "ढोबळी मिरची - 1/2", "मटार - 1/4 कप", "कांदा - 1/2", "मसाला - पाकिटाप्रमाणे"]
        },
        method: {
            en: ["Chop vegetables finely.", "Cook vegetables briefly in a pan with water.", "Add noodles and seasoning; cook according to the packet directions."],
            hi: ["सब्जियों को बारीक काटें।", "पैन में पानी के साथ सब्जियों को थोड़ी देर पकाएं।", "नूडल्स और मसाला डालकर पैकेट के निर्देशों के अनुसार पकाएं।"],
            mr: ["भाज्या बारीक चिरा.", "पॅनमध्ये पाणी घालून भाज्या थोड्या शिजवा.", "नूडल्स आणि मसाला घालून पाकिटावरील सूचनेनुसार शिजवा."]
        }
    },

    "Vegetable Dalia": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Broken wheat - 1/2 cup", "Carrot - 1/2", "Peas - 1/4 cup", "Onion - 1", "Cumin - 1/2 tsp", "Water - 2 cups"],
            hi: ["दलिया - 1/2 कप", "गाजर - 1/2", "मटर - 1/4 कप", "प्याज - 1", "जीरा - 1/2 छोटा चम्मच", "पानी - 2 कप"],
            mr: ["गव्हाचा दलिया - 1/2 कप", "गाजर - 1/2", "मटार - 1/4 कप", "कांदा - 1", "जिरे - 1/2 छोटा चमचा", "पाणी - 2 कप"]
        },
        method: {
            en: ["Rinse broken wheat and chop the vegetables.", "Heat oil, add cumin and onion, then add vegetables and dalia.", "Add water and cook covered until the dalia is soft."],
            hi: ["दलिया धोकर सब्जियां काटें।", "तेल में जीरा और प्याज पकाएं, फिर सब्जियां और दलिया डालें।", "पानी डालकर ढकें और दलिया नरम होने तक पकाएं।"],
            mr: ["दलिया धुऊन भाज्या चिरा.", "तेलात जिरे आणि कांदा परतून भाज्या व दलिया घाला.", "पाणी घालून झाकण ठेवून दलिया मऊ होईपर्यंत शिजवा."]
        }
    },

    "Oats": {
        image: "",
        preparationTime: "5 minutes",
        cookingTime: "10 minutes",
        ingredients: {
            en: ["Rolled oats - 1 cup", "Milk or water - 2 cups", "Salt or sugar - as preferred", "Fruit or nuts - optional"],
            hi: ["ओट्स - 1 कप", "दूध या पानी - 2 कप", "नमक या चीनी - पसंद के अनुसार", "फल या मेवे - वैकल्पिक"],
            mr: ["ओट्स - 1 कप", "दूध किंवा पाणी - 2 कप", "मीठ किंवा साखर - आवडीनुसार", "फळे किंवा सुकामेवा - ऐच्छिक"]
        },
        method: {
            en: ["Bring milk or water to a gentle simmer.", "Add oats and stir until soft and creamy.", "Season as preferred and add fruit or nuts if desired."],
            hi: ["दूध या पानी को हल्का गर्म करें।", "ओट्स डालकर नरम और गाढ़ा होने तक चलाएं।", "पसंद के अनुसार नमक या चीनी डालें और फल या मेवे मिलाएं।"],
            mr: ["दूध किंवा पाणी हलके गरम करा.", "ओट्स घालून मऊ आणि घट्ट होईपर्यंत ढवळा.", "आवडीनुसार मीठ किंवा साखर घालून फळे किंवा सुकामेवा मिसळा."]
        }
    },

    "Sprouts Chaat": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "5 minutes",
        ingredients: {
            en: ["Mixed sprouts - 1 cup", "Onion - 1/2", "Tomato - 1/2", "Lemon juice - 1 tbsp", "Chaat masala - 1/2 tsp", "Coriander - 2 tbsp"],
            hi: ["अंकुरित मिश्र दालें - 1 कप", "प्याज - 1/2", "टमाटर - 1/2", "नींबू रस - 1 बड़ा चम्मच", "चाट मसाला - 1/2 छोटा चम्मच", "हरा धनिया - 2 बड़े चम्मच"],
            mr: ["मिश्रित मोड आलेली कडधान्ये - 1 कप", "कांदा - 1/2", "टोमॅटो - 1/2", "लिंबाचा रस - 1 मोठा चमचा", "चाट मसाला - 1/2 छोटा चमचा", "कोथिंबीर - 2 मोठे चमचे"]
        },
        method: {
            en: ["Steam or boil sprouts until just tender.", "Mix with chopped onion, tomato and coriander.", "Add lemon juice and chaat masala; toss and serve."],
            hi: ["अंकुरित दालों को हल्का नरम होने तक भाप में पकाएं या उबालें।", "प्याज, टमाटर और धनिया मिलाएं।", "नींबू रस और चाट मसाला डालकर मिलाएं और परोसें।"],
            mr: ["मोड आलेली कडधान्ये थोडी मऊ होईपर्यंत वाफवून किंवा उकळून घ्या.", "कांदा, टोमॅटो आणि कोथिंबीर मिसळा.", "लिंबाचा रस आणि चाट मसाला घालून मिसळा व वाढा."]
        }
    },

    "Sabudana Vada": {
        image: "",
        preparationTime: "20 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Sabudana - 1 cup", "Boiled potato - 2", "Roasted peanuts - 1/2 cup", "Green chilli - 2", "Cumin - 1/2 tsp", "Salt and oil as needed"],
            hi: ["साबूदाना - 1 कप", "उबले आलू - 2", "भुनी मूंगफली - 1/2 कप", "हरी मिर्च - 2", "जीरा - 1/2 छोटा चम्मच", "नमक और तेल आवश्यकतानुसार"],
            mr: ["साबुदाणा - 1 कप", "उकडलेले बटाटे - 2", "भाजलेले शेंगदाणे - 1/2 कप", "हिरव्या मिरच्या - 2", "जिरे - 1/2 छोटा चमचा", "मीठ आणि तेल आवश्यकतेनुसार"]
        },
        method: {
            en: ["Soak sabudana until soft and drain completely.", "Mash potatoes and mix with crushed peanuts, chilli, cumin and salt.", "Shape into patties and fry carefully until golden and cooked."],
            hi: ["साबूदाना नरम होने तक भिगोकर पानी निकालें।", "आलू मैश करके मूंगफली, मिर्च, जीरा और नमक मिलाएं।", "वड़े बनाकर सावधानी से सुनहरा और अच्छी तरह पकने तक तलें।"],
            mr: ["साबुदाणा मऊ होईपर्यंत भिजवून पाणी पूर्ण काढा.", "बटाटे कुस्करून शेंगदाणे, मिरची, जिरे आणि मीठ मिसळा.", "वडे तयार करून सोनेरी आणि पूर्ण शिजेपर्यंत तळा."]
        }
    },

    "Appe (Paniyaram)": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Idli or dosa batter - 2 cups", "Onion - 1/2", "Green chilli - 1", "Coriander - 2 tbsp", "Oil - 2 tbsp"],
            hi: ["इडली या डोसा घोल - 2 कप", "प्याज - 1/2", "हरी मिर्च - 1", "हरा धनिया - 2 बड़े चम्मच", "तेल - 2 बड़े चम्मच"],
            mr: ["इडली किंवा डोश्याचे पीठ - 2 कप", "कांदा - 1/2", "हिरवी मिरची - 1", "कोथिंबीर - 2 मोठे चमचे", "तेल - 2 मोठे चमचे"]
        },
        method: {
            en: ["Mix chopped onion, chilli and coriander into the batter.", "Grease an appe pan and pour batter into each cavity.", "Cook, turn each appe and cook the other side until golden."],
            hi: ["घोल में कटा प्याज, मिर्च और धनिया मिलाएं।", "अप्पे पैन में तेल लगाकर हर खाने में घोल डालें।", "अप्पे पलटकर दूसरी तरफ भी सुनहरा होने तक पकाएं।"],
            mr: ["पिठात चिरलेला कांदा, मिरची आणि कोथिंबीर मिसळा.", "अप्पे पात्राला तेल लावून प्रत्येक खाचेत पीठ घाला.", "अप्पे उलटून दुसरी बाजूही सोनेरी होईपर्यंत शिजवा."]
        }
    },

    "Methi Thepla": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Whole wheat flour - 1 cup", "Fresh methi leaves - 1 cup", "Curd - 2 tbsp", "Turmeric - 1/4 tsp", "Red chilli powder - 1/2 tsp", "Oil - 2 tbsp"],
            hi: ["गेहूं का आटा - 1 कप", "ताजी मेथी - 1 कप", "दही - 2 बड़े चम्मच", "हल्दी - 1/4 छोटा चम्मच", "लाल मिर्च पाउडर - 1/2 छोटा चम्मच", "तेल - 2 बड़े चम्मच"],
            mr: ["गव्हाचे पीठ - 1 कप", "ताजी मेथी - 1 कप", "दही - 2 मोठे चमचे", "हळद - 1/4 छोटा चमचा", "लाल तिखट - 1/2 छोटा चमचा", "तेल - 2 मोठे चमचे"]
        },
        method: {
            en: ["Wash and finely chop methi leaves.", "Mix flour, methi, curd, spices and enough water to make a soft dough.", "Roll into thin discs and cook on a hot pan with a little oil."],
            hi: ["मेथी धोकर बारीक काटें।", "आटे में मेथी, दही, मसाले और पानी मिलाकर नरम आटा गूंथें।", "पतली रोटियां बेलकर थोड़े तेल के साथ तवे पर पकाएं।"],
            mr: ["मेथी धुऊन बारीक चिरा.", "पिठात मेथी, दही, मसाले आणि पाणी घालून मऊ पीठ मळा.", "पातळ पोळ्या लाटून थोडे तेल लावून तव्यावर शिजवा."]
        }
    },

    "Corn Chaat": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "5 minutes",
        ingredients: {
            en: ["Sweet corn kernels - 1 cup", "Onion - 1/2", "Tomato - 1/2", "Lemon juice - 1 tbsp", "Chaat masala - 1/2 tsp", "Coriander - 2 tbsp"],
            hi: ["स्वीट कॉर्न - 1 कप", "प्याज - 1/2", "टमाटर - 1/2", "नींबू रस - 1 बड़ा चम्मच", "चाट मसाला - 1/2 छोटा चम्मच", "हरा धनिया - 2 बड़े चम्मच"],
            mr: ["स्वीट कॉर्न - 1 कप", "कांदा - 1/2", "टोमॅटो - 1/2", "लिंबाचा रस - 1 मोठा चमचा", "चाट मसाला - 1/2 छोटा चमचा", "कोथिंबीर - 2 मोठे चमचे"]
        },
        method: {
            en: ["Boil or steam corn until tender.", "Mix with chopped onion, tomato and coriander.", "Add lemon juice and chaat masala, toss and serve."],
            hi: ["कॉर्न को नरम होने तक उबालें या भाप में पकाएं।", "प्याज, टमाटर और धनिया मिलाएं।", "नींबू रस और चाट मसाला डालकर मिलाएं और परोसें।"],
            mr: ["कॉर्न मऊ होईपर्यंत उकळून किंवा वाफवून घ्या.", "कांदा, टोमॅटो आणि कोथिंबीर मिसळा.", "लिंबाचा रस आणि चाट मसाला घालून मिसळा व वाढा."]
        }
    },

    "Dal Rice": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Toor dal - 1/2 cup", "Rice - 1 cup", "Turmeric - 1/4 tsp", "Cumin - 1/2 tsp", "Ghee - 1 tbsp", "Salt as needed"],
            hi: ["तूर दाल - 1/2 कप", "चावल - 1 कप", "हल्दी - 1/4 छोटा चम्मच", "जीरा - 1/2 छोटा चम्मच", "घी - 1 बड़ा चम्मच", "नमक आवश्यकतानुसार"],
            mr: ["तूर डाळ - 1/2 कप", "तांदूळ - 1 कप", "हळद - 1/4 छोटा चमचा", "जिरे - 1/2 छोटा चमचा", "तूप - 1 मोठा चमचा", "मीठ आवश्यकतेनुसार"]
        },
        method: {
            en: ["Wash rice and dal separately.", "Cook rice and dal with water until soft.", "Prepare a cumin and turmeric tempering, mix into dal and serve with rice."],
            hi: ["चावल और दाल को अलग-अलग धो लें।", "दोनों को पानी में नरम होने तक पकाएं।", "जीरा और हल्दी का तड़का दाल में डालें और चावल के साथ परोसें।"],
            mr: ["तांदूळ आणि डाळ वेगवेगळी धुवा.", "दोन्ही पाण्यात मऊ होईपर्यंत शिजवा.", "जिरे आणि हळदीची फोडणी डाळीत घालून भातासोबत वाढा."]
        }
    },

    "Rajma Chawal": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "40 minutes",
        ingredients: {
            en: ["Rajma - 1 cup", "Rice - 1 cup", "Onion - 1", "Tomato - 2", "Ginger-garlic paste - 1 tbsp", "Rajma masala - 1 tsp"],
            hi: ["राजमा - 1 कप", "चावल - 1 कप", "प्याज - 1", "टमाटर - 2", "अदरक-लहसुन पेस्ट - 1 बड़ा चम्मच", "राजमा मसाला - 1 छोटा चम्मच"],
            mr: ["राजमा - 1 कप", "तांदूळ - 1 कप", "कांदा - 1", "टोमॅटो - 2", "आले-लसूण पेस्ट - 1 मोठा चमचा", "राजमा मसाला - 1 छोटा चमचा"]
        },
        method: {
            en: ["Soak rajma overnight and pressure-cook until soft.", "Cook onion, tomato, ginger-garlic paste and spices into a gravy.", "Add rajma and simmer. Serve with cooked rice."],
            hi: ["राजमा रातभर भिगोकर नरम होने तक पकाएं।", "प्याज, टमाटर, अदरक-लहसुन और मसालों की ग्रेवी बनाएं।", "राजमा डालकर पकाएं और चावल के साथ परोसें।"],
            mr: ["राजमा रात्रभर भिजवून मऊ होईपर्यंत शिजवा.", "कांदा, टोमॅटो, आले-लसूण आणि मसाल्यांचा रस्सा तयार करा.", "राजमा घालून उकळा आणि भातासोबत वाढा."]
        }
    },

    "Chole Chawal": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "40 minutes",
        ingredients: {
            en: ["Chickpeas - 1 cup", "Rice - 1 cup", "Onion - 1", "Tomato - 2", "Chole masala - 2 tsp", "Ginger-garlic paste - 1 tsp"],
            hi: ["काबुली चना - 1 कप", "चावल - 1 कप", "प्याज - 1", "टमाटर - 2", "छोले मसाला - 2 छोटे चम्मच", "अदरक-लहसुन पेस्ट - 1 छोटा चम्मच"],
            mr: ["काबुली चणे - 1 कप", "तांदूळ - 1 कप", "कांदा - 1", "टोमॅटो - 2", "छोले मसाला - 2 छोटे चमचे", "आले-लसूण पेस्ट - 1 छोटा चमचा"]
        },
        method: {
            en: ["Soak chickpeas overnight and pressure-cook until tender.", "Prepare onion-tomato gravy with ginger-garlic paste and chole masala.", "Add chickpeas, simmer and serve with rice."],
            hi: ["छोले रातभर भिगोकर नरम होने तक पकाएं।", "प्याज, टमाटर, अदरक-लहसुन और छोले मसाले की ग्रेवी बनाएं।", "छोले डालकर पकाएं और चावल के साथ परोसें।"],
            mr: ["चणे रात्रभर भिजवून मऊ होईपर्यंत शिजवा.", "कांदा, टोमॅटो, आले-लसूण आणि छोले मसाल्याचा रस्सा तयार करा.", "चणे घालून शिजवा आणि भातासोबत वाढा."]
        }
    },

    "Vegetable Pulao": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Basmati rice - 1 cup", "Mixed vegetables - 1 cup", "Onion - 1", "Ginger-garlic paste - 1 tsp", "Whole spices - 1 tsp", "Oil or ghee - 1 tbsp"],
            hi: ["बासमती चावल - 1 कप", "मिक्स सब्जियां - 1 कप", "प्याज - 1", "अदरक-लहसुन पेस्ट - 1 छोटा चम्मच", "खड़े मसाले - 1 छोटा चम्मच", "तेल या घी - 1 बड़ा चम्मच"],
            mr: ["बासमती तांदूळ - 1 कप", "मिश्र भाज्या - 1 कप", "कांदा - 1", "आले-लसूण पेस्ट - 1 छोटा चमचा", "खडे मसाले - 1 छोटा चमचा", "तेल किंवा तूप - 1 मोठा चमचा"]
        },
        method: {
            en: ["Wash and soak rice for 15 minutes.", "Heat oil, add whole spices, onion and vegetables.", "Add rice and water, cover and cook until rice is tender."],
            hi: ["चावल धोकर 15 मिनट भिगोएं।", "तेल में खड़े मसाले, प्याज और सब्जियां पकाएं।", "चावल और पानी डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["तांदूळ धुऊन 15 मिनिटे भिजवा.", "तेलात खडे मसाले, कांदा आणि भाज्या परतून घ्या.", "तांदूळ आणि पाणी घालून झाकण ठेवून शिजवा."]
        }
    },

    "Roti Sabzi": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Wheat flour - 1 cup", "Mixed vegetables - 2 cups", "Onion - 1", "Tomato - 1", "Turmeric - 1/4 tsp", "Oil and salt as needed"],
            hi: ["गेहूं का आटा - 1 कप", "मिक्स सब्जियां - 2 कप", "प्याज - 1", "टमाटर - 1", "हल्दी - 1/4 छोटा चम्मच", "तेल और नमक आवश्यकतानुसार"],
            mr: ["गव्हाचे पीठ - 1 कप", "मिश्र भाज्या - 2 कप", "कांदा - 1", "टोमॅटो - 1", "हळद - 1/4 छोटा चमचा", "तेल आणि मीठ आवश्यकतेनुसार"]
        },
        method: {
            en: ["Knead wheat flour with water into a soft dough and roll rotis.", "Cook rotis on a hot pan.", "Prepare a vegetable sabzi with onion, tomato and spices; serve with rotis."],
            hi: ["गेहूं के आटे में पानी डालकर नरम आटा गूंथें और रोटियां बेलें।", "गर्म तवे पर रोटियां पकाएं।", "प्याज, टमाटर और मसालों से सब्जी बनाकर रोटी के साथ परोसें।"],
            mr: ["गव्हाच्या पिठात पाणी घालून मऊ पीठ मळा आणि पोळ्या लाटा.", "गरम तव्यावर पोळ्या शिजवा.", "कांदा, टोमॅटो आणि मसाल्यांची भाजी करून पोळ्यांसोबत वाढा."]
        }
    },

    "Paneer Butter Masala": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Paneer - 200 g", "Tomatoes - 3", "Onion - 1", "Butter - 2 tbsp", "Cream - 2 tbsp", "Paneer masala - 1 tsp"],
            hi: ["पनीर - 200 ग्राम", "टमाटर - 3", "प्याज - 1", "मक्खन - 2 बड़े चम्मच", "क्रीम - 2 बड़े चम्मच", "पनीर मसाला - 1 छोटा चम्मच"],
            mr: ["पनीर - 200 ग्रॅम", "टोमॅटो - 3", "कांदा - 1", "लोणी - 2 मोठे चमचे", "क्रीम - 2 मोठे चमचे", "पनीर मसाला - 1 छोटा चमचा"]
        },
        method: {
            en: ["Cook onion and tomatoes, cool and blend into a smooth paste.", "Heat butter, add the paste and spices and cook.", "Add paneer and cream; simmer gently and serve."],
            hi: ["प्याज और टमाटर पकाकर ठंडा करें और पीस लें।", "मक्खन में पेस्ट और मसाले डालकर पकाएं।", "पनीर और क्रीम डालकर धीमी आंच पर पकाएं और परोसें।"],
            mr: ["कांदा आणि टोमॅटो शिजवून थंड करा आणि वाटून घ्या.", "लोण्यात पेस्ट आणि मसाले घालून शिजवा.", "पनीर आणि क्रीम घालून मंद आचेवर शिजवा व वाढा."]
        }
    },

    "Aloo Gobi": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Potatoes - 2", "Cauliflower - 2 cups", "Onion - 1", "Tomato - 1", "Turmeric - 1/4 tsp", "Coriander powder - 1 tsp"],
            hi: ["आलू - 2", "फूलगोभी - 2 कप", "प्याज - 1", "टमाटर - 1", "हल्दी - 1/4 छोटा चम्मच", "धनिया पाउडर - 1 छोटा चम्मच"],
            mr: ["बटाटे - 2", "फुलकोबी - 2 कप", "कांदा - 1", "टोमॅटो - 1", "हळद - 1/4 छोटा चमचा", "धणेपूड - 1 छोटा चमचा"]
        },
        method: {
            en: ["Cut potatoes and cauliflower into small pieces.", "Heat oil and cook onion, tomato and spices.", "Add vegetables, cover and cook until tender, stirring occasionally."],
            hi: ["आलू और फूलगोभी को छोटे टुकड़ों में काटें।", "तेल में प्याज, टमाटर और मसाले पकाएं।", "सब्जियां डालकर ढकें और नरम होने तक बीच-बीच में चलाते हुए पकाएं।"],
            mr: ["बटाटे आणि फुलकोबीचे छोटे तुकडे करा.", "तेलात कांदा, टोमॅटो आणि मसाले परतून घ्या.", "भाज्या घालून झाकण ठेवून मऊ होईपर्यंत शिजवा."]
        }
    },

    "Baingan Bharta": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Large brinjal - 1", "Onion - 1", "Tomato - 2", "Garlic - 4 cloves", "Green chilli - 1", "Oil - 1 tbsp"],
            hi: ["बड़ा बैंगन - 1", "प्याज - 1", "टमाटर - 2", "लहसुन - 4 कलियां", "हरी मिर्च - 1", "तेल - 1 बड़ा चम्मच"],
            mr: ["मोठे वांगे - 1", "कांदा - 1", "टोमॅटो - 2", "लसूण - 4 पाकळ्या", "हिरवी मिरची - 1", "तेल - 1 मोठा चमचा"]
        },
        method: {
            en: ["Roast the brinjal until soft, cool and peel it.", "Mash the brinjal. Cook onion, garlic, chilli and tomato in oil.", "Add mashed brinjal and cook together for a few minutes."],
            hi: ["बैंगन को नरम होने तक भूनें, ठंडा करके छिलका उतारें।", "बैंगन मैश करें। तेल में प्याज, लहसुन, मिर्च और टमाटर पकाएं।", "मैश किया बैंगन डालकर कुछ मिनट पकाएं।"],
            mr: ["वांगे मऊ होईपर्यंत भाजून थंड करा आणि साल काढा.", "वांगे कुस्करा. तेलात कांदा, लसूण, मिरची आणि टोमॅटो शिजवा.", "कुस्करलेले वांगे घालून काही मिनिटे शिजवा."]
        }
    },

    "Kadhi Chawal": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Curd - 1 cup", "Besan - 2 tbsp", "Water - 2 cups", "Turmeric - 1/4 tsp", "Mustard seeds - 1/2 tsp", "Rice - 1 cup"],
            hi: ["दही - 1 कप", "बेसन - 2 बड़े चम्मच", "पानी - 2 कप", "हल्दी - 1/4 छोटा चम्मच", "राई - 1/2 छोटा चम्मच", "चावल - 1 कप"],
            mr: ["दही - 1 कप", "बेसन - 2 मोठे चमचे", "पाणी - 2 कप", "हळद - 1/4 छोटा चमचा", "मोहरी - 1/2 छोटा चमचा", "तांदूळ - 1 कप"]
        },
        method: {
            en: ["Whisk curd, besan, turmeric and water until smooth.", "Cook gently while stirring until the kadhi thickens and is fully cooked.", "Add a mustard tempering and serve with cooked rice."],
            hi: ["दही, बेसन, हल्दी और पानी को अच्छी तरह फेंटें।", "चलाते हुए धीमी आंच पर गाढ़ा और अच्छी तरह पकने तक पकाएं।", "राई का तड़का लगाएं और चावल के साथ परोसें।"],
            mr: ["दही, बेसन, हळद आणि पाणी एकत्र फेटा.", "ढवळत मंद आचेवर घट्ट होईपर्यंत शिजवा.", "मोहरीची फोडणी घालून भातासोबत वाढा."]
        }
    },

    "Masala Khichdi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Rice - 1/2 cup", "Moong dal - 1/2 cup", "Mixed vegetables - 1 cup", "Onion - 1", "Tomato - 1", "Turmeric - 1/4 tsp"],
            hi: ["चावल - 1/2 कप", "मूंग दाल - 1/2 कप", "मिक्स सब्जियां - 1 कप", "प्याज - 1", "टमाटर - 1", "हल्दी - 1/4 छोटा चम्मच"],
            mr: ["तांदूळ - 1/2 कप", "मूग डाळ - 1/2 कप", "मिश्र भाज्या - 1 कप", "कांदा - 1", "टोमॅटो - 1", "हळद - 1/4 छोटा चमचा"]
        },
        method: {
            en: ["Wash rice and dal together.", "Cook onion, tomato, vegetables and spices in a pressure cooker.", "Add rice, dal and water; pressure-cook until soft."],
            hi: ["चावल और दाल को एक साथ धो लें।", "प्रेशर कुकर में प्याज, टमाटर, सब्जियां और मसाले पकाएं।", "चावल, दाल और पानी डालकर नरम होने तक पकाएं।"],
            mr: ["तांदूळ आणि डाळ एकत्र धुवा.", "प्रेशर कुकरमध्ये कांदा, टोमॅटो, भाज्या आणि मसाले परतून घ्या.", "तांदूळ, डाळ आणि पाणी घालून मऊ होईपर्यंत शिजवा."]
        }
    },

    "Pav Bhaji": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Potatoes - 2", "Cauliflower - 1 cup", "Peas - 1/2 cup", "Capsicum - 1", "Tomatoes - 2", "Pav bhaji masala - 2 tsp", "Pav - 4"],
            hi: ["आलू - 2", "फूलगोभी - 1 कप", "मटर - 1/2 कप", "शिमला मिर्च - 1", "टमाटर - 2", "पाव भाजी मसाला - 2 छोटे चम्मच", "पाव - 4"],
            mr: ["बटाटे - 2", "फुलकोबी - 1 कप", "मटार - 1/2 कप", "ढोबळी मिरची - 1", "टोमॅटो - 2", "पावभाजी मसाला - 2 छोटे चमचे", "पाव - 4"]
        },
        method: {
            en: ["Boil potatoes, cauliflower and peas until soft and mash them.", "Cook capsicum and tomatoes with pav bhaji masala.", "Add mashed vegetables, simmer and serve with toasted pav."],
            hi: ["आलू, फूलगोभी और मटर उबालकर मैश करें।", "शिमला मिर्च और टमाटर को पाव भाजी मसाले के साथ पकाएं।", "मैश की सब्जियां मिलाकर पकाएं और सेंके हुए पाव के साथ परोसें।"],
            mr: ["बटाटे, फुलकोबी आणि मटार उकडून कुस्करा.", "ढोबळी मिरची आणि टोमॅटो पावभाजी मसाल्यासोबत शिजवा.", "कुस्करलेल्या भाज्या मिसळून शिजवा आणि भाजलेल्या पावसोबत वाढा."]
        }
    },

    "Veg Biryani": {
        image: "",
        preparationTime: "20 minutes",
        cookingTime: "30 minutes",
        ingredients: {
            en: ["Basmati rice - 1 cup", "Mixed vegetables - 1 1/2 cups", "Onion - 1", "Curd - 1/4 cup", "Biryani masala - 1 tsp", "Mint and coriander - 1/4 cup"],
            hi: ["बासमती चावल - 1 कप", "मिक्स सब्जियां - 1 1/2 कप", "प्याज - 1", "दही - 1/4 कप", "बिरयानी मसाला - 1 छोटा चम्मच", "पुदीना और धनिया - 1/4 कप"],
            mr: ["बासमती तांदूळ - 1 कप", "मिश्र भाज्या - 1 1/2 कप", "कांदा - 1", "दही - 1/4 कप", "बिर्याणी मसाला - 1 छोटा चमचा", "पुदिना आणि कोथिंबीर - 1/4 कप"]
        },
        method: {
            en: ["Wash and soak rice for 20 minutes; cook until partly done.", "Cook vegetables with onion, curd, herbs and biryani masala.", "Layer rice over vegetables, cover and cook on low heat until done."],
            hi: ["चावल धोकर 20 मिनट भिगोएं और आधा पकाएं।", "सब्जियों को प्याज, दही, हरी पत्तियों और बिरयानी मसाले के साथ पकाएं।", "सब्जियों पर चावल की परत रखें, ढककर धीमी आंच पर पकाएं।"],
            mr: ["तांदूळ धुऊन 20 मिनिटे भिजवा आणि अर्धवट शिजवा.", "भाज्या कांदा, दही, पालेभाज्या आणि बिर्याणी मसाल्यासोबत शिजवा.", "भाज्यांवर भाताचा थर देऊन झाकण ठेवून मंद आचेवर शिजवा."]
        }
    },

    "Palak Paneer": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Spinach - 250 g", "Paneer - 200 g", "Onion - 1", "Tomato - 1", "Garlic - 3 cloves", "Cream - 2 tbsp"],
            hi: ["पालक - 250 ग्राम", "पनीर - 200 ग्राम", "प्याज - 1", "टमाटर - 1", "लहसुन - 3 कलियां", "क्रीम - 2 बड़े चम्मच"],
            mr: ["पालक - 250 ग्रॅम", "पनीर - 200 ग्रॅम", "कांदा - 1", "टोमॅटो - 1", "लसूण - 3 पाकळ्या", "क्रीम - 2 मोठे चमचे"]
        },
        method: {
            en: ["Wash spinach, blanch briefly, cool and blend.", "Cook onion, garlic and tomato; add spinach puree and simmer.", "Add paneer and cream; cook gently and serve."],
            hi: ["पालक धोकर थोड़ी देर उबालें, ठंडा करके पीस लें।", "प्याज, लहसुन और टमाटर पकाकर पालक प्यूरी डालें।", "पनीर और क्रीम डालकर हल्का पकाएं और परोसें।"],
            mr: ["पालक धुऊन थोडा वेळ उकळा, थंड करून वाटून घ्या.", "कांदा, लसूण आणि टोमॅटो शिजवून पालकाची पेस्ट घाला.", "पनीर आणि क्रीम घालून मंद आचेवर शिजवा व वाढा."]
        }
    },

    "Bhindi Masala": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Okra - 250 g", "Onion - 1", "Tomato - 1", "Coriander powder - 1 tsp", "Turmeric - 1/4 tsp", "Oil - 2 tbsp"],
            hi: ["भिंडी - 250 ग्राम", "प्याज - 1", "टमाटर - 1", "धनिया पाउडर - 1 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "तेल - 2 बड़े चम्मच"],
            mr: ["भेंडी - 250 ग्रॅम", "कांदा - 1", "टोमॅटो - 1", "धणेपूड - 1 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "तेल - 2 मोठे चमचे"]
        },
        method: {
            en: ["Wash, dry and cut the okra into pieces.", "Shallow-cook okra in oil until lightly tender and set aside.", "Cook onion, tomato and spices, add okra and cook until done."],
            hi: ["भिंडी धोकर अच्छी तरह सुखाएं और काटें।", "तेल में भिंडी को हल्का नरम होने तक पकाकर अलग रखें।", "प्याज, टमाटर और मसाले पकाएं, भिंडी डालकर तैयार होने तक पकाएं।"],
            mr: ["भेंडी धुऊन कोरडी करून तुकडे करा.", "तेलात भेंडी थोडी मऊ होईपर्यंत परतून बाजूला ठेवा.", "कांदा, टोमॅटो आणि मसाले शिजवून भेंडी घाला आणि पूर्ण शिजवा."]
        }
    },

    "Matki Usal": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Sprouted matki - 1 cup", "Onion - 1", "Tomato - 1", "Goda masala - 1 tsp", "Ginger-garlic paste - 1 tsp", "Coriander - 2 tbsp"],
            hi: ["अंकुरित मटकी - 1 कप", "प्याज - 1", "टमाटर - 1", "गोडा मसाला - 1 छोटा चम्मच", "अदरक-लहसुन पेस्ट - 1 छोटा चम्मच", "हरा धनिया - 2 बड़े चम्मच"],
            mr: ["मोड आलेली मटकी - 1 कप", "कांदा - 1", "टोमॅटो - 1", "गोडा मसाला - 1 छोटा चमचा", "आले-लसूण पेस्ट - 1 छोटा चमचा", "कोथिंबीर - 2 मोठे चमचे"]
        },
        method: {
            en: ["Wash sprouted matki and cook until tender.", "Cook onion, tomato, ginger-garlic paste and goda masala.", "Add matki and water; simmer and garnish with coriander."],
            hi: ["अंकुरित मटकी धोकर नरम होने तक पकाएं।", "प्याज, टमाटर, अदरक-लहसुन और गोडा मसाला पकाएं।", "मटकी और पानी डालकर पकाएं और धनिया से सजाएं।"],
            mr: ["मोड आलेली मटकी धुऊन मऊ होईपर्यंत शिजवा.", "कांदा, टोमॅटो, आले-लसूण आणि गोडा मसाला परतून घ्या.", "मटकी आणि पाणी घालून शिजवा व कोथिंबीर घाला."]
        }
    },

    "Varan Bhaat": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Toor dal - 1/2 cup", "Rice - 1 cup", "Turmeric - 1/4 tsp", "Ghee - 1 tbsp", "Salt as needed"],
            hi: ["तूर दाल - 1/2 कप", "चावल - 1 कप", "हल्दी - 1/4 छोटा चम्मच", "घी - 1 बड़ा चम्मच", "नमक आवश्यकतानुसार"],
            mr: ["तूर डाळ - 1/2 कप", "तांदूळ - 1 कप", "हळद - 1/4 छोटा चमचा", "तूप - 1 मोठा चमचा", "मीठ आवश्यकतेनुसार"]
        },
        method: {
            en: ["Wash dal and rice separately.", "Cook dal with turmeric until soft and cook rice separately.", "Mash dal lightly, add salt and serve with rice and ghee."],
            hi: ["दाल और चावल अलग-अलग धो लें।", "दाल को हल्दी के साथ नरम होने तक और चावल को अलग पकाएं।", "दाल को हल्का मैश करें, नमक डालें और चावल व घी के साथ परोसें।"],
            mr: ["डाळ आणि तांदूळ वेगवेगळे धुवा.", "डाळ हळदीसोबत मऊ होईपर्यंत शिजवा आणि भात वेगळा शिजवा.", "डाळ हलकी कुस्करून मीठ घाला आणि भात व तुपासोबत वाढा."]
        }
    },

    "Pithla Bhakri": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Besan - 1/2 cup", "Water - 1 1/2 cups", "Onion - 1", "Garlic - 3 cloves", "Jowar flour - 1 cup", "Green chilli - 1"],
            hi: ["बेसन - 1/2 कप", "पानी - 1 1/2 कप", "प्याज - 1", "लहसुन - 3 कलियां", "ज्वार का आटा - 1 कप", "हरी मिर्च - 1"],
            mr: ["बेसन - 1/2 कप", "पाणी - 1 1/2 कप", "कांदा - 1", "लसूण - 3 पाकळ्या", "ज्वारीचे पीठ - 1 कप", "हिरवी मिरची - 1"]
        },
        method: {
            en: ["Mix besan with water until smooth.", "Cook onion, garlic and chilli in oil, then add the besan mixture and stir until thick.", "Make bhakri from jowar flour and water; cook on a hot pan and serve with pithla."],
            hi: ["बेसन में पानी मिलाकर चिकना घोल बनाएं।", "तेल में प्याज, लहसुन और मिर्च पकाएं, फिर बेसन का घोल डालकर गाढ़ा होने तक चलाएं।", "ज्वार के आटे और पानी से भाकरी बनाकर तवे पर पकाएं और पिठले के साथ परोसें।"],
            mr: ["बेसनात पाणी घालून गुळगुळीत पीठ तयार करा.", "तेलात कांदा, लसूण आणि मिरची परतून बेसनाचे पीठ घाला व घट्ट होईपर्यंत ढवळा.", "ज्वारीच्या पिठाची भाकरी थापून तव्यावर शिजवा आणि पिठल्यासोबत वाढा."]
        }
    },

    "Matar Paneer": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Paneer - 200 g", "Peas - 1 cup", "Onion - 1", "Tomatoes - 2", "Ginger-garlic paste - 1 tsp", "Garam masala - 1/2 tsp"],
            hi: ["पनीर - 200 ग्राम", "मटर - 1 कप", "प्याज - 1", "टमाटर - 2", "अदरक-लहसुन पेस्ट - 1 छोटा चम्मच", "गरम मसाला - 1/2 छोटा चम्मच"],
            mr: ["पनीर - 200 ग्रॅम", "मटार - 1 कप", "कांदा - 1", "टोमॅटो - 2", "आले-लसूण पेस्ट - 1 छोटा चमचा", "गरम मसाला - 1/2 छोटा चमचा"]
        },
        method: {
            en: ["Cook onion and tomatoes with ginger-garlic paste, then blend.", "Heat the paste with spices and add peas with a little water.", "When peas are tender, add paneer and simmer gently."],
            hi: ["प्याज और टमाटर को अदरक-लहसुन के साथ पकाकर पीस लें।", "पेस्ट को मसालों के साथ पकाएं और मटर व थोड़ा पानी डालें।", "मटर नरम होने पर पनीर डालकर धीमी आंच पर पकाएं।"],
            mr: ["कांदा आणि टोमॅटो आले-लसूण पेस्टसोबत शिजवून वाटून घ्या.", "पेस्ट मसाल्यांसोबत शिजवून मटार आणि थोडे पाणी घाला.", "मटार मऊ झाल्यावर पनीर घालून मंद आचेवर शिजवा."]
        }
    },

    "Fried Rice Manchurian": {
        image: "",
        preparationTime: "20 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Cooked rice - 2 cups", "Mixed vegetables - 1 cup", "Cabbage - 1 cup", "Cornflour - 3 tbsp", "Soy sauce - 1 tbsp", "Spring onion - 2 tbsp"],
            hi: ["पका हुआ चावल - 2 कप", "मिक्स सब्जियां - 1 कप", "पत्ता गोभी - 1 कप", "कॉर्नफ्लोर - 3 बड़े चम्मच", "सोया सॉस - 1 बड़ा चम्मच", "स्प्रिंग अनियन - 2 बड़े चम्मच"],
            mr: ["शिजवलेला भात - 2 कप", "मिश्र भाज्या - 1 कप", "कोबी - 1 कप", "कॉर्नफ्लोअर - 3 मोठे चमचे", "सोया सॉस - 1 मोठा चमचा", "स्प्रिंग अनियन - 2 मोठे चमचे"]
        },
        method: {
            en: ["Mix finely chopped cabbage and vegetables with cornflour; shape into balls and cook until done.", "Prepare a sauce with soy sauce, vegetables and water; add the cooked balls.", "Stir-fry cooked rice with vegetables and serve alongside the Manchurian."],
            hi: ["कटी पत्ता गोभी और सब्जियों में कॉर्नफ्लोर मिलाकर गोले बनाएं और अच्छी तरह पकाएं।", "सोया सॉस, सब्जियों और पानी से सॉस बनाकर पके गोले डालें।", "पके चावल को सब्जियों के साथ फ्राई करें और मंचूरियन के साथ परोसें।"],
            mr: ["चिरलेला कोबी आणि भाज्यांमध्ये कॉर्नफ्लोअर मिसळून गोळे तयार करा व शिजवा.", "सोया सॉस, भाज्या आणि पाणी घालून सॉस तयार करा व शिजवलेले गोळे घाला.", "शिजवलेला भात भाज्यांसोबत परतून मंचुरियनसोबत वाढा."]
        }
    },

    "Special Veg Thali": {
        image: "",
        preparationTime: "30 minutes",
        cookingTime: "40 minutes",
        ingredients: {
            en: ["Chapatis - 4", "Rice - 1 cup", "Dal - 1/2 cup", "Seasonal vegetables - 2 cups", "Curd - 1/2 cup", "Pickle and salad - as needed"],
            hi: ["चपाती - 4", "चावल - 1 कप", "दाल - 1/2 कप", "मौसमी सब्जियां - 2 कप", "दही - 1/2 कप", "अचार और सलाद आवश्यकतानुसार"],
            mr: ["पोळ्या - 4", "तांदूळ - 1 कप", "डाळ - 1/2 कप", "हंगामी भाज्या - 2 कप", "दही - 1/2 कप", "लोणचे आणि कोशिंबीर आवश्यकतेनुसार"]
        },
        method: {
            en: ["Prepare chapatis and cooked rice.", "Make dal and one or two seasonal vegetable dishes.", "Arrange rice, dal, vegetables, chapatis, curd, pickle and salad on a plate."],
            hi: ["चपाती और चावल तैयार करें।", "दाल और एक या दो मौसमी सब्जियां बनाएं।", "थाली में चावल, दाल, सब्जियां, चपाती, दही, अचार और सलाद सजाएं।"],
            mr: ["पोळ्या आणि भात तयार करा.", "डाळ आणि एक किंवा दोन हंगामी भाज्या तयार करा.", "ताटात भात, डाळ, भाज्या, पोळ्या, दही, लोणचे आणि कोशिंबीर वाढा."]
        }
    },

    "Aloo Matar": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Potatoes - 2", "Green peas - 1 cup", "Onion - 1", "Tomato - 1", "Turmeric - 1/4 tsp", "Coriander powder - 1 tsp", "Oil - 1 tbsp"],
            hi: ["आलू - 2", "मटर - 1 कप", "प्याज - 1", "टमाटर - 1", "हल्दी - 1/4 छोटा चम्मच", "धनिया पाउडर - 1 छोटा चम्मच", "तेल - 1 बड़ा चम्मच"],
            mr: ["बटाटे - 2", "मटार - 1 कप", "कांदा - 1", "टोमॅटो - 1", "हळद - 1/4 छोटा चमचा", "धणेपूड - 1 छोटा चमचा", "तेल - 1 मोठा चमचा"]
        },
        method: {
            en: ["Peel and cut potatoes into cubes.", "Heat oil and cook onion, tomato and spices.", "Add potatoes, peas and water. Cover and cook until tender."],
            hi: ["आलू छीलकर टुकड़ों में काटें।", "तेल में प्याज, टमाटर और मसाले पकाएं।", "आलू, मटर और पानी डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["बटाटे सोलून तुकडे करा.", "तेलात कांदा, टोमॅटो आणि मसाले परतून घ्या.", "बटाटे, मटार आणि पाणी घालून झाकण ठेवून मऊ होईपर्यंत शिजवा."]
        }
    },

    "Paneer Bhurji": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Paneer - 200 g", "Onion - 1", "Tomato - 1", "Capsicum - 1/2", "Turmeric - 1/4 tsp", "Garam masala - 1/2 tsp", "Oil - 1 tbsp"],
            hi: ["पनीर - 200 ग्राम", "प्याज - 1", "टमाटर - 1", "शिमला मिर्च - 1/2", "हल्दी - 1/4 छोटा चम्मच", "गरम मसाला - 1/2 छोटा चम्मच", "तेल - 1 बड़ा चम्मच"],
            mr: ["पनीर - 200 ग्रॅम", "कांदा - 1", "टोमॅटो - 1", "ढोबळी मिरची - 1/2", "हळद - 1/4 छोटा चमचा", "गरम मसाला - 1/2 छोटा चमचा", "तेल - 1 मोठा चमचा"]
        },
        method: {
            en: ["Crumble the paneer.", "Cook onion, tomato, capsicum and spices in oil.", "Add paneer and mix gently for 3-4 minutes."],
            hi: ["पनीर को हाथ से मसल लें।", "तेल में प्याज, टमाटर, शिमला मिर्च और मसाले पकाएं।", "पनीर डालकर 3-4 मिनट हल्के हाथ से मिलाएं।"],
            mr: ["पनीर हाताने कुस्करून घ्या.", "तेलात कांदा, टोमॅटो, ढोबळी मिरची आणि मसाले परतून घ्या.", "पनीर घालून 3-4 मिनिटे हलक्या हाताने परता."]
        }
    },

    "Mix Veg": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Carrot - 1", "Beans - 8", "Cauliflower - 1 cup", "Peas - 1/2 cup", "Onion - 1", "Tomato - 1", "Mixed spices - 1 tsp"],
            hi: ["गाजर - 1", "बीन्स - 8", "फूलगोभी - 1 कप", "मटर - 1/2 कप", "प्याज - 1", "टमाटर - 1", "मिश्रित मसाले - 1 छोटा चम्मच"],
            mr: ["गाजर - 1", "फरसबी - 8", "फुलकोबी - 1 कप", "मटार - 1/2 कप", "कांदा - 1", "टोमॅटो - 1", "मिश्र मसाले - 1 छोटा चमचा"]
        },
        method: {
            en: ["Wash and chop all vegetables.", "Cook onion, tomato and spices in oil.", "Add vegetables and a little water. Cover and cook until tender."],
            hi: ["सभी सब्जियां धोकर काट लें।", "तेल में प्याज, टमाटर और मसाले पकाएं।", "सब्जियां और थोड़ा पानी डालें। ढककर नरम होने तक पकाएं।"],
            mr: ["सर्व भाज्या धुऊन चिरून घ्या.", "तेलात कांदा, टोमॅटो आणि मसाले परतून घ्या.", "भाज्या आणि थोडे पाणी घालून झाकण ठेवून शिजवा."]
        }
    },

    "Cabbage Sabzi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Cabbage - 3 cups", "Onion - 1", "Mustard seeds - 1/2 tsp", "Turmeric - 1/4 tsp", "Green chilli - 1", "Oil - 1 tbsp"],
            hi: ["पत्ता गोभी - 3 कप", "प्याज - 1", "राई - 1/2 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "हरी मिर्च - 1", "तेल - 1 बड़ा चम्मच"],
            mr: ["कोबी - 3 कप", "कांदा - 1", "मोहरी - 1/2 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "हिरवी मिरची - 1", "तेल - 1 मोठा चमचा"]
        },
        method: {
            en: ["Finely chop the cabbage and onion.", "Heat oil, add mustard seeds, chilli and onion.", "Add cabbage and turmeric. Cover and cook until soft."],
            hi: ["पत्ता गोभी और प्याज बारीक काटें।", "तेल में राई, मिर्च और प्याज डालें।", "गोभी और हल्दी डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["कोबी आणि कांदा बारीक चिरा.", "तेलात मोहरी, मिरची आणि कांदा घाला.", "कोबी आणि हळद घालून झाकण ठेवून शिजवा."]
        }
    },

    "Cauliflower Sabzi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Cauliflower - 2 cups", "Potato - 1", "Onion - 1", "Tomato - 1", "Turmeric - 1/4 tsp", "Coriander powder - 1 tsp"],
            hi: ["फूलगोभी - 2 कप", "आलू - 1", "प्याज - 1", "टमाटर - 1", "हल्दी - 1/4 छोटा चम्मच", "धनिया पाउडर - 1 छोटा चम्मच"],
            mr: ["फुलकोबी - 2 कप", "बटाटा - 1", "कांदा - 1", "टोमॅटो - 1", "हळद - 1/4 छोटा चमचा", "धणेपूड - 1 छोटा चमचा"]
        },
        method: {
            en: ["Cut cauliflower and potato into pieces.", "Cook onion, tomato and spices in oil.", "Add vegetables, cover and cook until tender."],
            hi: ["फूलगोभी और आलू के टुकड़े करें।", "तेल में प्याज, टमाटर और मसाले पकाएं।", "सब्जियां डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["फुलकोबी आणि बटाट्याचे तुकडे करा.", "तेलात कांदा, टोमॅटो आणि मसाले परतून घ्या.", "भाज्या घालून झाकण ठेवून मऊ होईपर्यंत शिजवा."]
        }
    },

    "Beans Sabzi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["French beans - 250 g", "Onion - 1", "Mustard seeds - 1/2 tsp", "Turmeric - 1/4 tsp", "Grated coconut - 2 tbsp"],
            hi: ["फ्रेंच बीन्स - 250 ग्राम", "प्याज - 1", "राई - 1/2 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "कसा नारियल - 2 बड़े चम्मच"],
            mr: ["फरसबी - 250 ग्रॅम", "कांदा - 1", "मोहरी - 1/2 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "खोवलेले खोबरे - 2 मोठे चमचे"]
        },
        method: {
            en: ["Wash and chop the beans.", "Heat oil, add mustard seeds and onion.", "Add beans and turmeric. Cover and cook until tender; add coconut."],
            hi: ["बीन्स धोकर काट लें।", "तेल में राई और प्याज डालें।", "बीन्स और हल्दी डालकर ढकें। नरम होने पर नारियल मिलाएं।"],
            mr: ["फरसबी धुऊन चिरून घ्या.", "तेलात मोहरी आणि कांदा घाला.", "फरसबी आणि हळद घालून झाकण ठेवून शिजवा. मऊ झाल्यावर खोबरे घाला."]
        }
    },

    "Gawar Sabzi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Cluster beans - 250 g", "Peanuts - 2 tbsp", "Onion - 1", "Turmeric - 1/4 tsp", "God masala - 1 tsp"],
            hi: ["ग्वार फली - 250 ग्राम", "मूंगफली - 2 बड़े चम्मच", "प्याज - 1", "हल्दी - 1/4 छोटा चम्मच", "गोडा मसाला - 1 छोटा चम्मच"],
            mr: ["गवार - 250 ग्रॅम", "शेंगदाणे - 2 मोठे चमचे", "कांदा - 1", "हळद - 1/4 छोटा चमचा", "गोडा मसाला - 1 छोटा चमचा"]
        },
        method: {
            en: ["Wash and chop cluster beans.", "Cook onion and spices in oil.", "Add beans, crushed peanuts and a little water. Cover and cook until tender."],
            hi: ["ग्वार फली धोकर काटें।", "तेल में प्याज और मसाले पकाएं।", "ग्वार, कुटी मूंगफली और थोड़ा पानी डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["गवार धुऊन चिरून घ्या.", "तेलात कांदा आणि मसाले परतून घ्या.", "गवार, कुटलेले शेंगदाणे आणि थोडे पाणी घालून मऊ होईपर्यंत शिजवा."]
        }
    },

    "Methi Aloo": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Potatoes - 2", "Fresh fenugreek leaves - 2 cups", "Garlic - 3 cloves", "Turmeric - 1/4 tsp", "Cumin - 1/2 tsp"],
            hi: ["आलू - 2", "ताजी मेथी - 2 कप", "लहसुन - 3 कलियां", "हल्दी - 1/4 छोटा चम्मच", "जीरा - 1/2 छोटा चम्मच"],
            mr: ["बटाटे - 2", "ताजी मेथी - 2 कप", "लसूण - 3 पाकळ्या", "हळद - 1/4 छोटा चमचा", "जिरे - 1/2 छोटा चमचा"]
        },
        method: {
            en: ["Wash and chop fenugreek leaves; cut potatoes into cubes.", "Heat oil, add cumin and garlic, then potatoes and turmeric.", "Cook covered until potatoes are tender; add fenugreek and cook until done."],
            hi: ["मेथी धोकर काटें और आलू के टुकड़े करें।", "तेल में जीरा, लहसुन, आलू और हल्दी डालें।", "आलू नरम होने तक पकाएं, फिर मेथी डालकर तैयार होने तक पकाएं।"],
            mr: ["मेथी धुऊन चिरा आणि बटाट्याचे तुकडे करा.", "तेलात जिरे, लसूण, बटाटे आणि हळद घाला.", "बटाटे मऊ झाल्यावर मेथी घालून पूर्ण शिजवा."]
        }
    },

    "Lauki Sabzi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Bottle gourd - 500 g", "Onion - 1", "Tomato - 1", "Cumin - 1/2 tsp", "Turmeric - 1/4 tsp", "Coriander powder - 1 tsp"],
            hi: ["लौकी - 500 ग्राम", "प्याज - 1", "टमाटर - 1", "जीरा - 1/2 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "धनिया पाउडर - 1 छोटा चम्मच"],
            mr: ["दुधी भोपळा - 500 ग्रॅम", "कांदा - 1", "टोमॅटो - 1", "जिरे - 1/2 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "धणेपूड - 1 छोटा चमचा"]
        },
        method: {
            en: ["Peel and chop the bottle gourd.", "Heat oil, add cumin, onion, tomato and spices.", "Add bottle gourd and a little water; cover and cook until soft."],
            hi: ["लौकी छीलकर काट लें।", "तेल में जीरा, प्याज, टमाटर और मसाले पकाएं।", "लौकी और थोड़ा पानी डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["दुधी भोपळा सोलून चिरून घ्या.", "तेलात जिरे, कांदा, टोमॅटो आणि मसाले परतून घ्या.", "दुधी भोपळा आणि थोडे पाणी घालून मऊ होईपर्यंत शिजवा."]
        }
    },

    "Bharwa Baingan": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "25 minutes",
        ingredients: {
            en: ["Small brinjals - 6", "Peanuts - 2 tbsp", "Sesame seeds - 1 tbsp", "Coconut - 2 tbsp", "Onion - 1", "Goda masala - 1 tsp"],
            hi: ["छोटे बैंगन - 6", "मूंगफली - 2 बड़े चम्मच", "तिल - 1 बड़ा चम्मच", "नारियल - 2 बड़े चम्मच", "प्याज - 1", "गोडा मसाला - 1 छोटा चम्मच"],
            mr: ["छोटी वांगी - 6", "शेंगदाणे - 2 मोठे चमचे", "तीळ - 1 मोठा चमचा", "खोबरे - 2 मोठे चमचे", "कांदा - 1", "गोडा मसाला - 1 छोटा चमचा"]
        },
        method: {
            en: ["Make a filling with ground peanuts, sesame, coconut and spices.", "Slit the brinjals carefully and fill them with the mixture.", "Cook onion in oil, add brinjals and a little water; cover and cook until tender."],
            hi: ["मूंगफली, तिल, नारियल और मसालों को पीसकर भरावन बनाएं।", "बैंगन में चीरा लगाकर भरावन भरें।", "तेल में प्याज पकाएं, बैंगन और थोड़ा पानी डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["शेंगदाणे, तीळ, खोबरे आणि मसाले वाटून सारण तयार करा.", "वांग्यांना चिर देऊन त्यात सारण भरा.", "तेलात कांदा परतून वांगी आणि थोडे पाणी घालून झाकण ठेवून शिजवा."]
        }
    },

    "Bharwa Bhindi": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Okra - 250 g", "Besan - 2 tbsp", "Coriander powder - 1 tsp", "Amchur - 1/2 tsp", "Turmeric - 1/4 tsp", "Oil - 2 tbsp"],
            hi: ["भिंडी - 250 ग्राम", "बेसन - 2 बड़े चम्मच", "धनिया पाउडर - 1 छोटा चम्मच", "अमचूर - 1/2 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "तेल - 2 बड़े चम्मच"],
            mr: ["भेंडी - 250 ग्रॅम", "बेसन - 2 मोठे चमचे", "धणेपूड - 1 छोटा चमचा", "आमचूर - 1/2 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "तेल - 2 मोठे चमचे"]
        },
        method: {
            en: ["Wash and dry the okra; make a lengthwise slit.", "Mix besan and spices to make the filling.", "Fill the okra and cook gently in oil until tender."],
            hi: ["भिंडी धोकर सुखाएं और लंबाई में चीरा लगाएं।", "बेसन और मसाले मिलाकर भरावन बनाएं।", "भिंडी में भरावन भरें और तेल में नरम होने तक पकाएं।"],
            mr: ["भेंडी धुऊन कोरडी करा आणि लांबीने चीर द्या.", "बेसन आणि मसाले मिसळून सारण तयार करा.", "भेंडीमध्ये सारण भरून तेलात मऊ होईपर्यंत शिजवा."]
        }
    },

    "Sev Tamatar": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Tomatoes - 3", "Onion - 1", "Sev - 1 cup", "Cumin - 1/2 tsp", "Red chilli powder - 1/2 tsp", "Coriander powder - 1 tsp"],
            hi: ["टमाटर - 3", "प्याज - 1", "सेव - 1 कप", "जीरा - 1/2 छोटा चम्मच", "लाल मिर्च पाउडर - 1/2 छोटा चम्मच", "धनिया पाउडर - 1 छोटा चम्मच"],
            mr: ["टोमॅटो - 3", "कांदा - 1", "शेव - 1 कप", "जिरे - 1/2 छोटा चमचा", "लाल तिखट - 1/2 छोटा चमचा", "धणेपूड - 1 छोटा चमचा"]
        },
        method: {
            en: ["Chop tomatoes and onion.", "Cook cumin, onion, tomatoes and spices in oil until soft.", "Add water to make gravy. Add sev just before serving."],
            hi: ["टमाटर और प्याज काट लें।", "तेल में जीरा, प्याज, टमाटर और मसाले नरम होने तक पकाएं।", "ग्रेवी के लिए पानी डालें। परोसने से ठीक पहले सेव डालें।"],
            mr: ["टोमॅटो आणि कांदा चिरून घ्या.", "तेलात जिरे, कांदा, टोमॅटो आणि मसाले मऊ होईपर्यंत शिजवा.", "रस्सा करण्यासाठी पाणी घाला. वाढण्यापूर्वी शेव घाला."]
        }
    },

    "Karela Sabzi": {
        image: "",
        preparationTime: "15 minutes",
        cookingTime: "20 minutes",
        ingredients: {
            en: ["Bitter gourd - 250 g", "Onion - 1", "Fennel seeds - 1/2 tsp", "Turmeric - 1/4 tsp", "Coriander powder - 1 tsp", "Oil - 2 tbsp"],
            hi: ["करेला - 250 ग्राम", "प्याज - 1", "सौंफ - 1/2 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "धनिया पाउडर - 1 छोटा चम्मच", "तेल - 2 बड़े चम्मच"],
            mr: ["कारले - 250 ग्रॅम", "कांदा - 1", "बडीशेप - 1/2 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "धणेपूड - 1 छोटा चमचा", "तेल - 2 मोठे चमचे"]
        },
        method: {
            en: ["Wash and slice the bitter gourd.", "Cook onion and spices in oil.", "Add bitter gourd and cook until tender, stirring occasionally."],
            hi: ["करेले धोकर पतले काटें।", "तेल में प्याज और मसाले पकाएं।", "करेला डालकर बीच-बीच में चलाते हुए नरम होने तक पकाएं।"],
            mr: ["कारले धुऊन पातळ चिरा.", "तेलात कांदा आणि मसाले परतून घ्या.", "कारले घालून मधूनमधून ढवळत मऊ होईपर्यंत शिजवा."]
        }
    },

    "Pumpkin Sabzi": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Pumpkin - 500 g", "Onion - 1", "Cumin - 1/2 tsp", "Turmeric - 1/4 tsp", "Jaggery - 1 tsp", "Dry mango powder - 1/2 tsp"],
            hi: ["कद्दू - 500 ग्राम", "प्याज - 1", "जीरा - 1/2 छोटा चम्मच", "हल्दी - 1/4 छोटा चम्मच", "गुड़ - 1 छोटा चम्मच", "अमचूर - 1/2 छोटा चम्मच"],
            mr: ["भोपळा - 500 ग्रॅम", "कांदा - 1", "जिरे - 1/2 छोटा चमचा", "हळद - 1/4 छोटा चमचा", "गूळ - 1 छोटा चमचा", "आमचूर - 1/2 छोटा चमचा"]
        },
        method: {
            en: ["Peel and cube the pumpkin.", "Heat oil, add cumin and onion; cook briefly.", "Add pumpkin, spices and a little water. Cover and cook until soft."],
            hi: ["कद्दू छीलकर टुकड़ों में काटें।", "तेल में जीरा और प्याज पकाएं।", "कद्दू, मसाले और थोड़ा पानी डालकर ढकें और नरम होने तक पकाएं।"],
            mr: ["भोपळा सोलून तुकडे करा.", "तेलात जिरे आणि कांदा परतून घ्या.", "भोपळा, मसाले आणि थोडे पाणी घालून झाकण ठेवून मऊ होईपर्यंत शिजवा."]
        }
    },

    "Capsicum Masala": {
        image: "",
        preparationTime: "10 minutes",
        cookingTime: "15 minutes",
        ingredients: {
            en: ["Capsicum - 2", "Onion - 1", "Tomato - 1", "Peanuts - 2 tbsp", "Sesame seeds - 1 tbsp", "Coriander powder - 1 tsp"],
            hi: ["शिमला मिर्च - 2", "प्याज - 1", "टमाटर - 1", "मूंगफली - 2 बड़े चम्मच", "तिल - 1 बड़ा चम्मच", "धनिया पाउडर - 1 छोटा चम्मच"],
            mr: ["ढोबळी मिरची - 2", "कांदा - 1", "टोमॅटो - 1", "शेंगदाणे - 2 मोठे चमचे", "तीळ - 1 मोठा चमचा", "धणेपूड - 1 छोटा चमचा"]
        },
        method: {
            en: ["Chop the capsicum and onion.", "Roast peanuts and sesame; grind them into a powder.", "Cook onion and tomato with spices, add capsicum and ground mixture; cook until tender."],
            hi: ["शिमला मिर्च और प्याज काटें।", "मूंगफली और तिल भूनकर पीस लें।", "प्याज, टमाटर और मसाले पकाएं। शिमला मिर्च और पिसा मिश्रण डालकर नरम होने तक पकाएं।"],
            mr: ["ढोबळी मिरची आणि कांदा चिरून घ्या.", "शेंगदाणे आणि तीळ भाजून त्यांची पूड करा.", "कांदा, टोमॅटो आणि मसाले शिजवा. ढोबळी मिरची आणि पूड घालून मऊ होईपर्यंत शिजवा."]
        }
    },

"Plain Chapati": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "Water as needed", "Salt to taste"],
        hi: ["2 कप गेहूं का आटा", "आवश्यकतानुसार पानी", "स्वादानुसार नमक"],
        mr: ["२ कप गव्हाचे पीठ", "आवश्यकतेनुसार पाणी", "चवीनुसार मीठ"]
    },
    method: {
        en: ["Mix flour and salt.", "Add water and knead a soft dough.", "Rest for 15 minutes.", "Roll into thin circles and cook on a hot tawa on both sides."],
        hi: ["आटे और नमक को मिलाएं।", "पानी डालकर नरम आटा गूंथें।", "15 मिनट ढककर रखें।", "गोल बेलकर गर्म तवे पर दोनों तरफ सेकें।"],
        mr: ["पीठ आणि मीठ एकत्र करा.", "पाणी घालून मऊ पीठ मळा.", "१५ मिनिटे झाकून ठेवा.", "पोळी लाटून गरम तव्यावर दोन्ही बाजूंनी भाजा."]
    }
},
"Ghee Roti": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "Water as needed", "Salt to taste", "2 tsp ghee"],
        hi: ["2 कप गेहूं का आटा", "पानी", "नमक", "2 छोटे चम्मच घी"],
        mr: ["२ कप गव्हाचे पीठ", "पाणी", "मीठ", "२ छोटे चमचे तूप"]
    },
    method: {
        en: ["Knead a soft dough.", "Rest for 15 minutes.", "Roll into rotis.", "Cook on a hot tawa and apply ghee."],
        hi: ["नरम आटा गूंथें।", "15 मिनट रखें।", "रोटी बेलें।", "तवे पर सेककर घी लगाएं।"],
        mr: ["मऊ पीठ मळा.", "१५ मिनिटे ठेवा.", "पोळ्या लाटा.", "तव्यावर भाजून तूप लावा."]
    }
},
"Tandoori Roti": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1/2 cup curd", "Water as needed", "Salt to taste"],
        hi: ["2 कप गेहूं का आटा", "आधा कप दही", "पानी", "नमक"],
        mr: ["२ कप गव्हाचे पीठ", "अर्धा कप दही", "पाणी", "मीठ"]
    },
    method: {
        en: ["Mix flour, curd and salt.", "Add water and knead.", "Rest for 20 minutes.", "Roll rotis and cook using a suitable high-heat cooking method until done."],
        hi: ["आटा, दही और नमक मिलाएं।", "पानी डालकर आटा गूंथें।", "20 मिनट रखें।", "रोटी बेलकर उचित तेज आंच पर अच्छी तरह पकाएं।"],
        mr: ["पीठ, दही आणि मीठ मिसळा.", "पाणी घालून पीठ मळा.", "२० मिनिटे ठेवा.", "पोळी लाटून योग्य गरम पद्धतीने पूर्ण शिजवा."]
    }
},
"Butter Roti": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "Water as needed", "Salt", "2 tsp butter"],
        hi: ["2 कप गेहूं का आटा", "पानी", "नमक", "2 छोटे चम्मच मक्खन"],
        mr: ["२ कप गव्हाचे पीठ", "पाणी", "मीठ", "२ छोटे चमचे लोणी"]
    },
    method: {
        en: ["Knead a soft dough.", "Rest for 15 minutes.", "Roll and cook rotis on a hot tawa.", "Spread butter on top."],
        hi: ["नरम आटा गूंथें।", "15 मिनट रखें।", "रोटी बेलकर तवे पर सेकें।", "ऊपर मक्खन लगाएं।"],
        mr: ["मऊ पीठ मळा.", "१५ मिनिटे ठेवा.", "पोळी लाटून तव्यावर भाजा.", "वरून लोणी लावा."]
    }
},
"Missi Roti": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["1 cup wheat flour", "1 cup gram flour", "1 chopped onion", "1/2 tsp turmeric", "Salt", "Water"],
        hi: ["1 कप गेहूं का आटा", "1 कप बेसन", "1 कटा प्याज", "आधा चम्मच हल्दी", "नमक", "पानी"],
        mr: ["१ कप गव्हाचे पीठ", "१ कप बेसन", "१ चिरलेला कांदा", "अर्धा चमचा हळद", "मीठ", "पाणी"]
    },
    method: {
        en: ["Mix both flours and spices.", "Add onion and water.", "Knead a soft dough.", "Roll and cook on a tawa with a little oil."],
        hi: ["दोनों आटे और मसाले मिलाएं।", "प्याज और पानी डालें।", "नरम आटा गूंथें।", "बेलकर तवे पर थोड़ा तेल लगाकर सेकें।"],
        mr: ["दोन्ही पीठे आणि मसाले मिसळा.", "कांदा आणि पाणी घाला.", "मऊ पीठ मळा.", "पोळी लाटून थोडे तेल लावून तव्यावर भाजा."]
    }
},
"Bajra Roti": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups bajra flour", "Warm water as needed", "Salt"],
        hi: ["2 कप बाजरे का आटा", "गुनगुना पानी", "नमक"],
        mr: ["२ कप बाजरीचे पीठ", "कोमट पाणी", "मीठ"]
    },
    method: {
        en: ["Mix flour and salt.", "Add warm water gradually and knead.", "Pat into a round roti.", "Cook on a hot tawa on both sides."],
        hi: ["आटे और नमक को मिलाएं।", "गुनगुना पानी डालकर आटा गूंथें।", "हाथ से रोटी थपथपाकर बनाएं।", "गर्म तवे पर दोनों तरफ सेकें।"],
        mr: ["पीठ आणि मीठ मिसळा.", "कोमट पाणी घालून पीठ मळा.", "हाताने थापून भाकरी बनवा.", "गरम तव्यावर दोन्ही बाजूंनी भाजा."]
    }
},
"Jowar Bhakri": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups jowar flour", "Warm water", "Salt"],
        hi: ["2 कप ज्वार का आटा", "गुनगुना पानी", "नमक"],
        mr: ["२ कप ज्वारीचे पीठ", "कोमट पाणी", "मीठ"]
    },
    method: {
        en: ["Mix flour and salt.", "Knead with warm water.", "Pat into a round bhakri.", "Cook on a hot tawa until cooked on both sides."],
        hi: ["आटा और नमक मिलाएं।", "गुनगुने पानी से आटा गूंथें।", "हाथ से भाकरी बनाएं।", "तवे पर दोनों तरफ अच्छी तरह सेकें।"],
        mr: ["पीठ आणि मीठ मिसळा.", "कोमट पाण्याने पीठ मळा.", "हाताने भाकरी थापा.", "तव्यावर दोन्ही बाजूंनी भाजा."]
    }
},
"Makki Ki Roti": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups maize flour", "Warm water", "Salt"],
        hi: ["2 कप मक्के का आटा", "गुनगुना पानी", "नमक"],
        mr: ["२ कप मक्याचे पीठ", "कोमट पाणी", "मीठ"]
    },
    method: {
        en: ["Mix flour and salt.", "Add warm water and knead.", "Pat into a round roti.", "Cook on a hot tawa on both sides."],
        hi: ["आटा और नमक मिलाएं।", "गुनगुना पानी डालकर गूंथें।", "हाथ से रोटी बनाएं।", "तवे पर दोनों तरफ सेकें।"],
        mr: ["पीठ आणि मीठ मिसळा.", "कोमट पाणी घालून मळा.", "हाताने पोळी थापा.", "तव्यावर दोन्ही बाजूंनी भाजा."]
    }
},
"Ragi Roti": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups ragi flour", "Warm water", "Salt"],
        hi: ["2 कप रागी का आटा", "गुनगुना पानी", "नमक"],
        mr: ["२ कप नाचणीचे पीठ", "कोमट पाणी", "मीठ"]
    },
    method: {
        en: ["Mix flour and salt.", "Add warm water gradually.", "Knead and pat into a roti.", "Cook on a hot tawa."],
        hi: ["आटा और नमक मिलाएं।", "धीरे-धीरे गुनगुना पानी डालें।", "आटा गूंथकर रोटी बनाएं।", "गर्म तवे पर सेकें।"],
        mr: ["पीठ आणि मीठ मिसळा.", "हळूहळू कोमट पाणी घाला.", "पीठ मळून भाकरी थापा.", "गरम तव्यावर भाजा."]
    }
},
"Rumali Roti": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["1 cup wheat flour", "1 cup maida", "Water", "Salt"],
        hi: ["1 कप गेहूं का आटा", "1 कप मैदा", "पानी", "नमक"],
        mr: ["१ कप गव्हाचे पीठ", "१ कप मैदा", "पाणी", "मीठ"]
    },
    method: {
        en: ["Mix flours and salt.", "Add water and knead a soft dough.", "Rest for 30 minutes.", "Roll very thin and cook briefly on a suitable inverted hot cooking surface."],
        hi: ["दोनों आटे और नमक मिलाएं।", "पानी डालकर नरम आटा गूंथें।", "30 मिनट रखें।", "बहुत पतली रोटी बेलकर उपयुक्त गर्म सतह पर थोड़ी देर पकाएं।"],
        mr: ["दोन्ही पीठे आणि मीठ मिसळा.", "पाणी घालून मऊ पीठ मळा.", "३० मिनिटे ठेवा.", "अतिशय पातळ पोळी लाटून योग्य गरम पृष्ठभागावर थोडा वेळ भाजा."]
    }
},
"Aloo Paratha": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "2 boiled potatoes", "1 chopped green chilli", "1/2 tsp cumin", "Salt", "Oil or ghee"],
        hi: ["2 कप गेहूं का आटा", "2 उबले आलू", "1 कटी हरी मिर्च", "आधा चम्मच जीरा", "नमक", "तेल या घी"],
        mr: ["२ कप गव्हाचे पीठ", "२ उकडलेले बटाटे", "१ चिरलेली हिरवी मिरची", "अर्धा चमचा जिरे", "मीठ", "तेल किंवा तूप"]
    },
    method: {
        en: ["Knead wheat flour into a soft dough.", "Mash potatoes with chilli, cumin and salt.", "Fill dough portions with potato mixture.", "Roll gently and cook on a tawa with oil or ghee."],
        hi: ["गेहूं के आटे का नरम आटा गूंथें।", "आलू में मिर्च, जीरा और नमक मिलाएं।", "आटे में आलू की भरावन भरें।", "धीरे से बेलकर तवे पर तेल या घी लगाकर सेकें।"],
        mr: ["गव्हाच्या पिठाचा मऊ गोळा मळा.", "बटाट्यात मिरची, जिरे आणि मीठ मिसळा.", "पिठात बटाट्याचे सारण भरा.", "हळूवार लाटून तव्यावर तेल किंवा तूप घालून भाजा."]
    }
},
"Paneer Paratha": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 cup grated paneer", "1 chopped green chilli", "Coriander leaves", "Salt", "Oil or ghee"],
        hi: ["2 कप गेहूं का आटा", "1 कप कद्दूकस पनीर", "1 कटी हरी मिर्च", "धनिया पत्ती", "नमक", "तेल या घी"],
        mr: ["२ कप गव्हाचे पीठ", "१ कप किसलेले पनीर", "१ चिरलेली हिरवी मिरची", "कोथिंबीर", "मीठ", "तेल किंवा तूप"]
    },
    method: {
        en: ["Knead a soft dough.", "Mix paneer, chilli, coriander and salt.", "Fill dough portions with paneer mixture.", "Roll and cook on a tawa with oil or ghee."],
        hi: ["नरम आटा गूंथें।", "पनीर, मिर्च, धनिया और नमक मिलाएं।", "आटे में पनीर की भरावन भरें।", "बेलकर तवे पर तेल या घी लगाकर सेकें।"],
        mr: ["मऊ पीठ मळा.", "पनीर, मिरची, कोथिंबीर आणि मीठ मिसळा.", "पिठात पनीरचे सारण भरा.", "लाटून तव्यावर तेल किंवा तूप घालून भाजा."]
    }
},
"Gobi Paratha": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 cup grated cauliflower", "1/2 tsp cumin", "Coriander leaves", "Salt", "Oil"],
        hi: ["2 कप गेहूं का आटा", "1 कप कद्दूकस फूलगोभी", "आधा चम्मच जीरा", "धनिया पत्ती", "नमक", "तेल"],
        mr: ["२ कप गव्हाचे पीठ", "१ कप किसलेली फुलकोबी", "अर्धा चमचा जिरे", "कोथिंबीर", "मीठ", "तेल"]
    },
    method: {
        en: ["Knead a soft dough.", "Squeeze excess water from grated cauliflower.", "Mix cauliflower with cumin, coriander and salt.", "Stuff, roll and cook on a tawa with oil."],
        hi: ["नरम आटा गूंथें।", "कद्दूकस फूलगोभी का अतिरिक्त पानी निचोड़ें।", "फूलगोभी में जीरा, धनिया और नमक मिलाएं।", "भरकर बेलें और तवे पर तेल लगाकर सेकें।"],
        mr: ["मऊ पीठ मळा.", "किसलेल्या फुलकोबीतील जास्तीचे पाणी काढा.", "फुलकोबीमध्ये जिरे, कोथिंबीर आणि मीठ मिसळा.", "सारण भरून लाटा आणि तव्यावर तेल घालून भाजा."]
    }
},
"Mooli Paratha": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 cup grated radish", "1/2 tsp cumin", "Coriander leaves", "Salt", "Oil"],
        hi: ["2 कप गेहूं का आटा", "1 कप कद्दूकस मूली", "आधा चम्मच जीरा", "धनिया पत्ती", "नमक", "तेल"],
        mr: ["२ कप गव्हाचे पीठ", "१ कप किसलेला मुळा", "अर्धा चमचा जिरे", "कोथिंबीर", "मीठ", "तेल"]
    },
    method: {
        en: ["Knead a soft dough.", "Squeeze excess water from grated radish.", "Mix radish with cumin, coriander and salt.", "Stuff, roll and cook on a tawa."],
        hi: ["नरम आटा गूंथें।", "कद्दूकस मूली का अतिरिक्त पानी निचोड़ें।", "मूली में जीरा, धनिया और नमक मिलाएं।", "भरकर बेलें और तवे पर सेकें।"],
        mr: ["मऊ पीठ मळा.", "किसलेल्या मुळ्यातील जास्तीचे पाणी काढा.", "मुळ्यात जिरे, कोथिंबीर आणि मीठ मिसळा.", "सारण भरून लाटा आणि तव्यावर भाजा."]
    }
},
"Methi Paratha": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 cup chopped fenugreek leaves", "1/2 tsp turmeric", "Salt", "Oil", "Water"],
        hi: ["2 कप गेहूं का आटा", "1 कप कटी मेथी", "आधा चम्मच हल्दी", "नमक", "तेल", "पानी"],
        mr: ["२ कप गव्हाचे पीठ", "१ कप चिरलेली मेथी", "अर्धा चमचा हळद", "मीठ", "तेल", "पाणी"]
    },
    method: {
        en: ["Wash and chop fenugreek leaves.", "Mix flour, fenugreek, turmeric and salt.", "Add water and knead.", "Roll parathas and cook on a tawa with oil."],
        hi: ["मेथी धोकर काटें।", "आटा, मेथी, हल्दी और नमक मिलाएं।", "पानी डालकर गूंथें।", "पराठे बेलकर तवे पर तेल लगाकर सेकें।"],
        mr: ["मेथी धुऊन चिरा.", "पीठ, मेथी, हळद आणि मीठ मिसळा.", "पाणी घालून मळा.", "पराठे लाटून तव्यावर तेल घालून भाजा."]
    }
},
"Onion Paratha": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 chopped onion", "1/2 tsp cumin", "Coriander leaves", "Salt", "Oil"],
        hi: ["2 कप गेहूं का आटा", "1 कटा प्याज", "आधा चम्मच जीरा", "धनिया पत्ती", "नमक", "तेल"],
        mr: ["२ कप गव्हाचे पीठ", "१ चिरलेला कांदा", "अर्धा चमचा जिरे", "कोथिंबीर", "मीठ", "तेल"]
    },
    method: {
        en: ["Knead a soft dough.", "Mix onion, cumin, coriander and salt.", "Fill dough portions with onion mixture.", "Roll and cook on a tawa with oil."],
        hi: ["नरम आटा गूंथें।", "प्याज, जीरा, धनिया और नमक मिलाएं।", "आटे में प्याज की भरावन भरें।", "बेलकर तवे पर तेल लगाकर सेकें।"],
        mr: ["मऊ पीठ मळा.", "कांदा, जिरे, कोथिंबीर आणि मीठ मिसळा.", "पिठात कांद्याचे सारण भरा.", "लाटून तव्यावर तेल घालून भाजा."]
    }
},
"Mix Veg Paratha": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 cup finely chopped mixed vegetables", "1/2 tsp cumin", "Salt", "Oil"],
        hi: ["2 कप गेहूं का आटा", "1 कप बारीक कटी मिली-जुली सब्जियां", "आधा चम्मच जीरा", "नमक", "तेल"],
        mr: ["२ कप गव्हाचे पीठ", "१ कप बारीक चिरलेल्या मिश्र भाज्या", "अर्धा चमचा जिरे", "मीठ", "तेल"]
    },
    method: {
        en: ["Knead a soft dough.", "Cook vegetables briefly with cumin and salt; cool.", "Fill dough portions with the mixture.", "Roll and cook on a tawa with oil."],
        hi: ["नरम आटा गूंथें।", "सब्जियों को जीरा और नमक के साथ हल्का पकाकर ठंडा करें।", "आटे में सब्जियों की भरावन भरें।", "बेलकर तवे पर तेल लगाकर सेकें।"],
        mr: ["मऊ पीठ मळा.", "भाज्या जिरे आणि मीठ घालून थोड्या शिजवून थंड करा.", "पिठात भाज्यांचे सारण भरा.", "लाटून तव्यावर तेल घालून भाजा."]
    }
},
"Dal Paratha": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 cup cooked thick dal", "1/2 tsp cumin", "Coriander leaves", "Salt", "Oil"],
        hi: ["2 कप गेहूं का आटा", "1 कप गाढ़ी पकी दाल", "आधा चम्मच जीरा", "धनिया पत्ती", "नमक", "तेल"],
        mr: ["२ कप गव्हाचे पीठ", "१ कप घट्ट शिजवलेली डाळ", "अर्धा चमचा जिरे", "कोथिंबीर", "मीठ", "तेल"]
    },
    method: {
        en: ["Knead a soft dough.", "Mix thick dal with cumin, coriander and salt.", "Fill dough portions with dal mixture.", "Roll carefully and cook on a tawa with oil."],
        hi: ["नरम आटा गूंथें।", "गाढ़ी दाल में जीरा, धनिया और नमक मिलाएं।", "आटे में दाल की भरावन भरें।", "धीरे से बेलकर तवे पर तेल लगाकर सेकें।"],
        mr: ["मऊ पीठ मळा.", "घट्ट डाळीत जिरे, कोथिंबीर आणि मीठ मिसळा.", "पिठात डाळीचे सारण भरा.", "हळूवार लाटून तव्यावर तेल घालून भाजा."]
    }
},
"Lachha Paratha": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "Water", "Salt", "2 tbsp ghee or oil"],
        hi: ["2 कप गेहूं का आटा", "पानी", "नमक", "2 बड़े चम्मच घी या तेल"],
        mr: ["२ कप गव्हाचे पीठ", "पाणी", "मीठ", "२ मोठे चमचे तूप किंवा तेल"]
    },
    method: {
        en: ["Knead a soft dough and rest it.", "Roll into a thin sheet.", "Apply ghee and fold into layers.", "Coil, roll gently and cook on a tawa."],
        hi: ["नरम आटा गूंथकर रखें।", "पतली रोटी बेलें।", "घी लगाकर परतें बनाएं।", "गोल करके हल्का बेलें और तवे पर सेकें।"],
        mr: ["मऊ पीठ मळून ठेवा.", "पातळ पोळी लाटा.", "तूप लावून घड्या घाला.", "गोल गुंडाळून हलके लाटा आणि तव्यावर भाजा."]
    }
},
"Cheese Paratha": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 cups wheat flour", "1 cup grated cheese", "1 chopped green chilli (optional)", "Salt", "Oil or butter"],
        hi: ["2 कप गेहूं का आटा", "1 कप कद्दूकस चीज़", "1 कटी हरी मिर्च (वैकल्पिक)", "नमक", "तेल या मक्खन"],
        mr: ["२ कप गव्हाचे पीठ", "१ कप किसलेले चीज", "१ चिरलेली हिरवी मिरची (ऐच्छिक)", "मीठ", "तेल किंवा लोणी"]
    },
    method: {
        en: ["Knead a soft dough.", "Mix cheese, chilli and a little salt.", "Fill dough portions with cheese mixture.", "Roll gently and cook on a tawa until golden."],
        hi: ["नरम आटा गूंथें।", "चीज़, मिर्च और थोड़ा नमक मिलाएं।", "आटे में चीज़ की भरावन भरें।", "धीरे से बेलकर तवे पर सुनहरा होने तक सेकें।"],
        mr: ["मऊ पीठ मळा.", "चीज, मिरची आणि थोडे मीठ मिसळा.", "पिठात चीजचे सारण भरा.", "हळूवार लाटून तव्यावर सोनेरी होईपर्यंत भाजा."]
    }
},

"Kachori": {
    image: "",
    preparationTime: "25 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["2 cups maida", "1/2 cup moong dal", "1 tsp fennel seeds", "1/2 tsp chilli powder", "Salt", "Oil"],
        hi: ["2 कप मैदा", "आधा कप मूंग दाल", "1 चम्मच सौंफ", "आधा चम्मच लाल मिर्च", "नमक", "तेल"],
        mr: ["२ कप मैदा", "अर्धा कप मूग डाळ", "१ चमचा बडीशेप", "अर्धा चमचा तिखट", "मीठ", "तेल"]
    },
    method: {
        en: ["Soak and cook moong dal until soft.", "Prepare a spiced dal filling.", "Make a firm dough with maida.", "Fill dough portions, seal and shape.", "Cook until golden and crisp."],
        hi: ["मूंग दाल भिगोकर नरम पकाएं।", "दाल में मसाले मिलाकर भरावन बनाएं।", "मैदे का सख्त आटा गूंथें।", "आटे में भरावन भरकर बंद करें।", "सुनहरा और कुरकुरा होने तक पकाएं।"],
        mr: ["मूग डाळ भिजवून मऊ शिजवा.", "डाळीत मसाले घालून सारण तयार करा.", "मैद्याचे घट्ट पीठ मळा.", "पिठात सारण भरून बंद करा.", "सोनेरी आणि कुरकुरीत होईपर्यंत शिजवा."]
    }
},
"Bread Pakora": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["4 bread slices", "1 cup gram flour", "1 boiled potato", "1/2 tsp chilli powder", "Salt", "Water", "Oil"],
        hi: ["4 ब्रेड स्लाइस", "1 कप बेसन", "1 उबला आलू", "आधा चम्मच मिर्च पाउडर", "नमक", "पानी", "तेल"],
        mr: ["४ ब्रेड स्लाइस", "१ कप बेसन", "१ उकडलेला बटाटा", "अर्धा चमचा तिखट", "मीठ", "पाणी", "तेल"]
    },
    method: {
        en: ["Mash potato with spices and salt.", "Spread filling between bread slices.", "Make a smooth gram flour batter.", "Coat bread pieces in batter.", "Cook until crisp and golden."],
        hi: ["आलू को मसालों और नमक के साथ मैश करें।", "ब्रेड के बीच भरावन लगाएं।", "बेसन का घोल बनाएं।", "ब्रेड को घोल में डुबोएं।", "कुरकुरा और सुनहरा होने तक पकाएं।"],
        mr: ["बटाटा मसाले आणि मिठासोबत मॅश करा.", "ब्रेडच्या स्लाइसमध्ये सारण लावा.", "बेसनाचे पीठ तयार करा.", "ब्रेडचे तुकडे पिठात बुडवा.", "कुरकुरीत आणि सोनेरी होईपर्यंत शिजवा."]
    }
},
"Onion Pakoda": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["2 onions sliced", "1 cup gram flour", "2 tbsp rice flour", "Green chilli", "Coriander leaves", "Salt", "Water"],
        hi: ["2 प्याज कटे हुए", "1 कप बेसन", "2 बड़े चम्मच चावल का आटा", "हरी मिर्च", "धनिया पत्ती", "नमक", "पानी"],
        mr: ["२ कांदे चिरलेले", "१ कप बेसन", "२ मोठे चमचे तांदळाचे पीठ", "हिरवी मिरची", "कोथिंबीर", "मीठ", "पाणी"]
    },
    method: {
        en: ["Mix sliced onions with salt.", "Add flours, chilli and coriander.", "Add a little water to bind.", "Cook small portions until crisp and golden."],
        hi: ["कटे प्याज में नमक मिलाएं।", "बेसन, चावल का आटा, मिर्च और धनिया डालें।", "थोड़ा पानी डालकर मिलाएं।", "छोटे हिस्सों को कुरकुरा और सुनहरा होने तक पकाएं।"],
        mr: ["चिरलेल्या कांद्यात मीठ मिसळा.", "बेसन, तांदळाचे पीठ, मिरची आणि कोथिंबीर घाला.", "थोडे पाणी घालून मिश्रण एकत्र करा.", "छोटे भाग कुरकुरीत आणि सोनेरी होईपर्यंत शिजवा."]
    }
},
"Aloo Tikki": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["3 boiled potatoes", "2 tbsp breadcrumbs", "1/2 tsp cumin powder", "Chilli powder", "Salt", "Oil"],
        hi: ["3 उबले आलू", "2 बड़े चम्मच ब्रेडक्रम्ब्स", "आधा चम्मच जीरा पाउडर", "मिर्च पाउडर", "नमक", "तेल"],
        mr: ["३ उकडलेले बटाटे", "२ मोठे चमचे ब्रेडक्रम्ब्स", "अर्धा चमचा जिरेपूड", "तिखट", "मीठ", "तेल"]
    },
    method: {
        en: ["Mash boiled potatoes.", "Mix breadcrumbs and spices.", "Shape into flat round patties.", "Cook on a lightly greased pan until both sides are golden."],
        hi: ["उबले आलू मैश करें।", "ब्रेडक्रम्ब्स और मसाले मिलाएं।", "गोल चपटी टिक्की बनाएं।", "हल्के तेल वाले पैन पर दोनों तरफ सुनहरा होने तक पकाएं।"],
        mr: ["उकडलेले बटाटे मॅश करा.", "ब्रेडक्रम्ब्स आणि मसाले मिसळा.", "गोल चपट्या टिक्क्या बनवा.", "थोडे तेल लावलेल्या तव्यावर दोन्ही बाजूंनी सोनेरी होईपर्यंत शिजवा."]
    }
},
"Veg Cutlet": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["1 cup boiled mixed vegetables", "2 boiled potatoes", "1/2 cup breadcrumbs", "Chilli powder", "Salt", "Oil"],
        hi: ["1 कप उबली मिली-जुली सब्जियां", "2 उबले आलू", "आधा कप ब्रेडक्रम्ब्स", "मिर्च पाउडर", "नमक", "तेल"],
        mr: ["१ कप उकडलेल्या मिश्र भाज्या", "२ उकडलेले बटाटे", "अर्धा कप ब्रेडक्रम्ब्स", "तिखट", "मीठ", "तेल"]
    },
    method: {
        en: ["Mash potatoes and vegetables.", "Add spices and breadcrumbs.", "Shape into cutlets.", "Cook on a greased pan until golden on both sides."],
        hi: ["आलू और सब्जियां मैश करें।", "मसाले और ब्रेडक्रम्ब्स मिलाएं।", "कटलेट का आकार दें।", "हल्के तेल वाले पैन पर दोनों तरफ सुनहरा होने तक पकाएं।"],
        mr: ["बटाटे आणि भाज्या मॅश करा.", "मसाले आणि ब्रेडक्रम्ब्स मिसळा.", "कटलेटचा आकार द्या.", "थोडे तेल लावलेल्या तव्यावर दोन्ही बाजूंनी सोनेरी होईपर्यंत शिजवा."]
    }
},
"Paneer Pakoda": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["200 g paneer", "1 cup gram flour", "1/2 tsp chilli powder", "A pinch of turmeric", "Salt", "Water"],
        hi: ["200 ग्राम पनीर", "1 कप बेसन", "आधा चम्मच मिर्च पाउडर", "एक चुटकी हल्दी", "नमक", "पानी"],
        mr: ["२०० ग्रॅम पनीर", "१ कप बेसन", "अर्धा चमचा तिखट", "चिमूटभर हळद", "मीठ", "पाणी"]
    },
    method: {
        en: ["Cut paneer into cubes.", "Mix gram flour, spices, salt and water into a batter.", "Coat paneer pieces.", "Cook until the coating is crisp and golden."],
        hi: ["पनीर को टुकड़ों में काटें।", "बेसन, मसाले, नमक और पानी मिलाकर घोल बनाएं।", "पनीर के टुकड़ों पर घोल लगाएं।", "ऊपरी परत कुरकुरी और सुनहरी होने तक पकाएं।"],
        mr: ["पनीरचे तुकडे करा.", "बेसन, मसाले, मीठ आणि पाणी मिसळून पीठ तयार करा.", "पनीरचे तुकडे पिठात बुडवा.", "बाहेरील थर कुरकुरीत आणि सोनेरी होईपर्यंत शिजवा."]
    }
},
"Dahi Vada": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["1 cup urad dal", "2 cups curd", "1 tsp roasted cumin powder", "Tamarind chutney", "Salt", "Coriander"],
        hi: ["1 कप उड़द दाल", "2 कप दही", "1 चम्मच भुना जीरा पाउडर", "इमली की चटनी", "नमक", "धनिया"],
        mr: ["१ कप उडीद डाळ", "२ कप दही", "१ चमचा भाजलेल्या जिऱ्याची पूड", "चिंचेची चटणी", "मीठ", "कोथिंबीर"]
    },
    method: {
        en: ["Soak urad dal and grind to a fluffy batter.", "Shape and cook small vadas until done.", "Soak cooked vadas in warm water and gently squeeze.", "Whisk curd with a little salt.", "Serve vadas with curd, chutney and cumin powder."],
        hi: ["उड़द दाल भिगोकर फेंटकर पीसें।", "छोटे वड़े बनाकर अच्छी तरह पकाएं।", "पके वड़ों को गुनगुने पानी में भिगोकर हल्के से दबाएं।", "दही में थोड़ा नमक मिलाएं।", "दही, चटनी और जीरा पाउडर के साथ परोसें।"],
        mr: ["उडीद डाळ भिजवून हलकी वाटा.", "लहान वडे तयार करून पूर्ण शिजवा.", "शिजलेले वडे कोमट पाण्यात भिजवून हलके दाबा.", "दह्यात थोडे मीठ मिसळा.", "दही, चटणी आणि जिरेपूड घालून वाढा."]
    }
},
"Pani Puri": {
    image: "",
    preparationTime: "25 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["12 puris", "1 cup boiled potatoes", "1/2 cup boiled chickpeas", "Mint leaves", "Coriander", "Tamarind", "Chaat masala"],
        hi: ["12 पूरी", "1 कप उबले आलू", "आधा कप उबले चने", "पुदीना", "धनिया", "इमली", "चाट मसाला"],
        mr: ["१२ पुऱ्या", "१ कप उकडलेले बटाटे", "अर्धा कप उकडलेले हरभरे", "पुदिना", "कोथिंबीर", "चिंच", "चाट मसाला"]
    },
    method: {
        en: ["Prepare mint, coriander and tamarind flavoured water.", "Mix potatoes and chickpeas with chaat masala.", "Make a small opening in each puri.", "Fill with potato mixture and flavoured water.", "Serve immediately."],
        hi: ["पुदीना, धनिया और इमली का पानी तैयार करें।", "आलू और चने में चाट मसाला मिलाएं।", "हर पूरी में छोटा छेद करें।", "आलू का मिश्रण और पानी भरें।", "तुरंत परोसें।"],
        mr: ["पुदिना, कोथिंबीर आणि चिंचेचे पाणी तयार करा.", "बटाटे आणि हरभऱ्यांत चाट मसाला मिसळा.", "प्रत्येक पुरीला छोटे छिद्र करा.", "बटाट्याचे मिश्रण आणि पाणी भरा.", "लगेच वाढा."]
    }
},
"Bhel Puri": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["2 cups puffed rice", "1 chopped onion", "1 chopped tomato", "1 boiled potato", "Green chutney", "Tamarind chutney", "Sev"],
        hi: ["2 कप मुरमुरा", "1 कटा प्याज", "1 कटा टमाटर", "1 उबला आलू", "हरी चटनी", "इमली की चटनी", "सेव"],
        mr: ["२ कप चुरमुरे", "१ चिरलेला कांदा", "१ चिरलेला टोमॅटो", "१ उकडलेला बटाटा", "हिरवी चटणी", "चिंचेची चटणी", "शेव"]
    },
    method: {
        en: ["Add puffed rice to a bowl.", "Mix onion, tomato and potato.", "Add both chutneys.", "Top with sev and serve immediately."],
        hi: ["मुरमुरे एक बाउल में लें।", "प्याज, टमाटर और आलू मिलाएं।", "दोनों चटनियां डालें।", "सेव डालकर तुरंत परोसें।"],
        mr: ["एका भांड्यात चुरमुरे घ्या.", "कांदा, टोमॅटो आणि बटाटा मिसळा.", "दोन्ही चटण्या घाला.", "शेव घालून लगेच वाढा."]
    }
},
"Sev Puri": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["12 flat puris", "1 boiled potato", "1 chopped onion", "Green chutney", "Tamarind chutney", "Sev", "Coriander"],
        hi: ["12 पापड़ी", "1 उबला आलू", "1 कटा प्याज", "हरी चटनी", "इमली की चटनी", "सेव", "धनिया"],
        mr: ["१२ पुऱ्या", "१ उकडलेला बटाटा", "१ चिरलेला कांदा", "हिरवी चटणी", "चिंचेची चटणी", "शेव", "कोथिंबीर"]
    },
    method: {
        en: ["Arrange puris on a plate.", "Add potato and onion.", "Top with both chutneys.", "Add sev and coriander.", "Serve immediately."],
        hi: ["पापड़ी प्लेट में सजाएं।", "आलू और प्याज डालें।", "दोनों चटनियां डालें।", "सेव और धनिया डालें।", "तुरंत परोसें।"],
        mr: ["पुऱ्या ताटात मांडून घ्या.", "बटाटा आणि कांदा घाला.", "दोन्ही चटण्या घाला.", "शेव आणि कोथिंबीर घाला.", "लगेच वाढा."]
    }
},
"Vada Pav": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["4 pav buns", "3 boiled potatoes", "1 tsp mustard seeds", "Curry leaves", "Turmeric", "Gram flour batter", "Garlic chutney"],
        hi: ["4 पाव", "3 उबले आलू", "1 चम्मच राई", "करी पत्ता", "हल्दी", "बेसन का घोल", "लहसुन की चटनी"],
        mr: ["४ पाव", "३ उकडलेले बटाटे", "१ चमचा मोहरी", "कढीपत्ता", "हळद", "बेसनाचे पीठ", "लसूण चटणी"]
    },
    method: {
        en: ["Mash potatoes and prepare a spiced filling.", "Shape into round balls.", "Coat in gram flour batter.", "Cook until golden and cooked through.", "Serve inside pav with garlic chutney."],
        hi: ["आलू मैश करके मसालेदार भरावन बनाएं।", "गोल गोले बनाएं।", "बेसन के घोल में डुबोएं।", "सुनहरा और अच्छी तरह पकने तक पकाएं।", "लहसुन की चटनी के साथ पाव में परोसें।"],
        mr: ["बटाटे मॅश करून मसालेदार सारण तयार करा.", "गोल गोळे बनवा.", "बेसनाच्या पिठात बुडवा.", "सोनेरी आणि पूर्ण शिजेपर्यंत शिजवा.", "लसूण चटणीसोबत पावमध्ये वाढा."]
    }
},
"Dabeli": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["4 pav buns", "2 boiled potatoes", "2 tbsp dabeli masala", "Tamarind chutney", "Chopped onion", "Roasted peanuts", "Sev"],
        hi: ["4 पाव", "2 उबले आलू", "2 बड़े चम्मच डाबेली मसाला", "इमली की चटनी", "कटा प्याज", "भुनी मूंगफली", "सेव"],
        mr: ["४ पाव", "२ उकडलेले बटाटे", "२ मोठे चमचे दाबेली मसाला", "चिंचेची चटणी", "चिरलेला कांदा", "भाजलेले शेंगदाणे", "शेव"]
    },
    method: {
        en: ["Mash potatoes with dabeli masala.", "Spread tamarind chutney inside pav.", "Add potato filling, onion and peanuts.", "Toast pav lightly.", "Top with sev and serve."],
        hi: ["आलू में डाबेली मसाला मिलाकर मैश करें।", "पाव में इमली की चटनी लगाएं।", "आलू की भरावन, प्याज और मूंगफली डालें।", "पाव को हल्का सेंकें।", "सेव डालकर परोसें।"],
        mr: ["बटाट्यात दाबेली मसाला मिसळून मॅश करा.", "पावमध्ये चिंचेची चटणी लावा.", "बटाट्याचे सारण, कांदा आणि शेंगदाणे घाला.", "पाव हलका भाजा.", "शेव घालून वाढा."]
    }
},
"Spring Roll": {
    image: "",
    preparationTime: "25 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["8 spring roll sheets", "1 cup shredded cabbage", "1/2 cup carrot", "1/2 cup capsicum", "1 tbsp soy sauce", "Salt"],
        hi: ["8 स्प्रिंग रोल शीट", "1 कप कटी पत्ता गोभी", "आधा कप गाजर", "आधा कप शिमला मिर्च", "1 बड़ा चम्मच सोया सॉस", "नमक"],
        mr: ["८ स्प्रिंग रोल शीट", "१ कप चिरलेली कोबी", "अर्धा कप गाजर", "अर्धा कप ढोबळी मिरची", "१ मोठा चमचा सोया सॉस", "मीठ"]
    },
    method: {
        en: ["Cook vegetables briefly with soy sauce and salt.", "Cool the filling.", "Place filling on each sheet and fold securely.", "Cook until crisp and golden."],
        hi: ["सब्जियों को सोया सॉस और नमक के साथ हल्का पकाएं।", "भरावन ठंडी करें।", "हर शीट में भरावन रखकर अच्छी तरह मोड़ें।", "कुरकुरा और सुनहरा होने तक पकाएं।"],
        mr: ["भाज्या सोया सॉस आणि मीठ घालून थोड्या शिजवा.", "सारण थंड करा.", "प्रत्येक शीटमध्ये सारण ठेवून व्यवस्थित गुंडाळा.", "कुरकुरीत आणि सोनेरी होईपर्यंत शिजवा."]
    }
},
"French Fries": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["3 potatoes", "Salt", "1/2 tsp black pepper", "Oil"],
        hi: ["3 आलू", "नमक", "आधा चम्मच काली मिर्च", "तेल"],
        mr: ["३ बटाटे", "मीठ", "अर्धा चमचा काळी मिरी", "तेल"]
    },
    method: {
        en: ["Cut potatoes into even sticks.", "Rinse and dry them well.", "Cook until golden and crisp.", "Season with salt and pepper."],
        hi: ["आलू को एक जैसे लंबे टुकड़ों में काटें।", "धोकर अच्छी तरह सुखाएं।", "सुनहरा और कुरकुरा होने तक पकाएं।", "नमक और काली मिर्च डालें।"],
        mr: ["बटाट्याच्या सारख्या आकाराच्या काड्या करा.", "धुऊन चांगले कोरडे करा.", "सोनेरी आणि कुरकुरीत होईपर्यंत शिजवा.", "मीठ आणि काळी मिरी घाला."]
    }
},
"Cheese Balls": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["1 cup grated cheese", "2 boiled potatoes", "1/2 cup breadcrumbs", "1 tbsp cornflour", "Salt", "Pepper"],
        hi: ["1 कप कद्दूकस चीज़", "2 उबले आलू", "आधा कप ब्रेडक्रम्ब्स", "1 बड़ा चम्मच कॉर्नफ्लोर", "नमक", "काली मिर्च"],
        mr: ["१ कप किसलेले चीज", "२ उकडलेले बटाटे", "अर्धा कप ब्रेडक्रम्ब्स", "१ मोठा चमचा कॉर्नफ्लोअर", "मीठ", "काळी मिरी"]
    },
    method: {
        en: ["Mash potatoes.", "Mix cheese, cornflour, breadcrumbs and seasoning.", "Shape into small balls.", "Cook until golden and crisp."],
        hi: ["आलू मैश करें।", "चीज़, कॉर्नफ्लोर, ब्रेडक्रम्ब्स और मसाले मिलाएं।", "छोटे गोले बनाएं।", "सुनहरा और कुरकुरा होने तक पकाएं।"],
        mr: ["बटाटे मॅश करा.", "चीज, कॉर्नफ्लोअर, ब्रेडक्रम्ब्स आणि मसाले मिसळा.", "लहान गोळे बनवा.", "सोनेरी आणि कुरकुरीत होईपर्यंत शिजवा."]
    }
},
"Veg Momos": {
    image: "",
    preparationTime: "25 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["1 cup maida", "1 cup finely chopped cabbage", "1/2 cup carrot", "1/2 cup capsicum", "Salt", "Pepper"],
        hi: ["1 कप मैदा", "1 कप बारीक कटी पत्ता गोभी", "आधा कप गाजर", "आधा कप शिमला मिर्च", "नमक", "काली मिर्च"],
        mr: ["१ कप मैदा", "१ कप बारीक चिरलेली कोबी", "अर्धा कप गाजर", "अर्धा कप ढोबळी मिरची", "मीठ", "काळी मिरी"]
    },
    method: {
        en: ["Knead a firm dough.", "Cook vegetables briefly with seasoning.", "Roll small wrappers and add filling.", "Fold and seal the momos.", "Steam until the dough is cooked."],
        hi: ["मैदे का सख्त आटा गूंथें।", "सब्जियों को मसालों के साथ हल्का पकाएं।", "छोटी पूरियां बेलकर भरावन रखें।", "मोमोज को मोड़कर बंद करें।", "आटा पकने तक भाप में पकाएं।"],
        mr: ["मैद्याचे घट्ट पीठ मळा.", "भाज्या मसाल्यांसह थोड्या शिजवा.", "लहान पातळ पुऱ्या लाटून सारण भरा.", "मोमोज दुमडून बंद करा.", "पीठ शिजेपर्यंत वाफवून घ्या."]
    }
},
"Bread Roll": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["6 bread slices", "2 boiled potatoes", "1/2 tsp cumin", "Chilli powder", "Salt", "Water"],
        hi: ["6 ब्रेड स्लाइस", "2 उबले आलू", "आधा चम्मच जीरा", "मिर्च पाउडर", "नमक", "पानी"],
        mr: ["६ ब्रेड स्लाइस", "२ उकडलेले बटाटे", "अर्धा चमचा जिरे", "तिखट", "मीठ", "पाणी"]
    },
    method: {
        en: ["Mash potatoes with spices.", "Flatten bread slices lightly with a little water.", "Place filling and roll securely.", "Cook until crisp and golden."],
        hi: ["आलू में मसाले मिलाकर मैश करें।", "ब्रेड स्लाइस को थोड़े पानी से हल्का नरम करें।", "भरावन रखकर रोल बनाएं।", "कुरकुरा और सुनहरा होने तक पकाएं।"],
        mr: ["बटाट्यात मसाले मिसळून मॅश करा.", "ब्रेड स्लाइस थोड्या पाण्याने हलक्या मऊ करा.", "सारण ठेवून रोल तयार करा.", "कुरकुरीत आणि सोनेरी होईपर्यंत शिजवा."]
    }
},
"Potato Wedges": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "25 minutes",
    ingredients: {
        en: ["3 potatoes", "1 tbsp oil", "1/2 tsp paprika", "Black pepper", "Salt"],
        hi: ["3 आलू", "1 बड़ा चम्मच तेल", "आधा चम्मच पपरिका", "काली मिर्च", "नमक"],
        mr: ["३ बटाटे", "१ मोठा चमचा तेल", "अर्धा चमचा पाप्रिका", "काळी मिरी", "मीठ"]
    },
    method: {
        en: ["Cut potatoes into wedges.", "Mix with oil and seasoning.", "Arrange in a single layer on a baking tray.", "Bake until tender inside and crisp outside."],
        hi: ["आलू को वेजेज में काटें।", "तेल और मसाले मिलाएं।", "बेकिंग ट्रे में एक परत में रखें।", "अंदर से नरम और बाहर से कुरकुरा होने तक बेक करें।"],
        mr: ["बटाट्याच्या फोडी करा.", "तेल आणि मसाले मिसळा.", "बेकिंग ट्रेमध्ये एका थरात ठेवा.", "आतून मऊ आणि बाहेरून कुरकुरीत होईपर्यंत बेक करा."]
    }
},
"Hara Bhara Kabab": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["1 cup spinach", "1/2 cup peas", "2 boiled potatoes", "1/2 cup breadcrumbs", "Green chilli", "Salt"],
        hi: ["1 कप पालक", "आधा कप मटर", "2 उबले आलू", "आधा कप ब्रेडक्रम्ब्स", "हरी मिर्च", "नमक"],
        mr: ["१ कप पालक", "अर्धा कप मटार", "२ उकडलेले बटाटे", "अर्धा कप ब्रेडक्रम्ब्स", "हिरवी मिरची", "मीठ"]
    },
    method: {
        en: ["Blanch spinach and cook peas.", "Mash spinach, peas and potatoes.", "Mix breadcrumbs and seasoning.", "Shape into kababs.", "Cook on a lightly greased pan until golden."],
        hi: ["पालक को हल्का उबालें और मटर पकाएं।", "पालक, मटर और आलू मैश करें।", "ब्रेडक्रम्ब्स और मसाले मिलाएं।", "कबाब का आकार दें।", "हल्के तेल वाले पैन पर सुनहरा होने तक पकाएं।"],
        mr: ["पालक थोडा उकळून घ्या आणि मटार शिजवा.", "पालक, मटार आणि बटाटे मॅश करा.", "ब्रेडक्रम्ब्स आणि मसाले मिसळा.", "कबाबचा आकार द्या.", "थोडे तेल लावलेल्या तव्यावर सोनेरी होईपर्यंत शिजवा."]
    }
},
"Cheese Toast": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["4 bread slices", "1 cup grated cheese", "1 chopped capsicum", "1 chopped onion", "Black pepper"],
        hi: ["4 ब्रेड स्लाइस", "1 कप कद्दूकस चीज़", "1 कटी शिमला मिर्च", "1 कटा प्याज", "काली मिर्च"],
        mr: ["४ ब्रेड स्लाइस", "१ कप किसलेले चीज", "१ चिरलेली ढोबळी मिरची", "१ चिरलेला कांदा", "काळी मिरी"]
    },
    method: {
        en: ["Mix cheese, capsicum, onion and pepper.", "Spread mixture over bread.", "Toast in a pan or toaster until cheese melts.", "Serve warm."],
        hi: ["चीज़, शिमला मिर्च, प्याज और काली मिर्च मिलाएं।", "ब्रेड पर मिश्रण फैलाएं।", "पैन या टोस्टर में चीज़ पिघलने तक सेकें।", "गरम परोसें।"],
        mr: ["चीज, ढोबळी मिरची, कांदा आणि काळी मिरी मिसळा.", "ब्रेडवर मिश्रण पसरवा.", "चीज वितळेपर्यंत पॅन किंवा टोस्टरमध्ये भाजा.", "गरम वाढा."]
    }
},
"Masala Papad": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "5 minutes",
    ingredients: {
        en: ["4 papads", "1 chopped onion", "1 chopped tomato", "Coriander leaves", "Chaat masala", "Lemon juice"],
        hi: ["4 पापड़", "1 कटा प्याज", "1 कटा टमाटर", "धनिया पत्ती", "चाट मसाला", "नींबू का रस"],
        mr: ["४ पापड", "१ चिरलेला कांदा", "१ चिरलेला टोमॅटो", "कोथिंबीर", "चाट मसाला", "लिंबाचा रस"]
    },
    method: {
        en: ["Roast papads until crisp.", "Mix onion, tomato, coriander and seasoning.", "Spread mixture over papads.", "Serve immediately."],
        hi: ["पापड़ को कुरकुरा होने तक सेंकें।", "प्याज, टमाटर, धनिया और मसाले मिलाएं।", "मिश्रण पापड़ पर डालें।", "तुरंत परोसें।"],
        mr: ["पापड कुरकुरीत होईपर्यंत भाजा.", "कांदा, टोमॅटो, कोथिंबीर आणि मसाले मिसळा.", "मिश्रण पापडावर घाला.", "लगेच वाढा."]
    }
},
"Chilli Paneer": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["200 g paneer", "1 capsicum", "1 onion", "1 tbsp soy sauce", "1 tbsp tomato sauce", "1 tsp cornflour", "Salt"],
        hi: ["200 ग्राम पनीर", "1 शिमला मिर्च", "1 प्याज", "1 बड़ा चम्मच सोया सॉस", "1 बड़ा चम्मच टमाटर सॉस", "1 चम्मच कॉर्नफ्लोर", "नमक"],
        mr: ["२०० ग्रॅम पनीर", "१ ढोबळी मिरची", "१ कांदा", "१ मोठा चमचा सोया सॉस", "१ मोठा चमचा टोमॅटो सॉस", "१ चमचा कॉर्नफ्लोअर", "मीठ"]
    },
    method: {
        en: ["Cut paneer and vegetables into cubes.", "Mix sauces and cornflour with a little water.", "Cook onion and capsicum briefly.", "Add paneer and sauce mixture.", "Cook until the sauce thickens."],
        hi: ["पनीर और सब्जियां टुकड़ों में काटें।", "सॉस और कॉर्नफ्लोर को थोड़े पानी में मिलाएं।", "प्याज और शिमला मिर्च हल्का पकाएं।", "पनीर और सॉस का मिश्रण डालें।", "सॉस गाढ़ा होने तक पकाएं।"],
        mr: ["पनीर आणि भाज्यांचे तुकडे करा.", "सॉस आणि कॉर्नफ्लोअर थोड्या पाण्यात मिसळा.", "कांदा आणि ढोबळी मिरची थोडी शिजवा.", "पनीर आणि सॉसचे मिश्रण घाला.", "सॉस घट्ट होईपर्यंत शिजवा."]
    }
},
"Veg Manchurian": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["1 cup grated cabbage", "1/2 cup grated carrot", "2 tbsp cornflour", "2 tbsp maida", "1 onion", "1 tbsp soy sauce", "Salt"],
        hi: ["1 कप कद्दूकस पत्ता गोभी", "आधा कप कद्दूकस गाजर", "2 बड़े चम्मच कॉर्नफ्लोर", "2 बड़े चम्मच मैदा", "1 प्याज", "1 बड़ा चम्मच सोया सॉस", "नमक"],
        mr: ["१ कप किसलेली कोबी", "अर्धा कप किसलेले गाजर", "२ मोठे चमचे कॉर्नफ्लोअर", "२ मोठे चमचे मैदा", "१ कांदा", "१ मोठा चमचा सोया सॉस", "मीठ"]
    },
    method: {
        en: ["Mix cabbage, carrot, flours and seasoning.", "Shape into small balls.", "Cook balls until firm and golden.", "Prepare a sauce with onion and soy sauce.", "Add balls and coat with sauce."],
        hi: ["पत्ता गोभी, गाजर, आटे और मसाले मिलाएं।", "छोटे गोले बनाएं।", "गोले सुनहरे और पकने तक पकाएं।", "प्याज और सोया सॉस से सॉस बनाएं।", "गोले डालकर सॉस में मिलाएं।"],
        mr: ["कोबी, गाजर, पीठे आणि मसाले मिसळा.", "लहान गोळे तयार करा.", "गोळे सोनेरी आणि शिजेपर्यंत शिजवा.", "कांदा आणि सोया सॉस वापरून सॉस तयार करा.", "गोळे घालून सॉसमध्ये मिसळा."]
    }
},
"Aloo Chaat": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["3 potatoes", "1/2 tsp cumin powder", "1/2 tsp chaat masala", "Lemon juice", "Coriander leaves", "Salt"],
        hi: ["3 आलू", "आधा चम्मच जीरा पाउडर", "आधा चम्मच चाट मसाला", "नींबू का रस", "धनिया पत्ती", "नमक"],
        mr: ["३ बटाटे", "अर्धा चमचा जिरेपूड", "अर्धा चमचा चाट मसाला", "लिंबाचा रस", "कोथिंबीर", "मीठ"]
    },
    method: {
        en: ["Boil and cube the potatoes.", "Cook pieces in a pan until lightly golden.", "Add cumin powder, chaat masala and salt.", "Finish with lemon juice and coriander."],
        hi: ["आलू उबालकर टुकड़ों में काटें।", "पैन में हल्का सुनहरा होने तक पकाएं।", "जीरा पाउडर, चाट मसाला और नमक डालें।", "नींबू का रस और धनिया डालकर परोसें।"],
        mr: ["बटाटे उकडून तुकडे करा.", "पॅनमध्ये हलके सोनेरी होईपर्यंत शिजवा.", "जिरेपूड, चाट मसाला आणि मीठ घाला.", "लिंबाचा रस आणि कोथिंबीर घालून वाढा."]
    }
},
"Mango Shake": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 cup chopped mango", "1 cup milk", "2 tsp sugar", "Ice cubes"],
        hi: ["1 कप कटे आम", "1 कप दूध", "2 चम्मच चीनी", "बर्फ"],
        mr: ["1 कप चिरलेला आंबा", "1 कप दूध", "2 चमचे साखर", "बर्फ"]
    },
    method: {
        en: ["Add mango, milk and sugar to a blender.", "Blend until smooth.", "Pour into a glass and serve."],
        hi: ["मिक्सर में आम, दूध और चीनी डालें।", "अच्छी तरह पीस लें।", "गिलास में डालकर परोसें।"],
        mr: ["मिक्सरमध्ये आंबा, दूध आणि साखर घाला.", "छान एकजीव होईपर्यंत फिरवा.", "ग्लासमध्ये ओतून सर्व्ह करा."]
    }
},
"Banana Shake": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 banana", "1 cup milk", "2 tsp sugar", "Ice cubes"],
        hi: ["1 केला", "1 कप दूध", "2 चम्मच चीनी", "बर्फ"],
        mr: ["1 केळे", "1 कप दूध", "2 चमचे साखर", "बर्फ"]
    },
    method: {
        en: ["Peel and slice the banana.", "Blend with milk and sugar.", "Serve fresh."],
        hi: ["केले को छीलकर काट लें।", "दूध और चीनी के साथ पीस लें।", "ताज़ा परोसें।"],
        mr: ["केळ्याची साल काढून तुकडे करा.", "दूध आणि साखरेसोबत मिक्सरमध्ये फिरवा.", "ताजे सर्व्ह करा."]
    }
},
"Chocolate Shake": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 cup milk", "2 tbsp chocolate syrup", "1 scoop chocolate ice cream"],
        hi: ["1 कप दूध", "2 बड़े चम्मच चॉकलेट सिरप", "1 स्कूप चॉकलेट आइसक्रीम"],
        mr: ["1 कप दूध", "2 मोठे चमचे चॉकलेट सिरप", "1 स्कूप चॉकलेट आईस्क्रीम"]
    },
    method: {
        en: ["Add all ingredients to a blender.", "Blend until creamy.", "Pour into a glass and serve."],
        hi: ["सभी सामग्री मिक्सर में डालें।", "क्रीमी होने तक पीसें।", "गिलास में डालकर परोसें।"],
        mr: ["सर्व साहित्य मिक्सरमध्ये घाला.", "मऊ आणि क्रीमी होईपर्यंत फिरवा.", "ग्लासमध्ये ओतून सर्व्ह करा."]
    }
},
"Cold Coffee": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 cup chilled milk", "1 tsp instant coffee", "2 tsp sugar", "Ice cubes"],
        hi: ["1 कप ठंडा दूध", "1 चम्मच इंस्टेंट कॉफी", "2 चम्मच चीनी", "बर्फ"],
        mr: ["1 कप थंड दूध", "1 चमचा इंस्टंट कॉफी", "2 चमचे साखर", "बर्फ"]
    },
    method: {
        en: ["Add milk, coffee, sugar and ice to a blender.", "Blend until frothy.", "Serve chilled."],
        hi: ["दूध, कॉफी, चीनी और बर्फ मिक्सर में डालें।", "झाग आने तक पीसें।", "ठंडा परोसें।"],
        mr: ["दूध, कॉफी, साखर आणि बर्फ मिक्सरमध्ये घाला.", "फेस येईपर्यंत फिरवा.", "थंड सर्व्ह करा."]
    }
},
"Masala Tea": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["1 cup water", "1 cup milk", "2 tsp tea leaves", "2 tsp sugar", "Crushed ginger and cardamom"],
        hi: ["1 कप पानी", "1 कप दूध", "2 चम्मच चायपत्ती", "2 चम्मच चीनी", "कुटी अदरक और इलायची"],
        mr: ["1 कप पाणी", "1 कप दूध", "2 चमचे चहापत्ती", "2 चमचे साखर", "ठेचलेले आले आणि वेलची"]
    },
    method: {
        en: ["Boil water with ginger and cardamom.", "Add tea leaves and simmer.", "Add milk and sugar, cook briefly, then strain."],
        hi: ["पानी में अदरक और इलायची उबालें।", "चायपत्ती डालकर पकाएँ।", "दूध और चीनी डालें, थोड़ी देर पकाकर छान लें।"],
        mr: ["पाण्यात आले आणि वेलची उकळा.", "चहापत्ती घालून उकळू द्या.", "दूध आणि साखर घालून थोडे शिजवा व गाळून घ्या."]
    }
},
"Lemonade": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 lemon", "2 glasses water", "2 tsp sugar", "A pinch of salt"],
        hi: ["1 नींबू", "2 गिलास पानी", "2 चम्मच चीनी", "थोड़ा नमक"],
        mr: ["1 लिंबू", "2 ग्लास पाणी", "2 चमचे साखर", "चिमूटभर मीठ"]
    },
    method: {
        en: ["Squeeze lemon juice into water.", "Add sugar and salt.", "Mix well and serve chilled."],
        hi: ["पानी में नींबू का रस निचोड़ें।", "चीनी और नमक डालें।", "अच्छी तरह मिलाकर ठंडा परोसें।"],
        mr: ["पाण्यात लिंबाचा रस पिळा.", "साखर आणि मीठ घाला.", "छान मिसळून थंड सर्व्ह करा."]
    }
},
"Jaljeera": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["2 glasses water", "1 tbsp mint leaves", "1 tsp roasted cumin powder", "1 tbsp lemon juice", "Black salt to taste"],
        hi: ["2 गिलास पानी", "1 बड़ा चम्मच पुदीना", "1 चम्मच भुना जीरा पाउडर", "1 बड़ा चम्मच नींबू रस", "काला नमक स्वादानुसार"],
        mr: ["2 ग्लास पाणी", "1 मोठा चमचा पुदिना", "1 चमचा भाजलेल्या जिऱ्याची पूड", "1 मोठा चमचा लिंबाचा रस", "काळे मीठ चवीनुसार"]
    },
    method: {
        en: ["Blend mint with a little water.", "Mix with remaining water and other ingredients.", "Strain and serve chilled."],
        hi: ["पुदीने को थोड़े पानी के साथ पीसें।", "बाकी पानी और अन्य सामग्री मिलाएँ।", "छानकर ठंडा परोसें।"],
        mr: ["पुदिना थोड्या पाण्यासोबत वाटा.", "उरलेले पाणी आणि इतर साहित्य मिसळा.", "गाळून थंड सर्व्ह करा."]
    }
},
"Buttermilk (Chaas)": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1/2 cup curd", "1 cup water", "1/4 tsp roasted cumin powder", "Salt", "Chopped coriander"],
        hi: ["1/2 कप दही", "1 कप पानी", "1/4 चम्मच भुना जीरा पाउडर", "नमक", "कटा धनिया"],
        mr: ["1/2 कप दही", "1 कप पाणी", "1/4 चमचा भाजलेल्या जिऱ्याची पूड", "मीठ", "चिरलेली कोथिंबीर"]
    },
    method: {
        en: ["Whisk curd with water.", "Add cumin powder, salt and coriander.", "Mix and serve chilled."],
        hi: ["दही को पानी के साथ फेंटें।", "जीरा पाउडर, नमक और धनिया डालें।", "मिलाकर ठंडा परोसें।"],
        mr: ["दही पाण्यासोबत घुसळा.", "जिऱ्याची पूड, मीठ आणि कोथिंबीर घाला.", "मिसळून थंड सर्व्ह करा."]
    }
},
"Sweet Lassi": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 cup curd", "1/2 cup chilled water", "2 tbsp sugar", "A pinch of cardamom powder"],
        hi: ["1 कप दही", "1/2 कप ठंडा पानी", "2 बड़े चम्मच चीनी", "चुटकीभर इलायची पाउडर"],
        mr: ["1 कप दही", "1/2 कप थंड पाणी", "2 मोठे चमचे साखर", "चिमूटभर वेलची पूड"]
    },
    method: {
        en: ["Add curd, water and sugar to a blender.", "Blend until smooth.", "Add cardamom and serve chilled."],
        hi: ["दही, पानी और चीनी मिक्सर में डालें।", "अच्छी तरह पीसें।", "इलायची डालकर ठंडा परोसें।"],
        mr: ["दही, पाणी आणि साखर मिक्सरमध्ये घाला.", "छान एकजीव होईपर्यंत फिरवा.", "वेलची घालून थंड सर्व्ह करा."]
    }
},
"Mango Lassi": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1/2 cup mango pulp", "1 cup curd", "1 tbsp sugar", "A little chilled water"],
        hi: ["1/2 कप आम का गूदा", "1 कप दही", "1 बड़ा चम्मच चीनी", "थोड़ा ठंडा पानी"],
        mr: ["1/2 कप आंब्याचा गर", "1 कप दही", "1 मोठा चमचा साखर", "थोडे थंड पाणी"]
    },
    method: {
        en: ["Add mango pulp, curd and sugar to a blender.", "Blend until smooth.", "Add water if needed and serve chilled."],
        hi: ["आम का गूदा, दही और चीनी मिक्सर में डालें।", "अच्छी तरह पीसें।", "ज़रूरत हो तो पानी डालें और ठंडा परोसें।"],
        mr: ["आंब्याचा गर, दही आणि साखर मिक्सरमध्ये घाला.", "छान फिरवून घ्या.", "गरज असल्यास पाणी घालून थंड सर्व्ह करा."]
    }
},
"Rose Milk": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 glass chilled milk", "2 tsp rose syrup", "Ice cubes"],
        hi: ["1 गिलास ठंडा दूध", "2 चम्मच गुलाब सिरप", "बर्फ"],
        mr: ["1 ग्लास थंड दूध", "2 चमचे गुलाब सिरप", "बर्फ"]
    },
    method: {
        en: ["Pour milk into a glass.", "Add rose syrup and mix well.", "Add ice and serve."],
        hi: ["गिलास में दूध डालें।", "गुलाब सिरप डालकर मिलाएँ।", "बर्फ डालकर परोसें।"],
        mr: ["ग्लासमध्ये दूध घाला.", "गुलाब सिरप घालून मिसळा.", "बर्फ घालून सर्व्ह करा."]
    }
},
"Badam Milk": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["1 cup milk", "5 soaked almonds", "1 tsp sugar", "A pinch of cardamom powder"],
        hi: ["1 कप दूध", "5 भीगे बादाम", "1 चम्मच चीनी", "चुटकीभर इलायची पाउडर"],
        mr: ["1 कप दूध", "5 भिजवलेले बदाम", "1 चमचा साखर", "चिमूटभर वेलची पूड"]
    },
    method: {
        en: ["Peel and grind soaked almonds with a little milk.", "Warm the remaining milk and add almond paste and sugar.", "Stir, add cardamom and serve."],
        hi: ["भीगे बादाम छीलकर थोड़े दूध के साथ पीसें।", "बाकी दूध गर्म करके बादाम पेस्ट और चीनी डालें।", "चलाएँ, इलायची डालें और परोसें।"],
        mr: ["भिजवलेले बदाम सोलून थोड्या दुधासोबत वाटा.", "उरलेले दूध गरम करून बदामाची पेस्ट आणि साखर घाला.", "ढवळा, वेलची घाला आणि सर्व्ह करा."]
    }
},
"Coconut Water": {
    image: "",
    preparationTime: "2 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["1 fresh tender coconut"],
        hi: ["1 ताजा नारियल"],
        mr: ["1 ताजे शहाळे"]
    },
    method: {
        en: ["Ask an adult to open the coconut safely.", "Pour the coconut water into a glass.", "Serve fresh."],
        hi: ["नारियल सुरक्षित तरीके से खुलवाने के लिए किसी बड़े की मदद लें।", "नारियल पानी गिलास में डालें।", "ताज़ा परोसें।"],
        mr: ["शहाळे सुरक्षितपणे उघडण्यासाठी मोठ्यांची मदत घ्या.", "नारळाचे पाणी ग्लासमध्ये ओता.", "ताजे सर्व्ह करा."]
    }
},
"Orange Juice": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["2 oranges"],
        hi: ["2 संतरे"],
        mr: ["2 संत्री"]
    },
    method: {
        en: ["Wash and peel the oranges.", "Remove seeds and blend or squeeze.", "Strain if desired and serve fresh."],
        hi: ["संतरे धोकर छीलें।", "बीज निकालकर रस निकालें।", "चाहें तो छानकर ताज़ा परोसें।"],
        mr: ["संत्री धुऊन सोलून घ्या.", "बिया काढून रस काढा.", "हवे असल्यास गाळून ताजे सर्व्ह करा."]
    }
},
"Watermelon Juice": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["2 cups chopped watermelon", "A few mint leaves (optional)"],
        hi: ["2 कप कटे तरबूज", "कुछ पुदीने की पत्तियाँ (वैकल्पिक)"],
        mr: ["2 कप चिरलेला कलिंगड", "काही पुदिन्याची पाने (ऐच्छिक)"]
    },
    method: {
        en: ["Remove seeds from watermelon.", "Blend until smooth.", "Strain if desired and serve fresh."],
        hi: ["तरबूज के बीज निकालें।", "मिक्सर में अच्छी तरह पीसें।", "चाहें तो छानकर ताज़ा परोसें।"],
        mr: ["कलिंगडाच्या बिया काढा.", "मिक्सरमध्ये छान फिरवून घ्या.", "हवे असल्यास गाळून ताजे सर्व्ह करा."]
    }
},
"Gulab Jamun": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "25 minutes",
    ingredients: {
        en: ["1 cup milk powder", "1/4 cup flour", "2 tbsp ghee", "Milk as needed", "1 cup sugar", "1 cup water", "Cardamom"],
        hi: ["1 कप मिल्क पाउडर", "1/4 कप मैदा", "2 बड़े चम्मच घी", "ज़रूरत अनुसार दूध", "1 कप चीनी", "1 कप पानी", "इलायची"],
        mr: ["1 कप मिल्क पावडर", "1/4 कप मैदा", "2 मोठे चमचे तूप", "गरजेनुसार दूध", "1 कप साखर", "1 कप पाणी", "वेलची"]
    },
    method: {
        en: ["Mix milk powder, flour and ghee.", "Add milk gradually and make a soft dough.", "Shape small balls and cook until golden.", "Prepare sugar syrup and soak the balls in it."],
        hi: ["मिल्क पाउडर, मैदा और घी मिलाएँ।", "थोड़ा-थोड़ा दूध डालकर नरम आटा बनाएँ।", "छोटी गोलियाँ बनाकर सुनहरा होने तक पकाएँ।", "चीनी की चाशनी बनाकर गोलियों को उसमें डालें।"],
        mr: ["मिल्क पावडर, मैदा आणि तूप मिसळा.", "थोडे थोडे दूध घालून मऊ पीठ मळा.", "लहान गोळे करून सोनेरी होईपर्यंत तळा.", "साखरेचा पाक करून गोळे त्यात भिजवा."]
    }
},
"Rasgulla": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["1 litre milk", "2 tbsp lemon juice", "1 cup sugar", "4 cups water"],
        hi: ["1 लीटर दूध", "2 बड़े चम्मच नींबू रस", "1 कप चीनी", "4 कप पानी"],
        mr: ["1 लिटर दूध", "2 मोठे चमचे लिंबाचा रस", "1 कप साखर", "4 कप पाणी"]
    },
    method: {
        en: ["Prepare chenna by curdling milk with lemon juice.", "Drain and knead until smooth.", "Shape small balls.", "Cook in boiling sugar syrup until spongy."],
        hi: ["नींबू रस डालकर दूध से छैना बनाएँ।", "पानी निकालकर चिकना होने तक मसलें।", "छोटी गोलियाँ बनाएँ।", "उबलती चाशनी में पकाएँ।"],
        mr: ["लिंबाचा रस घालून दुधापासून छेना तयार करा.", "पाणी काढून मऊ होईपर्यंत मळा.", "लहान गोळे तयार करा.", "उकळत्या पाकात शिजवा."]
    }
},
"Jalebi": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["1 cup flour", "2 tbsp curd", "1 tsp cornflour", "Water as needed", "1 cup sugar", "Oil or ghee"],
        hi: ["1 कप मैदा", "2 बड़े चम्मच दही", "1 चम्मच कॉर्नफ्लोर", "ज़रूरत अनुसार पानी", "1 कप चीनी", "तेल या घी"],
        mr: ["1 कप मैदा", "2 मोठे चमचे दही", "1 चमचा कॉर्नफ्लोअर", "गरजेनुसार पाणी", "1 कप साखर", "तेल किंवा तूप"]
    },
    method: {
        en: ["Mix flour, curd, cornflour and water into a smooth batter.", "Rest the batter.", "Prepare sugar syrup.", "Pipe spirals into warm oil and cook until crisp.", "Dip briefly in syrup."],
        hi: ["मैदा, दही, कॉर्नफ्लोर और पानी मिलाकर घोल बनाएँ।", "घोल को कुछ देर रखें।", "चीनी की चाशनी बनाएँ।", "गर्म तेल में गोल आकार डालकर कुरकुरा पकाएँ।", "थोड़ी देर चाशनी में डालें।"],
        mr: ["मैदा, दही, कॉर्नफ्लोअर आणि पाणी मिसळून पीठ तयार करा.", "पीठ थोडा वेळ बाजूला ठेवा.", "साखरेचा पाक तयार करा.", "गरम तेलात गोल आकार देऊन कुरकुरीत तळा.", "थोडा वेळ पाकात बुडवा."]
    }
},
"Kaju Katli": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["1 cup cashews", "1/2 cup sugar", "1/4 cup water", "1 tsp ghee"],
        hi: ["1 कप काजू", "1/2 कप चीनी", "1/4 कप पानी", "1 चम्मच घी"],
        mr: ["1 कप काजू", "1/2 कप साखर", "1/4 कप पाणी", "1 चमचा तूप"]
    },
    method: {
        en: ["Grind cashews into a fine powder.", "Prepare a sugar syrup.", "Mix in cashew powder and stir until dough forms.", "Cool slightly, roll and cut into diamonds."],
        hi: ["काजू का बारीक पाउडर बनाएँ।", "चीनी की चाशनी बनाएँ।", "काजू पाउडर डालकर आटा बनने तक चलाएँ।", "थोड़ा ठंडा करके बेलें और टुकड़े काटें।"],
        mr: ["काजूची बारीक पूड करा.", "साखरेचा पाक तयार करा.", "काजूची पूड घालून गोळा तयार होईपर्यंत ढवळा.", "थोडे थंड करून लाटा आणि काप करा."]
    }
},
"Rasmalai": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    ingredients: {
        en: ["8 rasgullas", "2 cups milk", "3 tbsp sugar", "Cardamom powder", "Chopped almonds"],
        hi: ["8 रसगुल्ले", "2 कप दूध", "3 बड़े चम्मच चीनी", "इलायची पाउडर", "कटे बादाम"],
        mr: ["8 रसगुल्ले", "2 कप दूध", "3 मोठे चमचे साखर", "वेलची पूड", "चिरलेले बदाम"]
    },
    method: {
        en: ["Boil milk and simmer until slightly thick.", "Add sugar and cardamom.", "Gently squeeze syrup from rasgullas.", "Add them to the milk and chill."],
        hi: ["दूध उबालकर थोड़ा गाढ़ा करें।", "चीनी और इलायची डालें।", "रसगुल्लों से हल्की चाशनी निकालें।", "दूध में डालकर ठंडा करें।"],
        mr: ["दूध उकळून थोडे घट्ट करा.", "साखर आणि वेलची घाला.", "रसगुल्ल्यांमधील पाक हलकेच काढा.", "दुधात घालून थंड करा."]
    }
},
"Gajar Ka Halwa": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "40 minutes",
    ingredients: {
        en: ["3 cups grated carrot", "2 cups milk", "1/4 cup sugar", "2 tbsp ghee", "Chopped nuts"],
        hi: ["3 कप कद्दूकस गाजर", "2 कप दूध", "1/4 कप चीनी", "2 बड़े चम्मच घी", "कटे मेवे"],
        mr: ["3 कप किसलेले गाजर", "2 कप दूध", "1/4 कप साखर", "2 मोठे चमचे तूप", "चिरलेले सुकेमेवे"]
    },
    method: {
        en: ["Heat ghee and add grated carrots.", "Cook for a few minutes.", "Add milk and simmer until absorbed.", "Add sugar and nuts; cook until thick."],
        hi: ["घी गर्म करके गाजर डालें।", "कुछ मिनट पकाएँ।", "दूध डालकर सूखने तक पकाएँ।", "चीनी और मेवे डालकर गाढ़ा होने तक पकाएँ।"],
        mr: ["तूप गरम करून गाजर घाला.", "काही मिनिटे शिजवा.", "दूध घालून आटेपर्यंत शिजवा.", "साखर आणि सुकेमेवे घालून घट्ट होईपर्यंत शिजवा."]
    }
},
"Moong Dal Halwa": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "40 minutes",
    ingredients: {
        en: ["1 cup yellow moong dal", "1/2 cup ghee", "1/2 cup sugar", "2 cups milk", "Cardamom"],
        hi: ["1 कप पीली मूंग दाल", "1/2 कप घी", "1/2 कप चीनी", "2 कप दूध", "इलायची"],
        mr: ["1 कप पिवळी मूग डाळ", "1/2 कप तूप", "1/2 कप साखर", "2 कप दूध", "वेलची"]
    },
    method: {
        en: ["Soak dal and grind coarsely.", "Cook the paste in ghee, stirring often.", "Add warm milk carefully.", "Add sugar and cardamom; cook until thick."],
        hi: ["दाल भिगोकर दरदरी पीसें।", "घी में पेस्ट को लगातार चलाते हुए पकाएँ।", "सावधानी से गर्म दूध डालें।", "चीनी और इलायची डालकर गाढ़ा होने तक पकाएँ।"],
        mr: ["डाळ भिजवून जाडसर वाटा.", "तुपात मिश्रण सतत ढवळत शिजवा.", "काळजीपूर्वक गरम दूध घाला.", "साखर आणि वेलची घालून घट्ट होईपर्यंत शिजवा."]
    }
},
"Besan Ladoo": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "25 minutes",
    ingredients: {
        en: ["2 cups besan", "1/2 cup ghee", "3/4 cup powdered sugar", "Cardamom"],
        hi: ["2 कप बेसन", "1/2 कप घी", "3/4 कप पिसी चीनी", "इलायची"],
        mr: ["2 कप बेसन", "1/2 कप तूप", "3/4 कप पिठीसाखर", "वेलची"]
    },
    method: {
        en: ["Roast besan in ghee on low heat until aromatic.", "Cool slightly.", "Mix in powdered sugar and cardamom.", "Shape into ladoos."],
        hi: ["बेसन को घी में धीमी आँच पर खुशबू आने तक भूनें।", "थोड़ा ठंडा करें।", "पिसी चीनी और इलायची मिलाएँ।", "लड्डू बनाएँ।"],
        mr: ["बेसन तुपात मंद आचेवर सुगंध येईपर्यंत भाजा.", "थोडे थंड करा.", "पिठीसाखर आणि वेलची मिसळा.", "लाडू वळा."]
    }
},
"Motichoor Ladoo": {
    image: "",
    preparationTime: "20 minutes",
    cookingTime: "30 minutes",
    ingredients: {
        en: ["1 cup besan", "Water as needed", "1 cup sugar", "Cardamom", "Chopped nuts"],
        hi: ["1 कप बेसन", "ज़रूरत अनुसार पानी", "1 कप चीनी", "इलायची", "कटे मेवे"],
        mr: ["1 कप बेसन", "गरजेनुसार पाणी", "1 कप साखर", "वेलची", "चिरलेले सुकेमेवे"]
    },
    method: {
        en: ["Make a smooth batter with besan and water.", "Prepare sugar syrup.", "Make tiny boondi and cook until done.", "Mix boondi with syrup and shape ladoos."],
        hi: ["बेसन और पानी का घोल बनाएँ।", "चीनी की चाशनी बनाएँ।", "छोटी बूंदी बनाकर पकाएँ।", "बूंदी को चाशनी में मिलाकर लड्डू बनाएँ।"],
        mr: ["बेसन आणि पाणी मिसळून पीठ तयार करा.", "साखरेचा पाक तयार करा.", "लहान बुंदी तयार करून शिजवा.", "बुंदी पाकात मिसळून लाडू वळा."]
    }
},
"Kheer": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "35 minutes",
    ingredients: {
        en: ["1/4 cup rice", "1 litre milk", "1/4 cup sugar", "Cardamom", "Chopped nuts"],
        hi: ["1/4 कप चावल", "1 लीटर दूध", "1/4 कप चीनी", "इलायची", "कटे मेवे"],
        mr: ["1/4 कप तांदूळ", "1 लिटर दूध", "1/4 कप साखर", "वेलची", "चिरलेले सुकेमेवे"]
    },
    method: {
        en: ["Wash and soak rice briefly.", "Simmer milk and add rice.", "Cook, stirring often, until rice is soft.", "Add sugar, cardamom and nuts."],
        hi: ["चावल धोकर थोड़ी देर भिगोएँ।", "दूध गर्म करके चावल डालें।", "चावल नरम होने तक चलाते हुए पकाएँ।", "चीनी, इलायची और मेवे डालें।"],
        mr: ["तांदूळ धुऊन थोडा वेळ भिजवा.", "दूध गरम करून तांदूळ घाला.", "तांदूळ मऊ होईपर्यंत ढवळत शिजवा.", "साखर, वेलची आणि सुकेमेवे घाला."]
    }
},
"Shrikhand": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "0 minutes",
    ingredients: {
        en: ["2 cups thick hung curd", "1/2 cup powdered sugar", "Cardamom", "Saffron"],
        hi: ["2 कप गाढ़ा छना दही", "1/2 कप पिसी चीनी", "इलायची", "केसर"],
        mr: ["2 कप घट्ट चक्का", "1/2 कप पिठीसाखर", "वेलची", "केशर"]
    },
    method: {
        en: ["Whisk hung curd until smooth.", "Add powdered sugar, cardamom and saffron.", "Mix well and refrigerate before serving."],
        hi: ["छने दही को चिकना होने तक फेंटें।", "पिसी चीनी, इलायची और केसर डालें।", "अच्छी तरह मिलाकर ठंडा करें।"],
        mr: ["चक्का मऊ होईपर्यंत घुसळा.", "पिठीसाखर, वेलची आणि केशर घाला.", "छान मिसळून थंड करा."]
    }
},
"Basundi": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "40 minutes",
    ingredients: {
        en: ["1 litre milk", "1/4 cup sugar", "Cardamom", "Chopped nuts"],
        hi: ["1 लीटर दूध", "1/4 कप चीनी", "इलायची", "कटे मेवे"],
        mr: ["1 लिटर दूध", "1/4 कप साखर", "वेलची", "चिरलेले सुकेमेवे"]
    },
    method: {
        en: ["Boil milk in a heavy pan.", "Simmer, stirring often, until reduced.", "Add sugar, cardamom and nuts.", "Cool and serve."],
        hi: ["भारी बर्तन में दूध उबालें।", "चलाते हुए दूध गाढ़ा होने तक पकाएँ।", "चीनी, इलायची और मेवे डालें।", "ठंडा करके परोसें।"],
        mr: ["जाड बुडाच्या भांड्यात दूध उकळा.", "ढवळत दूध आटेपर्यंत शिजवा.", "साखर, वेलची आणि सुकेमेवे घाला.", "थंड करून सर्व्ह करा."]
    }
},
"Rabdi": {
    image: "",
    preparationTime: "5 minutes",
    cookingTime: "45 minutes",
    ingredients: {
        en: ["1 litre milk", "1/4 cup sugar", "Cardamom", "Saffron"],
        hi: ["1 लीटर दूध", "1/4 कप चीनी", "इलायची", "केसर"],
        mr: ["1 लिटर दूध", "1/4 कप साखर", "वेलची", "केशर"]
    },
    method: {
        en: ["Boil milk in a wide pan.", "Simmer and collect the cream layers along the sides.", "Add sugar, cardamom and saffron.", "Mix gently and chill."],
        hi: ["चौड़े बर्तन में दूध उबालें।", "धीमी आँच पर पकाएँ और किनारों पर जमी मलाई इकट्ठा करें।", "चीनी, इलायची और केसर डालें।", "हल्के से मिलाकर ठंडा करें।"],
        mr: ["रुंद भांड्यात दूध उकळा.", "मंद आचेवर शिजवा आणि कडेची साय गोळा करा.", "साखर, वेलची आणि केशर घाला.", "हळूच मिसळून थंड करा."]
    }
},
"Malpua": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["1 cup flour", "1/2 cup milk", "2 tbsp sugar", "Fennel powder", "Ghee for cooking"],
        hi: ["1 कप मैदा", "1/2 कप दूध", "2 बड़े चम्मच चीनी", "सौंफ पाउडर", "पकाने के लिए घी"],
        mr: ["1 कप मैदा", "1/2 कप दूध", "2 मोठे चमचे साखर", "बडीशेप पूड", "शिजवण्यासाठी तूप"]
    },
    method: {
        en: ["Mix flour, milk, sugar and fennel into a batter.", "Rest briefly.", "Pour small portions onto a warm greased pan.", "Cook both sides until golden."],
        hi: ["मैदा, दूध, चीनी और सौंफ मिलाकर घोल बनाएँ।", "थोड़ी देर रखें।", "गर्म चिकने तवे पर थोड़ा घोल डालें।", "दोनों तरफ सुनहरा पकाएँ।"],
        mr: ["मैदा, दूध, साखर आणि बडीशेप मिसळून पीठ तयार करा.", "थोडा वेळ ठेवा.", "गरम तव्यावर थोडे पीठ घाला.", "दोन्ही बाजूंनी सोनेरी शिजवा."]
    }
},
"Puran Poli": {
    image: "",
    preparationTime: "30 minutes",
    cookingTime: "20 minutes",
    ingredients: {
        en: ["1 cup chana dal", "3/4 cup jaggery", "1 cup wheat flour", "1 tbsp ghee", "Cardamom"],
        hi: ["1 कप चना दाल", "3/4 कप गुड़", "1 कप गेहूँ का आटा", "1 बड़ा चम्मच घी", "इलायची"],
        mr: ["1 कप चणा डाळ", "3/4 कप गूळ", "1 कप गव्हाचे पीठ", "1 मोठा चमचा तूप", "वेलची"]
    },
    method: {
        en: ["Cook chana dal until soft and drain well.", "Cook dal with jaggery until thick, then add cardamom.", "Prepare a soft wheat dough.", "Fill dough with the dal mixture, roll gently and cook on a pan."],
        hi: ["चना दाल नरम होने तक पकाकर पानी निकालें।", "दाल और गुड़ को गाढ़ा होने तक पकाएँ, फिर इलायची डालें।", "नरम गेहूँ का आटा गूँधें।", "आटे में दाल का मिश्रण भरकर बेलें और तवे पर पकाएँ।"],
        mr: ["चणा डाळ मऊ होईपर्यंत शिजवून पाणी काढा.", "डाळ आणि गूळ घट्ट होईपर्यंत शिजवून वेलची घाला.", "मऊ गव्हाचे पीठ मळा.", "पिठात पुरण भरून हलके लाटा आणि तव्यावर शिजवा."]
    }
},
"Modak": {
    image: "",
    preparationTime: "25 minutes",
    cookingTime: "15 minutes",
    ingredients: {
        en: ["1 cup rice flour", "1 cup grated coconut", "3/4 cup jaggery", "1 tsp ghee", "Cardamom"],
        hi: ["1 कप चावल का आटा", "1 कप कसा नारियल", "3/4 कप गुड़", "1 चम्मच घी", "इलायची"],
        mr: ["1 कप तांदळाचे पीठ", "1 कप किसलेले खोबरे", "3/4 कप गूळ", "1 चमचा तूप", "वेलची"]
    },
    method: {
        en: ["Cook coconut and jaggery until the filling thickens.", "Prepare a soft dough with rice flour and hot water.", "Shape, fill and seal the modaks.", "Steam until cooked through."],
        hi: ["नारियल और गुड़ को गाढ़ा होने तक पकाएँ।", "चावल के आटे और गर्म पानी से नरम आटा बनाएँ।", "मोदक का आकार देकर भरावन डालें और बंद करें।", "पूरी तरह पकने तक भाप में पकाएँ।"],
        mr: ["खोबरे आणि गूळ सारण घट्ट होईपर्यंत शिजवा.", "तांदळाचे पीठ आणि गरम पाण्याने मऊ पीठ मळा.", "मोदकाचा आकार देऊन सारण भरा आणि बंद करा.", "वाफेवर पूर्ण शिजवा."]
    }
},
"Kulfi": {
    image: "",
    preparationTime: "10 minutes",
    cookingTime: "30 minutes",
    ingredients: {
        en: ["1 litre milk", "1/4 cup sugar", "Cardamom", "Chopped nuts"],
        hi: ["1 लीटर दूध", "1/4 कप चीनी", "इलायची", "कटे मेवे"],
        mr: ["1 लिटर दूध", "1/4 कप साखर", "वेलची", "चिरलेले सुकेमेवे"]
    },
    method: {
        en: ["Simmer milk until reduced and thick.", "Add sugar, cardamom and nuts.", "Cool and pour into moulds.", "Freeze until firm."],
        hi: ["दूध को गाढ़ा होने तक पकाएँ।", "चीनी, इलायची और मेवे डालें।", "ठंडा करके साँचे में डालें।", "जमने तक फ्रीज़र में रखें।"],
        mr: ["दूध आटेपर्यंत शिजवा.", "साखर, वेलची आणि सुकेमेवे घाला.", "थंड करून साच्यात ओता.", "घट्ट होईपर्यंत फ्रीजरमध्ये ठेवा."]
    }
},
"Chocolate Cake": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "30 minutes",
    ingredients: {
        en: ["1 cup flour", "1/2 cup sugar", "1/4 cup cocoa powder", "1/2 cup milk", "1/4 cup oil", "1 tsp baking powder"],
        hi: ["1 कप मैदा", "1/2 कप चीनी", "1/4 कप कोको पाउडर", "1/2 कप दूध", "1/4 कप तेल", "1 चम्मच बेकिंग पाउडर"],
        mr: ["1 कप मैदा", "1/2 कप साखर", "1/4 कप कोको पावडर", "1/2 कप दूध", "1/4 कप तेल", "1 चमचा बेकिंग पावडर"]
    },
    method: {
        en: ["Mix flour, sugar, cocoa and baking powder.", "Add milk and oil and mix into a batter.", "Pour into a prepared cake tin.", "Bake in a preheated oven until done."],
        hi: ["मैदा, चीनी, कोको और बेकिंग पाउडर मिलाएँ।", "दूध और तेल डालकर घोल बनाएँ।", "तैयार केक टिन में डालें।", "पहले से गर्म ओवन में पकाएँ।"],
        mr: ["मैदा, साखर, कोको आणि बेकिंग पावडर मिसळा.", "दूध आणि तेल घालून पीठ तयार करा.", "तयार केक टिनमध्ये ओता.", "आधी गरम केलेल्या ओव्हनमध्ये बेक करा."]
    }
},
"Brownie": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "25 minutes",
    ingredients: {
        en: ["1/2 cup flour", "1/2 cup sugar", "1/4 cup cocoa powder", "1/4 cup melted butter", "1 egg"],
        hi: ["1/2 कप मैदा", "1/2 कप चीनी", "1/4 कप कोको पाउडर", "1/4 कप पिघला मक्खन", "1 अंडा"],
        mr: ["1/2 कप मैदा", "1/2 कप साखर", "1/4 कप कोको पावडर", "1/4 कप वितळलेले लोणी", "1 अंडे"]
    },
    method: {
        en: ["Mix flour, sugar and cocoa.", "Add melted butter and egg; mix gently.", "Pour into a lined baking tin.", "Bake in a preheated oven until set."],
        hi: ["मैदा, चीनी और कोको मिलाएँ।", "पिघला मक्खन और अंडा डालकर हल्के से मिलाएँ।", "तैयार बेकिंग टिन में डालें।", "पहले से गर्म ओवन में पकाएँ।"],
        mr: ["मैदा, साखर आणि कोको मिसळा.", "वितळलेले लोणी आणि अंडे घालून हलके मिसळा.", "तयार बेकिंग टिनमध्ये ओता.", "आधी गरम केलेल्या ओव्हनमध्ये बेक करा."]
    }
},
"Fruit Custard": {
    image: "",
    preparationTime: "15 minutes",
    cookingTime: "10 minutes",
    ingredients: {
        en: ["2 cups milk", "2 tbsp custard powder", "3 tbsp sugar", "1 cup chopped fruits"],
        hi: ["2 कप दूध", "2 बड़े चम्मच कस्टर्ड पाउडर", "3 बड़े चम्मच चीनी", "1 कप कटे फल"],
        mr: ["2 कप दूध", "2 मोठे चमचे कस्टर्ड पावडर", "3 मोठे चमचे साखर", "1 कप चिरलेली फळे"]
    },
    method: {
        en: ["Mix custard powder with a little cold milk.", "Heat remaining milk with sugar.", "Add custard mixture and stir until thick.", "Cool completely, add fruits and chill."],
        hi: ["कस्टर्ड पाउडर को थोड़े ठंडे दूध में मिलाएँ।", "बाकी दूध में चीनी डालकर गर्म करें।", "कस्टर्ड मिश्रण डालकर गाढ़ा होने तक चलाएँ।", "पूरी तरह ठंडा करके फल डालें और ठंडा करें।"],
        mr: ["कस्टर्ड पावडर थोड्या थंड दुधात मिसळा.", "उरलेल्या दुधात साखर घालून गरम करा.", "कस्टर्ड मिश्रण घालून घट्ट होईपर्यंत ढवळा.", "पूर्ण थंड झाल्यावर फळे घालून थंड करा."]
    }
}
};

