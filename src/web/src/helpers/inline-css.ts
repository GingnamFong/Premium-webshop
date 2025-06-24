/**
 * Geeft de styling terug van de toast component
 * Deze functie kan in andere bestanden herbruikt worden.
 */
export const toastStyle: string = `
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background-color: #ffffff;
    color: #212529;
    padding: 12px 20px;
    border-radius: 8px;
    border: 1px solid #212529;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
    opacity: 0;
    transition: opacity 0.3s ease-in-out;
    z-index: 9999;
    pointer-events: none;
`;
