import { Router } from "express";
import { WelcomeController } from "./controllers/WelcomeController";
import { ProductController } from "./controllers/ProductController";
import { LoginController } from "./controllers/LoginController";
import { requireValidSessionMiddleware, sessionMiddleware } from "./middleware/sessionMiddleware";

// Create a router
export const router: Router = Router();

// Controllers instances
const welcomeController: WelcomeController = new WelcomeController();
const productController: ProductController = new ProductController();
const loginController: LoginController = new LoginController();

// Public routes
router.get("/", (_, res) => {
    res.send("Welcome to the API!");
});

router.post("/login", (req, res) => loginController.login(req, res));

// Middleware to parse/check session
router.use(sessionMiddleware);

// Routes accessible with session
router.get("/product/:id", (req, res) => productController.getProduct(req, res));
router.get("/products", (req, res) => productController.getAllProducts(req, res));

router.get("/session", (req, res) => welcomeController.getSession(req, res));
router.delete("/session", (req, res) => welcomeController.deleteSession(req, res));
router.delete("/session/expired", (req, res) => welcomeController.deleteExpiredSessions(req, res));
router.get("/welcome", (req, res) => welcomeController.getWelcome(req, res));

// Require valid session from here on
router.use(requireValidSessionMiddleware);

router.get("/secret", (req, res) => welcomeController.getSecret(req, res));

// TODO endpoints (keep as is)
router.get("/products/:id", (_req, _res) => {
    throw new Error("Return a specific product");
});

router.post("/cart/add", (_req, _res) => {
    throw new Error("Add a product to the cart");
});

router.get("/products", (_req, _res) => {
    throw new Error("Return a list of products");
});

router.get("/cart", (_req, _res) => {
    throw new Error("Return a list of products in the cart and the total price");
});
