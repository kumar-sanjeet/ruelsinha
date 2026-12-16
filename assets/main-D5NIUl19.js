import{c as d,S as h,r as c,i as l,u,j as e,P as m,B as x,a as p}from"./Page-BT0y3W0Y.js";/**
 * @license lucide-react v0.523.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],g=d("arrow-right",f);/**
 * @license lucide-react v0.523.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]],y=d("music",w),r=h.map(t=>t.id);function E(t){const[a,n]=c.useState(t);return c.useEffect(()=>{const s=new IntersectionObserver(o=>o.forEach(i=>i.isIntersecting&&n(i.target.id)),{rootMargin:"-30% 0px -70% 0px"});return r.forEach(o=>s.observe(document.getElementById(o))),()=>s.disconnect()},[]),a}function v(){const[t]=c.useState(()=>l(r));c.useEffect(()=>{t!=="about"&&document.getElementById(t).scrollIntoView({behavior:"instant"})},[t]),c.useEffect(()=>{const n=()=>{const s=l(r);window.location.hash&&document.getElementById(s).scrollIntoView()};return window.addEventListener("hashchange",n),()=>window.removeEventListener("hashchange",n)},[]);const a=E(t);return c.useEffect(()=>{window.history.replaceState(null,"",u(a))},[a]),e.jsxs(m,{active:a,children:[h.map(({Component:n,...s})=>e.jsx(n,{...s},s.id)),e.jsxs("div",{className:"flex flex-col items-center gap-4 px-4 pb-4 pt-6",children:[e.jsx("p",{className:"text-center text-lg text-neutral-700 dark:text-neutral-300",children:"I also write classical music, and play the trombone, violin and piano."}),e.jsxs("a",{href:"/ruelsinha/music/",className:x,children:[e.jsx(y,{className:"h-5 w-5"}),"Music",e.jsx(g,{className:"h-5 w-5"})]})]})]})}p.createRoot(document.getElementById("root")).render(e.jsx(c.StrictMode,{children:e.jsx(v,{})}));
