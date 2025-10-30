const express = require('express');
const path = require("path");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flash = require("connect-flash");
const app = express();
const db = require('./config/mongoose-connection');
require("dotenv").config();

const { setupEnvironment } = require("./config/config");
setupEnvironment(app);

//view engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use(express.json()); // Parses JSON data
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(methodOverride("_method"));

app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key-here',
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production'
    }
}));

// Flash middleware (must be after session)
app.use(flash());

app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.info = req.flash('info');
    res.locals.user = req.session.user || null;
    next();
});

if(process.env.NODE_ENV === 'production'){
    const { generalLimiter, authLimiter } = require('./middlewares/rateLimiter');
    app.use(generalLimiter);
    app.use('/users/login', authLimiter);
    app.use('/users/register', authLimiter);
}


const ownersRouter = require('./routes/ownersRouter');
const productsRouter = require('./routes/productsRouter');
const usersRouter = require('./routes/usersRouter');
const indexRouter = require('./routes/index');

app.use("/", indexRouter);
app.use("/owners", ownersRouter);
app.use("/users", usersRouter);
app.use("/products", productsRouter);

app.use((req, res) => {
    res.status(404).render('404', { title: 'Page Not Found' });
});

const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

module.exports = app