/**
 * Toont een toastmelding in de UI. De toast wordt na 3 seconden automatisch verborgen.
 * @param root - Het ShadowRoot element waarin de toast weergegeven moet worden.
 * @param message - De boodschap die in de toast weergegeven moet worden.
 * @remarks
 * De toast wordt geconfigureerd om na 3 seconden automatisch te vervagen. Het element met het id `#toast` moet aanwezig zijn in de `ShadowRoot` waar de toast wordt weergegeven.
 * Als het `ShadowRoot` of het toast-element niet aanwezig is, wordt er verder geen actie ondernomen.
 */
export function showToast(root: ShadowRoot | null, message: string): void {
    if (!root) return;

    const toast: HTMLElement | null = root.querySelector("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.style.opacity = "1";

    setTimeout(() => {
        toast.style.opacity = "0";
    }, 3000);
}
