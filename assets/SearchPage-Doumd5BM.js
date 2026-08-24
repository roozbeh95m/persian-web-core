import{a as r,j as e}from"./react-Bgoug6E6.js";import{j as p,k as x,m as f}from"./persian-web-core-Cjc0zJGu.js";import{O as c,F as u}from"./OutputBlock-CzYxStfi.js";import{P as j}from"./PlaygroundLayout-sSmouKvI.js";import{f as h}from"./fixtures--Z-oGR1h.js";import"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";import"./CodeBlock-C3HahL7f.js";import"./format-result-DbVRWrBv.js";function J(){const[l,d]=r.useState(h.searchCatalog.join(`
`)),[t,n]=r.useState(h.searchNeedle),s=r.useMemo(()=>l.split(`
`).map(a=>a.trim()).filter(Boolean),[l]),m=r.useMemo(()=>p(t),[t]),i=r.useMemo(()=>s.filter(a=>x(a,t)),[s,t]),o=r.useMemo(()=>s.filter(a=>f(a,t)),[s,t]),g=`import {
  normalizeForSearch,
  includesPersian,
  matchesPersian,
} from '@persian-web/core/search';

const catalog = ${JSON.stringify(s,null,2)};

normalizeForSearch(${JSON.stringify(t)});
// ${JSON.stringify(m)}

catalog.filter((item) => includesPersian(item, ${JSON.stringify(t)}));
// ${JSON.stringify(i)}

catalog.filter((item) => matchesPersian(item, ${JSON.stringify(t)}));
// ${JSON.stringify(o)}`;return e.jsx(j,{title:"Search",titleFa:"جستجو",description:"جستجوی مقاوم به اختلاف ی/ک، ارقام و فاصله مجازی — مناسب فیلتر محصولات و autocomplete.",importPath:"@persian-web/core/search",modulePath:"/search",controls:e.jsxs(e.Fragment,{children:[e.jsx(u,{label:"عبارت جستجو (query)",children:e.jsx("input",{value:t,onChange:a=>n(a.target.value),dir:"auto",placeholder:"مثلاً کلاس یا سامسونگ"})}),e.jsxs("div",{className:"badge-row",children:[e.jsx("button",{type:"button",className:"icon-button",onClick:()=>n("کلاس"),children:"کلاس ↔ كلاس"}),e.jsx("button",{type:"button",className:"icon-button",onClick:()=>n("samsung"),children:"samsung"}),e.jsx("button",{type:"button",className:"icon-button",onClick:()=>n("برنامه نویسی"),children:"برنامه‌نویسی"})]}),e.jsx(u,{label:"فهرست (هر خط یک آیتم)",children:e.jsx("textarea",{value:l,onChange:a=>d(a.target.value),dir:"auto",rows:10})})]}),output:e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"badge-row",children:[e.jsxs("span",{className:"badge",children:["includesPersian: ",i.length,"/",s.length]}),e.jsxs("span",{className:"badge",children:["matchesPersian: ",o.length,"/",s.length]})]}),e.jsx(c,{label:"normalizeForSearch(query)",value:m}),e.jsx(c,{label:"filtered with includesPersian",value:i.length>0?i.join(`
`):t.trim()?"نتیجه‌ای یافت نشد":"عبارت جستجو را وارد کنید"}),e.jsx(c,{label:"exact matchesPersian",value:o.length>0?o.join(`
`):"— هیچ تطابق دقیقی"})]}),snippet:g,note:"includesPersian برای فیلتر زیررشته‌ای است؛ matchesPersian فقط برابری کامل پس از نرمال‌سازی را چک می‌کند. ی عربی (ي) و کاف عربی (ك) با معادل فارسی یکی می‌شوند."})}export{J as SearchPage};
