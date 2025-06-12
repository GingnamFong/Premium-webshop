import { Router } from "express";
import { WelcomeController } from "./controllers/WelcomeController";
import { ProductController } from "./controllers/ProductController";
import { UserControllerNew } from "./controllers/UserControllerNew";
import { LoginController } from "./controllers/LoginController";
import { requireValidSessionMiddleware, sessionMiddleware } from "./middleware/sessionMiddleware";

// Create a router
export const router: Router = Router();

// Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to the API!");
});

// Forward endpoints to other routers
const welcomeController: WelcomeController = new WelcomeController();
const productController: ProductController = new ProductController();
const userControllerNew: UserControllerNew = new UserControllerNew();
const wishlistController: WishlistController = new WishlistController();
const userController: UserController = new UserController();


// NOTE: After this line, all endpoints will check for a session.
router.use(sessionMiddleware);

router.get("/product/:id", (req, res) => productController.getProduct(req, res));
router.get("/products", (req, res) => productController.getAllProducts(req, res));
router.get("/user/:id", (req, res) => userControllerNew.getUser(req, res));
router.post("/register", (req, res) => userControllerNew.createUser(req, res));

router.get("/session", (req, res) => welcomeController.getSession(req, res));
router.delete("/session", (req, res) => welcomeController.deleteSession(req, res));
router.delete("/session/expired", (req, res) => welcomeController.deleteExpiredSessions(req, res));
router.get("/welcome", (req, res) => welcomeController.getWelcome(req, res));

// NOTE: After this line, all endpoints will require a valid session.
router.use(requireValidSessionMiddleware);

router.get("/secret", (req, res) => welcomeController.getSecret(req, res));

// TODO: The following endpoints have to be implemented in their own respective controller

router.get("/products/:id", (_req, _res) => {
    throw new Error("Return a specific product");
});

router.get("/user/:id", (_req, _res) => {
    throw new Error("Return a specific user");
});

router.get("/user/new", (_req, _res) => {
    throw new Error("Return a specific user");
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
