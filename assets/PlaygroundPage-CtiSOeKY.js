import{a as i,j as e}from"./react-Bgoug6E6.js";import{t as q,a as U,n as Z,x as K,y as W,q as X,u as ee,w as ae,k as ie,i as se,e as te,g as ne,c as le}from"./persian-web-core-Cjc0zJGu.js";import{f as m}from"./fixtures--Z-oGR1h.js";import{C as re}from"./CodeBlock-C3HahL7f.js";import{O as n,F as r}from"./OutputBlock-CzYxStfi.js";import{D as oe,a as Y}from"./DocPage-BJzRh-px.js";import{D as ce}from"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";const de=[{id:"digits",label:"Digits",labelFa:"ارقام"},{id:"normalize",label:"Normalize",labelFa:"نرمال‌سازی"},{id:"direction",label:"Direction",labelFa:"جهت"},{id:"date",label:"Jalali",labelFa:"جلالی"},{id:"search",label:"Search",labelFa:"جستجو"},{id:"phone",label:"Phone",labelFa:"تلفن"},{id:"currency",label:"Currency",labelFa:"پول"}];function ue(){const[s,g]=i.useState("digits"),[l,R]=i.useState(m.digits),[p,V]=i.useState(m.normalize),[o,k]=i.useState(m.directionMixed),[$,L]=i.useState("2024"),[I,_]=i.useState("3"),[O,A]=i.useState("20"),[x,B]=i.useState(m.searchNeedle),[t,G]=i.useState(m.phone),[v,H]=i.useState(String(m.currency)),M=i.useMemo(()=>q(l),[l]),T=i.useMemo(()=>U(l),[l]),C=i.useMemo(()=>Z(p),[p]),S=i.useMemo(()=>K(o),[o]),P=i.useMemo(()=>W(o),[o]),b=Number($),f=Number(I),j=Number(O),h=i.useMemo(()=>{if(!Number.isInteger(b)||!Number.isInteger(f)||!Number.isInteger(j))return null;try{return X(b,f,j)}catch{return null}},[j,f,b]),F=i.useMemo(()=>h?ee(h,{digits:"persian",pattern:"YYYY/MM/DD"}):"تاریخ نامعتبر",[h]),Q=i.useMemo(()=>{const a=new Date("2024-06-15T12:00:00Z");return ae(new Date(a.getTime()-3*6e4),{now:a,digits:"persian"})},[]),y=i.useMemo(()=>m.searchCatalog.filter(a=>ie(a,x)),[x]),D=i.useMemo(()=>se(t),[t]),w=i.useMemo(()=>te(t),[t]),z=i.useMemo(()=>ne(t,{format:"national",digits:"persian"}),[t]),N=Number(v),J=v.trim()!==""&&Number.isFinite(N),E=i.useMemo(()=>J?le(N,{locale:"fa-IR",digits:"persian"}):"عدد نامعتبر",[N,J]);let c=null,d=null,u="";return s==="digits"&&(c=e.jsx(r,{label:"متن ورودی",children:e.jsx("textarea",{value:l,onChange:a=>R(a.target.value),dir:"auto"})}),d=e.jsxs(e.Fragment,{children:[e.jsx(n,{label:"toPersianDigits",value:M}),e.jsx(n,{label:"toEnglishDigits",value:T})]}),u=`import { toPersianDigits, toEnglishDigits } from '@persian-web/core/digits';

toPersianDigits(${JSON.stringify(l)});
// ${JSON.stringify(M)}

toEnglishDigits(${JSON.stringify(l)});
// ${JSON.stringify(T)}`),s==="normalize"&&(c=e.jsx(r,{label:"متن ورودی",children:e.jsx("textarea",{value:p,onChange:a=>V(a.target.value),dir:"auto"})}),d=e.jsx(n,{label:"normalizePersian",value:C}),u=`import { normalizePersian } from '@persian-web/core/normalize';

normalizePersian(${JSON.stringify(p)});
// ${JSON.stringify(C)}`),s==="direction"&&(c=e.jsx(r,{label:"متن ورودی",children:e.jsx("textarea",{value:o,onChange:a=>k(a.target.value),dir:"auto"})}),d=e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"badge-row",children:[e.jsxs("span",{className:"badge",children:["getTextDirection: ",S]}),e.jsxs("span",{className:`badge${P?" badge--ok":""}`,children:["isRTL: ",String(P)]})]}),e.jsx("div",{className:"dir-preview",dir:S==="ltr"?"ltr":"rtl",children:o||"—"})]}),u=`import { getTextDirection, isRTL } from '@persian-web/core/direction';

getTextDirection(${JSON.stringify(o)});
// ${JSON.stringify(S)}

isRTL(${JSON.stringify(o)});
// ${P}`),s==="date"&&(c=e.jsxs("div",{className:"field-row",children:[e.jsx(r,{label:"سال میلادی",children:e.jsx("input",{value:$,onChange:a=>L(a.target.value)})}),e.jsx(r,{label:"ماه",children:e.jsx("input",{value:I,onChange:a=>_(a.target.value)})}),e.jsx(r,{label:"روز",children:e.jsx("input",{value:O,onChange:a=>A(a.target.value)})})]}),d=e.jsxs(e.Fragment,{children:[e.jsx(n,{label:"toJalali",value:h?JSON.stringify(h):"تاریخ نامعتبر"}),e.jsx(n,{label:"formatJalali",value:F}),e.jsx(n,{label:"relativeTime (نمونه)",value:Q})]}),u=`import { toJalali, formatJalali, relativeTime } from '@persian-web/core/date';

const jalali = toJalali(${b}, ${f}, ${j});
// ${JSON.stringify(h)}

formatJalali(jalali, { digits: 'persian', pattern: 'YYYY/MM/DD' });
// ${JSON.stringify(F)}`),s==="search"&&(c=e.jsx(r,{label:"جستجو در کاتالوگ",children:e.jsx("input",{value:x,onChange:a=>B(a.target.value),dir:"auto"})}),d=e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"badge-row",children:e.jsxs("span",{className:"badge",children:["includesPersian: ",y.length,"/",m.searchCatalog.length]})}),e.jsx(n,{label:"نتایج",value:y.length>0?y.join(`
`):"نتیجه‌ای یافت نشد"})]}),u=`import { includesPersian } from '@persian-web/core/search';

catalog.filter((item) => includesPersian(item, ${JSON.stringify(x)}));
// ${JSON.stringify(y)}`),s==="phone"&&(c=e.jsx(r,{label:"شماره موبایل",children:e.jsx("input",{value:t,onChange:a=>G(a.target.value),dir:"ltr",style:{textAlign:"left"}})}),d=e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"badge-row",children:e.jsxs("span",{className:`badge${D?" badge--ok":" badge--bad"}`,children:["isValidIranianPhone: ",String(D)]})}),e.jsx(n,{label:"normalizePhone",value:w??"null"}),e.jsx(n,{label:"formatIranianPhone",value:z??"null"})]}),u=`import {
  isValidIranianPhone,
  normalizePhone,
  formatIranianPhone,
} from '@persian-web/core/phone';

isValidIranianPhone(${JSON.stringify(t)}); // ${D}
normalizePhone(${JSON.stringify(t)}); // ${JSON.stringify(w)}
formatIranianPhone(${JSON.stringify(t)}, { digits: 'persian' });
// ${JSON.stringify(z)}`),s==="currency"&&(c=e.jsx(r,{label:"مبلغ (تومان)",children:e.jsx("input",{value:v,onChange:a=>H(a.target.value),inputMode:"decimal",dir:"ltr",style:{textAlign:"left"}})}),d=e.jsx(n,{label:"formatToman",value:E}),u=`import { formatToman } from '@persian-web/core/currency';

formatToman(${J?N:0}, {
  locale: 'fa-IR',
  digits: 'persian',
});
// ${JSON.stringify(E)}`),e.jsxs("div",{className:"live-playground",children:[e.jsx("div",{className:"live-playground__tabs",role:"tablist","aria-label":"Examples",children:de.map(a=>e.jsxs("button",{type:"button",role:"tab","aria-selected":s===a.id,className:`tab${s===a.id?" is-active":""}`,onClick:()=>g(a.id),children:[a.labelFa,e.jsx("span",{className:"mono",style:{opacity:.7,marginInlineStart:"0.35rem"},children:a.label})]},a.id))}),e.jsxs("div",{className:"live-playground__grid",children:[e.jsxs("section",{className:"panel",children:[e.jsx("h2",{children:"Input"}),c]}),e.jsxs("section",{className:"panel",children:[e.jsx("h2",{children:"Live output"}),d]})]}),e.jsx(re,{code:u,label:"Corresponding code"})]})}function ye({onNavigate:s}){return e.jsxs(oe,{title:"Playground",titleFa:"زمین بازی",lead:"Live calls into @persian-web/core. Change inputs to see real outputs and copyable TypeScript snippets.",children:[e.jsx(Y,{id:"live",title:"Multi-module playground",children:e.jsx(ue,{})}),e.jsxs(Y,{id:"modules",title:"Per-module playgrounds",children:[e.jsx("p",{children:"Each API module also has a dedicated playground with the matching reference docs."}),e.jsx("ul",{className:"doc-list",children:ce.map(g=>e.jsxs("li",{children:[e.jsx("a",{href:`#${g.path}`,onClick:l=>{l.preventDefault(),s(g.path)},children:g.title}),e.jsxs("span",{className:"note",children:[" — ",g.descriptionEn]})]},g.path))})]})]})}export{ye as PlaygroundPage};
