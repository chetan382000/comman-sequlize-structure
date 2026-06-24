import express from "express";
import session from "express-session";
import path from "path";
import dotenv from "dotenv";
dotenv.config();
import routes from "./routes/index.js";
import flash from "connect-flash";
import passport from "passport";
import swagger from "./src/common/config/swagger.config.js";
import bodyParser from "body-parser";
import cors from "cors";
import handleError from "./src/common/middleware/error-handler.middleware.js";
import "./src/common/config/jwt-strategy.js";
import modelsAllRelations from "./model/index.js";
import { fileURLToPath } from "url";
import http from "http";
const allowOrigin = process.env.CONTROL_ALLOW_ORIGIN
const app = express();
app.set("trust proxy", 1);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
// Body parser middleware - must be before routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Session middleware
app.use(
  session({
    secret: "test@#$5867548",
    resave: false,
    saveUninitialized: true,
  })
);

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const corsOptions = {
  origin: allowOrigin, // add your allowed origins
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};
app.use(cors(corsOptions));

// Static files
app.use(express.static(`${__dirname}/public`));
app.use(express.static(path.join(__dirname, "media")));
app.use(express.static(path.join(__dirname, "img")));

// Flash messages
app.use(flash());
app.use(function (req, res, next) {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

global.asset_url = process.env.URL;
app.use(function (req, res, next) {
  res.locals.asset_url = global.asset_url;
  next();
});

// swagger documentation
app.use("/api/documentation", swagger);

// Routes - must be after all middleware
app.use("/", routes);

// Error handling middleware - must be last
app.use(handleError);


const httpServer = http.createServer(app);

httpServer.listen(process.env.PORT, () => {
  console.log(
    `HTTP server listening at ${process.env.BASE_URL}:${process.env.PORT}`
  );
});

modelsAllRelations.sequelize.sync({ alter: true }).then(() => { });
