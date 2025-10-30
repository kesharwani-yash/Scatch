const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config();

const ENV = process.env.NODE_ENV || "development";

function setupEnvironment(app) {
    if(ENV === "development"){
        console.log("🚀 Running in DEVELOPMENT mode");
        app.use(morgan("dev"));
    }else{
        console.log("⚙️ Running in PRODUCTION mode");
    }

app.use((err, req, res, next)=>{
    if(ENV === "development"){
        console.error("❌ Error:", err.stack);
        res.status(500).send(`<pre>${err.stack}</pre>`);
    }else{
        res.status(500).send("Something went wrong. Please try again later.");
    }
})
}

module.exports = {
  ENV,
  setupEnvironment,
};