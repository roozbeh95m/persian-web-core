import{a,j as e}from"./react-Bgoug6E6.js";import{b as R,c as $,d as C}from"./persian-web-core-Cjc0zJGu.js";import{O as x,F as i}from"./OutputBlock-CzYxStfi.js";import{P as S}from"./PlaygroundLayout-sSmouKvI.js";import{f as I}from"./fixtures--Z-oGR1h.js";import"./index-1UBv14kY.js";import"./react-dom-KLuvsCvy.js";import"./CodeBlock-C3HahL7f.js";import"./format-result-DbVRWrBv.js";function k(){const[d,c]=a.useState(String(I.currency)),[u,p]=a.useState("IRT"),[l,f]=a.useState("fa-IR"),[t,b]=a.useState("persian"),[m,g]=a.useState("symbol"),r=Number(d),n=d.trim()!==""&&Number.isFinite(r),s=a.useMemo(()=>({locale:l,...t?{digits:t}:{},currencyDisplay:m}),[m,t,l]),h=a.useMemo(()=>n?R(r,{currency:u,...s}):"عدد نامعتبر — یک مبلغ finite وارد کنید",[u,r,s,n]),y=a.useMemo(()=>n?$(r,s):"—",[r,s,n]),j=a.useMemo(()=>n?C(r,s):"—",[r,s,n]),v=`import {
  formatCurrency,
  formatToman,
  formatRial,
} from '@persian-web/core/currency';

formatCurrency(${n?r:0}, {
  currency: '${u}',
  locale: '${l}',${t?`
  digits: '${t}',`:""}
  currencyDisplay: '${m}',
});
// ${JSON.stringify(h)}

formatToman(${n?r:0}, { locale: '${l}'${t?`, digits: '${t}'`:""} });
// ${JSON.stringify(y)}

formatRial(${n?r:0}, { locale: '${l}'${t?`, digits: '${t}'`:""} });
// ${JSON.stringify(j)}`;return e.jsx(S,{title:"Currency",titleFa:"واحد پول",description:"نمایش تومان، ریال و ارزهای رایج — بدون تبدیل خودکار IRR↔IRT.",importPath:"@persian-web/core/currency",modulePath:"/currency",controls:e.jsxs(e.Fragment,{children:[e.jsx(i,{label:"مبلغ",children:e.jsx("input",{value:d,onChange:o=>c(o.target.value),inputMode:"decimal",dir:"ltr",style:{textAlign:"left"}})}),e.jsxs("div",{className:"badge-row",children:[e.jsx("button",{type:"button",className:"icon-button",onClick:()=>{c("1250000"),p("IRT")},children:"تومان"}),e.jsx("button",{type:"button",className:"icon-button",onClick:()=>{c("12500000"),p("IRR")},children:"ریال"}),e.jsx("button",{type:"button",className:"icon-button",onClick:()=>c("abc"),children:"ورودی نامعتبر"})]}),e.jsxs("div",{className:"options-grid",children:[e.jsx(i,{label:"currency",children:e.jsxs("select",{value:u,onChange:o=>p(o.target.value),children:[e.jsx("option",{value:"IRT",children:"IRT (تومان)"}),e.jsx("option",{value:"IRR",children:"IRR (ریال)"}),e.jsx("option",{value:"USD",children:"USD"}),e.jsx("option",{value:"EUR",children:"EUR"})]})}),e.jsx(i,{label:"locale",children:e.jsxs("select",{value:l,onChange:o=>f(o.target.value),children:[e.jsx("option",{value:"fa-IR",children:"fa-IR"}),e.jsx("option",{value:"en-US",children:"en-US"})]})}),e.jsx(i,{label:"digits",children:e.jsxs("select",{value:t,onChange:o=>b(o.target.value),children:[e.jsx("option",{value:"",children:"locale default"}),e.jsx("option",{value:"persian",children:"persian"}),e.jsx("option",{value:"english",children:"english"})]})}),e.jsx(i,{label:"currencyDisplay",children:e.jsxs("select",{value:m,onChange:o=>g(o.target.value),children:[e.jsx("option",{value:"symbol",children:"symbol"}),e.jsx("option",{value:"narrowSymbol",children:"narrowSymbol"}),e.jsx("option",{value:"code",children:"code"}),e.jsx("option",{value:"name",children:"name"})]})})]})]}),output:e.jsxs(e.Fragment,{children:[e.jsx(x,{label:"formatCurrency",value:h}),e.jsx(x,{label:"formatToman",value:y}),e.jsx(x,{label:"formatRial",value:j})]}),snippet:v,note:"مبلغ را همان‌طور که دارید پاس دهید؛ کتابخانه ریال را به تومان تبدیل نمی‌کند. formatToman ≡ currency: 'IRT' و formatRial ≡ currency: 'IRR'."})}export{k as CurrencyPage};
