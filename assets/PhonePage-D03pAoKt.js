import{a as t,j as n}from"./react-Bgoug6E6.js";import{i as x,e as b,g as j}from"./persian-web-core-Cjc0zJGu.js";import{O as d,F as l}from"./OutputBlock-CzYxStfi.js";import{P as f}from"./PlaygroundLayout-sSmouKvI.js";import{f as c}from"./fixtures--Z-oGR1h.js";import"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";import"./CodeBlock-C3HahL7f.js";import"./format-result-DbVRWrBv.js";function k(){const[e,a]=t.useState(c.phone),[i,m]=t.useState("national"),[s,p]=t.useState("persian"),r=t.useMemo(()=>x(e),[e]),u=t.useMemo(()=>b(e),[e]),h=t.useMemo(()=>j(e,{format:i,digits:s}),[s,i,e]),g=`import {
  normalizePhone,
  isValidIranianPhone,
  formatIranianPhone,
} from '@persian-web/core/phone';

isValidIranianPhone(${JSON.stringify(e)});
// ${r}

normalizePhone(${JSON.stringify(e)});
// ${JSON.stringify(u)}

formatIranianPhone(${JSON.stringify(e)}, {
  format: '${i}',
  digits: '${s}',
});
// ${JSON.stringify(h)}`;return n.jsx(f,{title:"Phone",titleFa:"تلفن",description:"نرمال‌سازی، اعتبارسنجی و قالب‌بندی موبایل ایران (نه تلفن ثابت).",importPath:"@persian-web/core/phone",modulePath:"/phone",controls:n.jsxs(n.Fragment,{children:[n.jsx(l,{label:"شماره",children:n.jsx("input",{value:e,onChange:o=>a(o.target.value),dir:"ltr",style:{textAlign:"left"},inputMode:"tel"})}),n.jsxs("div",{className:"badge-row",children:[n.jsx("button",{type:"button",className:"icon-button",onClick:()=>a("09121234567"),children:"۰۹۱۲…"}),n.jsx("button",{type:"button",className:"icon-button",onClick:()=>a("+98 912 123 4567"),children:"+98…"}),n.jsx("button",{type:"button",className:"icon-button",onClick:()=>a(c.phone),children:"ارقام فارسی"}),n.jsx("button",{type:"button",className:"icon-button",onClick:()=>a(c.phoneInvalid),children:"ثابت (نامعتبر)"})]}),n.jsxs("div",{className:"options-grid",children:[n.jsx(l,{label:"format",children:n.jsxs("select",{value:i,onChange:o=>m(o.target.value),children:[n.jsx("option",{value:"national",children:"national"}),n.jsx("option",{value:"international",children:"international"})]})}),n.jsx(l,{label:"digits",children:n.jsxs("select",{value:s,onChange:o=>p(o.target.value),children:[n.jsx("option",{value:"persian",children:"persian"}),n.jsx("option",{value:"english",children:"english"})]})})]})]}),output:n.jsxs(n.Fragment,{children:[n.jsx("div",{className:"badge-row",children:n.jsxs("span",{className:`badge${r?" badge--ok":" badge--bad"}`,children:["isValidIranianPhone: ",String(r)]})}),n.jsx(d,{label:"normalizePhone (E.164)",value:u??"null — شماره موبایل معتبر نیست"}),n.jsx(d,{label:"formatIranianPhone",value:h??"null — شماره موبایل معتبر نیست"})]}),snippet:g,note:"فقط موبایل ایران پشتیبانی می‌شود. ورودی نامعتبر null برمی‌گرداند (نه throw). ارقام فارسی در ورودی پذیرفته می‌شوند."})}export{k as PhonePage};
