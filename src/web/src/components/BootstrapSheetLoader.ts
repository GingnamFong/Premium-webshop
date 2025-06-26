/**
 * Een Promise die een constructable CSSStyleSheet retourneert met de Bootstrap CSS geladen.
 * @constant {Promise<CSSStyleSheet>} bootstrapSheetPromise
 * @description
 * Laadt asynchroon de Bootstrap CSS vanuit "/assets/css/bootstrap.min.css?inline"
 * en creëert een nieuwe CSSStyleSheet instance met deze CSS.
 * @example
 * bootstrapSheetPromise.then(sheet => {
 *   // Gebruik de CSSStyleSheet, bijvoorbeeld toevoegen aan shadowRoot.adoptedStyleSheets
 *   shadowRoot.adoptedStyleSheets = [sheet];
 * });
 */
export const bootstrapSheetPromise: Promise<CSSStyleSheet> = (async () => {
    /**
     * De CSS-tekst die opgehaald wordt van het externe bestand.
     * @type {string}
     */
    const cssText: string = await fetch("/assets/css/bootstrap.min.css?inline").then(r => r.text());

    /**
     * Een nieuwe constructable CSSStyleSheet waarin de opgehaalde CSS wordt geplaatst.
     * @type {CSSStyleSheet}
     */
    const sheet: CSSStyleSheet = new CSSStyleSheet();

    // Vervangt de inhoud van het stylesheet met de opgehaalde CSS-tekst.
    sheet.replaceSync(cssText);

    // Retourneer het stylesheet.
    return sheet;
})();
