
const translations = {
    en: {
        home: "Home",
        recipes: "Recipes",
        login: "Login",
        welcome: "WELCOME TO RECIPE WORLD",
        heading: "Discover Delicious Recipes",
        description: "Find your favourite homemade recipes.",
        search: "Search your dishes...",
        searchButton: "Search",
        voice: "🎤 Voice Search",
        ingredients: "Ingredients",
        preparation: "Preparation Time",
        cooking: "Cooking Time",
        method: "Method",
        notFound: "No recipes found.",
        detailsMissing: "Recipe details will be added soon.",
        loading: "Loading recipes...",
        apiError: "Unable to load recipes. Please try again.",
        voiceError: "Voice search could not start. Please try again.",
        voiceUnsupported: "Voice search is not supported in this browser. Try Chrome.",
        minutes: "minutes",
        footerTitle: "Recipe World",
        footerDeveloper: "Developed by Khristi Ganvir",
        footerCopyright: "© 2026 Recipe World. All rights reserved."
    },

    hi: {
        home: "होम",
        recipes: "रेसिपी",
        login: "लॉगिन",
        welcome: "रेसिपी वर्ल्ड में आपका स्वागत है",
        heading: "स्वादिष्ट रेसिपी खोजें",
        description: "अपनी पसंदीदा घरेलू रेसिपी खोजें।",
        search: "अपनी डिश खोजें...",
        searchButton: "खोजें",
        voice: "🎤 आवाज़ से खोजें",
        ingredients: "सामग्री",
        preparation: "तैयारी का समय",
        cooking: "पकाने का समय",
        method: "बनाने की विधि",
        notFound: "कोई रेसिपी नहीं मिली।",
        detailsMissing: "रेसिपी की जानकारी जल्द जोड़ी जाएगी।",
        loading: "रेसिपी लोड हो रही हैं...",
        apiError: "रेसिपी लोड नहीं हो सकीं। दोबारा प्रयास करें।",
        voiceError: "वॉइस सर्च शुरू नहीं हो सकी। दोबारा प्रयास करें।",
        voiceUnsupported: "इस ब्राउज़र में वॉइस सर्च उपलब्ध नहीं है। Chrome इस्तेमाल करें।",
        minutes: "मिनट",
        footerTitle: "रेसिपी वर्ल्ड",
        footerDeveloper: "निर्माता: ख्रिस्ती गणवीर",
        footerCopyright: "© 2026 रेसिपी वर्ल्ड। सर्वाधिकार सुरक्षित।"
    },

    mr: {
        home: "मुख्यपृष्ठ",
        recipes: "पाककृती",
        login: "लॉगिन",
        welcome: "रेसिपी वर्ल्डमध्ये आपले स्वागत आहे",
        heading: "चविष्ट पाककृती शोधा",
        description: "तुमच्या आवडीच्या घरगुती पाककृती शोधा.",
        search: "तुमची डिश शोधा...",
        searchButton: "शोधा",
        voice: "🎤 आवाजाने शोधा",
        ingredients: "साहित्य",
        preparation: "तयारीचा वेळ",
        cooking: "शिजवण्याचा वेळ",
        method: "कृती",
        notFound: "पाककृती सापडली नाही.",
        detailsMissing: "पाककृतीची माहिती लवकरच जोडली जाईल.",
        loading: "पाककृती लोड होत आहेत...",
        apiError: "पाककृती लोड झाल्या नाहीत. पुन्हा प्रयत्न करा.",
        voiceError: "व्हॉइस सर्च सुरू होऊ शकले नाही. पुन्हा प्रयत्न करा.",
        voiceUnsupported: "या ब्राउझरमध्ये व्हॉइस सर्च उपलब्ध नाही. Chrome वापरा.",
        minutes: "मिनिटे",
        footerTitle: "रेसिपी वर्ल्ड",
        footerDeveloper: "निर्माते: ख्रिस्ती गणवीर",
        footerCopyright: "© 2026 रेसिपी वर्ल्ड. सर्व हक्क राखीव."
    }
};


// Change website language.
function changeLanguage(language) {

    if (!translations[language]) {
        language = "en";
    }

    localStorage.setItem("recipeLanguage", language);
    location.reload();
}


document.addEventListener("DOMContentLoaded", async function () {

    const language = localStorage.getItem("recipeLanguage") || "en";
    const t = translations[language] || translations.en;

    document.documentElement.lang =
        language === "hi" ? "hi" :
        language === "mr" ? "mr" : "en";


    // Language selector.
    const languageSelect = document.querySelector(".language");

    if (languageSelect) {
        languageSelect.value = language;
    }


    // Update text safely.
    const setText = (id, value) => {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    };


    // Translate website headings and navigation.
    setText("homeLink", t.home);
    setText("recipesLink", t.recipes);
    setText("loginLink", t.login);
    setText("welcome", t.welcome);
    setText("heading", t.heading);
    setText("description", t.description);
    setText("searchButton", t.searchButton);
    setText("voiceSearch", t.voice);


    // Translate footer.
    setText("footerTitle", t.footerTitle);
    setText("footerDeveloper", t.footerDeveloper);
    setText("footerCopyright", t.footerCopyright);


    const searchInput = document.getElementById("recipeSearch");
    const searchButton = document.getElementById("searchButton");
    const voiceButton = document.getElementById("voiceSearch");
    const recipeList = document.getElementById("recipeList");


    if (searchInput) {
        searchInput.placeholder = t.search;
    }


    if (!recipeList || typeof recipes === "undefined") {
        console.error("Recipe data not found.");
        return;
    }


    // Create recipe details panel if it does not exist.
    let detailPanel = document.getElementById("recipeDetailsPanel");

    if (!detailPanel) {

        detailPanel = document.createElement("section");

        detailPanel.id = "recipeDetailsPanel";
        detailPanel.className = "recipe-details-panel";

        recipeList.after(detailPanel);
    }

    detailPanel.style.display = "none";


    // Normalize recipe names.
    function normalizeName(name) {

        return String(name || "")
            .trim()
            .replace(/\s+/g, " ")
            .toLowerCase();
    }


    // Get translated recipe.
    function getTranslatedRecipe(recipe) {

        if (typeof apiRecipeTranslations === "undefined") {
            return null;
        }

        const key = Object.keys(apiRecipeTranslations).find(
            name => normalizeName(name) === normalizeName(recipe.name)
        );

        if (!key) {
            console.warn("Translation missing for:", recipe.name);
            return null;
        }

        const entry = apiRecipeTranslations[key];

        return entry?.[language] || null;
    }


    // Convert recipe content into arrays.
    function getList(value) {

        if (Array.isArray(value)) {
            return value;
        }

        if (value && typeof value === "object") {
            return value[language] || [];
        }

        return String(value || "")
            .split(/\r?\n|,(?![^()]*\))/)
            .map(item => item.trim())
            .filter(Boolean);
    }


    // Get language-specific recipe details.
    function getRecipeDetails(recipe) {

        const translated = getTranslatedRecipe(recipe);

        const oldDetails =
            typeof recipeDetails !== "undefined"
                ? recipeDetails[recipe.name]
                : null;


               if (translated) {

            const recipeIngredients = getList(translated.ingredients);

            return {
                image: recipe.image || "",
                name: translated.name || recipe.name,
                category: translated.category || recipe.category,
                description: translated.description || "",
                preparationTime: recipe.preparationTime ?? "-",
                cookingTime: recipe.cookingTime ?? "-",

                ingredients: recipeIngredients.length
                    ? recipeIngredients
                    : getList(recipe.ingredients),

                method: getList(translated.method).length
                    ? getList(translated.method)
                    : getList(recipe.instructions || recipe.method)
            };
        }


        // Fallback to existing details.
        if (oldDetails) {

            return {
                ...oldDetails,
                image: recipe.image || oldDetails.image || "",
                name: recipe.name,
                category: recipe.category,
                ingredients: getList(oldDetails.ingredients),
                method: getList(oldDetails.method),
                preparationTime:
                    recipe.preparationTime ?? oldDetails.preparationTime ?? "-",
                cookingTime:
                    recipe.cookingTime ?? oldDetails.cookingTime ?? "-"
            };
        }


        return {
            image: recipe.image || "",
            name: recipe.name,
            category: recipe.category,
            description: recipe.description || "",
            preparationTime: recipe.preparationTime ?? "-",
            cookingTime: recipe.cookingTime ?? "-",
            ingredients: getList(recipe.ingredients),
            method: getList(recipe.instructions || recipe.method)
        };
    }


    // Translate time units.
    function translateTime(value) {

        if (value === null || value === undefined || value === "") {
            return "-";
        }

        const text = String(value);

        if (language === "hi") {

            return text
                .replace(/\bminutes?\b/gi, "मिनट")
                .replace(/\bhours?\b/gi, "घंटे")
                .replace(/\bmins?\b/gi, "मिनट")
                .replace(/\bhrs?\b/gi, "घंटे");
        }

        if (language === "mr") {

            return text
                .replace(/\bminutes?\b/gi, "मिनिटे")
                .replace(/\bhours?\b/gi, "तास")
                .replace(/\bmins?\b/gi, "मिनिटे")
                .replace(/\bhrs?\b/gi, "तास");
        }

        return text;
    }


    // Show recipe details.
    function showRecipeDetails(recipe) {

        const details = getRecipeDetails(recipe);

        detailPanel.style.display = "block";

        const recipeName = details.name || recipe.name;

        const imageHTML = details.image
            ? `<img src="${details.image}"
                alt="${recipeName}"
                class="detail-image">`
            : `<div class="recipe-image-placeholder">🍽️</div>`;


        detailPanel.innerHTML = `
            <h2>${recipeName}</h2>

            ${details.description
                ? `<p>${details.description}</p>`
                : ""
            }

            ${imageHTML}

            <p>
                <strong>${t.preparation}:</strong>
                ${translateTime(details.preparationTime)}
                ${t.minutes}
            </p>

            <p>
                <strong>${t.cooking}:</strong>
                ${translateTime(details.cookingTime)}
                ${t.minutes}
            </p>

            <h3>${t.ingredients}</h3>

            <ul>
                ${details.ingredients.map(item => `<li>${item}</li>`).join("")}
            </ul>

            <h3>${t.method}</h3>

            <ol>
                ${details.method.map(step => `<li>${step}</li>`).join("")}
            </ol>
        `;

        detailPanel.scrollIntoView({
            behavior: "smooth"
        });
    }


    // Display translated recipe cards.
    function displayRecipes(searchText = "") {

        recipeList.innerHTML = "";

        detailPanel.innerHTML = "";
        detailPanel.style.display = "none";

        const search = normalizeName(searchText);


        const filteredRecipes = recipes.filter(recipe => {

            const translated = getTranslatedRecipe(recipe);

            const translatedName = translated?.name || recipe.name;
            const translatedCategory = translated?.category || recipe.category;

            return (
                normalizeName(recipe.name).includes(search) ||
                normalizeName(translatedName).includes(search) ||
                normalizeName(translatedCategory).includes(search)
            );
        });


        if (filteredRecipes.length === 0) {

            recipeList.innerHTML = `<p>${t.notFound}</p>`;
            return;
        }


        filteredRecipes.forEach(recipe => {

            const translated = getTranslatedRecipe(recipe);

            const card = document.createElement("div");
            card.className = "recipe-card";


            if (recipe.image) {

                const image = document.createElement("img");

                image.src = recipe.image;
                image.alt = translated?.name || recipe.name;
                image.className = "recipe-card-image";

                image.onerror = function () {
                    this.style.display = "none";
                };

                card.appendChild(image);

            } else {

                const placeholder = document.createElement("div");

                placeholder.className = "recipe-image-placeholder";
                placeholder.textContent = "🍽️";

                card.appendChild(placeholder);
            }


            const title = document.createElement("h3");

            title.textContent = translated?.name || recipe.name;


            const category = document.createElement("p");

            category.textContent = translated?.category || recipe.category;


            card.appendChild(title);
            card.appendChild(category);


            card.addEventListener("click", () => {
                showRecipeDetails(recipe);
            });


            recipeList.appendChild(card);
        });
    }


    // Search button.
    if (searchButton) {

        searchButton.addEventListener("click", () => {
            displayRecipes(searchInput?.value || "");
        });
    }


    // Search using Enter key.
    if (searchInput) {

        searchInput.addEventListener("keydown", event => {

            if (event.key === "Enter") {
                displayRecipes(searchInput.value);
            }
        });
    }


    // Voice search.
    if (voiceButton) {

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;


        if (SpeechRecognition) {

            voiceButton.addEventListener("click", () => {

                const recognition = new SpeechRecognition();

                recognition.lang =
                    language === "hi" ? "hi-IN" :
                    language === "mr" ? "mr-IN" :
                    "en-IN";


                recognition.onresult = event => {

                    const spokenText = event.results[0][0].transcript;

                    if (searchInput) {
                        searchInput.value = spokenText;
                    }

                    displayRecipes(spokenText);
                };


                recognition.onerror = () => {
                    alert(t.voiceError);
                };


                recognition.start();
            });

        } else {

            voiceButton.addEventListener("click", () => {
                alert(t.voiceUnsupported);
            });
        }
    }


    // Load 49 recipes from API.
    recipeList.innerHTML = `<p>${t.loading}</p>`;


    try {

        const response = await fetch(
            "http://localhost:5171/api/Recipes"
        );


        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }


        const apiRecipes = await response.json();


        if (!Array.isArray(apiRecipes)) {
            throw new Error("Invalid API response.");
        }


        if (apiRecipes.length !== 49) {

            console.warn(
                "Expected 49 recipes, received:",
                apiRecipes.length
            );
        }


        // Replace old recipe data with API recipes.
        recipes.splice(0, recipes.length, ...apiRecipes);


        // Restore existing recipe images.
        recipes.forEach(recipe => {

            if (
                typeof recipeImages !== "undefined" &&
                recipeImages[recipe.name]
            ) {

                recipe.image = recipeImages[recipe.name];

            } else {

                recipe.image = recipe.image || "";
            }
        });


        console.log("Recipes loaded:", recipes.length);


        displayRecipes();


    } catch (error) {

        console.error("API Error:", error);

        recipeList.innerHTML = `<p>${t.apiError}</p>`;

        detailPanel.innerHTML = "";
        detailPanel.style.display = "none";
    }

});
