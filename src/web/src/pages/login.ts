import "../hicConfig";
import { url } from "@hboictcloud/api";
import { LoginController } from "../controllers/LoginController";


try {
    new LoginController();
    new Nav("nav");

    document.querySelector(".redirect-button")?.addEventListener("click", () => {
        url.redirect("register.html");
    });
}
catch (reason) {
    console.error(reason);
}
