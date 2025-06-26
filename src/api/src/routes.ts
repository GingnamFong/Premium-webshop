import { Router } from "express";
import { WelcomeController } from "./controllers/WelcomeController";
import { ProductController } from "./controllers/ProductController";
import { requireValidSessionMiddleware, sessionMiddleware } from "./middleware/sessionMiddleware";
import { WishlistController } from "./controllers/WishlistController";
import { UserController } from "./controllers/UserController";
import { UserService } from "./services/UserService";
import { UserRepository } from "./repositories/UserRepository";
import { DatabaseService } from "./services/DatabaseService";

// Create a router
export const router: Router = Router();

// Setup endpoints
router.get("/", (_, res) => {
    res.send("Welcome to the API!");
});

// Forward endpoints to other routers
const welcomeController: WelcomeController = new WelcomeController();
const productController: ProductController = new ProductController();
const wishlistController: WishlistController = new WishlistController();
const db: DatabaseService = DatabaseService.getInstance();
const userRepo: UserRepository = new UserRepository(db);
const userService: UserService = new UserService(userRepo);
const userController: UserController = new UserController(userService);
// Middleware to parse/check session
router.use(sessionMiddleware);

// Routes accessible with session
router.get("/product/:id", (req, res) => productController.getProduct(req, res));
router.get("/products", (_req, res) => productController.getAllProducts(_req, res));
router.get("/editions/:name", (req, res) => productController.getProductEditions(req, res));
// wishlist producten uit de database halen
router.get("/wishlist/:id", (req, res) => wishlistController.getUserWishlistProducts(req, res));
// product toevoegen aan wishlist
router.post("/:userId/products/:productId", (req, res) => wishlistController.addProductToWishlist(req, res));
router.post("/register", (req, res) => userController.register(req, res));
router.post("/login", (req, res) => userController.login(req, res));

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
