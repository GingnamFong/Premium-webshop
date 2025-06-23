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
