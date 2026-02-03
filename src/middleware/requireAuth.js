
const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        res.redirect("/login");
        return
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decode;
        next();
    } catch (error) {
        console.error("Authentication error: ", error);
        res.status(500).json({ error: "Authentication Failed. Please try again" });
    }
}


module.exports = {
    requireAuth
}