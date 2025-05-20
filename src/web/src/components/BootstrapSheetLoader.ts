export const bootstrapSheetPromise: Promise<CSSStyleSheet> = (async () => {
    const cssText: string = await fetch("/assets/css/bootstrap.min.css?inline").then(r => r.text());
    const sheet: CSSStyleSheet = new CSSStyleSheet();
    // Makes a constructable stylesheet
    sheet.replaceSync(cssText);
    return sheet;
})();
