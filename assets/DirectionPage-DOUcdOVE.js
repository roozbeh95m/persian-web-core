import{a as n,j as t}from"./react-Bgoug6E6.js";import{x as u,y as m,z as x}from"./persian-web-core-Cjc0zJGu.js";import{O as p,F as b}from"./OutputBlock-CzYxStfi.js";import{P as g}from"./PlaygroundLayout-sSmouKvI.js";import{f as r}from"./fixtures--Z-oGR1h.js";import"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";import"./CodeBlock-C3HahL7f.js";import"./format-result-DbVRWrBv.js";function M(){const[i,e]=n.useState(r.directionMixed),s=n.useMemo(()=>u(i),[i]),o=n.useMemo(()=>m(i),[i]),a=n.useMemo(()=>x(i),[i]),c=s==="ltr"?"ltr":s==="rtl"?"rtl":"auto",d=`import {
  getTextDirection,
  isRTL,
  isMixedDirection,
} from '@persian-web/core/direction';

getTextDirection(${JSON.stringify(i)});
// ${JSON.stringify(s)}

isRTL(${JSON.stringify(i)});
// ${o}

isMixedDirection(${JSON.stringify(i)});
// ${a}`;return t.jsx(g,{title:"Direction",titleFa:"جهت متن",description:"تشخیص rtl / ltr / mixed / neutral از کاراکترهای قوی — برای تنظیم dir در UI.",importPath:"@persian-web/core/direction",modulePath:"/direction",controls:t.jsxs(t.Fragment,{children:[t.jsx(b,{label:"متن ورودی",children:t.jsx("textarea",{value:i,onChange:l=>e(l.target.value),dir:"auto"})}),t.jsxs("div",{className:"badge-row",children:[t.jsx("button",{type:"button",className:"icon-button",onClick:()=>e(r.directionRtl),children:"RTL"}),t.jsx("button",{type:"button",className:"icon-button",onClick:()=>e(r.directionLtr),children:"LTR"}),t.jsx("button",{type:"button",className:"icon-button",onClick:()=>e(r.directionMixed),children:"mixed"}),t.jsx("button",{type:"button",className:"icon-button",onClick:()=>e(r.directionNeutral),children:"neutral"})]})]}),output:t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"badge-row",children:[t.jsxs("span",{className:"badge",children:["getTextDirection: ",s]}),t.jsxs("span",{className:`badge${o?" badge--ok":""}`,children:["isRTL: ",String(o)]}),t.jsxs("span",{className:`badge${a?" badge--bad":""}`,children:["isMixedDirection: ",String(a)]})]}),t.jsx("div",{className:"dir-preview",dir:c,children:i||"—"}),t.jsx(p,{label:"suggested dir attribute",value:c})]}),snippet:d,note:"isRTL فقط وقتی true است که متن خالص RTL باشد (نه mixed). برای UI معمولاً getTextDirection را به attribute dir نگاشت کنید."})}export{M as DirectionPage};
