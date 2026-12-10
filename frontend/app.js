
const express = require("express");
const axios = require("axios");

const app = express();
const backendUrl = process.env.BACKEND_URL;
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.render("index", {
        success: false,
        error: null
    });
});

app.post("/submit", async (req, res) => {

    try {
        const response = await axios.post(
            "http://127.0.0.1:8000/submit",
            new URLSearchParams(req.body)
        );

        if (response.data.success) {
            return res.render("index", {
                success: true,
                error: null
            });
        }

    } catch (error) {
        return res.status(500).render("index", {
            success: false,
            error: error.response?.data?.message
                || "Something went wrong"
        });
    }

});

app.listen(3000, () => {
    console.log("Frontend running on port 3000");
});
