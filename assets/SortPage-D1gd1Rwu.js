import{a as s,j as e}from"./react-Bgoug6E6.js";import{o as x,s as h}from"./persian-web-core-Cjc0zJGu.js";import{O as c,F as u}from"./OutputBlock-CzYxStfi.js";import{P as g}from"./PlaygroundLayout-sSmouKvI.js";import{f as m}from"./fixtures--Z-oGR1h.js";import"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";import"./CodeBlock-C3HahL7f.js";import"./format-result-DbVRWrBv.js";function F(){const[i,a]=s.useState(m.sortLines.join(`
`)),[r,p]=s.useState("asc"),[n,d]=s.useState(!0),o=s.useMemo(()=>i.split(`
`).map(t=>t.trim()).filter(Boolean),[i]),l=s.useMemo(()=>{const t=x({numeric:n});return h(o,{direction:r,collator:t})},[r,o,n]),j=`import { createPersianCollator, sortPersian } from '@persian-web/core/sort';

const items = ${JSON.stringify(o)};

const collator = createPersianCollator({ numeric: ${n} });

sortPersian(items, {
  direction: '${r}',
  collator, // reuse; do not also pass numeric/locale
});
// ${JSON.stringify(l)}`;return e.jsx(g,{title:"Sort",titleFa:"مرتب‌سازی",description:"مرتب‌سازی فارسی با Collator — حساس به ی/ک و ارقام عددی.",importPath:"@persian-web/core/sort",modulePath:"/sort",controls:e.jsxs(e.Fragment,{children:[e.jsx(u,{label:"آیتم‌ها (هر خط یک مورد)",children:e.jsx("textarea",{value:i,onChange:t=>a(t.target.value),dir:"auto",rows:8})}),e.jsxs("div",{className:"badge-row",children:[e.jsx("button",{type:"button",className:"icon-button",onClick:()=>a(m.sortLines.join(`
`)),children:"نمونه پیش‌فرض"}),e.jsx("button",{type:"button",className:"icon-button",onClick:()=>a(["۱۰","2","۱","20"].join(`
`)),children:"فقط اعداد"})]}),e.jsxs("div",{className:"options-grid",children:[e.jsx(u,{label:"direction",children:e.jsxs("select",{value:r,onChange:t=>p(t.target.value),children:[e.jsx("option",{value:"asc",children:"asc"}),e.jsx("option",{value:"desc",children:"desc"})]})}),e.jsxs("label",{className:"check",children:[e.jsx("input",{type:"checkbox",checked:n,onChange:t=>d(t.target.checked)}),"numeric"]})]})]}),output:e.jsxs(e.Fragment,{children:[e.jsx(c,{label:"قبل",value:o.length>0?o.join(`
`):"لیست خالی"}),e.jsx(c,{label:"sortPersian",value:l.length>0?l.join(`
`):"—"})]}),snippet:j,note:"createPersianCollator را برای مرتب‌سازی‌های مکرر بسازید و در options.collator پاس دهید. با numeric: true مقدار «۲» قبل از «۱۲» قرار می‌گیرد."})}export{F as SortPage};
