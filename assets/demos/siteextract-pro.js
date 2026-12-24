var SiteExtractPro=(()=>{var ie=Object.defineProperty;var qr=Object.getOwnPropertyDescriptor;var Gr=Object.getOwnPropertyNames;var Vr=Object.prototype.hasOwnProperty;var Kr=(t,e)=>{for(var n in e)ie(t,n,{get:e[n],enumerable:!0})},Zr=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let o of Gr(e))!Vr.call(t,o)&&o!==n&&ie(t,o,{get:()=>e[o],enumerable:!(r=qr(e,o))||r.enumerable});return t};var Xr=t=>Zr(ie({},"__esModule",{value:!0}),t);var Ii={};Kr(Ii,{FORMAT_LABELS:()=>_t,PAGE_COUNT:()=>Ni,RUN_COMMANDS:()=>rn,TYPESCRIPT_FORMATS:()=>ut,convert:()=>ji,formatBytes:()=>Dr,plural:()=>Fr,preview:()=>Mi});var Dt="SiteExtract";var yt="Elevven11",Ft="https://elevven11studio.github.io/",Yr="https://elevven11studio.github.io/extensions/",Qr="https://elevven11studio.github.io/app-development/",to="https://elevven11studio.github.io/counterbook/",eo="https://elevven11studio.github.io/worknest/",no="https://elevven11studio.github.io/agents/";var ae="https://elevven11studio.github.io/support/",ro="https://elevven11studio.github.io/extensions/support/",oo="https://elevven11studio.github.io/siteextract/privacy/",Qe=ae,tn=ae,en="https://chromewebstore.google.com/detail/siteextract-by-elevven11/napeljfpcmnpphenaajmjpblidjnghfb",so=`${en}/reviews`;var io="siteextract",ao=new Set([Ft,ae,ro,oo,Qe,tn].map(t=>new URL(t).hostname.toLowerCase()));function lo(t){try{return ao.has(new URL(t).hostname.toLowerCase())}catch{return!1}}function nn(t,e,n){if(!lo(t))return t;let r=new URL(t);return r.searchParams.set("utm_source",io),r.searchParams.set("utm_medium","extension"),r.searchParams.set("utm_campaign",e),n&&r.searchParams.set("utm_content",n),r.toString()}var Ui=[{id:"studio",lead:"Need a website? ",name:yt,tail:" builds them.",url:Ft},{id:"counterbook",lead:"Point of sale: ",name:"Counterbook",tail:".",url:to},{id:"worknest",lead:"Office records: ",name:"WorkNest",tail:".",url:eo},{id:"agents",lead:"Agents by ",name:yt,tail:".",url:no},{id:"rate",lead:"",name:`Rate ${Dt}`,tail:" on the Chrome Web Store.",url:so},{id:"share",lead:"Tell a friend: ",name:`Share ${Dt}`,tail:".",url:en,action:"share"},{id:"webinspect",lead:"Audit a page with ",name:"WebInspect",tail:".",url:"https://chromewebstore.google.com/detail/webinspect-by-elevven11/mpeiggffhbfefciphcnabijnmiajcljk"},{id:"webguard",lead:"Check a link with ",name:"WebGuard",tail:".",url:"https://chromewebstore.google.com/detail/webguard-by-elevven11/hgckccgcmbclkjhdccnphbpbljlcdimd"},{id:"shopinspect",lead:"Check a listing with ",name:"ShopInspect",tail:".",url:"https://chromewebstore.google.com/detail/shopinspect-by-elevven11/ldkkldeeepomlnpccmmjglopfoghhbjj"},{id:"apps",lead:"Business apps from ",name:yt,tail:".",url:Qr},{id:"extensions",lead:"More free tools from ",name:yt,tail:".",url:Yr},{id:"sponsor",lead:"Your product here. ",name:"Sponsor this space",tail:".",url:tn},{id:"support",lead:"Free, and staying free. ",name:"Support the work",tail:".",url:Qe}];var Di={concurrency:6,timeoutMs:15e3,retries:1,maxBytes:25*1024*1024},g={laravel:"^13.0",django:">=5.2,<7.0",react:"^19.3.1",reactDom:"^19.3.1",vite:"^8.4.4",pluginReact:"^6.3.1",vue:"^3.5.48",pluginVue:"^6.1.2",svelte:"^5.63.0",pluginSvelte:"^7.3.3",astro:"^7.5.2",next:"^16.5.3",angular:"^22.3.4",angularTools:"^22.3.2",angularTypescript:"~6.0.0",rxjs:"^7.8.0",tslib:"^2.8.0",nuxt:"^4.7.1",vueRouter:"^5.7.6",svelteKit:"^3.7.0",typescript:"^6.0.3",typesReact:"^19.3.4",typesReactDom:"^19.3.0",typesNode:"^26.6.0",vueTsc:"^3.4.4",svelteCheck:"^4.8.2",astroCheck:"^0.9.12",adapterStatic:"^4.0.2"},_t={html:"HTML",react:"React",next:"Next.js",vue:"Vue",nuxt:"Nuxt",angular:"Angular",svelte:"Svelte",sveltekit:"SvelteKit",astro:"Astro",php:"PHP",wordpress:"WordPress",laravel:"Laravel",django:"Django"},ut=["react","next","vue","nuxt","svelte","sveltekit","astro"];var Fi={maxDepth:3,minPages:2,maxPages:200,maxBytes:500*1024*1024,concurrency:2,gapMs:500,settleMs:800,loadTimeoutMs:3e4};var lt=["npm install","npm run dev"],rn={react:lt,next:lt,vue:lt,nuxt:lt,angular:lt,svelte:lt,sveltekit:lt,astro:lt,php:["php -S localhost:8000"],laravel:["composer setup","php artisan serve"],django:["pip install -r requirements.txt","python manage.py runserver"]};var on="data-siteextract-badge";function zt(){return["",`## Made with ${Dt}`,"",`Need a site built for real, not copied? [${yt}](${nn(Ft,"house-ad","readme")}) designs and launches websites for small businesses.`,"","_Delete this section freely._"]}function sn(t){let e=[],n=0,r=t.length;for(;n<r;){for(;n<r&&/[\s,]/.test(t[n]);)n+=1;if(n>=r)break;let o="";for(;n<r&&!/\s/.test(t[n]);)o+=t[n++];let s="";if(o.endsWith(","))o=o.replace(/,+$/,"");else{let i=0;for(;n<r;){let a=t[n];if(a==="("&&(i+=1),a===")"&&(i-=1),a===","&&i<=0)break;s+=a,n+=1}n+=1}o&&e.push({url:o,descriptor:s.trim()})}return e}function an(t){return t.map(({url:e,descriptor:n})=>n?`${e} ${n}`:e).join(", ")}function ln(t,e){let n=t.split("/").slice(0,-1),r=e.split("/"),o=0;for(;o<n.length&&o<r.length-1&&n[o]===r[o];)o+=1;return[...n.slice(o).map(()=>".."),...r.slice(o)].join("/")}function pe(t){let e="",n="",r=0;for(;r<t.length;){let o=t[r];if(n){if(e+=o,o==="\\"&&r+1<t.length){e+=t[r+1],r+=2;continue}o===n&&(n=""),r+=1;continue}if(o==='"'||o==="'"){n=o,e+=o,r+=1;continue}if(o==="/"&&t[r+1]==="*"){let s=t.indexOf("*/",r+2),i=s===-1?t.length:s+2;e+=" ".repeat(i-r),r=i;continue}e+=o,r+=1}return e}var le=/url\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|((?:[^)\\\s"']|\\.)*))\s*\)|@import\s+(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')/gi;function co(t){let e=[],n=/@font-face\s*\{[^}]*\}/gi;for(let r=n.exec(t);r;r=n.exec(t))e.push([r.index,r.index+r[0].length]);return e}function Ot(t,e){let n=pe(t),r=co(n),o="",s=0;le.lastIndex=0;for(let i=le.exec(n);i;i=le.exec(n)){let a=i[0].startsWith("@"),p=(i[1]??i[2]??i[3]??i[4]??i[5]??"").replace(/\\(.)/g,"$1"),l=i.index,c=r.some(([f,y])=>l>=f&&l<y),u=e(p,{inFontFace:c,isImport:a});if(u===void 0)continue;let h=u.replace(/["\\]/g,"\\$&");o+=t.slice(s,l)+(a?`@import url("${h}")`:`url("${h}")`),s=l+i[0].length}return o+t.slice(s)}var uo=/(^|\s)(icon|shortcut|apple-touch-icon|apple-touch-icon-precomposed|mask-icon)(\s|$)/i;function Ht(t){let e=[],n=r=>{for(let o of Array.from(r.children))e.push(o),o.localName==="template"&&n(o.content),n(o)};return n(t),e}function ho(t){let e=t.parentElement?.localName;return e==="video"||e==="audio"?"media":"image"}function fo(t){switch(t.localName){case"img":return[{name:"src",role:"asset",hint:"image"},{name:"srcset",role:"asset",hint:"image",srcset:!0}];case"source":return[{name:"src",role:"asset",hint:ho(t)},{name:"srcset",role:"asset",hint:"image",srcset:!0}];case"video":return[{name:"src",role:"asset",hint:"media"},{name:"poster",role:"asset",hint:"image"}];case"audio":case"track":return[{name:"src",role:"asset",hint:"media"}];case"input":return t.getAttribute("type")?.toLowerCase()==="image"?[{name:"src",role:"asset",hint:"image"}]:[];case"link":{let e=t.getAttribute("rel")??"";return[{name:"href",role:uo.test(e)?"asset":"link",hint:"image"}]}case"use":case"image":case"feImage":return[{name:"href",role:"asset",hint:"image"},{name:"xlink:href",role:"asset",hint:"image"}];case"script":return[{name:"src",role:"asset",hint:"script"}];case"body":case"table":case"td":case"th":return[{name:"background",role:"asset",hint:"image"}];case"a":case"area":return[{name:"href",role:"link",hint:"other"}];case"form":return[{name:"action",role:"link",hint:"other"}];case"iframe":case"frame":case"embed":return[{name:"src",role:"link",hint:"other"}];case"object":return[{name:"data",role:"link",hint:"other"}];default:return[]}}function pn(t,e){for(let n of Ht(t)){for(let{name:o,role:s,hint:i,srcset:a}of fo(n)){let p=n.getAttribute(o);if(p===null)continue;let l={role:s,hint:i,inFontFace:!1,element:n};if(a){let u=!1,h=sn(p).map(f=>{let y=e(f.url,l);return y===void 0?f:(u=!0,{...f,url:y})});u&&n.setAttribute(o,an(h));continue}let c=e(p,l);c!==void 0&&n.setAttribute(o,c)}let r=n.getAttribute("style");if(r&&/url\(/i.test(r)){let o=Ot(r,s=>e(s,{role:"asset",hint:"image",inFontFace:!1,element:n}));o!==r&&n.setAttribute("style",o)}if(n.localName==="style"&&n.textContent&&/url\(/i.test(n.textContent)){let o=n.textContent,s=Ot(o,(i,{inFontFace:a,isImport:p})=>p?void 0:e(i,{role:"asset",hint:a?"font":"image",inFontFace:a,element:n}));s!==o&&(n.textContent=s)}}}var tt="x-component",E=()=>({droppedAttributes:0,droppedTemplates:0,droppedImportant:0}),mo=new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]),go=new Set(["address","article","aside","blockquote","body","dd","details","dialog","div","dl","dt","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","li","main","menu","nav","ol","p","pre","section","summary","table","tbody","td","tfoot","th","thead","tr","ul","caption","colgroup","col","option","optgroup","select","datalist",tt]),S="ShadowRoot",vo=new Set(["address","article","aside","blockquote","body","details","dialog","dl","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","main","nav","ol","p","pre","section","summary","table","ul","caption",tt]),yo=new Set(["table","thead","tbody","tfoot","tr","colgroup","select","optgroup","datalist","html","head"]),xo=new Set(["pre","textarea","listing","plaintext","style"]),bo=new Map(Object.entries({class:"className",for:"htmlFor","accept-charset":"acceptCharset",accesskey:"accessKey",allowfullscreen:"allowFullScreen",autocapitalize:"autoCapitalize",autocomplete:"autoComplete",autofocus:"autoFocus",autoplay:"autoPlay",cellpadding:"cellPadding",cellspacing:"cellSpacing",charset:"charSet",colspan:"colSpan",contenteditable:"contentEditable",crossorigin:"crossOrigin",datetime:"dateTime",enctype:"encType",enterkeyhint:"enterKeyHint",fetchpriority:"fetchPriority",formaction:"formAction",formenctype:"formEncType",formmethod:"formMethod",formnovalidate:"formNoValidate",formtarget:"formTarget",frameborder:"frameBorder",hreflang:"hrefLang","http-equiv":"httpEquiv",imagesizes:"imageSizes",imagesrcset:"imageSrcSet",inputmode:"inputMode",itemid:"itemID",itemprop:"itemProp",itemref:"itemRef",itemscope:"itemScope",itemtype:"itemType",marginheight:"marginHeight",marginwidth:"marginWidth",maxlength:"maxLength",mediagroup:"mediaGroup",minlength:"minLength",nomodule:"noModule",novalidate:"noValidate",playsinline:"playsInline",popovertarget:"popoverTarget",popovertargetaction:"popoverTargetAction",readonly:"readOnly",referrerpolicy:"referrerPolicy",rowspan:"rowSpan",spellcheck:"spellCheck",srcdoc:"srcDoc",srclang:"srcLang",srcset:"srcSet",tabindex:"tabIndex",usemap:"useMap","xlink:href":"xlinkHref","xlink:title":"xlinkTitle","xml:lang":"xmlLang","xml:space":"xmlSpace","xmlns:xlink":"xmlnsXlink"})),he=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","hidden","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected"]),$o=new Set(["tabindex","colspan","rowspan","span","cols","rows","size","start","maxlength","minlength"]),hn="http://www.w3.org/2000/svg",cn=/^[A-Za-z_][\w-]*$/,wo=new Set(["ref","key","children","dangerouslySetInnerHTML"]),Eo=/^(data|aria)-[\w.:-]+$/,So=/^[A-Za-z][\w-]*$/,et=t=>So.test(t)&&!(t in{})?t:"span",Wt=t=>t.replace(/-([a-z])/g,(e,n)=>n.toUpperCase());function Ao(t,e){let n=t.toLowerCase(),r=bo.get(n);if(r)return r;if(n.startsWith("data-")||n.startsWith("aria-"))return cn.test(n)?n:null;let o=e.namespaceURI===hn&&t.includes("-")?Wt(t):t;return cn.test(o)&&!wo.has(o)?o:null}function Ro(t){let e=[],n="",r=0,o="";for(let s of t){if(o)s===o&&(o="");else if(s==='"'||s==="'")o=s;else if(s==="(")r+=1;else if(s===")")r=Math.max(0,r-1);else if(s===";"&&r===0){e.push(n),n="";continue}n+=s}return e.push(n),e.map(s=>s.trim()).filter(Boolean)}function To(t){let e=t.trim();if(e.startsWith("--"))return e;let n=e.toLowerCase();if(n.startsWith("-ms-"))return Wt(n.slice(1));if(n.startsWith("-")){let r=Wt(n.slice(1));return r.charAt(0).toUpperCase()+r.slice(1)}return Wt(n)}function ko(t,e){let n=new Map;for(let r of Ro(t)){let o=r.indexOf(":");if(o<=0)continue;let s=r.slice(0,o),i=r.slice(o+1).trim();if(/!\s*important\s*$/i.test(i)&&(i=i.replace(/\s*!\s*important\s*$/i,""),e.droppedImportant+=1),!i)continue;let a=To(s),p=/^[A-Za-z_$][\w$]*$/.test(a)?a:JSON.stringify(a);n.delete(a),n.set(a,`${p}: ${JSON.stringify(i)}`)}return n.size?`{ ${[...n.values()].join(", ")} }`:null}function _o(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\u00a0/g,"&nbsp;").replace(/[{}]/g,e=>`{'${e}'}`)}function ce(t){return/["\\&{}\n\r<>]/.test(t)?`{${JSON.stringify(t)}}`:`"${t}"`}function fe(t,e){let n=[],r=t.localName,o=r==="input"||r==="textarea"||r==="select";for(let{name:s,value:i}of Array.from(t.attributes)){let a=s.toLowerCase();if(o&&a==="value"){n.push(`defaultValue=${ce(i)}`);continue}if(r==="input"&&a==="checked"){n.push("defaultChecked");continue}if(r==="option"&&a==="selected")continue;if(a==="style"){let c=ko(i,e);c&&n.push(`style={${c}}`);continue}let p=Ao(s,t);if(!p&&Eo.test(a)){n.push(`{...${JSON.stringify({[a]:i})}}`);continue}if(!p){e.droppedAttributes+=1;continue}if(he.has(a)&&t.namespaceURI!==hn){n.push(p);continue}let l=$o.has(a)&&String(Number(i))===i;n.push(`${p}=${l?`{${i}}`:ce(i)}`)}if(r==="select"&&!t.hasAttribute("value")){let s=Array.from(t.querySelectorAll("option")).filter(i=>i.hasAttribute("selected"));if(s.length){let i=s.map(a=>a.getAttribute("value")??a.textContent??"");n.push(t.hasAttribute("multiple")?`defaultValue={${JSON.stringify(i)}}`:`defaultValue=${ce(i[0])}`)}}return r==="textarea"&&t.textContent&&n.push(`defaultValue={${JSON.stringify(t.textContent)}}`),n}var ue=t=>t!==null&&t.nodeType===1&&go.has(t.localName),un=t=>t.nodeType===1&&vo.has(t.localName);function fn(t,e,n){let r=[],o=ue(t),s=Array.from(t.childNodes);return s.forEach((i,a)=>{if(i.nodeType===1){let f=i;if(f.localName==="template"){f.getAttribute("shadowrootmode")&&f===t.firstElementChild?r.push(`<${S} html={${JSON.stringify(f.innerHTML)}} />`):e.droppedTemplates+=1;return}r.push(mn(f,e,n).join(`
`));return}if(i.nodeType!==3)return;let p=i.textContent??"";if(!p)return;if(n){r.push(`{${JSON.stringify(p)}}`);return}let l=p.replace(/[ \t\n\r\f]+/g," ");if(l===" "){if(yo.has(t.localName))return;let f=s[a-1]??null,y=s[a+1]??null;if(f&&y){if(un(f)&&un(y))return}else if(o||ue(f)||ue(y))return;r.push("{' '}");return}let c=l.startsWith(" "),u=l.endsWith(" "),h=_o(l.replace(/^ | $/g,""));r.push(`${c?"{' '}":""}${h}${u?"{' '}":""}`)}),r}function mn(t,e,n=!1){let r=t.localName;if(r===tt)return[`<${t.getAttribute("data-name")} />`];let o=fe(t,e),s=et(r),i=o.length?`<${s} ${o.join(" ")}`:`<${s}`;if(mo.has(r)||r==="textarea")return[`${i} />`];let a=n||xo.has(r),p=fn(t,e,a);return p.length?p.length===1&&!p[0].includes(`
`)&&p[0].length+i.length<100&&!p[0].startsWith("<")?[`${i}>${p[0]}</${s}>`]:[`${i}>`,...p.flatMap(c=>c.split(`
`)).map(c=>`  ${c}`),`</${s}>`]:[`${i} />`]}function Ct(t,e=E(),n=0){let r=" ".repeat(n);return mn(t,e).map(o=>r+o).join(`
`)}function Bt(t,e=E(),n=0){let r=" ".repeat(n),o=fn(t,e,!1);if(!o.length)return`${r}null`;if(o.length===1&&o[0].startsWith("<"))return o[0].split(`
`).map(i=>r+i).join(`
`);let s=o.flatMap(i=>i.split(`
`));return[`${r}<>`,...s.map(i=>`${r}  ${i}`),`${r}</>`].join(`
`)}var dn="https://project.invalid/",gn=new TextDecoder,Oo=300,ge=new Map([["header","Header"],["nav","Nav"],["footer","Footer"],["aside","Sidebar"]]),Co=new Set(["App","Fragment","Suspense","StrictMode","React","Page","Routes","Route","Component","ViewEncapsulation",S]);function me(t,e){let n=t.trim();if(!n||n.startsWith("#")||n.startsWith("//")||/^[a-z][a-z\d+.-]*:/i.test(n))return null;let r;try{r=new URL(n,dn+e)}catch{return null}if(r.origin+"/"!==dn)return null;let o;try{o=decodeURIComponent(r.pathname.slice(1))}catch{return null}return{path:o,hash:r.hash}}function No(t){return t==="index.html"?"/":t.endsWith("/index.html")?`/${t.slice(0,-10)}`:`/${t.replace(/\.html$/,"")}`}var vn=t=>`/${t.split("/").map(encodeURIComponent).join("/")}`,de=/(^|[\s,{}>+~(])(body(?:[.#:[][^\s>+~,{]*)?)(\s*>\s*)/gi;function Mo(t){let e=pe(t),n="",r=0;de.lastIndex=0;for(let o=de.exec(e);o;o=de.exec(e)){let s=o.index+o[0].length;n+=t.slice(r,s-o[3].length)+" > #root > ",r=s}return n+t.slice(r)}function Po(t){return t.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[^A-Za-z0-9]+/).filter(Boolean)}function qt(t){let e=Po(t),n=e.findIndex(r=>/^[A-Za-z]/.test(r));return n===-1?"":e.slice(n,n+4).map(r=>r.charAt(0).toUpperCase()+r.slice(1).toLowerCase()).join("")}function jo(t){return t==="index.html"?"Home":qt(t.replace(/(\/index)?\.html$/,""))||"Page"}function Nt(t,e){let n=new Set([...e,...Co].map(o=>o.toLowerCase())),r=t;for(let o=2;n.has(r.toLowerCase());o+=1)r=`${t}${o}`;return e.add(r),r}function yn(t){let e=t.localName,n=qt(t.getAttribute("id")??"");if(n)return n;let r=qt(t.getAttribute("aria-label")??"");if(r)return r;let o=ge.get(e);if(o)return o;let s=t.querySelector("h1, h2, h3, h4, h5, h6"),i=qt(s?.textContent??"");return i||(e==="form"?"Form":"Section")}var Io=t=>t.hasAttribute(on);function Jt(t){return Array.from(t.children).filter(e=>!Io(e))}function Lo(t){let e=t;for(let r=0;r<4;r+=1){let o=Jt(e);if(o.length!==1||ge.has(o[0].localName)||o[0].localName==="main")break;e=o[0]}let n=[];for(let r of Jt(e)){if((r.localName==="main"||r.getAttribute("role")==="main")&&Jt(r).length>1){n.push(...Jt(r).filter(xn));continue}xn(r)&&n.push(r)}return n}function xn(t){return["script","style","template","noscript","link","meta"].includes(t.localName)?!1:ge.has(t.localName)?t.outerHTML.length>0:t.outerHTML.length>=Oo}function Uo(t){for(let e of Ht(t)){if(e.localName!==tt)continue;let n=e.ownerDocument.createElement("span");for(let r of Array.from(e.attributes))n.setAttributeNode(r.cloneNode());n.append(...Array.from(e.childNodes)),e.replaceWith(n)}}function bn(t,e){let n=t.ownerDocument.createElement(tt);n.setAttribute("data-name",e),t.replaceWith(n)}function Do(t,e){let n=(e.pages??[]).filter(o=>o.path&&t[o.path]).map(o=>o.path);return["index.html",...(n.length?n:["index.html"]).filter(o=>o!=="index.html")].filter(o=>t[o])}function $n(t){return`/${t.replace(/(^|\/)index\.html$/,"$1")}`}function wn(t){let e=o=>o==="index.html"?"":o.replace(/(\/index)?\.html$/,""),n=o=>/(^|\/)index\.html$/.test(o),r=new Set(t.filter(n).map(e));return new Map(t.map(o=>{let s=e(o);if(!n(o)){for(let i=2;r.has(s);i+=1)s=`${e(o)}-${i}`;r.add(s)}return[o,s?`/${s}/`:"/"]}))}function En(t,e,n={rootWrapper:!0,routes:"app"}){let r=n.rootWrapper?Mo:m=>m,o=Do(t,e),s=new Set(o),i=wn(o),a=n.prefix??"",p={app:No,files:$n,php:m=>$n(m).replace(/\.html$/,".php"),folders:m=>i.get(m)}[n.routes],l=m=>m.startsWith("css/")&&m.endsWith(".css"),c=m=>!s.has(m)&&!l(m)&&m!=="README.md"&&m!=="report.json",u={},h={};for(let[m,x]of Object.entries(t))c(m)&&(u[m]=x);for(let[m,x]of Object.entries(t)){if(!l(m))continue;let v=Ot(gn.decode(x),d=>{if(a)return;let w=me(d,m);if(!(!w||!u[w.path]))return vn(w.path)+w.hash});h[m.slice(4)]=r(v)}let f=null,y=o.map(m=>{let x=new DOMParser().parseFromString(gn.decode(t[m]),"text/html");pn(x,(d,w)=>{if(d.trim().startsWith("#"))return;let T=me(d,m);if(T){if(w.role==="link"&&s.has(T.path))return a+p(T.path)+T.hash;if(u[T.path])return a+vn(T.path)+T.hash}});let v=[];for(let d of Array.from(x.querySelectorAll('link[rel~="stylesheet" i][href]'))){let w=me(d.getAttribute("href"),m),T=w&&l(w.path)?w.path.slice(4):null;T&&h[T]!==void 0&&!v.includes(T)&&v.push(T)}if(m==="index.html"){let d=x.querySelector('link[rel~="icon" i][href]')?.getAttribute("href");d?.startsWith(`${a}/`)&&(f=d)}for(let d of Ht(x.body))d.localName==="noscript"&&d.remove();Sn(x.body),Uo(x.body);for(let d of Array.from(x.body.querySelectorAll("style")))d.textContent=r(d.textContent??"");return{path:m,doc:x,styles:v,sections:Lo(x.body)}}),$=new Map;for(let m of y)for(let x of m.sections){let v=x.outerHTML;$.has(v)||$.set(v,new Set),$.get(v).add(m.path)}let M=new Set,q=new Map,z=[],G=new Set,C=new Set,j=y.map(m=>{let x=Nt(jo(m.path),G),v=Nt(x.replace(/([a-z\d])([A-Z])/g,"$1-$2").toLowerCase(),C),d=new Set([x]),w=[],T=[];for(let P of m.sections){let A=P.outerHTML;if($.get(A).size>1){let k=q.get(A);k||(k={name:Nt(yn(P),M),element:P.cloneNode(!0)},q.set(A,k),z.push(k)),T.includes(k.name)||T.push(k.name),d.add(k.name),bn(P,k.name)}}for(let P of m.sections){if(!P.isConnected)continue;let A=yn(P);M.has(A)&&(A=`${x}${A}`);let k=Nt(A,d);w.push({name:k,element:P}),bn(P,k)}let U=P=>Object.fromEntries(Array.from(P.attributes).filter(A=>A.name!=="xmlns").map(A=>[A.name,A.value]));return{path:m.path,route:p(m.path),name:x,slug:v,title:m.doc.title,description:m.doc.querySelector('meta[name="description" i]')?.getAttribute("content")??null,htmlAttributes:U(m.doc.documentElement),bodyAttributes:U(m.doc.body),styles:m.styles,body:m.doc.body,sections:w,shared:T}});for(let m of j)M.has(m.name)&&(m.name=Nt(`${m.name}Page`,G));return{pages:j,shared:z,publicFiles:u,styles:h,favicon:f,report:e}}function Sn(t){for(let e of Array.from(t.childNodes))e.nodeType===8?e.remove():Sn(e)}var Fo=new Set(["area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"]),zo=new Set(["pre","textarea","listing"]),R=t=>({notes:t,styles:[],shadow:!1}),nt=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\u00a0/g,"&nbsp;");function N(t,e,n,r){if(t.nodeType===3){let c=e.text(t.textContent??"");return r&&zo.has(r.localName)&&t===r.firstChild&&t.textContent?.startsWith(`
`)?`
${c}`:c}if(t.nodeType!==1)return"";let o=t,s=o.localName;if(s===tt){let c=o.getAttribute("data-name");return e.component?.(c)??`<${c} />`}if(s==="style")return e.style(o.textContent??"",n);if(s==="template"&&e.shadowRoot)return o.getAttribute("shadowrootmode")&&r?.firstElementChild===o?(n.shadow=!0,e.shadowRoot(o.innerHTML)):(n.notes.droppedTemplates+=1,"");let i=e.tag?.(s)??s,a=`<${i}`;for(let{name:c,value:u}of Array.from(o.attributes)){if(!e.keepAttribute(c)){n.notes.droppedAttributes+=1;continue}let h=e.attributeSource?.(c,u);h?a+=` ${h}`:a+=u===""&&he.has(c)?` ${c}`:` ${c}="${e.attribute(u)}"`}if(Fo.has(s))return`${a}>`;let p=s==="template"?o.content:o,l=Array.from(p.childNodes).map(c=>N(c,e,n,o)).join("");return`${a}>${l}</${i}>`}function B(t,e,n){return Array.from(t.childNodes).map(r=>N(r,e,n,t)).join("").trim()}var Ho={typescript:g.typescript,"@types/react":g.typesReact,"@types/react-dom":g.typesReactDom,"@types/node":g.typesNode,"vue-tsc":g.vueTsc,"svelte-check":g.svelteCheck,"@astrojs/check":g.astroCheck};function rt(t,{script:e,packages:n}){let r=Object.fromEntries(["typescript",...n].map(o=>[o,Ho[o]]));return{...t,scripts:{...t.scripts,check:e},devDependencies:Object.fromEntries(Object.entries({...t.devDependencies,...r}).sort(([o],[s])=>o.localeCompare(s)))}}var H=t=>`${JSON.stringify(t,null,2)}
`,An=(t={})=>H({compilerOptions:{target:"ES2022",lib:["ES2023","DOM","DOM.Iterable"],module:"ESNext",moduleResolution:"bundler",moduleDetection:"force",types:["vite/client"],strict:!0,noEmit:!0,allowImportingTsExtensions:!0,skipLibCheck:!0,...t},include:["src","vite.config.ts"]}),Gt=`import 'react';

/**
 * The captured markup has attributes and elements React's types leave out.
 * Delete this file once you have cleaned them up, for stricter checks.
 */
declare module 'react' {
  interface HTMLAttributes<T> {
    [attribute: string]: any;
  }
  interface SVGAttributes<T> {
    [attribute: string]: any;
  }
  interface CSSProperties {
    [variable: \`--\${string}\`]: string | number | undefined;
  }
  namespace JSX {
    interface IntrinsicElements {
      [element: string]: any;
    }
  }
}
`;function J(t,e){let n=ln(t,e);return n.startsWith(".")?n:`./${n}`}function pt(t,e){let n=e===1?"./":`${"../".repeat(e-1)}components/`;return`import ${S} from '${n}${S}.${t}';`}function bt(t,e){return[...t.styles.map(n=>`import '../styles/${n}';`),...t.shared.map(n=>`import ${n} from '../components/${n}.${e}';`),...t.sections.map(n=>`import ${n.name} from './${t.slug}/${n.name}.${e}';`)]}var xt=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function ve(t,e,n="div"){let r=t.pages[0],o=r.htmlAttributes.lang;return["<!doctype html>",o?`<html lang="${xt(o)}">`:"<html>","  <head>",'    <meta charset="utf-8" />','    <meta name="viewport" content="width=device-width, initial-scale=1" />',...t.favicon?[`    <link rel="icon" href="${xt(t.favicon)}" />`]:[],...r.description?[`    <meta name="description" content="${xt(r.description)}" />`]:[],`    <title>${xt(r.title)}</title>`,"    <!-- The app renders inside #root; display: contents keeps it out of the page layout. -->","    <style>#root { display: contents; }</style>","  </head>","  <body>",`    <${n} id="root"></${n}>`,...e?[`    <script type="module" src="${e}"><\/script>`]:[],"  </body>","</html>",""].join(`
`)}function Z(t){return t.toLowerCase().replace(/[^a-z0-9._-]+/g,"-").replace(/^[._-]+/,"").slice(0,214)||"siteextract-project"}function Wo(t,e){let n={name:Z(t),private:!0,version:"0.0.0",type:"module",scripts:{dev:"vite",build:"vite build",preview:"vite preview"},dependencies:e.dependencies,devDependencies:e.devDependencies};return H(e.typed?rt(n,e.typed):n)}var ye=t=>`/** The route for a URL path, with or without a trailing slash or \`index.html\`. */
export function findRoute(${t}) {
  let path = pathname;
  try {
    path = decodeURI(pathname);
  } catch {
    // Keep the path as it came.
  }
  path = path.replace(/\\/index\\.html$/, '/');
  const bare = path.length > 1 ? path.replace(/\\/$/, '') : path;
  return routes.find((route) => route.path === path || route.path === bare || route.path === \`\${bare}/\`) ?? null;
}
`;function Bo(t,e){let n=t.pages.map(s=>["  {",`    path: ${JSON.stringify(s.route)},`,`    title: ${JSON.stringify(s.title)},`,`    html: ${JSON.stringify(s.htmlAttributes)},`,`    body: ${JSON.stringify(s.bodyAttributes)},`,`    Page: ${e.lazyPage(`./pages/${s.name}.${e.extension}`)},`,"  },"].join(`
`)),{typed:r}=e,o=r?`export interface Route {
  path: string;
  title: string;
  html: Record<string, string>;
  body: Record<string, string>;
  Page: ${r.page};
}

`:"";return`${e.routesImport?`${e.routesImport}

`:""}${o}/** One entry per page. \`html\` and \`body\` are the attributes those elements had on the original page. */
export const routes${r?": Route[]":""} = [
${n.join(`
`)}
];

${ye(r?"pathname: string":"pathname")}`}function $t(t,e,n){let r=E(),o=n.extension,s={"package.json":Wo(e,n),"index.html":ve(t,n.entry),".gitignore":`node_modules
dist
`,[`src/routes.${n.typed?"ts":"js"}`]:Bo(t,n),...n.typed?{"tsconfig.json":An(n.typed.compilerOptions)}:{},...n.files};for(let[a,p]of Object.entries(t.publicFiles))s[`public/${a}`]=p;for(let[a,p]of Object.entries(t.styles))s[`src/styles/${a}`]=p;for(let a of t.shared)s[`src/components/${a.name}.${o}`]=n.section(a,r,2);for(let a of t.pages){s[`src/pages/${a.name}.${o}`]=n.page(a,r);for(let p of a.sections)s[`src/pages/${a.slug}/${p.name}.${o}`]=n.section(p,r,3)}return Object.values(s).some(a=>typeof a=="string"&&a.includes(`import ${S} `))&&(s[`src/components/${S}.${o}`]=n.shadowRoot),{files:s,notes:r}}function Vt(t,e){let n=E(),r={},o=(p,l="")=>`${e.components}${l}${p}.${e.extension}`,s=(p,l,c)=>`import ${l} from '${J(p,o(l,c))}';`,i=p=>s(p,S);for(let[p,l]of Object.entries(t.publicFiles))r[`${e.assets}${p}`]=l;for(let[p,l]of Object.entries(t.styles))r[`${e.styles}${p}`]=l;for(let p of t.shared){let l=o(p.name);r[l]=e.section(p,n,i(l))}for(let p of t.pages){let l=e.pagePath(p.route.slice(1)),c=`${p.slug}/`,u=[...p.styles.map(h=>`import '${J(l,`${e.styles}${h}`)}';`),...p.shared.map(h=>s(l,h)),...p.sections.map(({name:h})=>s(l,h,c))];r[l]=e.page(p,n,u,i(l));for(let h of p.sections){let f=o(h.name,c);r[f]=e.section(h,n,i(f))}}return Object.values(r).some(p=>typeof p=="string"&&p.includes(`import ${S} `))&&(r[o(S)]=e.shadowRoot),{files:r,notes:n}}var Jo=/^[A-Za-z_][\w:.-]*$/,qo=/^((on|bind|bindon|ref|let|i18n)-|animate\.)|^(i18n|ngNonBindable|ngProjectAs)$/i,kn=t=>Jo.test(t)&&!qo.test(t),Go=new Set(["acronym","applet","basefont","bgsound","big","blink","center","image","listing","nobr","noembed","noframes","plaintext","strike","tt","xmp"]),Vo="http://www.w3.org/1999/xhtml",Zt=t=>t.namespaceURI===Vo,Kt=t=>t.replace(/([a-z\d])([A-Z])/g,"$1-$2").toLowerCase(),_n=t=>`app${t}`,On=t=>t.replace(/\{/g,"&#123;").replace(/\}/g,"&#125;").replace(/@/g,"&#64;");function Ko(t){return t.split("{{").map(e=>On(nt(e))).join("{{ '{{' }}")}var Zo=t=>On(t.replace(/&/g,"&amp;").replace(/"/g,"&quot;"));function Rn(t){return`'${JSON.stringify(t).slice(1,-1).replace(/\\"/g,'"').replace(/'/g,"\\'").replace(/\{/g,"\\u007b").replace(/\}/g,"\\u007d").replace(/&/g,"&amp;").replace(/"/g,"&quot;")}'`}var Cn=(t,e)=>t==="style"&&/--[\w-]*[A-Z]/.test(e);function be(t){return[t,...Array.from(t.querySelectorAll("*"))].some(e=>{if(e.localName===tt)return!1;if(!Zt(e))return e.namespaceURI!=="http://www.w3.org/2000/svg";let{localName:n}=e;return n.includes("-")||Go.has(n)||Object.prototype.toString.call(e)==="[object HTMLUnknownElement]"})}function Xo(t,e){let n={tag:et,text:Ko,attribute:Zo,keepAttribute:kn,attributeSource:(r,o)=>o.includes("{{")||Cn(r,o)?`[attr.${r}]="${Rn(o)}"`:null,component:r=>{let{element:o}=t.get(r);if(!Zt(o))return N(o,n,e,null);let s=et(o.localName);return`<${s} ${_n(r)}></${s}>`},style:r=>(e.styles.push(r),""),shadowRoot:r=>`<app-shadow-root [html]="${Rn(r)}"></app-shadow-root>`};return n}function Nn(t,e,n){for(let s of Array.from(t.querySelectorAll('link[rel~="stylesheet" i]')))/^([a-z][a-z\d+.-]*:|\/)/i.test(s.getAttribute("href")??"")||s.remove();let r=Xo(e,n),o=Array.from(t.childNodes).map(s=>N(s,r,n,t)).join("");return/^(pre|textarea|listing)$/.test(t.localName)?o.replace(/^\n\n/,`
`):o}var xe=t=>`'${JSON.stringify(t).slice(1,-1).replace(/\\"/g,'"').replace(/'/g,"\\'")}'`;function Mn(t,e){let n=e.path.slice(e.path.lastIndexOf("/")+1),r=[...e.styleUrls??[]];e.context.styles.length&&(t[`${e.path}.css`]=`${e.context.styles.join(`
`)}
`,r.push(`./${n}.css`));let o=[...e.uses??[]];e.context.shadow&&o.push([S,Ln]);let s=["Component"];e.unknownElements&&s.push("NO_ERRORS_SCHEMA"),r.length&&s.push("ViewEncapsulation");let i=Object.entries(e.host??{}),a=[`import { ${s.join(", ")} } from '@angular/core';`,...o.map(([p,l])=>`import { ${p} } from '${J(e.path,l)}';`),"","@Component({",`  selector: '${e.selector}',`,...o.length?[`  imports: [${o.map(([p])=>p).join(", ")}],`]:[],`  templateUrl: './${n}.html',`,...r.length?[`  styleUrls: [${r.map(xe).join(", ")}],`,"  // The site's own CSS: it applies to the whole page, as it did there.","  encapsulation: ViewEncapsulation.None,"]:[],...i.length?["  host: {",...i.map(([p,l])=>`    ${xe(p)}: ${xe(l)},`),"  },"]:[],...e.unknownElements?["  // Has custom or obsolete elements, which Angular would report as unknown.","  schemas: [NO_ERRORS_SCHEMA],"]:[],"})",`export class ${e.name} {}`,""];t[`${e.path}.ts`]=a.join(`
`),t[`${e.path}.html`]=e.template}function Tn(t,e,n,r){let{element:o,name:s}=e;if(!Zt(o))return;let i=R(r),a={};for(let{name:p,value:l}of Array.from(o.attributes))Cn(p,l)?a["[attr.style]"]=JSON.stringify(l):kn(p)?a[p]=l:r.droppedAttributes+=1;Mn(t,{path:n,name:s,selector:`[${_n(s)}]`,template:Nn(o,new Map,i),context:i,host:a,unknownElements:be(o)})}function Yo(t,e,n,r){let o=R(r),s=Pn(e),i=n.shared.filter(l=>e.shared.includes(l.name)),a=new Map([...i,...e.sections].map(l=>[l.name,l])),p=[...i.map(l=>[l,jn(l)]),...e.sections.map(l=>[l,In(e,l)])];Mn(t,{path:s,name:e.name,selector:"app-root",template:`${Nn(e.body,a,o).trim()}
`,context:o,uses:p.filter(([l])=>Zt(l.element)).map(([l,c])=>[l.name,c]),styleUrls:e.styles.map(l=>J(s,`src/styles/${l}`)),unknownElements:be(e.body)||p.some(([l])=>be(l.element))})}var Pn=t=>`src/app/pages/${t.slug}/${t.slug}`,jn=({name:t})=>`src/app/components/${Kt(t)}/${Kt(t)}`,In=(t,{name:e})=>`src/app/pages/${t.slug}/${Kt(e)}/${Kt(e)}`,Ln="src/app/components/shadow-root/shadow-root",Qo=`import { AfterViewInit, Component, ElementRef, inject, input } from '@angular/core';

/**
 * Re-creates a shadow root the original page had, from its captured markup.
 * It attaches to the element this is placed in.
 */
@Component({
  selector: 'app-shadow-root',
  template: '',
  host: { hidden: '' },
})
export class ${S} implements AfterViewInit {
  readonly html = input.required<string>();
  private readonly marker = inject<ElementRef<HTMLElement>>(ElementRef);

  ngAfterViewInit() {
    const host = this.marker.nativeElement.parentElement;
    if (!host || host.shadowRoot) return;
    host.attachShadow({ mode: 'open' }).setHTMLUnsafe(this.html());
  }
}
`,ts=`import { bootstrapApplication } from '@angular/platform-browser';
import { findRoute } from './app/routes';

// index.html needs <base> so /about/ finds the scripts. Left in, it would send #links to the home page.
document.querySelector('base')?.remove();

const route = findRoute(window.location.pathname);

if (route) {
  document.title = route.title;
  for (const [name, value] of Object.entries(route.html)) document.documentElement.setAttribute(name, value);
  for (const [name, value] of Object.entries(route.body)) document.body.setAttribute(name, value);
  route
    .page()
    .then((page) => bootstrapApplication(page))
    .catch((error) => console.error(error));
} else {
  document.getElementById('root')!.textContent = 'Page not found.';
}
`;function es(t){return`import type { Type } from '@angular/core';

export interface Route {
  path: string;
  title: string;
  /** The attributes \`<html>\` and \`<body>\` had on the original page. */
  html: Record<string, string>;
  body: Record<string, string>;
  page: () => Promise<Type<unknown>>;
}

export const routes: Route[] = [
${t.pages.map(n=>["  {",`    path: ${JSON.stringify(n.route)},`,`    title: ${JSON.stringify(n.title)},`,`    html: ${JSON.stringify(n.htmlAttributes)},`,`    body: ${JSON.stringify(n.bodyAttributes)},`,`    page: () => import('${J("src/app/routes",Pn(n))}').then((file) => file.${n.name}),`,"  },"].join(`
`)).join(`
`)}
];

${ye("pathname: string")}`}var $e=t=>`${JSON.stringify(t,null,2)}
`;function ns(t){return $e({$schema:"./node_modules/@angular/cli/lib/config/schema.json",version:1,cli:{analytics:!1},projects:{[t]:{projectType:"application",root:"",sourceRoot:"src",prefix:"app",architect:{build:{builder:"@angular/build:application",options:{browser:"src/main.ts",index:"src/index.html",tsConfig:"tsconfig.json",assets:[{glob:"**/*",input:"public"}],outputPath:{base:"dist",browser:""}},configurations:{production:{outputHashing:"all"},development:{optimization:!1,sourceMap:!0,extractLicenses:!1}},defaultConfiguration:"production"},serve:{builder:"@angular/build:dev-server",options:{buildTarget:`${t}:build:development`}}}}}})}var rs=$e({compilerOptions:{strict:!0,target:"ES2022",module:"preserve",lib:["ES2022","DOM","DOM.Iterable"],skipLibCheck:!0,isolatedModules:!0,experimentalDecorators:!0,importHelpers:!0,types:[]},angularCompilerOptions:{preserveWhitespaces:!0,strictTemplates:!0},files:["src/main.ts"]});function os(t){let{angular:e,angularTools:n,angularTypescript:r,rxjs:o,tslib:s}=g;return $e({name:t,private:!0,version:"0.0.0",scripts:{dev:"ng serve",build:"ng build"},dependencies:{"@angular/common":e,"@angular/compiler":e,"@angular/core":e,"@angular/platform-browser":e,rxjs:o,tslib:s},devDependencies:{"@angular/build":n,"@angular/cli":n,"@angular/compiler-cli":e,typescript:r}})}function Un(t,e){let n=E(),r=Z(e),o={"package.json":os(r),"angular.json":ns(r),"tsconfig.json":rs,".gitignore":`node_modules
dist
.angular
`,"src/index.html":ve(t,null,"app-root").replace(`    <meta charset="utf-8" />
`,`    <meta charset="utf-8" />
    <base href="/" />
`),"src/main.ts":ts,"src/app/routes.ts":es(t)};for(let[i,a]of Object.entries(t.publicFiles))o[`public/${i}`]=a;for(let[i,a]of Object.entries(t.styles))o[`src/styles/${i}`]=a;for(let i of t.shared)Tn(o,i,jn(i),n);for(let i of t.pages){Yo(o,i,t,n);for(let a of i.sections)Tn(o,a,In(i,a),n)}return Object.entries(o).some(([i,a])=>i.endsWith(".ts")&&String(a).includes(`import { ${S} }`))&&(o[`${Ln}.ts`]=Qo),{files:o,notes:n}}var ss=/[{}`$\\]/,is=/^(client|server|set|is|define|transition):|^class:list$/i,Fn=t=>t.replace(/\{/g,"&#123;").replace(/\}/g,"&#125;");function as(t){return Fn(nt(t))}var zn={tag:et,text:as,attribute:t=>Fn(t.replace(/&/g,"&amp;").replace(/"/g,"&quot;")),keepAttribute:t=>!ss.test(t)&&!is.test(t),style:t=>`<style is:inline>${t}</style>`},Hn=t=>`src/pages/${t.path.replace(/\.html$/,".astro")}`;function ls(t){return t.length?`---
${t.join(`
`)}
---
`:""}function Dn(t,e){return`${N(t.element,zn,R(e),null)}
`}function ps(t,e,n){let r=Hn(t),o=[`import Layout from '${J(r,"src/layouts/Layout.astro")}';`,...t.styles.map(a=>`import '${J(r,`src/styles/${a}`)}';`),...t.shared.map(a=>`import ${a} from '${J(r,`src/components/${a}.astro`)}';`),...t.sections.map(a=>`import ${a.name} from '${J(r,`src/components/${t.slug}/${a.name}.astro`)}';`)],s=[`title={${JSON.stringify(t.title)}}`,...t.description?[`description={${JSON.stringify(t.description)}}`]:[],...n.favicon?[`favicon={${JSON.stringify(n.favicon)}}`]:[],`html={${JSON.stringify(t.htmlAttributes)}}`,`body={${JSON.stringify(t.bodyAttributes)}}`],i=B(t.body,zn,R(e));return`${ls(o)}
<Layout ${s.join(" ")}>
${i}
</Layout>
`}var cs=t=>`---
/**
 * The page shell. \`html\` and \`body\` are the attributes those elements had
 * on the original page, which the site's CSS may rely on.
 */
${t?`interface Props {
  title: string;
  description?: string;
  favicon?: string;
  html?: Record<string, string>;
  body?: Record<string, string>;
}

`:""}const { title, description, favicon, html = {}, body = {} } = Astro.props;
---

<!doctype html>
<html {...html}>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    {favicon && <link rel="icon" href={favicon} />}
    {description && <meta name="description" content={description} />}
    <title>{title}</title>
  </head>
  <body {...body}>
    <slot />
  </body>
</html>
`,us=`import { defineConfig } from 'astro/config';

export default defineConfig({
  // Whitespace as captured: spaces between inline-block items take up room on the page.
  compressHTML: false,
  // Pages build to the same paths as the original (about/index.html, pricing.html).
  build: { format: 'preserve' },
});
`,hs=H({extends:"astro/tsconfigs/strict",include:[".astro/types.d.ts","**/*"],exclude:["dist"]});function fs(t,e){let n={name:Z(t),private:!0,version:"0.0.0",type:"module",scripts:{dev:"astro dev",build:"astro build",preview:"astro preview"},dependencies:{astro:g.astro}};return H(e?rt(n,{script:"astro check",packages:["@astrojs/check"]}):n)}function Wn(t,e,n){let r=E(),o={"package.json":fs(e,n),[`astro.config.${n?"ts":"mjs"}`]:us,...n?{"tsconfig.json":hs}:{},".gitignore":`node_modules
dist
.astro
`,"src/layouts/Layout.astro":cs(n)};for(let[s,i]of Object.entries(t.publicFiles))o[`public/${s}`]=i;for(let[s,i]of Object.entries(t.styles))o[`src/styles/${s}`]=i;for(let s of t.shared)o[`src/components/${s.name}.astro`]=Dn(s,r);for(let s of t.pages){o[Hn(s)]=ps(s,r,t);for(let i of s.sections)o[`src/components/${s.slug}/${i.name}.astro`]=Dn(i,r)}return{files:o,notes:r}}var ot="\0",ht="_includes",wt="_sections",O=t=>t.replace(/([a-z\d])([A-Z])/g,"$1-$2").toLowerCase(),Bn=(t,e="")=>t+e+e,ms=t=>`<?php require SITE . '/${t}'; ?>`;function Et(t,e=String,n="$base",r=ms){return t.replace(/<\?(\r?\n)?/g,(o,s)=>Bn("<?= '<?' ?>",s)).replace(/\0\0([^\0]+)\0\0(\r?\n)?/g,(o,s,i)=>Bn(r(e(s)),i)).replace(/\0/g,`<?= ${n} ?>`)}function _(t,e="$base"){return t.split(ot).map(r=>`'${r.replace(/\\/g,"\\\\").replace(/'/g,"\\'")}'`).join(` . ${e} . `)}function ft(t,e){return`[${Object.entries(t).map(([r,o])=>`${_(r)} => ${_(o,e)}`).join(", ")}]`}var W={text:nt,attribute:t=>t.replace(/&/g,"&amp;").replace(/"/g,"&quot;"),keepAttribute:()=>!0,style:t=>`<style>${t}</style>`,component:t=>`\0\0${t}\0\0`};function ds(t,e){let n="../".repeat(t.path.split("/").length-1),r=new Set(e.shared.map(a=>a.name)),o=new Set(t.sections.map(a=>a.name)),s=a=>o.has(a)||!r.has(a)?`${wt}/${t.slug}/${O(a)}.php`:`${wt}/${O(a)}.php`,i=B(t.body,W,R(E()));return`<?php
require __DIR__ . '/${n}${ht}/site.php';

$title = ${_(t.title)};
$description = ${_(t.description??"")};
$styles = [${t.styles.map(a=>_(a)).join(", ")}];
// The attributes <html> and <body> had on the original page. The site's CSS may rely on them.
$html = ${ft(t.htmlAttributes)};
$body = ${ft(t.bodyAttributes)};
require SITE . '/${ht}/start.php';
?>
${Et(i,s)}
<?php require SITE . '/${ht}/end.php'; ?>
`}var gs=`<?php
/** What every page needs first. */

/** The site's own folder on disk. */
define('SITE', dirname(__DIR__));

// The site's folder in the URL: '' at the top of a domain, '/my-site' in a subfolder.
$page = substr(realpath($_SERVER['SCRIPT_FILENAME']), strlen(SITE));
$base = substr($_SERVER['SCRIPT_NAME'], 0, -strlen($page));
$base = implode('/', array_map('rawurlencode', explode('/', $base)));

/** Text made safe to print in HTML. */
function e($text)
{
    return htmlspecialchars($text, ENT_QUOTES, 'UTF-8');
}

/** ['class' => 'home'] as class="home", with a space in front. */
function attributes($values)
{
    $out = '';
    foreach ($values as $name => $value) {
        $out .= ' ' . $name . '="' . e($value) . '"';
    }
    return $out;
}
`;function vs(t){return`<!doctype html>
<html<?= attributes($html) ?>>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($title) ?></title>
<?php if ($description !== ''): ?>
  <meta name="description" content="<?= e($description) ?>">
<?php endif; ?>
${t?`  <link rel="icon" href="${Et(W.attribute(t))}">
`:""}<?php foreach ($styles as $style): ?>
  <link rel="stylesheet" href="<?= $base ?>/css/<?= e($style) ?>">
<?php endforeach; ?>
</head>
<body<?= attributes($body) ?>>
`}var Jn=`Require all denied
`;function qn(t){let e={[`${ht}/.htaccess`]:Jn,[`${ht}/site.php`]:gs,[`${ht}/start.php`]:vs(t.favicon),[`${ht}/end.php`]:`</body>
</html>
`};for(let[r,o]of Object.entries(t.publicFiles))e[r]=o;for(let[r,o]of Object.entries(t.styles))e[`css/${r}`]=o;let n=r=>Et(N(r,W,R(E()),null));for(let{name:r,element:o}of t.shared)e[`${wt}/${O(r)}.php`]=n(o);for(let r of t.pages){e[r.path.replace(/\.html$/,".php")]=ds(r,t);for(let{name:o,element:s}of r.sections)e[`${wt}/${r.slug}/${O(o)}.php`]=n(s)}return Object.keys(e).some(r=>r.startsWith(`${wt}/`))&&(e[`${wt}/.htaccess`]=Jn),{files:e,notes:E()}}var ys="\0\0=\0\0";function Vn(t,e=String){let n=t.replace(/\{(?=[{%#\0])/g,ys).replace(/\0\0([^\0]+)\0\0/g,(r,o)=>o==="="?"{% templatetag openbrace %}":o.startsWith("link:")?`{% url '${o.slice(5)}' %}`:`{% include 'sections/${e(o)}.html' %}`).replace(/\0\/([\w.~-]+(?:\/[\w.~-]+)*)/g,"{% static '$1' %}").replace(/\0\//g,"{% get_static_prefix %}");return/\{% (static|get_static_prefix) /.test(n)?`{% load static %}${n}`:n}function mt(t){return t.split(`${ot}/`).map(e=>JSON.stringify(e)).join(" + settings.STATIC_URL + ")}var Gn=t=>`[${Object.entries(t).map(([e,n])=>`(${mt(e)}, ${mt(n)})`).join(", ")}]`;function xs(t){let e=t.pages.map(n=>`    ${mt(n.slug)}: {
        "path": ${mt(n.route.slice(1))},
        "title": ${mt(n.title)},
        "description": ${mt(n.description??"")},
        "styles": [${n.styles.map(r=>mt(`css/${r}`)).join(", ")}],
        # The attributes <html> and <body> had on the original page. The site's CSS may rely on them.
        "html": ${Gn(n.htmlAttributes)},
        "body": ${Gn(n.bodyAttributes)},
    },
`).join("");return`"""The pages of the site. Each one uses templates/pages/<name>.html."""
${e.includes("settings.")?`
from django.conf import settings
`:""}
PAGES = {
${e}}
`}var bs=`import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# On a server, set DJANGO_DEBUG=0, DJANGO_SECRET_KEY, and DJANGO_ALLOWED_HOSTS.
DEBUG = os.environ.get("DJANGO_DEBUG", "1") == "1"
SECRET_KEY = "only-for-development" if DEBUG else os.environ["DJANGO_SECRET_KEY"]
ALLOWED_HOSTS = [host for host in os.environ.get("DJANGO_ALLOWED_HOSTS", "").split(",") if host]

INSTALLED_APPS = ["django.contrib.staticfiles"]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / "templates"],
        "OPTIONS": {"context_processors": ["django.template.context_processors.request"]},
    },
]

STATIC_URL = "static/"
STATICFILES_DIRS = [BASE_DIR / "static"]
STATIC_ROOT = BASE_DIR / "staticfiles"

USE_TZ = True
`,$s={"requirements.txt":`Django${g.django}
`,".gitignore":`__pycache__/
*.pyc
.venv/
.env
/staticfiles/
`,"manage.py":`#!/usr/bin/env python
import os
import sys

if __name__ == "__main__":
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
    from django.core.management import execute_from_command_line

    execute_from_command_line(sys.argv)
`,"config/__init__.py":"","config/settings.py":bs,"config/urls.py":`from django.urls import path

from .pages import PAGES
from .views import page

urlpatterns = [path(details["path"], page, {"name": name}, name=name) for name, details in PAGES.items()]
`,"config/views.py":`from django.shortcuts import render

from .pages import PAGES


def page(request, name):
    return render(request, f"pages/{name}.html", PAGES[name])
`,"config/wsgi.py":`import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

application = get_wsgi_application()
`};function ws(t){return`{% load static %}<!doctype html>
<html{% for name, value in html %} {{ name }}="{{ value }}"{% endfor %}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ title }}</title>
  {% if description %}<meta name="description" content="{{ description }}">{% endif %}
${t?`  <link rel="icon" href="${Vn(W.attribute(t)).replace("{% load static %}","")}">
`:""}  {% for style in styles %}<link rel="stylesheet" href="{% static style %}">
  {% endfor %}
</head>
<body{% for name, value in body %} {{ name }}="{{ value }}"{% endfor %}>
{% block content %}{% endblock %}
</body>
</html>
`}function Kn(t){let e=new Map(t.pages.map(i=>[i.route,i])),n=new Set(t.shared.map(i=>i.name)),r=(i,a)=>Vn(i.replace(/\0(\/[^"#\0]*)(?=["#])/g,(p,l)=>{let c=e.get(l);return c?`\0\0link:${c.slug}\0\0`:p}),a),o={...$s,"config/pages.py":xs(t),"templates/base.html":ws(t.favicon)};for(let[i,a]of Object.entries(t.publicFiles))o[`static/${i}`]=a;for(let[i,a]of Object.entries(t.styles))o[`static/css/${i}`]=a;let s=i=>r(N(i,W,R(E()),null));for(let{name:i,element:a}of t.shared)o[`templates/sections/${O(i)}.html`]=s(a);for(let i of t.pages){let a=new Set(i.sections.map(({name:u})=>u)),p=u=>a.has(u)||!n.has(u)?`${i.slug}/${O(u)}`:O(u),l=r(B(i.body,W,R(E())),p),c=l.startsWith("{% load static %}");o[`templates/pages/${i.slug}.html`]=`{% extends 'base.html' %}
${c?`{% load static %}
`:""}{% block content %}
${c?l.slice(17):l}
{% endblock %}
`;for(let{name:u,element:h}of i.sections)o[`templates/sections/${i.slug}/${O(u)}.html`]=s(h)}return{files:o,notes:E()}}var At="assets",Es={php:"{!! '<'.'?' !!}",tag:"{!! '<' !!}",close:"{!! '</' !!}",brace:"{!! '{' !!}",at:"{!! '@' !!}",word:"@@"},Ss=/^@\w+(?:::\w+)?(?![\w:]|[ \t]*\()/,Xt=t=>`\0\0=${t}\0\0`;function Zn(t,e=String){return t.replace(/<\?/g,Xt("php")).replace(/<(\/?)(?=\s*x[-:])/gi,(n,r)=>Xt(r?"close":"tag")).replace(/(?<!\w)@(?=\w)|@(?=[@{\0])|(?<=\w)@(?=php|verbatim)/g,(n,r,o)=>Xt(!/[\w@]/.test(o[r-1]??" ")&&Ss.test(o.slice(r,r+200))?"word":"at")).replace(/\{(?=\{|!!|\0)/g,Xt("brace")).replace(/\0\0([^\0]+)\0\0(\r?\n)?/g,(n,r,o="")=>r.startsWith("=")?Es[r.slice(1)]+o:r.startsWith("link:")?`{{ route('${r.slice(5)}') }}${o}`:`<x-sections.${e(r)} />${o}${o}`).replace(/\0((?:\/[\w.%~-]+)+)/g,`{{ asset('${At}$1') }}`).replace(/\0/g,`{{ asset('${At}') }}`)}function As(t){let e=r=>ft(Object.fromEntries(Object.entries(r).map(([o,s])=>[o,s.split(ot).join(`/${At}`)])));return`<?php

use Illuminate\\Support\\Facades\\Route;
${t.pages.map(r=>`
Route::view(${_(r.route.replace(/(.)\/$/,"$1"))}, ${_(`pages.${r.slug}`)}, [
    'title' => ${_(r.title)},
    'description' => ${_(r.description??"")},
    'styles' => [${r.styles.map(o=>_(o)).join(", ")}],
    // The attributes <html> and <body> had on the original page. The site's CSS may rely on them.
    'html' => ${e(r.htmlAttributes)},
    'body' => ${e(r.bodyAttributes)},
])->name(${_(r.slug)});
`).join("")}`}function Rs(t){return`<!doctype html>
<html @foreach ($html as $name => $value) {{ $name }}="{{ $value }}" @endforeach>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ $title }}</title>
@if ($description !== '')
  <meta name="description" content="{{ $description }}">
@endif
${t?`  <link rel="icon" href="${Zn(W.attribute(t))}">
`:""}@foreach ($styles as $style)
  <link rel="stylesheet" href="{{ asset('${At}/css/'.$style) }}">
@endforeach
</head>
<body @foreach ($body as $name => $value) {{ $name }}="{{ $value }}" @endforeach>
@yield('content')
</body>
</html>
`}var St=`*
!.gitignore
`;function Ts(t){let n={name:`site/${t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"site"}`,type:"project",require:{php:"^8.3","laravel/framework":g.laravel},autoload:{"psr-4":{"App\\":"app/"}},scripts:{setup:["composer install",`@php -r "file_exists('.env') || copy('.env.example', '.env');"`,"@php artisan key:generate"],"post-autoload-dump":["Illuminate\\Foundation\\ComposerScripts::postAutoloadDump","@php artisan package:discover --ansi"]},config:{"optimize-autoloader":!0,"preferred-install":"dist","sort-packages":!0}};return{"composer.json":`${JSON.stringify(n,null,4)}
`,".env.example":`APP_NAME=Laravel
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

LOG_CHANNEL=single
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync
`,".gitignore":`*.log
.DS_Store
.env
.env.backup
.env.production
/node_modules
/public/build
/public/hot
/public/storage
/storage/*.key
/vendor
`,artisan:`#!/usr/bin/env php
<?php

use Symfony\\Component\\Console\\Input\\ArgvInput;

define('LARAVEL_START', microtime(true));

require __DIR__.'/vendor/autoload.php';

$app = require_once __DIR__.'/bootstrap/app.php';

exit($app->handleCommand(new ArgvInput));
`,"app/Providers/AppServiceProvider.php":`<?php

namespace App\\Providers;

use Illuminate\\Support\\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        //
    }
}
`,"bootstrap/app.php":`<?php

use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Exceptions;
use Illuminate\\Foundation\\Configuration\\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(web: __DIR__.'/../routes/web.php')
    ->withMiddleware(function (Middleware $middleware): void {
        //
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();
`,"bootstrap/providers.php":`<?php

use App\\Providers\\AppServiceProvider;

return [
    AppServiceProvider::class,
];
`,"bootstrap/cache/.gitignore":St,"storage/app/.gitignore":St,"storage/framework/cache/data/.gitignore":St,"storage/framework/sessions/.gitignore":St,"storage/framework/views/.gitignore":St,"storage/logs/.gitignore":St,"public/index.php":`<?php

use Illuminate\\Http\\Request;

define('LARAVEL_START', microtime(true));

if (file_exists($maintenance = __DIR__.'/../storage/framework/maintenance.php')) {
    require $maintenance;
}

require __DIR__.'/../vendor/autoload.php';

$app = require_once __DIR__.'/../bootstrap/app.php';

$app->handleRequest(Request::capture());
`,"public/.htaccess":`<IfModule mod_rewrite.c>
    <IfModule mod_negotiation.c>
        Options -MultiViews -Indexes
    </IfModule>

    RewriteEngine On

    # Handle Authorization Header
    RewriteCond %{HTTP:Authorization} .
    RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

    # Handle X-XSRF-Token Header
    RewriteCond %{HTTP:x-xsrf-token} .
    RewriteRule .* - [E=HTTP_X_XSRF_TOKEN:%{HTTP:X-XSRF-Token}]

    # Redirect Trailing Slashes If Not A Folder...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_URI} (.+)/$
    RewriteRule ^ %1 [L,R=301]

    # Send Requests To Front Controller...
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteRule ^ index.php [L]
</IfModule>
`}}function Xn(t,e){let n=new Map(t.pages.map(p=>[p.route,p])),r=new Set(t.shared.map(p=>p.name)),o=(p,l)=>Zn(p.replace(/\0(\/[^"#\0]*)(?=["#])/g,(c,u)=>{let h=n.get(u);return h?`\0\0link:${h.slug}\0\0`:c}),l),s={...Ts(e),"routes/web.php":As(t),"resources/views/layouts/site.blade.php":Rs(t.favicon)};for(let[p,l]of Object.entries(t.publicFiles))s[`public/${At}/${p}`]=l;for(let[p,l]of Object.entries(t.styles))s[`public/${At}/css/${p}`]=l;let i="resources/views/components/sections",a=p=>o(N(p,W,R(E()),null));for(let{name:p,element:l}of t.shared)s[`${i}/${O(p)}.blade.php`]=a(l);for(let p of t.pages){let l=new Set(p.sections.map(({name:h})=>h)),c=h=>l.has(h)||!r.has(h)?`${p.slug}.${O(h)}`:O(h),u=B(p.body,W,R(E()));s[`resources/views/pages/${p.slug}.blade.php`]=`@extends('layouts.site')

@section('content')
${o(u,c)}
@endsection
`;for(let{name:h,element:f}of p.sections)s[`${i}/${p.slug}/${O(h)}.blade.php`]=a(f)}return{files:s,notes:E()}}function Yn(t,e,n,r){return t.includes(`<${S} `)?[...e,pt(r,n)]:e}function Mt(t,e,n=[]){return`${n.length?`${n.join(`
`)}

`:""}export default function ${t}() {
  return (
${e}
  );
}
`}function ks(t,e,n,r){let o=Ct(t.element,e,4),s=Yn(o,[],n,r);return Mt(t.name,o,s)}function _s(t,e,n){let r=bt(t,n),o=Bt(t.body,e,4);return Mt(t.name,o,Yn(o,r,2,n))}var Os=t=>`import { Suspense, useLayoutEffect } from 'react';
import { findRoute } from './routes.${t?"ts":"js"}';

const route = findRoute(window.location.pathname);

export default function App() {
  useLayoutEffect(() => {
    if (!route) return;
    document.title = route.title;
    for (const [name, value] of Object.entries(route.html)) document.documentElement.setAttribute(name, value);
    for (const [name, value] of Object.entries(route.body)) document.body.setAttribute(name, value);
  }, []);

  if (!route) return <p>Page not found.</p>;
  return (
    <Suspense fallback={null}>
      <route.Page />
    </Suspense>
  );
}
`,we=t=>`import { useLayoutEffect, useRef } from 'react';

/**
 * Re-creates a shadow root the original page had, from its captured markup.
 * It attaches to the element this is placed in.
 */
export default function ${S}({ html }${t?": { html: string }":""}) {
  const marker = useRef${t?"<HTMLTemplateElement>":""}(null);
  useLayoutEffect(() => {
    const host = marker.current?.parentElement;
    if (!host || host.shadowRoot) return;
    const root = host.attachShadow({ mode: 'open' });
    if (root.setHTMLUnsafe) root.setHTMLUnsafe(html);
    else root.innerHTML = html;
  }, [html]);
  return <template ref={marker} />;
}
`,Cs=t=>`import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.${t?"tsx":"jsx"}';

createRoot(document.getElementById('root')${t?"!":""}).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`,Ns=`import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
`;function Qn(t,e,n){let r=n?"tsx":"jsx";return $t(t,e,{extension:r,dependencies:{react:g.react,"react-dom":g.reactDom},devDependencies:{"@vitejs/plugin-react":g.pluginReact,vite:g.vite},entry:`/src/main.${r}`,files:{[`vite.config.${n?"ts":"js"}`]:Ns,[`src/main.${r}`]:Cs(n),[`src/App.${r}`]:Os(n),...n?{"src/markup.d.ts":Gt}:{}},typed:n?{script:"tsc",packages:["@types/react","@types/react-dom"],page:"LazyExoticComponent<ComponentType>",compilerOptions:{jsx:"react-jsx"}}:void 0,routesImport:n?`import { lazy } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';`:"import { lazy } from 'react';",lazyPage:o=>`lazy(() => import('${o}'))`,section:(o,s,i)=>ks(o,s,i,r),page:(o,s)=>_s(o,s,r),shadowRoot:we(n)})}var Ae=t=>t.slice(t.lastIndexOf(".")+1),Rt=(t,e)=>`src/components/${t}.${e}`,Ee=(t,e,n)=>`import ${t} from '${J(e,n)}';`,nr=t=>t.includes(`<${S} `);function Se(t,e,n,r=[],o=""){let s=nr(n)?[...r,Ee(S,t,Rt(S,Ae(t)))]:r;return o?`${s.length?`${s.join(`
`)}

`:""}${o}

${Mt(e,n)}`:Mt(e,n,s)}function Ms(t){return t.split("/").filter(Boolean).map(e=>`${e.replace(/^_/,"%5F")}/`).join("")}function tr(t,e){return`<${[t.localName,...fe(t,e)].join(" ")}>`}function er(t,e,n){let r=e.styles.map(s=>`import '${J(t,`src/styles/${s}`)}';`),o=Ae(t)==="tsx";return o&&r.unshift("import type { ReactNode } from 'react';"),`${r.length?`${r.join(`
`)}

`:""}export default function RootLayout({ children }${o?": { children: ReactNode }":""}) {
  return (
    ${tr(e.body.ownerDocument.documentElement,n)}
      ${tr(e.body,n)}{children}</body>
    </html>
  );
}
`}function Ps(t,e,n,r){let o={title:e.title,...e.description?{description:e.description}:{},...n.favicon?{icons:n.favicon}:{}},s=Ae(t),i=s==="tsx",a=[...i?["import type { Metadata } from 'next';"]:[],...e.shared.map(l=>Ee(l,t,Rt(l,s))),...e.sections.map(({name:l})=>Ee(l,t,Rt(`${e.slug}/${l}`,s)))],p=`export const metadata${i?": Metadata":""} = ${JSON.stringify(o,null,2)};`;return Se(t,e.name,Bt(e.body,r,4),a,p)}var js=t=>`${t?`import type { NextConfig } from 'next';

const nextConfig: NextConfig`:`/** @type {import('next').NextConfig} */
const nextConfig`} = {
  // Writes plain HTML to out/. Remove this line to use server features.
  output: 'export',
  // Builds about/index.html, which any static host serves at /about/.
  trailingSlash: true,
  // This folder is the project, even inside another one with its own lockfile.
  turbopack: { root: import.meta.dirname },
${t?"  // A type error in the captured markup should not stop a build. `npm run check` shows them.\n  typescript: { ignoreBuildErrors: true },\n":""}};

export default nextConfig;
`,Is=H({compilerOptions:{target:"ES2022",lib:["ES2023","DOM","DOM.Iterable"],module:"ESNext",moduleResolution:"bundler",jsx:"react-jsx",strict:!0,noEmit:!0,allowImportingTsExtensions:!0,allowJs:!0,esModuleInterop:!0,isolatedModules:!0,resolveJsonModule:!0,skipLibCheck:!0,incremental:!0,plugins:[{name:"next"}]},include:["next-env.d.ts","**/*.ts","**/*.tsx",".next/types/**/*.ts",".next/dev/types/**/*.ts"],exclude:["node_modules"]});function Ls(t,e){let n={name:Z(t),private:!0,version:"0.0.0",type:"module",scripts:{dev:"next dev",build:"next build"},dependencies:{next:g.next,react:g.react,"react-dom":g.reactDom}};return H(e?rt(n,{script:"next typegen && tsc",packages:["@types/node","@types/react","@types/react-dom"]}):n)}function rr(t,e,n){let r=n?"tsx":"jsx",o=E(),s={"package.json":Ls(e,n),[n?"next.config.ts":"next.config.mjs"]:js(n),".gitignore":`node_modules
.next
out
${n?`next-env.d.ts
*.tsbuildinfo
`:""}`,...n?{"tsconfig.json":Is,"src/markup.d.ts":Gt}:{}};for(let[l,c]of Object.entries(t.publicFiles))s[`public/${l}`]=c;for(let[l,c]of Object.entries(t.styles))s[`src/styles/${l}`]=c;for(let l of t.shared){let c=Rt(l.name,r);s[c]=Se(c,l.name,Ct(l.element,o,4))}let a=new Set(t.pages.map(l=>JSON.stringify([l.htmlAttributes,l.bodyAttributes,l.styles]))).size===1,p=`layout.${r}`;a&&(s[`src/app/${p}`]=er(`src/app/${p}`,t.pages[0],o));for(let l of t.pages){let c=a?"src/app/":`src/app/(${l.slug})/`;a||(s[`${c}${p}`]=er(`${c}${p}`,l,o));let u=`${c}${Ms(l.route)}page.${r}`;s[u]=Ps(u,l,t,o);for(let h of l.sections){let f=Rt(`${l.slug}/${h.name}`,r);s[f]=Se(f,h.name,Ct(h.element,o,4))}}return Object.values(s).some(l=>typeof l=="string"&&nr(l))&&(s[Rt(S,r)]=`'use client';

${we(n)}`),{files:s,notes:o}}var Us=/^[A-Za-z_][\w:.-]*$/,Ds=/^v-|^(ref|key|is)$/i,Fs=/^(component|transition|transition-group|keep-alive|teleport|suspense)$/,or=t=>t.replace(/&/g,"&amp;").replace(/"/g,"&quot;");function zs(t){return nt(t).replace(/\{\{/g,"{{ '{{' }}")}var sr={text:zs,attribute:or,tag:t=>Fs.test(t)?"span":et(t),keepAttribute:t=>Us.test(t)&&!Ds.test(t),style:(t,e)=>(e.styles.push(t),""),shadowRoot:t=>`<${S} html="${or(t)}" />`},Re=t=>`<script setup${t?' lang="ts"':""}>`;function ir(t,e,n,r,o,s=""){let i=[],p=[(e.shadow?[...n,r]:n).join(`
`),s].filter(Boolean).join(`

`);return p&&i.push(`${Re(o)}
${p}
<\/script>`),i.push(`<template>
${t}
</template>`),e.styles.length&&i.push(`<style>
${e.styles.join(`
`)}
</style>`),`${i.join(`

`)}
`}function Te(t,e,n,r){let o=R(e),s=N(t.element,sr,o,null);return ir(s,o,[],n,r)}function ke(t,e,n,r,o,s=""){let i=R(e),a=B(t.body,sr,i);return ir(a,i,n,r,o,s)}var Hs=t=>`${Re(t)}
import { findRoute } from './routes.${t?"ts":"js"}';

const route = findRoute(window.location.pathname);
if (route) {
  document.title = route.title;
  for (const [name, value] of Object.entries(route.html)) document.documentElement.setAttribute(name, value);
  for (const [name, value] of Object.entries(route.body)) document.body.setAttribute(name, value);
}
<\/script>

<template>
  <component :is="route.Page" v-if="route" />
  <p v-else>Page not found.</p>
</template>
`,Ws=`import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#root');
`,_e=t=>`${Re(t)}
import { onMounted, ref } from 'vue';

/**
 * Re-creates a shadow root the original page had, from its captured markup.
 * It attaches to the element this is placed in.
 */
const props = ${t?"defineProps<{ html: string }>()":"defineProps({ html: { type: String, required: true } })"};
const marker = ref${t?"<HTMLElement | null>":""}(null);

onMounted(() => {
  const host = marker.value?.parentElement;
  if (!host || host.shadowRoot) return;
  const root = host.attachShadow({ mode: 'open' });
  if (root.setHTMLUnsafe) root.setHTMLUnsafe(props.html);
  else root.innerHTML = props.html;
});
<\/script>

<template>
  <span ref="marker" hidden></span>
</template>
`,Bs=`import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Whitespace as captured: spaces between inline-block items take up room on the page.
          whitespace: 'preserve',
          // Tags with a hyphen are the site's custom elements, not Vue components.
          isCustomElement: (tag) => tag.includes('-'),
        },
      },
    }),
  ],
});
`;function ar(t,e,n){let r=n?"ts":"js";return $t(t,e,{extension:"vue",dependencies:{vue:g.vue},devDependencies:{"@vitejs/plugin-vue":g.pluginVue,vite:g.vite},entry:`/src/main.${r}`,files:{[`vite.config.${r}`]:Bs,[`src/main.${r}`]:Ws,"src/App.vue":Hs(n)},typed:n?{script:"vue-tsc",packages:["vue-tsc"],page:"Component"}:void 0,routesImport:n?`import { defineAsyncComponent } from 'vue';
import type { Component } from 'vue';`:"import { defineAsyncComponent } from 'vue';",lazyPage:o=>`defineAsyncComponent(() => import('${o}'))`,section:(o,s,i)=>Te(o,s,pt("vue",i),n),page:(o,s)=>ke(o,s,bt(o,"vue"),pt("vue",2),n),shadowRoot:_e(n)})}function Js(t,e){let n={title:t.title,htmlAttrs:t.htmlAttributes,bodyAttrs:t.bodyAttributes,...t.description?{meta:[{name:"description",content:t.description}]}:{},...e?{link:[{rel:"icon",href:e}]}:{}};return`useHead(${JSON.stringify(n,null,2).replace(/<\//g,"<\\/")});`}var qs=`export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  telemetry: false,
  app: {
    // The app renders inside #root; display: contents keeps it out of the page layout.
    rootId: 'root',
    rootAttrs: { style: 'display: contents' },
  },
  features: {
    // Stylesheets as files, in the order each page imports them.
    inlineStyles: false,
  },
  experimental: {
    // Data files for moving between pages without a full load, which these links do not do.
    payloadExtraction: false,
  },
  vue: {
    compilerOptions: {
      // Whitespace as captured: spaces between inline-block items take up room on the page.
      whitespace: 'preserve',
      // Tags with a hyphen are the site's custom elements, not Vue components.
      isCustomElement: (tag) => tag.includes('-'),
    },
  },
});
`,Gs=H({files:[],references:["app","server","shared","node"].map(t=>({path:`./.nuxt/tsconfig.${t}.json`}))});function Vs(t,e){let n={name:Z(t),private:!0,version:"0.0.0",type:"module",scripts:{dev:"nuxt dev",build:"nuxt generate",preview:"nuxt preview"},dependencies:{nuxt:g.nuxt,vue:g.vue,"vue-router":g.vueRouter}};return H(e?rt(n,{script:"nuxt typecheck",packages:["vue-tsc"]}):n)}function lr(t,e,n){let{files:r,notes:o}=Vt(t,{extension:"vue",styles:"app/assets/styles/",components:"app/components/",assets:"public/",pagePath:s=>`app/pages/${s}index.vue`,section:(s,i,a)=>Te(s,i,a,n),page:(s,i,a,p)=>ke(s,i,a,p,n,Js(s,t.favicon)),shadowRoot:_e(n)});return{files:{"package.json":Vs(e,n),[`nuxt.config.${n?"ts":"js"}`]:qs,...n?{"tsconfig.json":Gs}:{},".gitignore":`node_modules
.nuxt
.output
dist
`,"app/app.vue":`<template>
  <NuxtPage />
</template>
`,...r},notes:o}}var Ce="sections that are the same on several pages, such as the header",ct=t=>e=>`- \`${t}\`: each page's sections, in a folder per page${e?`, and ${Ce}`:""}`,Oe={node:"20.19 or later",output:"dist",layout:t=>["- `src/pages/`: one component per page, and a folder per page for its sections",...t?[`- \`src/components/\`: ${Ce}`]:[]],routes:"src/routes.js"},Ks={react:Oe,vue:Oe,svelte:Oe,next:{node:"20.9 or later",output:"out",layout:t=>["- `src/app/`: one `page.jsx` per page, and the `<html>` shell in `layout.jsx`. Folders in parentheses are not part of the URL",ct("src/components/")(t)],styledBy:"layouts"},nuxt:{node:"22.22.3, 24.15, or a later release of either",output:".output/public",layout:t=>["- `app/pages/`: one `index.vue` per page",ct("app/components/")(t)],styles:"app/assets/styles/"},angular:{node:"22.22.3, 24.15, or a later release of either",output:"dist",layout:t=>["- `src/app/pages/`: a folder per page, with its sections inside",...t?[`- \`src/app/components/\`: ${Ce}`]:[]],routes:"src/app/routes.ts"},sveltekit:{node:"22.17 or later",output:"build",layout:t=>["- `src/routes/`: one `+page.svelte` per page",ct("src/lib/components/")(t),"- `src/hooks.server.js`: the attributes `<html>` and `<body>` had on each page"],styles:"src/lib/styles/",assets:"static/"},astro:{node:"22.23.4 or later",output:"dist",layout:t=>["- `src/pages/`: one page per file, at the same path as on the original site",ct("src/components/")(t),"- `src/layouts/Layout.astro`: the `<html>` shell every page uses"]},php:{run:["Needs PHP 7.4 or later, and nothing to install.","","```sh","php -S localhost:8000","```","","Then open <http://localhost:8000>. To publish, upload this folder to a PHP host, at the top of a domain or in a subfolder."],layout:t=>["- `index.php` and the page folders: one PHP file per page, at the same path as on the original site",ct("_sections/")(t),"- `_includes/`: the start and end of every page","- `images/`, `fonts/`, `media/`: the files the pages use"],styles:"css/",assets:null},wordpress:{run:["This ZIP is a WordPress theme. Needs WordPress 6.0 and PHP 7.4, or later.","","1. In WordPress, open Appearance, Themes, Add New Theme, Upload Theme.","2. Choose the ZIP, install it, and activate it.","","Activating creates the pages and sets the homepage. Switching to another theme brings your old homepage back and turns these pages into drafts.","","If WordPress says the file is too big, unzip it and upload the folder to `wp-content/themes/` instead."],layout:t=>["- `templates/`: one template per page. Edit text here, not in the WordPress editor",ct("sections/")(t),"- `pages.php`: the title, description, and stylesheets of each page","- `header.php`, `footer.php`: the start and end of every page","- `index.php`: posts and any page you add yourself","- `images/`, `fonts/`, `media/`: the files the pages use"],styles:"css/",assets:null},laravel:{run:["Needs PHP 8.3 or later and Composer.","","```sh","composer setup","php artisan serve","```","","To add the pages to an app you already have, copy `resources/views/`, `public/assets/`, and the routes in `routes/web.php`."],layout:t=>["- `routes/web.php`: the address, title, description, and stylesheets of each page","- `resources/views/pages/`: one Blade view per page",ct("resources/views/components/sections/")(t),"- `resources/views/layouts/site.blade.php`: the start and end of every page"],styles:"public/assets/css/",assets:"public/assets/"},django:{run:["Needs Python 3.10 or later.","","```sh","pip install -r requirements.txt","python manage.py runserver","```","","Then open <http://127.0.0.1:8000>. Before publishing, set the variables named in `config/settings.py` and run `python manage.py collectstatic`."],layout:t=>["- `config/pages.py`: the address, title, description, and stylesheets of each page","- `templates/pages/`: one template per page",ct("templates/sections/")(t),"- `templates/base.html`: the start and end of every page"],styles:"static/css/",assets:"static/"}},Zs=(t,e)=>[`Needs Node.js ${t.node}.`,"","```sh","npm install","npm run dev","```","",`\`npm run build\` writes a static site to \`${t.output}/\`.${e?" `npm run check` looks for type errors.":""}`],Xs=t=>t.replace(/\b(page|layout)\.jsx\b/g,"$1.tsx").replace(/\b(routes|hooks\.server)\.js\b/g,"$1.ts");function Ys(t){return t.replace(/\s+/g," ").trim().replace(/[\\`*_{}[\]<>#|!]/g,"\\$&")}function pr(t,e,n){let{report:r}=t,{format:o,dropped:s}=e,i=Ks[o],a=ut.includes(o)&&e.typescript,p=f=>a?Xs(f):f,l=o==="react"||o==="next",c=r.assets.failed,u=[s.droppedTemplates&&`- ${s.droppedTemplates} \`<template>\` element(s), which hold nothing visible.`,s.droppedAttributes&&(l?`- ${s.droppedAttributes} attribute(s) with names JSX cannot hold, such as \`@click\`.`:`- ${s.droppedAttributes} attribute(s) ${_t[o]} would read as directives, such as \`@click\`.`),s.droppedImportant&&`- \`!important\` on ${s.droppedImportant} inline style(s), which React style objects cannot carry.`].filter(Boolean),h=[`# ${Ys(r.title)||r.source}`,"",`> This project was extracted from <${r.source}> on ${r.extractedAt.slice(0,10)}. Content, images, fonts, and code belong to their owners. Check the source site's license before reusing anything.`,"","## Run it","",...i.run??Zs(i,a),"","## Where things are","",...i.layout(e.sharedComponents>0).map(p),`- \`${i.styles??"src/styles/"}\`: the stylesheets, imported by the ${i.styledBy??"pages"} that use them`,...i.routes?[p(`- \`${i.routes}\`: which page shows at which URL`)]:[],...i.assets===null?[]:[`- \`${i.assets??"public/"}\`: images, fonts, and other files, served as they are`],"- `report.json`: what was captured and what failed","","## Good to know","","- The page was captured as rendered, without its scripts. Menus, sliders, and other interactive parts are static markup to build on.",...i.routes?["- Links between pages are plain `<a href>` links, so each page loads fresh with only its own CSS."]:[],...i.routes&&t.pages.length>1?["- When you host the build, send every unknown path to `index.html`, so URLs like `/about/` load the app."]:[],...c?[`- ${c} file(s) couldn't be downloaded. They are listed in \`report.json\`.`]:[],...u.length?["- Left out in the conversion:",...u.map(f=>`  ${f}`)]:[],""];return n&&h.push(...zt()),h.join(`
`)}var Qs=/^[A-Za-z_][\w:.-]*$/,ti=/^(on|bind|class|style|use|transition|in|out|animate|let|attach):/i,cr=t=>t.replace(/\{/g,"&#123;").replace(/\}/g,"&#125;");function Ne(t){return cr(nt(t))}var Yt=t=>cr(t.replace(/&/g,"&amp;").replace(/"/g,"&quot;")),ur={tag:et,text:Ne,attribute:Yt,keepAttribute:t=>Qs.test(t)&&!ti.test(t),style:t=>`{@html ${JSON.stringify(`<style>${t}</style>`)}}`,shadowRoot:t=>`<${S} html={${JSON.stringify(t)}} />`},Me=t=>`<script${t?' lang="ts"':""}>`;function hr(t,e,n,r,o){let s=e.shadow?[...n,r]:n;return`${s.length?`${Me(o)}
${s.map(a=>`  ${a}`).join(`
`)}
<\/script>

`:""}${t}
`}function Pe(t,e,n,r){let o=R(e);return hr(N(t.element,ur,o,null),o,[],n,r)}function je(t,e,n,r,o,s=""){let i=R(e);return hr(s+B(t.body,ur,i),i,n,r,o)}var ei=t=>`${Me(t)}
  import { findRoute } from './routes.${t?"ts":"js"}';

  const route = findRoute(window.location.pathname);
  if (route) {
    document.title = route.title;
    for (const [name, value] of Object.entries(route.html)) document.documentElement.setAttribute(name, value);
    for (const [name, value] of Object.entries(route.body)) document.body.setAttribute(name, value);
  }
<\/script>

{#if route}
  {#await route.Page() then page}
    <page.default />
  {/await}
{:else}
  <p>Page not found.</p>
{/if}
`,ni=t=>`import { mount } from 'svelte';
import App from './App.svelte';

mount(App, { target: document.getElementById('root')${t?"!":""} });
`,Ie=t=>`${Me(t)}
  /**
   * Re-creates a shadow root the original page had, from its captured markup.
   * It attaches to the element this is placed in.
   */
  let { html }${t?": { html: string }":""} = $props();
  let marker${t?": HTMLElement | undefined":""};

  $effect(() => {
    const host = marker?.parentElement;
    if (!host || host.shadowRoot) return;
    const root = host.attachShadow({ mode: 'open' });
    if (root.setHTMLUnsafe) root.setHTMLUnsafe(html);
    else root.innerHTML = html;
  });
<\/script>

<span bind:this={marker} hidden></span>
`,ri=`import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

export default defineConfig({
  plugins: [
    svelte({
      compilerOptions: {
        // Whitespace as captured: spaces between inline-block items take up room on the page.
        preserveWhitespace: true,
        // The markup is the original site's; accessibility hints about it would only be noise here.
        warningFilter: (warning) => !warning.code.startsWith('a11y'),
      },
    }),
  ],
});
`,Le=`import 'svelte/elements';

/**
 * The captured markup has attributes Svelte's types leave out.
 * Delete this file once you have cleaned them up, for stricter checks.
 */
declare module 'svelte/elements' {
  interface HTMLAttributes<T> {
    [attribute: string]: any;
  }
  interface SVGAttributes<T> {
    [attribute: string]: any;
  }
}
`;function fr(t,e,n){let r=n?"ts":"js";return $t(t,e,{extension:"svelte",dependencies:{},devDependencies:{"@sveltejs/vite-plugin-svelte":g.pluginSvelte,svelte:g.svelte,vite:g.vite},entry:`/src/main.${r}`,files:{[`vite.config.${r}`]:ri,[`src/main.${r}`]:ni(n),"src/App.svelte":ei(n),...n?{"src/markup.d.ts":Le}:{}},typed:n?{script:"svelte-check --threshold error",packages:["svelte-check"],page:"() => Promise<{ default: Component }>",compilerOptions:{types:["svelte","vite/client"],verbatimModuleSyntax:!0,allowJs:!0}}:void 0,routesImport:n?"import type { Component } from 'svelte';":"",lazyPage:o=>`() => import('${o}')`,section:(o,s,i)=>Pe(o,s,pt("svelte",i),n),page:(o,s)=>je(o,s,bt(o,"svelte"),pt("svelte",2),n),shadowRoot:Ie(n)})}function oi(t,e){return`<svelte:head>
${[`<title>${Ne(t.title)}</title>`,...t.description?[`<meta name="description" content="${Yt(t.description)}">`]:[],...e?[`<link rel="icon" href="${Yt(e)}">`]:[]].map(r=>`  ${r}`).join(`
`)}
</svelte:head>

`}var si=`<!doctype html>
<html %html%>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    %sveltekit.head%
  </head>
  <body %body%>
    <!-- display: contents keeps the app's own element out of the page layout. -->
    <div id="root" style="display: contents" data-sveltekit-reload>%sveltekit.body%</div>
  </body>
</html>
`,mr=t=>Object.entries(t).map(([e,n])=>`${e}="${xt(n)}"`).join(" ");function ii(t,e){let n=Object.fromEntries(t.pages.map(r=>[r.route.replace(/(.)\/$/,"$1"),{html:mr(r.htmlAttributes),body:mr(r.bodyAttributes)}]));return`${e?`import type { Handle } from '@sveltejs/kit/hooks';

`:""}/** The attributes <html> and <body> had on each original page. The site's CSS may rely on them. */
const shells${e?": Record<string, { html: string; body: string }>":""} = ${JSON.stringify(n,null,2)};

/** Fills in %html% and %body% in app.html. */
${e?"export const handle: Handle = ({ event, resolve }) => {":"export function handle({ event, resolve }) {"}
  const shell = shells[${e?"event.route.id ?? ''":"event.route.id"}] ?? { html: '', body: '' };
  return resolve(event, {
    transformPageChunk: ({ html }) => html.replace('%html%', () => shell.html).replace('%body%', () => shell.body),
  });
}${e?";":""}
`}var ai=`// Every page is built to plain HTML, in a folder of its own (about/index.html).
export const prerender = true;
export const trailingSlash = 'always';
`,li=`import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      adapter: adapter(),
      compilerOptions: {
        // Whitespace as captured: spaces between inline-block items take up room on the page.
        preserveWhitespace: true,
        // The markup is the original site's; accessibility hints about it would only be noise here.
        warningFilter: (warning) => !warning.code.startsWith('a11y'),
      },
      prerender: {
        // The original site may link to files or #sections that were not captured.
        handleHttpError: 'warn',
        handleMissingId: 'ignore',
      },
    }),
  ],
});
`,pi=H({extends:"$app/tsconfig",compilerOptions:{strict:!0,allowImportingTsExtensions:!0,allowJs:!0,skipLibCheck:!0},include:["src","*"]});function ci(t,e){let n={name:Z(t),private:!0,version:"0.0.0",type:"module",scripts:{dev:"vite dev",build:"vite build",preview:"vite preview"},devDependencies:{"@sveltejs/adapter-static":g.adapterStatic,"@sveltejs/kit":g.svelteKit,"@sveltejs/vite-plugin-svelte":g.pluginSvelte,svelte:g.svelte,vite:g.vite}};return H(e?rt(n,{script:"svelte-kit sync && svelte-check --threshold error",packages:["svelte-check"]}):n)}function dr(t,e,n){let r=n?"ts":"js",{files:o,notes:s}=Vt(t,{extension:"svelte",styles:"src/lib/styles/",components:"src/lib/components/",assets:"static/",pagePath:i=>`src/routes/${i}+page.svelte`,section:(i,a,p)=>Pe(i,a,p,n),page:(i,a,p,l)=>je(i,a,p,l,n,oi(i,t.favicon)),shadowRoot:Ie(n)});return{files:{"package.json":ci(e,n),[`vite.config.${r}`]:li,".gitignore":`node_modules
.svelte-kit
build
`,"src/app.html":si,[`src/hooks.server.${r}`]:ii(t,n),[`src/routes/+layout.${r}`]:ai,...n?{"tsconfig.json":pi,"src/markup.d.ts":Le}:{},...o},notes:s}}var Tt="STARTER_FILES",Ue=t=>t.replace(/\*\/|\?>|<\?/g," ").replace(/\s+/g," ").trim(),ui=t=>t.charAt(0).toUpperCase()+t.slice(1).replace(/-/g," ");function hi(t,e){let n=e.get(t.route.replace(/[^/]+\/$/,""));return n&&n!==t&&n.route!=="/"?n.slug:""}function fi(t,e){return`<?php
/** The pages of the site. Each one uses templates/<name>.php. */
return [
${[...t.pages].sort((o,s)=>o.route.split("/").length-s.route.split("/").length).map(o=>{let s=o.route.split("/").filter(Boolean).pop()??"home";return`    ${_(o.slug)} => [
        'title' => ${_(o.title)},
        'description' => ${_(o.description??"")},
        'slug' => ${_(s)},
        'parent' => ${_(hi(o,e))},
        'styles' => [${o.styles.map(i=>_(i)).join(", ")}],
        // The attributes <html> and <body> had on the original page. The site's CSS may rely on them.
        'html' => ${ft(o.htmlAttributes,Tt)},
        'body' => ${ft(o.bodyAttributes,Tt)},
    ],
`}).join("")}];
`}function mi(t){return`<?php
/** The theme folder's URL, for images and other files. */
define('${Tt}', get_template_directory_uri());

/** The page that is the homepage, and gives other pages their look. */
define('STARTER_HOME', ${_(t)});

/** The WordPress option that holds what this theme created. */
define('STARTER_OPTION', 'starter_' . md5(get_template()));

/** Every page in pages.php. */
function starter_pages()
{
    static $pages = null;
    if ($pages === null) {
        $pages = require __DIR__ . '/pages.php';
    }
    return $pages;
}

/** The name in pages.php of the page being shown, or '' for posts and pages added later. */
function starter_current()
{
    if (!is_page()) {
        return '';
    }
    $name = basename((string) get_page_template_slug(get_queried_object_id()), '.php');
    return isset(starter_pages()[$name]) ? $name : '';
}

/** The details of the page being shown. */
function starter_page()
{
    return starter_pages()[starter_current() ?: STARTER_HOME];
}

/** The address of a page in pages.php. */
function starter_link($name)
{
    $saved = get_option(STARTER_OPTION, []);
    $id = $saved['pages'][$name] ?? 0;
    $link = $id && get_post_status($id) === 'publish' ? get_permalink($id) : false;
    return esc_url($link ?: home_url('/'));
}

/** ['class' => 'home'] as class="home", with a space in front. */
function starter_attributes($values)
{
    $out = '';
    foreach ($values as $name => $value) {
        $out .= ' ' . $name . '="' . htmlspecialchars($value, ENT_QUOTES, 'UTF-8') . '"';
    }
    return $out;
}

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script']);
});

// The original title. SEO plugins run later and can still change it.
add_filter('pre_get_document_title', function ($title) {
    $name = starter_current();
    return $name === '' ? $title : esc_html(starter_pages()[$name]['title']);
}, 5);

add_action('wp_enqueue_scripts', function () {
    $previous = [];
    foreach (starter_page()['styles'] as $style) {
        $handle = 'starter-' . $style;
        wp_enqueue_style($handle, ${Tt} . '/css/' . $style, $previous, null);
        $previous = [$handle];
    }
}, 5);

// The original pages have no WordPress blocks, and WordPress's own CSS and emoji images could change how they look.
add_action('wp_enqueue_scripts', function () {
    if (starter_current() !== '') {
        foreach (['wp-block-library', 'wp-block-library-theme', 'classic-theme-styles', 'global-styles', 'wp-emoji-styles'] as $handle) {
            wp_dequeue_style($handle);
        }
        remove_action('wp_footer', 'wp_enqueue_global_styles', 1);
        remove_action('wp_head', 'print_emoji_detection_script', 7);
        remove_action('wp_print_styles', 'print_emoji_styles');
        remove_action('wp_enqueue_scripts', 'wp_enqueue_emoji_styles');
    }
}, 100);

/** Creates the pages, or publishes them again, and sets the homepage. */
add_action('after_switch_theme', function () {
    $saved = get_option(STARTER_OPTION, []);
    $ids = $saved['pages'] ?? [];
    foreach (starter_pages() as $name => $page) {
        $status = isset($ids[$name]) ? get_post_status($ids[$name]) : false;
        if ($status && $status !== 'trash') {
            wp_update_post(['ID' => $ids[$name], 'post_status' => 'publish']);
            // WordPress forgets a page's template while another theme is active.
            update_post_meta($ids[$name], '_wp_page_template', 'templates/' . $name . '.php');
            continue;
        }
        $id = wp_insert_post(wp_slash([
            'post_type' => 'page',
            'post_status' => 'publish',
            'post_title' => $page['title'] !== '' ? $page['title'] : $page['slug'],
            'post_name' => $page['slug'],
            'post_parent' => $ids[$page['parent']] ?? 0,
            'comment_status' => 'closed',
            'ping_status' => 'closed',
            'meta_input' => ['_wp_page_template' => 'templates/' . $name . '.php'],
        ]));
        if ($id) {
            $ids[$name] = $id;
        }
    }
    update_option(STARTER_OPTION, [
        'pages' => $ids,
        'show_on_front' => get_option('show_on_front'),
        'page_on_front' => get_option('page_on_front'),
    ]);
    if (isset($ids[STARTER_HOME])) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', $ids[STARTER_HOME]);
    }
});

/** Brings the old homepage back. The pages become drafts, since other themes would show them empty. */
add_action('switch_theme', function () {
    $saved = get_option(STARTER_OPTION, []);
    $ids = $saved['pages'] ?? [];
    if ($ids && (int) get_option('page_on_front') === (int) ($ids[STARTER_HOME] ?? 0)) {
        update_option('show_on_front', $saved['show_on_front']);
        update_option('page_on_front', $saved['page_on_front']);
    }
    foreach ($ids as $id) {
        if (get_post_status($id) === 'publish') {
            wp_update_post(['ID' => $id, 'post_status' => 'draft']);
        }
    }
});
`}function di(t){return`<?php $page = starter_page(); ?>
<!doctype html>
<html<?= starter_attributes($page['html']) ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
<?php if (starter_current() !== '' && $page['description'] !== ''): ?>
  <meta name="description" content="<?= esc_attr($page['description']) ?>">
<?php endif; ?>
${t?`<?php if (!has_site_icon()): ?>
  <link rel="icon" href="${Et(W.attribute(t),String,Tt)}">
<?php endif; ?>
`:""}<?php wp_head(); ?>
</head>
<body<?= starter_attributes($page['body']) ?>>
<?php wp_body_open(); ?>
`}function gr(t){let e=new Map(t.pages.map(l=>[l.route,l])),n=(e.get("/")??t.pages[0]).slug,r=new Set(t.shared.map(l=>l.name)),o=(l,c=String)=>Et(l.replace(/\0(\/[^"#\0]*)(?=["#])/g,(u,h)=>{let f=e.get(h);return f?`\0\0link:${f.slug}\0\0`:u}),u=>u.startsWith("link:")?u:c(u),Tt,u=>u.startsWith("link:")?`<?= starter_link('${u.slice(5)}') ?>`:`<?php get_template_part('${u}'); ?>`),i={"style.css":`/*
Theme Name: ${Ue(t.report.title)||Ue(t.report.source)}
Description: Extracted from ${Ue(t.report.source)}. The stylesheets are in css/.
Version: 1.0
Requires at least: 6.0
Requires PHP: 7.4
*/
`,"functions.php":mi(n),"pages.php":fi(t,e),"header.php":di(t.favicon),"footer.php":`<?php wp_footer(); ?>
</body>
</html>
`};for(let[l,c]of Object.entries(t.publicFiles))i[l]=c;for(let[l,c]of Object.entries(t.styles))i[`css/${l}`]=c;let a=l=>o(N(l,W,R(E()),null));for(let{name:l,element:c}of t.shared)i[`sections/${O(l)}.php`]=a(c);for(let l of t.pages){let c=new Set(l.sections.map(({name:f})=>f)),u=f=>c.has(f)||!r.has(f)?`sections/${l.slug}/${O(f)}`:`sections/${O(f)}`,h=B(l.body,W,R(E()));i[`templates/${l.slug}.php`]=`<?php
/* Template Name: ${ui(l.slug)} */
get_header(); ?>
${o(h,u)}
<?php get_footer(); ?>
`;for(let{name:f,element:y}of l.sections)i[`sections/${l.slug}/${O(f)}.php`]=a(y)}let p=(...l)=>t.shared.filter(({element:c})=>l.includes(c.localName)).map(({name:c})=>`<?php get_template_part('sections/${O(c)}'); ?>
`).join("");return i["index.php"]=`<?php
/** Posts, and pages that were not on the original site. */
get_header(); ?>
${p("header","nav")}<main>
<?php while (have_posts()): the_post(); ?>
  <article <?php post_class(); ?>>
<?php if (is_singular()): ?>
    <h1><?php the_title(); ?></h1>
    <?php the_content(); ?>
<?php else: ?>
    <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
    <?php the_excerpt(); ?>
<?php endif; ?>
  </article>
<?php endwhile; ?>
<?php the_posts_pagination(); ?>
</main>
${p("footer")}<?php get_footer(); ?>
`,{files:i,notes:E()}}var De=new TextEncoder,Qt={rootWrapper:!0,routes:"app"},gi={react:Qt,next:{rootWrapper:!1,routes:"folders"},vue:Qt,nuxt:{rootWrapper:!0,routes:"folders"},angular:Qt,svelte:Qt,sveltekit:{rootWrapper:!0,routes:"folders"},astro:{rootWrapper:!1,routes:"files"},php:{rootWrapper:!1,routes:"php",prefix:ot},wordpress:{rootWrapper:!1,routes:"folders",prefix:ot},laravel:{rootWrapper:!1,routes:"folders",prefix:ot},django:{rootWrapper:!1,routes:"folders",prefix:ot}};function vr(t,e,n,r,o=!1,s=!1){let i=s&&ut.includes(n),a=En(t,e,gi[n]),p={react:Qn,next:rr,vue:ar,nuxt:lr,angular:Un,svelte:fr,sveltekit:dr,astro:Wn,php:qn,wordpress:gr,laravel:Xn,django:Kn}[n],l=p(a,r,i),c={format:n,typescript:i||n==="angular",pages:a.pages.length,components:a.pages.reduce((f,y)=>f+y.sections.length,0)+a.shared.length,sharedComponents:a.shared.length,dropped:l.notes},u={};for(let[f,y]of Object.entries(l.files))u[f]=typeof y=="string"?De.encode(y):y;let h={...e,export:c};return u["README.md"]=De.encode(pr(a,c,o)),h.files=Object.keys(u).length+1,h.bytes=Object.values(u).reduce((f,y)=>f+y.byteLength,0),u["report.json"]=De.encode(`${JSON.stringify(h,null,2)}
`),{files:u,report:h}}function yr(t){return t.replace(/\s+/g," ").trim().replace(/[\\`*_{}[\]<>#|!]/g,"\\$&")}function xr(t,e,n=!1){let r=t.extractedAt.slice(0,10),o=(t.pages??[]).filter(p=>p.path),s=new Set(o.map(p=>p.path.split("/")[0])),i=Array.from(new Set(e.filter(p=>p.includes("/")).map(p=>p.split("/")[0]).filter(p=>!s.has(p)))).sort(),a=[`# ${yr(t.title)||t.source}`,"",`> This project was extracted from <${t.source}> on ${r}. Content, images, fonts, and code belong to their owners. Check the source site's license before reusing anything.`,"","## Open it","","Open `index.html` in a browser. No build step is needed.","","## Contents","",o.length>1?"- `index.html`: the start page":"- `index.html`: the page",...i.map(p=>`- \`${p}/\`: ${vi[p]??"supporting files"}`),"- `report.json`: what was captured, what failed, and the design token summary","",...o.length>1?["## Pages","","Links between these pages open the local copy. Links to pages that were not saved still go to the live site.","",...o.map(p=>`- \`${p.path}\`: ${yr(p.title)||p.url}`),""]:[],"## Notes","",t.mode==="snapshot"?"- Snapshot mode: this is the rendered page with all scripts removed. Menus, sliders and other interactive parts will not work.":"- Source mode: this is the original HTML with its scripts in `js/`. Apps that fetch data at runtime may not work offline.","- Files that could not be downloaded keep their original URL, so the page still renders while online.","- Font licenses usually do not permit reuse. Replace fonts before publishing anything."];return t.failed.length&&a.push(`- ${t.failed.length} file(s) failed. See \`report.json\`.`),t.limit==="pages"||t.limit==="size"?a.push(`- Stopped at the ${t.limit==="pages"?"page":"size"} limit. Some linked pages were not saved.`):t.limit==="stopped"&&a.push("- Stopped early. Some linked pages were not saved."),t.notes.iframes.length&&a.push(`- ${t.notes.iframes.length} iframe(s) still point at their original address.`),n&&a.push(...zt()),`${a.join(`
`)}
`}var vi={css:"stylesheets, in cascade order, plus `tokens.css`",images:"images and SVGs",fonts:"web fonts from `@font-face`",media:"video and audio",js:"scripts",assets:"other referenced files"};var F=Uint8Array,V=Uint16Array,Je=Int32Array,qe=new F([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ge=new F([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),br=new F([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Tr=function(t,e){for(var n=new V(31),r=0;r<31;++r)n[r]=e+=1<<t[r-1];for(var o=new Je(n[30]),r=1;r<30;++r)for(var s=n[r];s<n[r+1];++s)o[s]=s-n[r]<<5|r;return{b:n,r:o}},kr=Tr(qe,2),yi=kr.b,ze=kr.r;yi[28]=258,ze[258]=28;var _r=Tr(Ge,0),Fl=_r.b,$r=_r.r,He=new V(32768);for(b=0;b<32768;++b)st=(b&43690)>>1|(b&21845)<<1,st=(st&52428)>>2|(st&13107)<<2,st=(st&61680)>>4|(st&3855)<<4,He[b]=((st&65280)>>8|(st&255)<<8)>>1;var st,b,It=(function(t,e,n){for(var r=t.length,o=0,s=new V(e);o<r;++o)t[o]&&++s[t[o]-1];var i=new V(e);for(o=1;o<e;++o)i[o]=i[o-1]+s[o-1]<<1;var a;if(n){a=new V(1<<e);var p=15-e;for(o=0;o<r;++o)if(t[o])for(var l=o<<4|t[o],c=e-t[o],u=i[t[o]-1]++<<c,h=u|(1<<c)-1;u<=h;++u)a[He[u]>>p]=l}else for(a=new V(r),o=0;o<r;++o)t[o]&&(a[o]=He[i[t[o]-1]++]>>15-t[o]);return a}),dt=new F(288);for(b=0;b<144;++b)dt[b]=8;var b;for(b=144;b<256;++b)dt[b]=9;var b;for(b=256;b<280;++b)dt[b]=7;var b;for(b=280;b<288;++b)dt[b]=8;var b,te=new F(32);for(b=0;b<32;++b)te[b]=5;var b,xi=It(dt,9,0);var bi=It(te,5,0);var Or=function(t){return(t+7)/8|0},Cr=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new F(t.subarray(e,n))};var $i=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ee=function(t,e,n){var r=new Error(e||$i[t]);if(r.code=t,Error.captureStackTrace&&Error.captureStackTrace(r,ee),!n)throw r;return r};var it=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8},Pt=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8,t[r+2]|=n>>16},Fe=function(t,e){for(var n=[],r=0;r<t.length;++r)t[r]&&n.push({s:r,f:t[r]});var o=n.length,s=n.slice();if(!o)return{t:Mr,l:0};if(o==1){var i=new F(n[0].s+1);return i[n[0].s]=1,{t:i,l:1}}n.sort(function(j,m){return j.f-m.f}),n.push({s:-1,f:25001});var a=n[0],p=n[1],l=0,c=1,u=2;for(n[0]={s:-1,f:a.f+p.f,l:a,r:p};c!=o-1;)a=n[n[l].f<n[u].f?l++:u++],p=n[l!=c&&n[l].f<n[u].f?l++:u++],n[c++]={s:-1,f:a.f+p.f,l:a,r:p};for(var h=s[0].s,r=1;r<o;++r)s[r].s>h&&(h=s[r].s);var f=new V(h+1),y=We(n[c-1],f,0);if(y>e){var r=0,$=0,M=y-e,q=1<<M;for(s.sort(function(m,x){return f[x.s]-f[m.s]||m.f-x.f});r<o;++r){var z=s[r].s;if(f[z]>e)$+=q-(1<<y-f[z]),f[z]=e;else break}for($>>=M;$>0;){var G=s[r].s;f[G]<e?$-=1<<e-f[G]++-1:++r}for(;r>=0&&$;--r){var C=s[r].s;f[C]==e&&(--f[C],++$)}y=e}return{t:new F(f),l:y}},We=function(t,e,n){return t.s==-1?Math.max(We(t.l,e,n+1),We(t.r,e,n+1)):e[t.s]=n},wr=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new V(++e),r=0,o=t[0],s=1,i=function(p){n[r++]=p},a=1;a<=e;++a)if(t[a]==o&&a!=e)++s;else{if(!o&&s>2){for(;s>138;s-=138)i(32754);s>2&&(i(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(i(o),--s;s>6;s-=6)i(8304);s>2&&(i(s-3<<5|8208),s=0)}for(;s--;)i(o);s=1,o=t[a]}return{c:n.subarray(0,r),n:e}},jt=function(t,e){for(var n=0,r=0;r<e.length;++r)n+=t[r]*e[r];return n},Nr=function(t,e,n){var r=n.length,o=Or(e+2);t[o]=r&255,t[o+1]=r>>8,t[o+2]=t[o]^255,t[o+3]=t[o+1]^255;for(var s=0;s<r;++s)t[o+s+4]=n[s];return(o+4+r)*8},Er=function(t,e,n,r,o,s,i,a,p,l,c){it(e,c++,n),++o[256];for(var u=Fe(o,15),h=u.t,f=u.l,y=Fe(s,15),$=y.t,M=y.l,q=wr(h),z=q.c,G=q.n,C=wr($),j=C.c,m=C.n,x=new V(19),v=0;v<z.length;++v)++x[z[v]&31];for(var v=0;v<j.length;++v)++x[j[v]&31];for(var d=Fe(x,7),w=d.t,T=d.l,U=19;U>4&&!w[br[U-1]];--U);var P=l+5<<3,A=jt(o,dt)+jt(s,te)+i,k=jt(o,h)+jt(s,$)+i+14+3*U+jt(x,w)+2*x[16]+3*x[17]+7*x[18];if(p>=0&&P<=A&&P<=k)return Nr(e,c,t.subarray(p,p+l));var X,I,K,at;if(it(e,c,1+(k<A)),c+=2,k<A){X=It(h,f,0),I=h,K=It($,M,0),at=$;var ne=It(w,T,0);it(e,c,G-257),it(e,c+5,m-1),it(e,c+10,U-4),c+=14;for(var v=0;v<U;++v)it(e,c+3*v,w[br[v]]);c+=3*U;for(var Y=[z,j],kt=0;kt<2;++kt)for(var gt=Y[kt],v=0;v<gt.length;++v){var Q=gt[v]&31;it(e,c,ne[Q]),c+=w[Q],Q>15&&(it(e,c,gt[v]>>5&127),c+=gt[v]>>12)}}else X=xi,I=dt,K=bi,at=te;for(var v=0;v<a;++v){var D=r[v];if(D>255){var Q=D>>18&31;Pt(e,c,X[Q+257]),c+=I[Q+257],Q>7&&(it(e,c,D>>23&31),c+=qe[Q]);var vt=D&31;Pt(e,c,K[vt]),c+=at[vt],vt>3&&(Pt(e,c,D>>5&8191),c+=Ge[vt])}else Pt(e,c,X[D]),c+=I[D]}return Pt(e,c,X[256]),c+I[256]},wi=new Je([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Mr=new F(0),Ei=function(t,e,n,r,o,s){var i=s.z||t.length,a=new F(r+i+5*(1+Math.ceil(i/7e3))+o),p=a.subarray(r,a.length-o),l=s.l,c=(s.r||0)&7;if(e){c&&(p[0]=s.r>>3);for(var u=wi[e-1],h=u>>13,f=u&8191,y=(1<<n)-1,$=s.p||new V(32768),M=s.h||new V(y+1),q=Math.ceil(n/3),z=2*q,G=function(se){return(t[se]^t[se+1]<<q^t[se+2]<<z)&y},C=new Je(25e3),j=new V(288),m=new V(32),x=0,v=0,d=s.i||0,w=0,T=s.w||0,U=0;d+2<i;++d){var P=G(d),A=d&32767,k=M[P];if($[A]=k,M[P]=A,T<=d){var X=i-d;if((x>7e3||w>24576)&&(X>423||!l)){c=Er(t,p,0,C,j,m,v,w,U,d-U,c),w=x=v=0,U=d;for(var I=0;I<286;++I)j[I]=0;for(var I=0;I<30;++I)m[I]=0}var K=2,at=0,ne=f,Y=A-k&32767;if(X>2&&P==G(d-Y))for(var kt=Math.min(h,X)-1,gt=Math.min(32767,d),Q=Math.min(258,X);Y<=gt&&--ne&&A!=k;){if(t[d+K]==t[d+K-Y]){for(var D=0;D<Q&&t[d+D]==t[d+D-Y];++D);if(D>K){if(K=D,at=Y,D>kt)break;for(var vt=Math.min(Y,D-2),Ke=0,I=0;I<vt;++I){var re=d-Y+I&32767,Jr=$[re],Ze=re-Jr&32767;Ze>Ke&&(Ke=Ze,k=re)}}}A=k,k=$[A],Y+=A-k&32767}if(at){C[w++]=268435456|ze[K]<<18|$r[at];var Xe=ze[K]&31,Ye=$r[at]&31;v+=qe[Xe]+Ge[Ye],++j[257+Xe],++m[Ye],T=d+K,++x}else C[w++]=t[d],++j[t[d]]}}for(d=Math.max(d,T);d<i;++d)C[w++]=t[d],++j[t[d]];c=Er(t,p,l,C,j,m,v,w,U,d-U,c),l||(s.r=c&7|p[c/8|0]<<3,c-=7,s.h=M,s.p=$,s.i=d,s.w=T)}else{for(var d=s.w||0;d<i+l;d+=65535){var oe=d+65535;oe>=i&&(p[c/8|0]=l,oe=i),c=Nr(p,c+1,t.subarray(d,oe))}s.i=i}return Cr(a,0,r+Or(c)+o)},Si=(function(){for(var t=new Int32Array(256),e=0;e<256;++e){for(var n=e,r=9;--r;)n=(n&1&&-306674912)^n>>>1;t[e]=n}return t})(),Ai=function(){var t=-1;return{p:function(e){for(var n=t,r=0;r<e.length;++r)n=Si[n&255^e[r]]^n>>>8;t=n},d:function(){return~t}}};var Ri=function(t,e,n,r,o){if(!o&&(o={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),i=new F(s.length+t.length);i.set(s),i.set(t,s.length),t=i,o.w=s.length}return Ei(t,e.level==null?6:e.level,e.mem==null?o.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,r,o)},Pr=function(t,e){var n={};for(var r in t)n[r]=t[r];for(var r in e)n[r]=e[r];return n};var L=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8};function Ti(t,e){return Ri(t,e||{},0,0)}var jr=function(t,e,n,r){for(var o in t){var s=t[o],i=e+o,a=r;Array.isArray(s)&&(a=Pr(r,s[1]),s=s[0]),ArrayBuffer.isView(s)?n[i]=[s,a]:(n[i+="/"]=[new F(0),a],jr(s,i,n,r))}},Sr=typeof TextEncoder<"u"&&new TextEncoder,ki=typeof TextDecoder<"u"&&new TextDecoder,_i=0;try{ki.decode(Mr,{stream:!0}),_i=1}catch{}function Ar(t,e){if(e){for(var n=new F(t.length),r=0;r<t.length;++r)n[r]=t.charCodeAt(r);return n}if(Sr)return Sr.encode(t);for(var o=t.length,s=new F(t.length+(t.length>>1)),i=0,a=function(c){s[i++]=c},r=0;r<o;++r){if(i+5>s.length){var p=new F(i+8+(o-r<<1));p.set(s),s=p}var l=t.charCodeAt(r);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|t.charCodeAt(++r)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return Cr(s,0,i)}var Be=function(t){var e=0;if(t)for(var n in t){var r=t[n].length;r>65535&&ee(9),e+=r+4}return e},Rr=function(t,e,n,r,o,s,i,a){var p=r.length,l=n.extra,c=a&&a.length,u=Be(l);L(t,e,i!=null?33639248:67324752),e+=4,i!=null&&(t[e++]=20,t[e++]=n.os),t[e]=20,e+=2,t[e++]=n.flag<<1|(s<0&&8),t[e++]=o&&8,t[e++]=n.compression&255,t[e++]=n.compression>>8;var h=new Date(n.mtime==null?Date.now():n.mtime),f=h.getFullYear()-1980;if((f<0||f>119)&&ee(10),L(t,e,f<<25|h.getMonth()+1<<21|h.getDate()<<16|h.getHours()<<11|h.getMinutes()<<5|h.getSeconds()>>1),e+=4,s!=-1&&(L(t,e,n.crc),L(t,e+4,s<0?-s-2:s),L(t,e+8,n.size)),L(t,e+12,p),L(t,e+14,u),e+=16,i!=null&&(L(t,e,c),L(t,e+6,n.attrs),L(t,e+10,i),e+=14),t.set(r,e),e+=p,u)for(var y in l){var $=l[y],M=$.length;L(t,e,+y),L(t,e+2,M),t.set($,e+4),e+=4+M}return c&&(t.set(a,e),e+=c),e},Oi=function(t,e,n,r,o){L(t,e,101010256),L(t,e+8,n),L(t,e+10,n),L(t,e+12,r),L(t,e+16,o)};function Ir(t,e){e||(e={});var n={},r=[];jr(t,"",n,e);var o=0,s=0;for(var i in n){var a=n[i],p=a[0],l=a[1],c=l.level==0?0:8,u=Ar(i),h=u.length,f=l.comment,y=f&&Ar(f),$=y&&y.length,M=Be(l.extra);h>65535&&ee(11);var q=c?Ti(p,l):p,z=q.length,G=Ai();G.p(p),r.push(Pr(l,{size:p.length,crc:G.d(),c:q,f:u,m:y,u:h!=i.length||y&&f.length!=$,o,compression:c})),o+=30+h+M+z,s+=76+2*(h+M)+($||0)+z}for(var C=new F(s+22),j=o,m=s-o,x=0;x<r.length;++x){var u=r[x];Rr(C,u.o,u,u.f,u.u,u.c.length);var v=30+u.f.length+Be(u.extra);C.set(u.c,u.o+v),Rr(C,o,u,u.f,u.u,u.c.length,u.o,u.m),o+=16+v+(u.m?u.m.length:0)}return Oi(C,o,r.length,m,j),C}var Ci=/\.(png|jpe?g|gif|webp|avif|ico|woff2?|mp4|webm|mp3|ogg|ogv|m4a|mov)$/i,Lr=["index.html","README.md","report.json"];function Ur(t,e){let n=s=>{let i=Lr.indexOf(s);return i===-1?Lr.length:i},r=Object.keys(t).sort((s,i)=>n(s)-n(i)||s.localeCompare(i)),o={};for(let s of r)o[`${e}/${s}`]=[t[s],{level:Ci.test(s)?0:6}];return Ir(o)}function Dr(t){return t<1024?`${Math.round(t)} B`:t<1024*1024?`${(t/1024).toFixed(t<10*1024?1:0)} KB`:`${(t/(1024*1024)).toFixed(1)} MB`}function Fr(t,e,n=`${e}s`){return`${t.toLocaleString()} ${t===1?e:n}`}var Lt=new TextEncoder,Hr=`body {
  margin: 0;
  color: #2b2118;
  background: #fffaf2;
  font: 16px/1.6 Georgia, serif;
}
.top { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; background: #7a3b12; }
.top a { color: #fff; margin-left: 20px; text-decoration: none; }
.top strong { color: #fff; font-size: 20px; }
.hero { padding: 48px 32px; background: #f6dfc0; }
.hero h1 { margin: 0 0 8px; font-size: 36px; }
.button { display: inline-block; margin-top: 12px; padding: 10px 20px; border-radius: 6px; background: #7a3b12; color: #fff; text-decoration: none; }
.items { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 16px; padding: 32px; }
.items h2 { grid-column: 1 / -1; margin: 0; }
.item { padding: 16px; border: 1px solid #ead3b2; border-radius: 8px; background: #fff; }
.item img { display: block; width: 48px; height: 48px; }
.foot { padding: 20px 32px; background: #2b2118; color: #fffaf2; }
`,Wr='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path d="M6 24c0-9 8-14 18-14s18 5 18 14v10H6z" fill="#c9803c"/><path d="M15 18l4 6M24 16l4 7M33 18l3 5" stroke="#7a3b12" stroke-width="2"/></svg>',zr=(t,e,n)=>`<section class="items">
  <h2>${e}</h2>
${n.map(([r,o])=>`  <article class="item"><img src="${t}images/loaf.svg" alt=""><h3>${r}</h3><p>${o}</p></article>`).join(`
`)}
</section>`,Br=(t,e,n)=>`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e}</title>
<link rel="stylesheet" href="${t}css/styles.css">
</head>
<body>
<header class="top"><strong>Corner Bakery</strong><nav><a href="${t}index.html">Home</a><a href="${t}menu/index.html">Menu</a><a href="${t}visit/index.html">Visit</a></nav></header>
<main>
${n}
</main>
<footer class="foot"><p>Corner Bakery is a made-up shop for this demo.</p></footer>
</body>
</html>
`,Ve=(t,e,n="")=>`<section class="hero">
  <h1>${t}</h1>
  <p>${e}</p>${n}
</section>`,Ut=[{path:"index.html",url:"/",title:"Corner Bakery",main:t=>`${Ve("Bread worth waking up for","We bake through the night, so the shelves are full and still warm when the doors open at seven.",`
  <a class="button" href="${t}menu/index.html">See the menu</a>`)}
${zr(t,"Fresh today",[["Sourdough","Two days in the making, with a dark crust and an open crumb."],["Milk loaf","Soft, slightly sweet, and gone by noon on most Saturdays."],["Rye","Dense and dark, made for butter and very little else."]])}`},{path:"menu/index.html",url:"/menu/",title:"Menu",main:t=>`${Ve("Menu","Baked in small batches every day. When something sells out, it is back the next morning.")}
${zr(t,"Pastries",[["Croissant","Laminated by hand, three folds, baked until properly brown."],["Cinnamon roll","A soft roll with plenty of cinnamon and a thin glaze."],["Meat pie","Short pastry with slow-cooked beef, potato and carrot."]])}`},{path:"visit/index.html",url:"/visit/",title:"Visit",main:()=>Ve("Visit","Open from seven until everything is sold, Tuesday to Sunday. The queue moves faster than it looks.")}],Ni=Ut.length,Mi=Br("",Ut[0].title,Ut[0].main("")).replace('<link rel="stylesheet" href="css/styles.css">',`<style>${Hr}</style>`).replaceAll("images/loaf.svg",`data:image/svg+xml,${encodeURIComponent(Wr)}`).replace(/ href="[^"]*"/g,"");function Pi(t,e){let n={...t};n["README.md"]=Lt.encode(xr(e,Object.keys(n)));let r={...e,files:Object.keys(n).length+1,bytes:Object.values(n).reduce((o,s)=>o+s.byteLength,0)};return n["report.json"]=Lt.encode(`${JSON.stringify(r,null,2)}
`),n}function ji(t,e,n){let r=n?Ut:Ut.slice(0,1),o={"css/styles.css":Lt.encode(Hr),"images/loaf.svg":Lt.encode(Wr)};for(let u of r){let h=u.path.includes("/")?"../":"",f=Br(h,u.title,u.main(h));n||(f=f.replace(/href="(menu|visit)\/index\.html"/g,'href="https://bakery.example/$1/"')),o[u.path]=Lt.encode(f)}let s="https://bakery.example",i={source:`${s}/`,title:"Corner Bakery",extractedAt:new Date().toISOString(),mode:"snapshot",files:Object.keys(o).length,bytes:Object.values(o).reduce((u,h)=>u+h.byteLength,0),assets:{ok:1,failed:0,skipped:0},failed:[],stylesheets:[],notes:{iframes:[],shadowRoots:0,shadowRootsMissed:0,canvasCaptured:0,canvasFailed:0},tokens:null,...n?{pages:r.map(({path:u,url:h,title:f})=>({url:s+h,path:u,title:f,status:"ok",reason:null})),limit:null}:{}},a=e&&ut.includes(t),p=`corner-bakery${t==="html"?"":`-${t}`}${a?"-ts":""}`,l=t==="html"?Pi(o,i):vr(o,i,t,p,!1,a).files,c=Ur(l,p);return{files:l,name:p,blob:new Blob([c],{type:"application/zip"})}}return Xr(Ii);})();
