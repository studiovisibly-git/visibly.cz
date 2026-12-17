export const THEME_KEY = "visibly-theme";

/**
 * Skript musí být dostupný přímo v serverovém layoutu, aby při hydrataci
 * hlavičky nečekal na stažení klientského přepínače.
 * Skript, který běží v <head> ještě před vykreslením — jinak by stránka
 * bliknula světlou a teprve pak ztmavla. Nastaví data-theme na <html>
 * a nesmí spadnout, když je localStorage zakázané (režim bez cookies).
 */
export const themeBootScript = `try{var t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||t==="light"){document.documentElement.dataset.theme=t}}catch(e){}`;
