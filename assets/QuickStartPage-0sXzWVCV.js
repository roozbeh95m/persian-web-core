import{j as e}from"./react-Bgoug6E6.js";import{t as s,n as l,f as m,c as p,e as c,k as d,q as f,u,y as x,l as h}from"./persian-web-core-Cjc0zJGu.js";import{C as o}from"./CodeBlock-C3HahL7f.js";import{D as b,a as t}from"./DocPage-BJzRh-px.js";import{f as y}from"./format-result-DbVRWrBv.js";import{G as a}from"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";const P=`import {
  toPersianDigits,
  normalizePersian,
  formatNumber,
  formatToman,
  normalizePhone,
  includesPersian,
  toJalali,
  formatJalali,
  isRTL,
  fixPersianTypography,
} from '@persian-web/core';`,j=`import { toPersianDigits } from '@persian-web/core/digits';
import { normalizePersian } from '@persian-web/core/normalize';
import { toJalali } from '@persian-web/core/date';
import { isRTL } from '@persian-web/core/direction';`,g=[{code:"toPersianDigits('قیمت: 2500')",run:()=>s("قیمت: 2500")},{code:"normalizePersian('كي')",run:()=>l("كي")},{code:"formatNumber(1_250_000, { locale: 'fa-IR' })",run:()=>m(125e4,{locale:"fa-IR"})},{code:"formatToman(1_250_000)",run:()=>p(125e4)},{code:"normalizePhone('۰۹۱۲۱۲۳۴۵۶۷')",run:()=>c("۰۹۱۲۱۲۳۴۵۶۷")},{code:"includesPersian('گوشی سامسونگ كلاسیک', 'کلاس')",run:()=>d("گوشی سامسونگ كلاسیک","کلاس")},{code:"toJalali(2024, 3, 20)",run:()=>f(2024,3,20)},{code:"formatJalali({ year: 1403, month: 1, day: 1 }, { digits: 'persian' })",run:()=>u({year:1403,month:1,day:1},{digits:"persian"})},{code:"isRTL('سلام دنیا')",run:()=>x("سلام دنیا")},{code:"fixPersianTypography('می رود')",run:()=>h("می رود")}];function L({onNavigate:i}){const n=g.map(r=>y(r.code,r.run())).join(`

`);return e.jsxs(b,{title:"Quick Start",titleFa:"شروع سریع",lead:"Import from the root entry or a subpath, then call the helpers. Every snippet below is executed against the live library.",toc:[{id:"import",label:"Import"},{id:"examples",label:"Live examples"},{id:"next",label:"Next"}],children:[e.jsxs(t,{id:"import",title:"Import",children:[e.jsx("p",{children:"Root entry (tree-shakeable with a modern bundler):"}),e.jsx(o,{code:P,label:"typescript"}),e.jsx("p",{children:"Or import only what you need:"}),e.jsx(o,{code:j,label:"typescript"})]}),e.jsx(t,{id:"examples",title:"Live examples",children:e.jsx(o,{code:n,label:"typescript"})}),e.jsx(t,{id:"next",title:"Next",children:e.jsxs("div",{className:"btn-row",children:[e.jsx("a",{className:"btn btn--primary",href:`#${a.api}`,onClick:r=>{r.preventDefault(),i(a.api)},children:"API Reference"}),e.jsx("a",{className:"btn btn--secondary",href:`#${a.playground}`,onClick:r=>{r.preventDefault(),i(a.playground)},children:"Open playground"}),e.jsx("a",{className:"btn btn--ghost",href:`#${a.examples}`,onClick:r=>{r.preventDefault(),i(a.examples)},children:"More examples"})]})})]})}export{L as QuickStartPage};
