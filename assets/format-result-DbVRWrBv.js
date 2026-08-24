function t(n){return typeof n=="string"?JSON.stringify(n):typeof n=="number"||typeof n=="boolean"?String(n):n===null?"null":n===void 0?"undefined":JSON.stringify(n,null,2)}function f(n,r){return`${n}
// → ${t(r)}`}export{f};
