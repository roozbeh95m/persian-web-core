import{j as e}from"./react-Bgoug6E6.js";import{C as i}from"./CodeBlock-C3HahL7f.js";import{D as r,a as t}from"./DocPage-BJzRh-px.js";import"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";import"./persian-web-core-Cjc0zJGu.js";const s=`import type {
  FormatNumberOptions,
  ValidateNationalIdResult,
  JalaliDate,
  TextDirection,
  NormalizePersianOptions,
} from '@persian-web/core';`,l=`const date: JalaliDate = { year: 1403, month: 1, day: 1 };
const direction: TextDirection = 'rtl';

function handleNationalId(result: ValidateNationalIdResult) {
  if (result.valid) {
    return 'ok';
  }
  return result.reason;
}`;function x(){return e.jsxs(r,{title:"TypeScript usage",titleFa:"تایپ‌اسکریپت",lead:"The library is written in TypeScript with strict settings. Published .d.ts files cover every export and subpath — no @types package is required.",toc:[{id:"declarations",label:"Declarations"},{id:"importing-types",label:"Importing types"},{id:"patterns",label:"Useful patterns"}],children:[e.jsx(t,{id:"declarations",title:"Declarations",children:e.jsxs("ul",{className:"doc-list",children:[e.jsxs("li",{children:["Strict compiler settings upstream (",e.jsx("code",{dir:"ltr",children:"strict"}),","," ",e.jsx("code",{dir:"ltr",children:"exactOptionalPropertyTypes"}),","," ",e.jsx("code",{dir:"ltr",children:"noUncheckedIndexedAccess"}),")."]}),e.jsxs("li",{children:["Option objects and result unions are exported as named types (for example ",e.jsx("code",{dir:"ltr",children:"NormalizePersianOptions"}),","," ",e.jsx("code",{dir:"ltr",children:"ValidateNationalIdResult"}),","," ",e.jsx("code",{dir:"ltr",children:"JalaliDate"}),")."]}),e.jsxs("li",{children:["Subpath imports resolve their own ",e.jsx("code",{dir:"ltr",children:"types"})," ","condition in the package exports map."]})]})}),e.jsxs(t,{id:"importing-types",title:"Importing types",children:[e.jsx(i,{code:s,label:"typescript"}),e.jsx(i,{code:l,label:"typescript"})]}),e.jsx(t,{id:"patterns",title:"Useful patterns",children:e.jsxs("ul",{className:"doc-list",children:[e.jsxs("li",{children:["Prefer ",e.jsx("code",{dir:"ltr",children:"import type"})," for option and result types so they erase at runtime."]}),e.jsxs("li",{children:["Narrow ",e.jsx("code",{dir:"ltr",children:"ValidateNationalIdResult"})," with"," ",e.jsx("code",{dir:"ltr",children:"result.valid"})," before reading"," ",e.jsx("code",{dir:"ltr",children:"reason"}),"."]}),e.jsxs("li",{children:["Pass explicit ",e.jsx("code",{dir:"ltr",children:"locale"})," /"," ",e.jsx("code",{dir:"ltr",children:"digits"})," in tests when asserting formatted strings."]})]})})]})}export{x as TypeScriptPage};
