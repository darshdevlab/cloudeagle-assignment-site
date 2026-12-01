/** Blocking head script: apply stored or system theme before first paint. */
export const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("ce-theme");if(t!=="light"&&t!=="dark")t=(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";var r=document.documentElement;r.setAttribute("data-theme",t);r.style.colorScheme=t;}catch(e){}})();`;

export const THEME_STORAGE_KEY = "ce-theme";
