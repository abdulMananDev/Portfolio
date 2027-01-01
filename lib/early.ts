/**
 * Runs in <head>. While the home page opens, in any language, the browser skips laying out the
 * sections below the fold (see data-early in globals.css). Once loaded, they
 * come back one by one in idle moments, or all at once on the first click or
 * key, so links always land in the right place.
 *
 * Skipped when the visitor arrives part-way down: a #link, a reload or Back.
 */
export const EARLY_SCRIPT = `(()=>{
const h=document.documentElement,nav=performance.getEntriesByType("navigation")[0];
if(!/^\\/([a-z]{2})?$/.test(location.pathname)||location.hash||!window.requestIdleCallback||!nav||nav.type!=="navigate")return;
let n=3;
const done=()=>{delete h.dataset.early;removeEventListener("pointerdown",done,true);removeEventListener("keydown",done,true)};
const next=()=>{if(!h.dataset.early)return;if(++n>8)return done();h.dataset.early=n;requestIdleCallback(next,{timeout:300})};
h.dataset.early=n;
addEventListener("pointerdown",done,true);addEventListener("keydown",done,true);
addEventListener("load",()=>requestIdleCallback(next,{timeout:500}));
})()`;
