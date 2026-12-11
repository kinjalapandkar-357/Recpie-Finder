const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = 3000;

const API = "https://www.themealdb.com/api/json/v1/1";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Search recipes by name
app.get("/api/search", async (req, res) => {

    try {

        const query = req.query.q;

        if (!query) {
            return res.json({ meals: [] });
        }

        const response = await axios.get(
            `${API}/search.php?s=${encodeURIComponent(query)}`
        );

        res.json(response.data);

    } catch (error) {

        console.error(error.message);

        res.status(500).json({
            error: "Unable to search recipes"
        });

    }

});

// Get recipe details
app.get("/api/recipe/:id", async (req, res) => {

    try {

        const response = await axios.get(
            `${API}/lookup.php?i=${req.params.id}`
        );

        res.json(response.data);

    } catch (error) {

        console.error(error.message);

        res.status(500).json({
            error: "Unable to load recipe"
        });

    }

});

// Random recipe
app.get("/api/random", async (req, res) => {

    try {

        const response = await axios.get(
            `${API}/random.php`
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            error: "Unable to load random recipe"
        });

    }

});

// Get all categories
app.get("/api/categories", async (req, res) => {

    try {

        const response = await axios.get(
            `${API}/categories.php`
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            error: "Unable to load categories"
        });

    }

});

// Get recipes by category
app.get("/api/category/:category", async (req, res) => {

    try {

        const response = await axios.get(
            `${API}/filter.php?c=${encodeURIComponent(req.params.category)}`
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            error: "Unable to load category recipes"
        });

    }

});

// Get recipes by cuisine / area
app.get("/api/area/:area", async (req, res) => {

    try {

        const response = await axios.get(
            `${API}/filter.php?a=${encodeURIComponent(req.params.area)}`
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            error: "Unable to load cuisine recipes"
        });

    }

});

// Search by ingredient
app.get("/api/ingredient/:ingredient", async (req, res) => {

    try {

        const response = await axios.get(
            `${API}/filter.php?i=${encodeURIComponent(req.params.ingredient)}`
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            error: "Unable to search ingredient"
        });

    }

});

app.listen(PORT, () => {

    console.log("--------------------------------");
    console.log("🍴 RECIPE FINDER");
    console.log("--------------------------------");
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("--------------------------------");

});