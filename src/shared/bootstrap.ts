/**
 * Laadt Bootstrap stylesheet via een import en returnt hem als CSSStyleSheet.
 * Deze functie kan in andere bestanden herbruikt worden.
 */
export const loadBootstrapSheet: () => Promise<CSSStyleSheet> = async (): Promise<CSSStyleSheet> => {
    const { bootstrapSheetPromise } = await import("@web/components/BootstrapSheetLoader");
    return bootstrapSheetPromise;
};
