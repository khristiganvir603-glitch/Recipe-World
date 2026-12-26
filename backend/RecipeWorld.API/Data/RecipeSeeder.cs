
using RecipeWorld.API.Models;

namespace RecipeWorld.API.Data;

public static class RecipeSeeder
{
    public static void Seed(RecipeDbContext db)
    {
        if (db.Recipes.Any())
            return;

        var recipes = new List<Recipe>
        {
            // BREAKFAST
            new() { Name = "Poha", Category = "Breakfast", Description = "Indian flattened rice breakfast.", Ingredients = "Poha, onion, potato, peanuts, turmeric, salt, oil, lemon.", Instructions = "Wash poha. Cook onion and potato with spices. Add poha and mix well.", PreparationTime = 10, CookingTime = 15 },
            new() { Name = "Upma", Category = "Breakfast", Description = "Savory semolina breakfast.", Ingredients = "Rava, onion, mustard seeds, curry leaves, water, salt.", Instructions = "Roast rava. Prepare tempering, add water and rava. Cook until soft.", PreparationTime = 10, CookingTime = 15 },
            new() { Name = "Idli", Category = "Breakfast", Description = "Soft steamed rice cakes.", Ingredients = "Idli batter, salt, water.", Instructions = "Pour batter into greased idli moulds and steam until cooked.", PreparationTime = 10, CookingTime = 15 },
            new() { Name = "Medu Vada", Category = "Breakfast", Description = "Crispy South Indian lentil fritters.", Ingredients = "Urad dal, ginger, green chilli, curry leaves, salt, oil.", Instructions = "Grind soaked dal. Mix spices, shape vadas and fry until golden.", PreparationTime = 20, CookingTime = 20 },
            new() { Name = "Rava Dosa", Category = "Breakfast", Description = "Crispy semolina dosa.", Ingredients = "Rava, rice flour, curd, cumin, chilli, salt, water.", Instructions = "Mix ingredients into thin batter. Pour on hot pan and cook until crisp.", PreparationTime = 15, CookingTime = 20 },
            new() { Name = "Vegetable Uttapam", Category = "Breakfast", Description = "Thick vegetable-topped pancake.", Ingredients = "Dosa batter, onion, tomato, capsicum, coriander, oil.", Instructions = "Spread batter thickly. Add vegetables and cook both sides.", PreparationTime = 10, CookingTime = 15 },
            new() { Name = "Sabudana Khichdi", Category = "Breakfast", Description = "Mild tapioca pearl dish.", Ingredients = "Sabudana, potato, peanuts, cumin, green chilli, salt, lemon.", Instructions = "Soak sabudana. Cook potato and spices, add sabudana and peanuts.", PreparationTime = 20, CookingTime = 15 },

            // LUNCH
            new() { Name = "Veg Pulao", Category = "Lunch", Description = "Fragrant vegetable rice.", Ingredients = "Rice, mixed vegetables, onion, whole spices, salt.", Instructions = "Saute spices and vegetables. Add rice and water, cook until fluffy.", PreparationTime = 15, CookingTime = 25 },
            new() { Name = "Jeera Rice", Category = "Lunch", Description = "Cumin-flavored rice.", Ingredients = "Rice, cumin, ghee, salt, water.", Instructions = "Temper cumin in ghee. Add cooked rice and mix gently.", PreparationTime = 5, CookingTime = 20 },
            new() { Name = "Dal Tadka", Category = "Lunch", Description = "Yellow lentils with tempering.", Ingredients = "Toor dal, tomato, onion, garlic, cumin, turmeric, ghee.", Instructions = "Cook dal. Prepare spiced tempering and pour over dal.", PreparationTime = 10, CookingTime = 25 },
            new() { Name = "Rajma Masala", Category = "Lunch", Description = "Kidney bean curry.", Ingredients = "Rajma, onion, tomato, ginger, garlic, spices.", Instructions = "Cook soaked rajma. Prepare masala and simmer beans in it.", PreparationTime = 15, CookingTime = 40 },
            new() { Name = "Chole", Category = "Lunch", Description = "North Indian chickpea curry.", Ingredients = "Chickpeas, onion, tomato, ginger, garlic, chole masala.", Instructions = "Cook chickpeas. Prepare masala and simmer chickpeas until flavorful.", PreparationTime = 15, CookingTime = 35 },
            new() { Name = "Veg Biryani", Category = "Lunch", Description = "Layered vegetable rice.", Ingredients = "Basmati rice, vegetables, curd, biryani spices, mint.", Instructions = "Cook rice and vegetables separately. Layer and cook on low heat.", PreparationTime = 25, CookingTime = 35 },
            new() { Name = "Paneer Pulao", Category = "Lunch", Description = "Rice cooked with paneer.", Ingredients = "Rice, paneer, peas, onion, spices, ghee.", Instructions = "Saute paneer and vegetables. Add rice and water and cook.", PreparationTime = 15, CookingTime = 25 },

            // VEGETABLES
            new() { Name = "Paneer Butter Masala", Category = "Vegetables", Description = "Paneer in creamy tomato gravy.", Ingredients = "Paneer, tomato, butter, cream, onion, spices.", Instructions = "Prepare tomato gravy, add spices and paneer. Finish with cream.", PreparationTime = 15, CookingTime = 25 },
            new() { Name = "Aloo Gobi", Category = "Vegetables", Description = "Potato and cauliflower curry.", Ingredients = "Potato, cauliflower, tomato, turmeric, cumin, spices.", Instructions = "Cook potato and cauliflower with tomato and spices until tender.", PreparationTime = 15, CookingTime = 25 },
            new() { Name = "Bhindi Masala", Category = "Vegetables", Description = "Okra cooked with Indian spices.", Ingredients = "Bhindi, onion, tomato, cumin, coriander powder, salt.", Instructions = "Saute chopped bhindi. Add onion, tomato and spices and cook.", PreparationTime = 15, CookingTime = 20 },
            new() { Name = "Baingan Bharta", Category = "Vegetables", Description = "Smoky mashed eggplant.", Ingredients = "Eggplant, onion, tomato, garlic, green chilli, spices.", Instructions = "Roast eggplant, mash it and cook with onion tomato masala.", PreparationTime = 15, CookingTime = 25 },
            new() { Name = "Mix Veg", Category = "Vegetables", Description = "Mixed vegetable curry.", Ingredients = "Carrot, beans, peas, potato, onion, tomato, spices.", Instructions = "Cook vegetables with onion tomato masala until tender.", PreparationTime = 15, CookingTime = 25 },
            new() { Name = "Palak Paneer", Category = "Vegetables", Description = "Paneer in spinach gravy.", Ingredients = "Spinach, paneer, onion, tomato, garlic, spices.", Instructions = "Blanch and blend spinach. Prepare gravy and simmer paneer in it.", PreparationTime = 15, CookingTime = 25 },
            new() { Name = "Capsicum Masala", Category = "Vegetables", Description = "Bell peppers in spiced gravy.", Ingredients = "Capsicum, onion, tomato, peanuts, sesame, spices.", Instructions = "Prepare masala gravy, add capsicum and cook until tender.", PreparationTime = 15, CookingTime = 20 },

            // ROTI & PARATHA
            new() { Name = "Plain Chapati", Category = "Roti & Paratha", Description = "Soft whole wheat flatbread.", Ingredients = "Wheat flour, water, salt.", Instructions = "Knead dough, roll into circles and roast on a hot tawa.", PreparationTime = 15, CookingTime = 15 },
            new() { Name = "Missi Roti", Category = "Roti & Paratha", Description = "Gram flour and wheat flatbread.", Ingredients = "Wheat flour, gram flour, onion, spices, water.", Instructions = "Knead ingredients into dough, roll and roast on tawa.", PreparationTime = 15, CookingTime = 15 },
            new() { Name = "Tandoori Roti", Category = "Roti & Paratha", Description = "Traditional tandoor-style bread.", Ingredients = "Wheat flour, salt, water.", Instructions = "Prepare dough, roll rotis and cook until done.", PreparationTime = 15, CookingTime = 15 },
            new() { Name = "Bajra Roti", Category = "Roti & Paratha", Description = "Pearl millet flatbread.", Ingredients = "Bajra flour, warm water, salt.", Instructions = "Knead soft dough, pat into rotis and cook on tawa.", PreparationTime = 15, CookingTime = 15 },
            new() { Name = "Jowar Bhakri", Category = "Roti & Paratha", Description = "Traditional sorghum flatbread.", Ingredients = "Jowar flour, warm water, salt.", Instructions = "Knead dough, shape bhakri and roast on a hot tawa.", PreparationTime = 15, CookingTime = 15 },
            new() { Name = "Aloo Paratha", Category = "Roti & Paratha", Description = "Flatbread stuffed with potato.", Ingredients = "Wheat flour, potato, green chilli, coriander, spices.", Instructions = "Prepare potato filling, stuff dough, roll and roast with ghee.", PreparationTime = 20, CookingTime = 20 },
            new() { Name = "Paneer Paratha", Category = "Roti & Paratha", Description = "Flatbread stuffed with paneer.", Ingredients = "Wheat flour, paneer, coriander, green chilli, spices.", Instructions = "Prepare paneer filling, stuff dough, roll and roast.", PreparationTime = 20, CookingTime = 20 },

            // SNACKS
            new() { Name = "Onion Pakoda", Category = "Snacks", Description = "Crispy onion fritters.", Ingredients = "Onion, gram flour, rice flour, chilli, salt, oil.", Instructions = "Mix sliced onion with batter ingredients and fry until crisp.", PreparationTime = 10, CookingTime = 15 },
            new() { Name = "Veg Cutlet", Category = "Snacks", Description = "Mixed vegetable patties.", Ingredients = "Potato, carrot, peas, breadcrumbs, spices.", Instructions = "Mash cooked vegetables, shape patties and shallow fry.", PreparationTime = 20, CookingTime = 15 },
            new() { Name = "Aloo Tikki", Category = "Snacks", Description = "Spiced potato patties.", Ingredients = "Potato, coriander, green chilli, cumin, salt.", Instructions = "Mash potatoes with spices, shape patties and shallow fry.", PreparationTime = 15, CookingTime = 15 },
            new() { Name = "Pani Puri", Category = "Snacks", Description = "Crispy puris with tangy filling.", Ingredients = "Puri, potato, chickpeas, mint, coriander, tamarind, spices.", Instructions = "Prepare potato filling and flavored water. Serve in puris.", PreparationTime = 25, CookingTime = 10 },
            new() { Name = "Vada Pav", Category = "Snacks", Description = "Mumbai-style potato fritter bun.", Ingredients = "Potato, gram flour, pav, garlic chutney, spices.", Instructions = "Prepare potato vada, coat in batter, fry and serve in pav.", PreparationTime = 20, CookingTime = 20 },
            new() { Name = "Dabeli", Category = "Snacks", Description = "Gujarati spiced potato bun.", Ingredients = "Pav, potato, dabeli masala, chutneys, peanuts, pomegranate.", Instructions = "Prepare spiced potato filling and assemble inside pav.", PreparationTime = 20, CookingTime = 15 },
            new() { Name = "Hara Bhara Kabab", Category = "Snacks", Description = "Green vegetable patties.", Ingredients = "Spinach, peas, potato, coriander, spices.", Instructions = "Mix cooked vegetables, shape patties and shallow fry.", PreparationTime = 20, CookingTime = 15 },

            // DRINKS & BEVERAGES
            new() { Name = "Mango Shake", Category = "Drinks & Beverages", Description = "Refreshing mango milkshake.", Ingredients = "Mango, milk, sugar, ice.", Instructions = "Blend mango, milk, sugar and ice until smooth.", PreparationTime = 10, CookingTime = 0 },
            new() { Name = "Banana Shake", Category = "Drinks & Beverages", Description = "Creamy banana milkshake.", Ingredients = "Banana, milk, sugar, ice.", Instructions = "Blend banana, milk and ice until smooth.", PreparationTime = 5, CookingTime = 0 },
            new() { Name = "Chocolate Shake", Category = "Drinks & Beverages", Description = "Chocolate flavored milkshake.", Ingredients = "Milk, cocoa powder, sugar, ice cream.", Instructions = "Blend all ingredients until smooth and serve chilled.", PreparationTime = 5, CookingTime = 0 },
            new() { Name = "Cold Coffee", Category = "Drinks & Beverages", Description = "Chilled coffee drink.", Ingredients = "Milk, coffee, sugar, ice.", Instructions = "Blend coffee, milk, sugar and ice until frothy.", PreparationTime = 5, CookingTime = 0 },
            new() { Name = "Masala Tea", Category = "Drinks & Beverages", Description = "Indian spiced tea.", Ingredients = "Tea leaves, milk, water, ginger, cardamom, sugar.", Instructions = "Boil water with spices and tea. Add milk and simmer.", PreparationTime = 5, CookingTime = 10 },
            new() { Name = "Sweet Lassi", Category = "Drinks & Beverages", Description = "Sweet yogurt drink.", Ingredients = "Curd, sugar, cardamom, water.", Instructions = "Blend curd, sugar and cardamom until smooth.", PreparationTime = 5, CookingTime = 0 },
            new() { Name = "Buttermilk (Chaas)", Category = "Drinks & Beverages", Description = "Refreshing savory yogurt drink.", Ingredients = "Curd, water, cumin, salt, coriander.", Instructions = "Blend curd and water. Mix roasted cumin, salt and coriander.", PreparationTime = 5, CookingTime = 0 },

            // SWEETS & DESSERTS
            new() { Name = "Gulab Jamun", Category = "Sweets & Desserts", Description = "Soft sweets in sugar syrup.", Ingredients = "Milk powder, flour, milk, sugar, cardamom, ghee.", Instructions = "Prepare dough, shape balls, cook gently and soak in sugar syrup.", PreparationTime = 20, CookingTime = 25 },
            new() { Name = "Jalebi", Category = "Sweets & Desserts", Description = "Crispy spirals soaked in syrup.", Ingredients = "Flour, curd, sugar, water, saffron, oil.", Instructions = "Prepare batter, shape spirals, fry and dip in warm syrup.", PreparationTime = 20, CookingTime = 20 },
            new() { Name = "Gajar Ka Halwa", Category = "Sweets & Desserts", Description = "Carrot pudding.", Ingredients = "Carrot, milk, sugar, ghee, cardamom, nuts.", Instructions = "Cook grated carrot with milk. Add sugar, ghee and nuts.", PreparationTime = 15, CookingTime = 40 },
            new() { Name = "Besan Ladoo", Category = "Sweets & Desserts", Description = "Gram flour sweet balls.", Ingredients = "Gram flour, ghee, sugar, cardamom, nuts.", Instructions = "Roast gram flour in ghee. Cool slightly, mix sugar and shape ladoos.", PreparationTime = 15, CookingTime = 25 },
            new() { Name = "Kheer", Category = "Sweets & Desserts", Description = "Creamy rice pudding.", Ingredients = "Rice, milk, sugar, cardamom, nuts.", Instructions = "Simmer rice in milk until soft. Add sugar and cardamom.", PreparationTime = 10, CookingTime = 40 },
            new() { Name = "Shrikhand", Category = "Sweets & Desserts", Description = "Sweet strained yogurt dessert.", Ingredients = "Hung curd, sugar, cardamom, saffron.", Instructions = "Whisk hung curd with sugar and flavorings. Chill before serving.", PreparationTime = 15, CookingTime = 0 },
            new() { Name = "Modak", Category = "Sweets & Desserts", Description = "Traditional sweet dumplings.", Ingredients = "Rice flour, coconut, jaggery, cardamom, ghee.", Instructions = "Prepare coconut-jaggery filling, wrap in rice dough and steam.", PreparationTime = 25, CookingTime = 20 }
        };

        db.Recipes.AddRange(recipes);
        db.SaveChanges();
    }
}
