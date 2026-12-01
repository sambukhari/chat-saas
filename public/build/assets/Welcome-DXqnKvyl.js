import{e as D,j as e,I as ee,H as Pe,L as $}from"./app-BWA12zRw.js";function fe(i){return i!==null&&typeof i=="object"&&"constructor"in i&&i.constructor===Object}function ce(i,n){i===void 0&&(i={}),n===void 0&&(n={});const s=["__proto__","constructor","prototype"];Object.keys(n).filter(t=>s.indexOf(t)<0).forEach(t=>{typeof i[t]>"u"?i[t]=n[t]:fe(n[t])&&fe(i[t])&&Object.keys(n[t]).length>0&&ce(i[t],n[t])})}const we={body:{},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createEvent(){return{initEvent(){}}},createElement(){return{children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName(){return[]}}},createElementNS(){return{}},importNode(){return null},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""}};function R(){const i=typeof document<"u"?document:{};return ce(i,we),i}const Me={document:we,navigator:{userAgent:""},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""},history:{replaceState(){},pushState(){},go(){},back(){}},CustomEvent:function(){return this},addEventListener(){},removeEventListener(){},getComputedStyle(){return{getPropertyValue(){return""}}},Image(){},Date(){},screen:{},setTimeout(){},clearTimeout(){},matchMedia(){return{}},requestAnimationFrame(i){return typeof setTimeout>"u"?(i(),null):setTimeout(i,0)},cancelAnimationFrame(i){typeof setTimeout>"u"||clearTimeout(i)}};function q(){const i=typeof window<"u"?window:{};return ce(i,Me),i}function Ie(i){return i===void 0&&(i=""),i.trim().split(" ").filter(n=>!!n.trim())}function Ae(i){const n=i;Object.keys(n).forEach(s=>{try{n[s]=null}catch{}try{delete n[s]}catch{}})}function ve(i,n){return n===void 0&&(n=0),setTimeout(i,n)}function U(){return Date.now()}function Le(i){const n=q();let s;return n.getComputedStyle&&(s=n.getComputedStyle(i,null)),!s&&i.currentStyle&&(s=i.currentStyle),s||(s=i.style),s}function qe(i,n){n===void 0&&(n="x");const s=q();let t,r,a;const o=Le(i);return s.WebKitCSSMatrix?(r=o.transform||o.webkitTransform,r.split(",").length>6&&(r=r.split(", ").map(l=>l.replace(",",".")).join(", ")),a=new s.WebKitCSSMatrix(r==="none"?"":r)):(a=o.MozTransform||o.OTransform||o.MsTransform||o.msTransform||o.transform||o.getPropertyValue("transform").replace("translate(","matrix(1, 0, 0, 1,"),t=a.toString().split(",")),n==="x"&&(s.WebKitCSSMatrix?r=a.m41:t.length===16?r=parseFloat(t[12]):r=parseFloat(t[4])),n==="y"&&(s.WebKitCSSMatrix?r=a.m42:t.length===16?r=parseFloat(t[13]):r=parseFloat(t[5])),r||0}function Y(i){return typeof i=="object"&&i!==null&&i.constructor&&Object.prototype.toString.call(i).slice(8,-1)==="Object"}function Oe(i){return typeof window<"u"&&typeof window.HTMLElement<"u"?i instanceof HTMLElement:i&&(i.nodeType===1||i.nodeType===11)}function B(){const i=Object(arguments.length<=0?void 0:arguments[0]),n=["__proto__","constructor","prototype"];for(let s=1;s<arguments.length;s+=1){const t=s<0||arguments.length<=s?void 0:arguments[s];if(t!=null&&!Oe(t)){const r=Object.keys(Object(t)).filter(a=>n.indexOf(a)<0);for(let a=0,o=r.length;a<o;a+=1){const l=r[a],c=Object.getOwnPropertyDescriptor(t,l);c!==void 0&&c.enumerable&&(Y(i[l])&&Y(t[l])?t[l].__swiper__?i[l]=t[l]:B(i[l],t[l]):!Y(i[l])&&Y(t[l])?(i[l]={},t[l].__swiper__?i[l]=t[l]:B(i[l],t[l])):i[l]=t[l])}}}return i}function X(i,n,s){i.style.setProperty(n,s)}function je(i){let{swiper:n,targetPosition:s,side:t}=i;const r=q(),a=-n.translate;let o=null,l;const c=n.params.speed;n.wrapperEl.style.scrollSnapType="none",r.cancelAnimationFrame(n.cssModeFrameID);const d=s>a?"next":"prev",f=(b,g)=>d==="next"&&b>=g||d==="prev"&&b<=g,m=()=>{l=new Date().getTime(),o===null&&(o=l);const b=Math.max(Math.min((l-o)/c,1),0),g=.5-Math.cos(b*Math.PI)/2;let u=a+g*(s-a);if(f(u,s)&&(u=s),n.wrapperEl.scrollTo({[t]:u}),f(u,s)){n.wrapperEl.style.overflow="hidden",n.wrapperEl.style.scrollSnapType="",setTimeout(()=>{n.wrapperEl.style.overflow="",n.wrapperEl.scrollTo({[t]:u})}),r.cancelAnimationFrame(n.cssModeFrameID);return}n.cssModeFrameID=r.requestAnimationFrame(m)};m()}function G(i,n){n===void 0&&(n="");const s=q(),t=[...i.children];return s.HTMLSlotElement&&i instanceof HTMLSlotElement&&t.push(...i.assignedElements()),n?t.filter(r=>r.matches(n)):t}function Be(i,n){const s=[n];for(;s.length>0;){const t=s.shift();if(i===t)return!0;s.push(...t.children,...t.shadowRoot?t.shadowRoot.children:[],...t.assignedElements?t.assignedElements():[])}}function De(i,n){const s=q();let t=n.contains(i);return!t&&s.HTMLSlotElement&&n instanceof HTMLSlotElement&&(t=[...n.assignedElements()].includes(i),t||(t=Be(i,n))),t}function K(i){try{console.warn(i);return}catch{}}function Q(i,n){n===void 0&&(n=[]);const s=document.createElement(i);return s.classList.add(...Array.isArray(n)?n:Ie(n)),s}function Fe(i,n){const s=[];for(;i.previousElementSibling;){const t=i.previousElementSibling;n?t.matches(n)&&s.push(t):s.push(t),i=t}return s}function Ge(i,n){const s=[];for(;i.nextElementSibling;){const t=i.nextElementSibling;n?t.matches(n)&&s.push(t):s.push(t),i=t}return s}function V(i,n){return q().getComputedStyle(i,null).getPropertyValue(n)}function Z(i){let n=i,s;if(n){for(s=0;(n=n.previousSibling)!==null;)n.nodeType===1&&(s+=1);return s}}function ye(i,n){const s=[];let t=i.parentElement;for(;t;)n?t.matches(n)&&s.push(t):s.push(t),t=t.parentElement;return s}function oe(i,n,s){const t=q();return i[n==="width"?"offsetWidth":"offsetHeight"]+parseFloat(t.getComputedStyle(i,null).getPropertyValue(n==="width"?"margin-right":"margin-top"))+parseFloat(t.getComputedStyle(i,null).getPropertyValue(n==="width"?"margin-left":"margin-bottom"))}function A(i){return(Array.isArray(i)?i:[i]).filter(n=>!!n)}function he(i,n){n===void 0&&(n=""),typeof trustedTypes<"u"?i.innerHTML=trustedTypes.createPolicy("html",{createHTML:s=>s}).createHTML(n):i.innerHTML=n}let ne;function He(){const i=q(),n=R();return{smoothScroll:n.documentElement&&n.documentElement.style&&"scrollBehavior"in n.documentElement.style,touch:!!("ontouchstart"in i||i.DocumentTouch&&n instanceof i.DocumentTouch)}}function Ne(){return ne||(ne=He()),ne}let se;function $e(i){let{userAgent:n}=i===void 0?{}:i;const s=Ne(),t=q(),r=t.navigator.platform,a=n||t.navigator.userAgent,o={ios:!1,android:!1},l=t.screen.width,c=t.screen.height,d=a.match(/(Android);?[\s\/]+([\d.]+)?/);let f=a.match(/(iPad).*OS\s([\d_]+)/);const m=a.match(/(iPod)(.*OS\s([\d_]+))?/),b=!f&&a.match(/(iPhone\sOS|iOS)\s([\d_]+)/),g=r==="Win32";let u=r==="MacIntel";const x=["1024x1366","1366x1024","834x1194","1194x834","834x1112","1112x834","768x1024","1024x768","820x1180","1180x820","810x1080","1080x810"];return!f&&u&&s.touch&&x.indexOf(`${l}x${c}`)>=0&&(f=a.match(/(Version)\/([\d.]+)/),f||(f=[0,1,"13_0_0"]),u=!1),d&&!g&&(o.os="android",o.android=!0),(f||b||m)&&(o.os="ios",o.ios=!0),o}function Se(i){return i===void 0&&(i={}),se||(se=$e(i)),se}let ie;function Ve(){const i=q(),n=Se();let s=!1;function t(){const l=i.navigator.userAgent.toLowerCase();return l.indexOf("safari")>=0&&l.indexOf("chrome")<0&&l.indexOf("android")<0}if(t()){const l=String(i.navigator.userAgent);if(l.includes("Version/")){const[c,d]=l.split("Version/")[1].split(" ")[0].split(".").map(f=>Number(f));s=c<16||c===16&&d<2}}const r=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(i.navigator.userAgent),a=t(),o=a||r&&n.ios;return{isSafari:s||a,needPerspectiveFix:s,need3dFix:o,isWebView:r}}function Te(){return ie||(ie=Ve()),ie}function Re(i){let{swiper:n,on:s,emit:t}=i;const r=q();let a=null,o=null;const l=()=>{!n||n.destroyed||!n.initialized||(t("beforeResize"),t("resize"))},c=()=>{!n||n.destroyed||!n.initialized||(a=new ResizeObserver(m=>{o=r.requestAnimationFrame(()=>{const{width:b,height:g}=n;let u=b,x=g;m.forEach(y=>{let{contentBoxSize:v,contentRect:p,target:h}=y;h&&h!==n.el||(u=p?p.width:(v[0]||v).inlineSize,x=p?p.height:(v[0]||v).blockSize)}),(u!==b||x!==g)&&l()})}),a.observe(n.el))},d=()=>{o&&r.cancelAnimationFrame(o),a&&a.unobserve&&n.el&&(a.unobserve(n.el),a=null)},f=()=>{!n||n.destroyed||!n.initialized||t("orientationchange")};s("init",()=>{if(n.params.resizeObserver&&typeof r.ResizeObserver<"u"){c();return}r.addEventListener("resize",l),r.addEventListener("orientationchange",f)}),s("destroy",()=>{d(),r.removeEventListener("resize",l),r.removeEventListener("orientationchange",f)})}function We(i){let{swiper:n,extendParams:s,on:t,emit:r}=i;const a=[],o=q(),l=function(f,m){m===void 0&&(m={});const b=o.MutationObserver||o.WebkitMutationObserver,g=new b(u=>{if(n.__preventObserver__)return;if(u.length===1){r("observerUpdate",u[0]);return}const x=function(){r("observerUpdate",u[0])};o.requestAnimationFrame?o.requestAnimationFrame(x):o.setTimeout(x,0)});g.observe(f,{attributes:typeof m.attributes>"u"?!0:m.attributes,childList:n.isElement||(typeof m.childList>"u"?!0:m).childList,characterData:typeof m.characterData>"u"?!0:m.characterData}),a.push(g)},c=()=>{if(n.params.observer){if(n.params.observeParents){const f=ye(n.hostEl);for(let m=0;m<f.length;m+=1)l(f[m])}l(n.hostEl,{childList:n.params.observeSlideChildren}),l(n.wrapperEl,{attributes:!1})}},d=()=>{a.forEach(f=>{f.disconnect()}),a.splice(0,a.length)};s({observer:!1,observeParents:!1,observeSlideChildren:!1}),t("init",c),t("destroy",d)}var Ye={on(i,n,s){const t=this;if(!t.eventsListeners||t.destroyed||typeof n!="function")return t;const r=s?"unshift":"push";return i.split(" ").forEach(a=>{t.eventsListeners[a]||(t.eventsListeners[a]=[]),t.eventsListeners[a][r](n)}),t},once(i,n,s){const t=this;if(!t.eventsListeners||t.destroyed||typeof n!="function")return t;function r(){t.off(i,r),r.__emitterProxy&&delete r.__emitterProxy;for(var a=arguments.length,o=new Array(a),l=0;l<a;l++)o[l]=arguments[l];n.apply(t,o)}return r.__emitterProxy=n,t.on(i,r,s)},onAny(i,n){const s=this;if(!s.eventsListeners||s.destroyed||typeof i!="function")return s;const t=n?"unshift":"push";return s.eventsAnyListeners.indexOf(i)<0&&s.eventsAnyListeners[t](i),s},offAny(i){const n=this;if(!n.eventsListeners||n.destroyed||!n.eventsAnyListeners)return n;const s=n.eventsAnyListeners.indexOf(i);return s>=0&&n.eventsAnyListeners.splice(s,1),n},off(i,n){const s=this;return!s.eventsListeners||s.destroyed||!s.eventsListeners||i.split(" ").forEach(t=>{typeof n>"u"?s.eventsListeners[t]=[]:s.eventsListeners[t]&&s.eventsListeners[t].forEach((r,a)=>{(r===n||r.__emitterProxy&&r.__emitterProxy===n)&&s.eventsListeners[t].splice(a,1)})}),s},emit(){const i=this;if(!i.eventsListeners||i.destroyed||!i.eventsListeners)return i;let n,s,t;for(var r=arguments.length,a=new Array(r),o=0;o<r;o++)a[o]=arguments[o];return typeof a[0]=="string"||Array.isArray(a[0])?(n=a[0],s=a.slice(1,a.length),t=i):(n=a[0].events,s=a[0].data,t=a[0].context||i),s.unshift(t),(Array.isArray(n)?n:n.split(" ")).forEach(c=>{i.eventsAnyListeners&&i.eventsAnyListeners.length&&i.eventsAnyListeners.forEach(d=>{d.apply(t,[c,...s])}),i.eventsListeners&&i.eventsListeners[c]&&i.eventsListeners[c].forEach(d=>{d.apply(t,s)})}),i}};function Xe(){const i=this;let n,s;const t=i.el;typeof i.params.width<"u"&&i.params.width!==null?n=i.params.width:n=t.clientWidth,typeof i.params.height<"u"&&i.params.height!==null?s=i.params.height:s=t.clientHeight,!(n===0&&i.isHorizontal()||s===0&&i.isVertical())&&(n=n-parseInt(V(t,"padding-left")||0,10)-parseInt(V(t,"padding-right")||0,10),s=s-parseInt(V(t,"padding-top")||0,10)-parseInt(V(t,"padding-bottom")||0,10),Number.isNaN(n)&&(n=0),Number.isNaN(s)&&(s=0),Object.assign(i,{width:n,height:s,size:i.isHorizontal()?n:s}))}function Je(){const i=this;function n(N,S){return parseFloat(N.getPropertyValue(i.getDirectionLabel(S))||0)}const s=i.params,{wrapperEl:t,slidesEl:r,size:a,rtlTranslate:o,wrongRTL:l}=i,c=i.virtual&&s.virtual.enabled,d=c?i.virtual.slides.length:i.slides.length,f=G(r,`.${i.params.slideClass}, swiper-slide`),m=c?i.virtual.slides.length:f.length;let b=[];const g=[],u=[];let x=s.slidesOffsetBefore;typeof x=="function"&&(x=s.slidesOffsetBefore.call(i));let y=s.slidesOffsetAfter;typeof y=="function"&&(y=s.slidesOffsetAfter.call(i));const v=i.snapGrid.length,p=i.slidesGrid.length;let h=s.spaceBetween,w=-x,j=0,T=0;if(typeof a>"u")return;typeof h=="string"&&h.indexOf("%")>=0?h=parseFloat(h.replace("%",""))/100*a:typeof h=="string"&&(h=parseFloat(h)),i.virtualSize=-h,f.forEach(N=>{o?N.style.marginLeft="":N.style.marginRight="",N.style.marginBottom="",N.style.marginTop=""}),s.centeredSlides&&s.cssMode&&(X(t,"--swiper-centered-offset-before",""),X(t,"--swiper-centered-offset-after",""));const _=s.grid&&s.grid.rows>1&&i.grid;_?i.grid.initSlides(f):i.grid&&i.grid.unsetSlides();let z;const E=s.slidesPerView==="auto"&&s.breakpoints&&Object.keys(s.breakpoints).filter(N=>typeof s.breakpoints[N].slidesPerView<"u").length>0;for(let N=0;N<m;N+=1){z=0;let S;if(f[N]&&(S=f[N]),_&&i.grid.updateSlide(N,S,f),!(f[N]&&V(S,"display")==="none")){if(s.slidesPerView==="auto"){E&&(f[N].style[i.getDirectionLabel("width")]="");const C=getComputedStyle(S),P=S.style.transform,M=S.style.webkitTransform;if(P&&(S.style.transform="none"),M&&(S.style.webkitTransform="none"),s.roundLengths)z=i.isHorizontal()?oe(S,"width"):oe(S,"height");else{const I=n(C,"width"),k=n(C,"padding-left"),L=n(C,"padding-right"),O=n(C,"margin-left"),H=n(C,"margin-right"),pe=C.getPropertyValue("box-sizing");if(pe&&pe==="border-box")z=I+O+H;else{const{clientWidth:Ce,offsetWidth:Ee}=S;z=I+k+L+O+H+(Ee-Ce)}}P&&(S.style.transform=P),M&&(S.style.webkitTransform=M),s.roundLengths&&(z=Math.floor(z))}else z=(a-(s.slidesPerView-1)*h)/s.slidesPerView,s.roundLengths&&(z=Math.floor(z)),f[N]&&(f[N].style[i.getDirectionLabel("width")]=`${z}px`);f[N]&&(f[N].swiperSlideSize=z),u.push(z),s.centeredSlides?(w=w+z/2+j/2+h,j===0&&N!==0&&(w=w-a/2-h),N===0&&(w=w-a/2-h),Math.abs(w)<1/1e3&&(w=0),s.roundLengths&&(w=Math.floor(w)),T%s.slidesPerGroup===0&&b.push(w),g.push(w)):(s.roundLengths&&(w=Math.floor(w)),(T-Math.min(i.params.slidesPerGroupSkip,T))%i.params.slidesPerGroup===0&&b.push(w),g.push(w),w=w+z+h),i.virtualSize+=z+h,j=z,T+=1}}if(i.virtualSize=Math.max(i.virtualSize,a)+y,o&&l&&(s.effect==="slide"||s.effect==="coverflow")&&(t.style.width=`${i.virtualSize+h}px`),s.setWrapperSize&&(t.style[i.getDirectionLabel("width")]=`${i.virtualSize+h}px`),_&&i.grid.updateWrapperSize(z,b),!s.centeredSlides){const N=[];for(let S=0;S<b.length;S+=1){let C=b[S];s.roundLengths&&(C=Math.floor(C)),b[S]<=i.virtualSize-a&&N.push(C)}b=N,Math.floor(i.virtualSize-a)-Math.floor(b[b.length-1])>1&&b.push(i.virtualSize-a)}if(c&&s.loop){const N=u[0]+h;if(s.slidesPerGroup>1){const S=Math.ceil((i.virtual.slidesBefore+i.virtual.slidesAfter)/s.slidesPerGroup),C=N*s.slidesPerGroup;for(let P=0;P<S;P+=1)b.push(b[b.length-1]+C)}for(let S=0;S<i.virtual.slidesBefore+i.virtual.slidesAfter;S+=1)s.slidesPerGroup===1&&b.push(b[b.length-1]+N),g.push(g[g.length-1]+N),i.virtualSize+=N}if(b.length===0&&(b=[0]),h!==0){const N=i.isHorizontal()&&o?"marginLeft":i.getDirectionLabel("marginRight");f.filter((S,C)=>!s.cssMode||s.loop?!0:C!==f.length-1).forEach(S=>{S.style[N]=`${h}px`})}if(s.centeredSlides&&s.centeredSlidesBounds){let N=0;u.forEach(C=>{N+=C+(h||0)}),N-=h;const S=N>a?N-a:0;b=b.map(C=>C<=0?-x:C>S?S+y:C)}if(s.centerInsufficientSlides){let N=0;u.forEach(C=>{N+=C+(h||0)}),N-=h;const S=(s.slidesOffsetBefore||0)+(s.slidesOffsetAfter||0);if(N+S<a){const C=(a-N-S)/2;b.forEach((P,M)=>{b[M]=P-C}),g.forEach((P,M)=>{g[M]=P+C})}}if(Object.assign(i,{slides:f,snapGrid:b,slidesGrid:g,slidesSizesGrid:u}),s.centeredSlides&&s.cssMode&&!s.centeredSlidesBounds){X(t,"--swiper-centered-offset-before",`${-b[0]}px`),X(t,"--swiper-centered-offset-after",`${i.size/2-u[u.length-1]/2}px`);const N=-i.snapGrid[0],S=-i.slidesGrid[0];i.snapGrid=i.snapGrid.map(C=>C+N),i.slidesGrid=i.slidesGrid.map(C=>C+S)}if(m!==d&&i.emit("slidesLengthChange"),b.length!==v&&(i.params.watchOverflow&&i.checkOverflow(),i.emit("snapGridLengthChange")),g.length!==p&&i.emit("slidesGridLengthChange"),s.watchSlidesProgress&&i.updateSlidesOffset(),i.emit("slidesUpdated"),!c&&!s.cssMode&&(s.effect==="slide"||s.effect==="fade")){const N=`${s.containerModifierClass}backface-hidden`,S=i.el.classList.contains(N);m<=s.maxBackfaceHiddenSlides?S||i.el.classList.add(N):S&&i.el.classList.remove(N)}}function Ue(i){const n=this,s=[],t=n.virtual&&n.params.virtual.enabled;let r=0,a;typeof i=="number"?n.setTransition(i):i===!0&&n.setTransition(n.params.speed);const o=l=>t?n.slides[n.getSlideIndexByData(l)]:n.slides[l];if(n.params.slidesPerView!=="auto"&&n.params.slidesPerView>1)if(n.params.centeredSlides)(n.visibleSlides||[]).forEach(l=>{s.push(l)});else for(a=0;a<Math.ceil(n.params.slidesPerView);a+=1){const l=n.activeIndex+a;if(l>n.slides.length&&!t)break;s.push(o(l))}else s.push(o(n.activeIndex));for(a=0;a<s.length;a+=1)if(typeof s[a]<"u"){const l=s[a].offsetHeight;r=l>r?l:r}(r||r===0)&&(n.wrapperEl.style.height=`${r}px`)}function Ke(){const i=this,n=i.slides,s=i.isElement?i.isHorizontal()?i.wrapperEl.offsetLeft:i.wrapperEl.offsetTop:0;for(let t=0;t<n.length;t+=1)n[t].swiperSlideOffset=(i.isHorizontal()?n[t].offsetLeft:n[t].offsetTop)-s-i.cssOverflowAdjustment()}const ue=(i,n,s)=>{n&&!i.classList.contains(s)?i.classList.add(s):!n&&i.classList.contains(s)&&i.classList.remove(s)};function Qe(i){i===void 0&&(i=this&&this.translate||0);const n=this,s=n.params,{slides:t,rtlTranslate:r,snapGrid:a}=n;if(t.length===0)return;typeof t[0].swiperSlideOffset>"u"&&n.updateSlidesOffset();let o=-i;r&&(o=i),n.visibleSlidesIndexes=[],n.visibleSlides=[];let l=s.spaceBetween;typeof l=="string"&&l.indexOf("%")>=0?l=parseFloat(l.replace("%",""))/100*n.size:typeof l=="string"&&(l=parseFloat(l));for(let c=0;c<t.length;c+=1){const d=t[c];let f=d.swiperSlideOffset;s.cssMode&&s.centeredSlides&&(f-=t[0].swiperSlideOffset);const m=(o+(s.centeredSlides?n.minTranslate():0)-f)/(d.swiperSlideSize+l),b=(o-a[0]+(s.centeredSlides?n.minTranslate():0)-f)/(d.swiperSlideSize+l),g=-(o-f),u=g+n.slidesSizesGrid[c],x=g>=0&&g<=n.size-n.slidesSizesGrid[c],y=g>=0&&g<n.size-1||u>1&&u<=n.size||g<=0&&u>=n.size;y&&(n.visibleSlides.push(d),n.visibleSlidesIndexes.push(c)),ue(d,y,s.slideVisibleClass),ue(d,x,s.slideFullyVisibleClass),d.progress=r?-m:m,d.originalProgress=r?-b:b}}function Ze(i){const n=this;if(typeof i>"u"){const f=n.rtlTranslate?-1:1;i=n&&n.translate&&n.translate*f||0}const s=n.params,t=n.maxTranslate()-n.minTranslate();let{progress:r,isBeginning:a,isEnd:o,progressLoop:l}=n;const c=a,d=o;if(t===0)r=0,a=!0,o=!0;else{r=(i-n.minTranslate())/t;const f=Math.abs(i-n.minTranslate())<1,m=Math.abs(i-n.maxTranslate())<1;a=f||r<=0,o=m||r>=1,f&&(r=0),m&&(r=1)}if(s.loop){const f=n.getSlideIndexByData(0),m=n.getSlideIndexByData(n.slides.length-1),b=n.slidesGrid[f],g=n.slidesGrid[m],u=n.slidesGrid[n.slidesGrid.length-1],x=Math.abs(i);x>=b?l=(x-b)/u:l=(x+u-g)/u,l>1&&(l-=1)}Object.assign(n,{progress:r,progressLoop:l,isBeginning:a,isEnd:o}),(s.watchSlidesProgress||s.centeredSlides&&s.autoHeight)&&n.updateSlidesProgress(i),a&&!c&&n.emit("reachBeginning toEdge"),o&&!d&&n.emit("reachEnd toEdge"),(c&&!a||d&&!o)&&n.emit("fromEdge"),n.emit("progress",r)}const te=(i,n,s)=>{n&&!i.classList.contains(s)?i.classList.add(s):!n&&i.classList.contains(s)&&i.classList.remove(s)};function en(){const i=this,{slides:n,params:s,slidesEl:t,activeIndex:r}=i,a=i.virtual&&s.virtual.enabled,o=i.grid&&s.grid&&s.grid.rows>1,l=m=>G(t,`.${s.slideClass}${m}, swiper-slide${m}`)[0];let c,d,f;if(a)if(s.loop){let m=r-i.virtual.slidesBefore;m<0&&(m=i.virtual.slides.length+m),m>=i.virtual.slides.length&&(m-=i.virtual.slides.length),c=l(`[data-swiper-slide-index="${m}"]`)}else c=l(`[data-swiper-slide-index="${r}"]`);else o?(c=n.find(m=>m.column===r),f=n.find(m=>m.column===r+1),d=n.find(m=>m.column===r-1)):c=n[r];c&&(o||(f=Ge(c,`.${s.slideClass}, swiper-slide`)[0],s.loop&&!f&&(f=n[0]),d=Fe(c,`.${s.slideClass}, swiper-slide`)[0],s.loop&&!d===0&&(d=n[n.length-1]))),n.forEach(m=>{te(m,m===c,s.slideActiveClass),te(m,m===f,s.slideNextClass),te(m,m===d,s.slidePrevClass)}),i.emitSlidesClasses()}const J=(i,n)=>{if(!i||i.destroyed||!i.params)return;const s=()=>i.isElement?"swiper-slide":`.${i.params.slideClass}`,t=n.closest(s());if(t){let r=t.querySelector(`.${i.params.lazyPreloaderClass}`);!r&&i.isElement&&(t.shadowRoot?r=t.shadowRoot.querySelector(`.${i.params.lazyPreloaderClass}`):requestAnimationFrame(()=>{t.shadowRoot&&(r=t.shadowRoot.querySelector(`.${i.params.lazyPreloaderClass}`),r&&r.remove())})),r&&r.remove()}},ae=(i,n)=>{if(!i.slides[n])return;const s=i.slides[n].querySelector('[loading="lazy"]');s&&s.removeAttribute("loading")},de=i=>{if(!i||i.destroyed||!i.params)return;let n=i.params.lazyPreloadPrevNext;const s=i.slides.length;if(!s||!n||n<0)return;n=Math.min(n,s);const t=i.params.slidesPerView==="auto"?i.slidesPerViewDynamic():Math.ceil(i.params.slidesPerView),r=i.activeIndex;if(i.params.grid&&i.params.grid.rows>1){const o=r,l=[o-n];l.push(...Array.from({length:n}).map((c,d)=>o+t+d)),i.slides.forEach((c,d)=>{l.includes(c.column)&&ae(i,d)});return}const a=r+t-1;if(i.params.rewind||i.params.loop)for(let o=r-n;o<=a+n;o+=1){const l=(o%s+s)%s;(l<r||l>a)&&ae(i,l)}else for(let o=Math.max(r-n,0);o<=Math.min(a+n,s-1);o+=1)o!==r&&(o>a||o<r)&&ae(i,o)};function nn(i){const{slidesGrid:n,params:s}=i,t=i.rtlTranslate?i.translate:-i.translate;let r;for(let a=0;a<n.length;a+=1)typeof n[a+1]<"u"?t>=n[a]&&t<n[a+1]-(n[a+1]-n[a])/2?r=a:t>=n[a]&&t<n[a+1]&&(r=a+1):t>=n[a]&&(r=a);return s.normalizeSlideIndex&&(r<0||typeof r>"u")&&(r=0),r}function sn(i){const n=this,s=n.rtlTranslate?n.translate:-n.translate,{snapGrid:t,params:r,activeIndex:a,realIndex:o,snapIndex:l}=n;let c=i,d;const f=g=>{let u=g-n.virtual.slidesBefore;return u<0&&(u=n.virtual.slides.length+u),u>=n.virtual.slides.length&&(u-=n.virtual.slides.length),u};if(typeof c>"u"&&(c=nn(n)),t.indexOf(s)>=0)d=t.indexOf(s);else{const g=Math.min(r.slidesPerGroupSkip,c);d=g+Math.floor((c-g)/r.slidesPerGroup)}if(d>=t.length&&(d=t.length-1),c===a&&!n.params.loop){d!==l&&(n.snapIndex=d,n.emit("snapIndexChange"));return}if(c===a&&n.params.loop&&n.virtual&&n.params.virtual.enabled){n.realIndex=f(c);return}const m=n.grid&&r.grid&&r.grid.rows>1;let b;if(n.virtual&&r.virtual.enabled&&r.loop)b=f(c);else if(m){const g=n.slides.find(x=>x.column===c);let u=parseInt(g.getAttribute("data-swiper-slide-index"),10);Number.isNaN(u)&&(u=Math.max(n.slides.indexOf(g),0)),b=Math.floor(u/r.grid.rows)}else if(n.slides[c]){const g=n.slides[c].getAttribute("data-swiper-slide-index");g?b=parseInt(g,10):b=c}else b=c;Object.assign(n,{previousSnapIndex:l,snapIndex:d,previousRealIndex:o,realIndex:b,previousIndex:a,activeIndex:c}),n.initialized&&de(n),n.emit("activeIndexChange"),n.emit("snapIndexChange"),(n.initialized||n.params.runCallbacksOnInit)&&(o!==b&&n.emit("realIndexChange"),n.emit("slideChange"))}function tn(i,n){const s=this,t=s.params;let r=i.closest(`.${t.slideClass}, swiper-slide`);!r&&s.isElement&&n&&n.length>1&&n.includes(i)&&[...n.slice(n.indexOf(i)+1,n.length)].forEach(l=>{!r&&l.matches&&l.matches(`.${t.slideClass}, swiper-slide`)&&(r=l)});let a=!1,o;if(r){for(let l=0;l<s.slides.length;l+=1)if(s.slides[l]===r){a=!0,o=l;break}}if(r&&a)s.clickedSlide=r,s.virtual&&s.params.virtual.enabled?s.clickedIndex=parseInt(r.getAttribute("data-swiper-slide-index"),10):s.clickedIndex=o;else{s.clickedSlide=void 0,s.clickedIndex=void 0;return}t.slideToClickedSlide&&s.clickedIndex!==void 0&&s.clickedIndex!==s.activeIndex&&s.slideToClickedSlide()}var an={updateSize:Xe,updateSlides:Je,updateAutoHeight:Ue,updateSlidesOffset:Ke,updateSlidesProgress:Qe,updateProgress:Ze,updateSlidesClasses:en,updateActiveIndex:sn,updateClickedSlide:tn};function rn(i){i===void 0&&(i=this.isHorizontal()?"x":"y");const n=this,{params:s,rtlTranslate:t,translate:r,wrapperEl:a}=n;if(s.virtualTranslate)return t?-r:r;if(s.cssMode)return r;let o=qe(a,i);return o+=n.cssOverflowAdjustment(),t&&(o=-o),o||0}function ln(i,n){const s=this,{rtlTranslate:t,params:r,wrapperEl:a,progress:o}=s;let l=0,c=0;const d=0;s.isHorizontal()?l=t?-i:i:c=i,r.roundLengths&&(l=Math.floor(l),c=Math.floor(c)),s.previousTranslate=s.translate,s.translate=s.isHorizontal()?l:c,r.cssMode?a[s.isHorizontal()?"scrollLeft":"scrollTop"]=s.isHorizontal()?-l:-c:r.virtualTranslate||(s.isHorizontal()?l-=s.cssOverflowAdjustment():c-=s.cssOverflowAdjustment(),a.style.transform=`translate3d(${l}px, ${c}px, ${d}px)`);let f;const m=s.maxTranslate()-s.minTranslate();m===0?f=0:f=(i-s.minTranslate())/m,f!==o&&s.updateProgress(i),s.emit("setTranslate",s.translate,n)}function on(){return-this.snapGrid[0]}function dn(){return-this.snapGrid[this.snapGrid.length-1]}function cn(i,n,s,t,r){i===void 0&&(i=0),n===void 0&&(n=this.params.speed),s===void 0&&(s=!0),t===void 0&&(t=!0);const a=this,{params:o,wrapperEl:l}=a;if(a.animating&&o.preventInteractionOnTransition)return!1;const c=a.minTranslate(),d=a.maxTranslate();let f;if(t&&i>c?f=c:t&&i<d?f=d:f=i,a.updateProgress(f),o.cssMode){const m=a.isHorizontal();if(n===0)l[m?"scrollLeft":"scrollTop"]=-f;else{if(!a.support.smoothScroll)return je({swiper:a,targetPosition:-f,side:m?"left":"top"}),!0;l.scrollTo({[m?"left":"top"]:-f,behavior:"smooth"})}return!0}return n===0?(a.setTransition(0),a.setTranslate(f),s&&(a.emit("beforeTransitionStart",n,r),a.emit("transitionEnd"))):(a.setTransition(n),a.setTranslate(f),s&&(a.emit("beforeTransitionStart",n,r),a.emit("transitionStart")),a.animating||(a.animating=!0,a.onTranslateToWrapperTransitionEnd||(a.onTranslateToWrapperTransitionEnd=function(b){!a||a.destroyed||b.target===this&&(a.wrapperEl.removeEventListener("transitionend",a.onTranslateToWrapperTransitionEnd),a.onTranslateToWrapperTransitionEnd=null,delete a.onTranslateToWrapperTransitionEnd,a.animating=!1,s&&a.emit("transitionEnd"))}),a.wrapperEl.addEventListener("transitionend",a.onTranslateToWrapperTransitionEnd))),!0}var pn={getTranslate:rn,setTranslate:ln,minTranslate:on,maxTranslate:dn,translateTo:cn};function fn(i,n){const s=this;s.params.cssMode||(s.wrapperEl.style.transitionDuration=`${i}ms`,s.wrapperEl.style.transitionDelay=i===0?"0ms":""),s.emit("setTransition",i,n)}function ke(i){let{swiper:n,runCallbacks:s,direction:t,step:r}=i;const{activeIndex:a,previousIndex:o}=n;let l=t;l||(a>o?l="next":a<o?l="prev":l="reset"),n.emit(`transition${r}`),s&&l==="reset"?n.emit(`slideResetTransition${r}`):s&&a!==o&&(n.emit(`slideChangeTransition${r}`),l==="next"?n.emit(`slideNextTransition${r}`):n.emit(`slidePrevTransition${r}`))}function hn(i,n){i===void 0&&(i=!0);const s=this,{params:t}=s;t.cssMode||(t.autoHeight&&s.updateAutoHeight(),ke({swiper:s,runCallbacks:i,direction:n,step:"Start"}))}function un(i,n){i===void 0&&(i=!0);const s=this,{params:t}=s;s.animating=!1,!t.cssMode&&(s.setTransition(0),ke({swiper:s,runCallbacks:i,direction:n,step:"End"}))}var mn={setTransition:fn,transitionStart:hn,transitionEnd:un};function xn(i,n,s,t,r){i===void 0&&(i=0),s===void 0&&(s=!0),typeof i=="string"&&(i=parseInt(i,10));const a=this;let o=i;o<0&&(o=0);const{params:l,snapGrid:c,slidesGrid:d,previousIndex:f,activeIndex:m,rtlTranslate:b,wrapperEl:g,enabled:u}=a;if(!u&&!t&&!r||a.destroyed||a.animating&&l.preventInteractionOnTransition)return!1;typeof n>"u"&&(n=a.params.speed);const x=Math.min(a.params.slidesPerGroupSkip,o);let y=x+Math.floor((o-x)/a.params.slidesPerGroup);y>=c.length&&(y=c.length-1);const v=-c[y];if(l.normalizeSlideIndex)for(let _=0;_<d.length;_+=1){const z=-Math.floor(v*100),E=Math.floor(d[_]*100),N=Math.floor(d[_+1]*100);typeof d[_+1]<"u"?z>=E&&z<N-(N-E)/2?o=_:z>=E&&z<N&&(o=_+1):z>=E&&(o=_)}if(a.initialized&&o!==m&&(!a.allowSlideNext&&(b?v>a.translate&&v>a.minTranslate():v<a.translate&&v<a.minTranslate())||!a.allowSlidePrev&&v>a.translate&&v>a.maxTranslate()&&(m||0)!==o))return!1;o!==(f||0)&&s&&a.emit("beforeSlideChangeStart"),a.updateProgress(v);let p;o>m?p="next":o<m?p="prev":p="reset";const h=a.virtual&&a.params.virtual.enabled;if(!(h&&r)&&(b&&-v===a.translate||!b&&v===a.translate))return a.updateActiveIndex(o),l.autoHeight&&a.updateAutoHeight(),a.updateSlidesClasses(),l.effect!=="slide"&&a.setTranslate(v),p!=="reset"&&(a.transitionStart(s,p),a.transitionEnd(s,p)),!1;if(l.cssMode){const _=a.isHorizontal(),z=b?v:-v;if(n===0)h&&(a.wrapperEl.style.scrollSnapType="none",a._immediateVirtual=!0),h&&!a._cssModeVirtualInitialSet&&a.params.initialSlide>0?(a._cssModeVirtualInitialSet=!0,requestAnimationFrame(()=>{g[_?"scrollLeft":"scrollTop"]=z})):g[_?"scrollLeft":"scrollTop"]=z,h&&requestAnimationFrame(()=>{a.wrapperEl.style.scrollSnapType="",a._immediateVirtual=!1});else{if(!a.support.smoothScroll)return je({swiper:a,targetPosition:z,side:_?"left":"top"}),!0;g.scrollTo({[_?"left":"top"]:z,behavior:"smooth"})}return!0}const T=Te().isSafari;return h&&!r&&T&&a.isElement&&a.virtual.update(!1,!1,o),a.setTransition(n),a.setTranslate(v),a.updateActiveIndex(o),a.updateSlidesClasses(),a.emit("beforeTransitionStart",n,t),a.transitionStart(s,p),n===0?a.transitionEnd(s,p):a.animating||(a.animating=!0,a.onSlideToWrapperTransitionEnd||(a.onSlideToWrapperTransitionEnd=function(z){!a||a.destroyed||z.target===this&&(a.wrapperEl.removeEventListener("transitionend",a.onSlideToWrapperTransitionEnd),a.onSlideToWrapperTransitionEnd=null,delete a.onSlideToWrapperTransitionEnd,a.transitionEnd(s,p))}),a.wrapperEl.addEventListener("transitionend",a.onSlideToWrapperTransitionEnd)),!0}function gn(i,n,s,t){i===void 0&&(i=0),s===void 0&&(s=!0),typeof i=="string"&&(i=parseInt(i,10));const r=this;if(r.destroyed)return;typeof n>"u"&&(n=r.params.speed);const a=r.grid&&r.params.grid&&r.params.grid.rows>1;let o=i;if(r.params.loop)if(r.virtual&&r.params.virtual.enabled)o=o+r.virtual.slidesBefore;else{let l;if(a){const b=o*r.params.grid.rows;l=r.slides.find(g=>g.getAttribute("data-swiper-slide-index")*1===b).column}else l=r.getSlideIndexByData(o);const c=a?Math.ceil(r.slides.length/r.params.grid.rows):r.slides.length,{centeredSlides:d}=r.params;let f=r.params.slidesPerView;f==="auto"?f=r.slidesPerViewDynamic():(f=Math.ceil(parseFloat(r.params.slidesPerView,10)),d&&f%2===0&&(f=f+1));let m=c-l<f;if(d&&(m=m||l<Math.ceil(f/2)),t&&d&&r.params.slidesPerView!=="auto"&&!a&&(m=!1),m){const b=d?l<r.activeIndex?"prev":"next":l-r.activeIndex-1<r.params.slidesPerView?"next":"prev";r.loopFix({direction:b,slideTo:!0,activeSlideIndex:b==="next"?l+1:l-c+1,slideRealIndex:b==="next"?r.realIndex:void 0})}if(a){const b=o*r.params.grid.rows;o=r.slides.find(g=>g.getAttribute("data-swiper-slide-index")*1===b).column}else o=r.getSlideIndexByData(o)}return requestAnimationFrame(()=>{r.slideTo(o,n,s,t)}),r}function bn(i,n,s){n===void 0&&(n=!0);const t=this,{enabled:r,params:a,animating:o}=t;if(!r||t.destroyed)return t;typeof i>"u"&&(i=t.params.speed);let l=a.slidesPerGroup;a.slidesPerView==="auto"&&a.slidesPerGroup===1&&a.slidesPerGroupAuto&&(l=Math.max(t.slidesPerViewDynamic("current",!0),1));const c=t.activeIndex<a.slidesPerGroupSkip?1:l,d=t.virtual&&a.virtual.enabled;if(a.loop){if(o&&!d&&a.loopPreventsSliding)return!1;if(t.loopFix({direction:"next"}),t._clientLeft=t.wrapperEl.clientLeft,t.activeIndex===t.slides.length-1&&a.cssMode)return requestAnimationFrame(()=>{t.slideTo(t.activeIndex+c,i,n,s)}),!0}return a.rewind&&t.isEnd?t.slideTo(0,i,n,s):t.slideTo(t.activeIndex+c,i,n,s)}function wn(i,n,s){n===void 0&&(n=!0);const t=this,{params:r,snapGrid:a,slidesGrid:o,rtlTranslate:l,enabled:c,animating:d}=t;if(!c||t.destroyed)return t;typeof i>"u"&&(i=t.params.speed);const f=t.virtual&&r.virtual.enabled;if(r.loop){if(d&&!f&&r.loopPreventsSliding)return!1;t.loopFix({direction:"prev"}),t._clientLeft=t.wrapperEl.clientLeft}const m=l?t.translate:-t.translate;function b(p){return p<0?-Math.floor(Math.abs(p)):Math.floor(p)}const g=b(m),u=a.map(p=>b(p)),x=r.freeMode&&r.freeMode.enabled;let y=a[u.indexOf(g)-1];if(typeof y>"u"&&(r.cssMode||x)){let p;a.forEach((h,w)=>{g>=h&&(p=w)}),typeof p<"u"&&(y=x?a[p]:a[p>0?p-1:p])}let v=0;if(typeof y<"u"&&(v=o.indexOf(y),v<0&&(v=t.activeIndex-1),r.slidesPerView==="auto"&&r.slidesPerGroup===1&&r.slidesPerGroupAuto&&(v=v-t.slidesPerViewDynamic("previous",!0)+1,v=Math.max(v,0))),r.rewind&&t.isBeginning){const p=t.params.virtual&&t.params.virtual.enabled&&t.virtual?t.virtual.slides.length-1:t.slides.length-1;return t.slideTo(p,i,n,s)}else if(r.loop&&t.activeIndex===0&&r.cssMode)return requestAnimationFrame(()=>{t.slideTo(v,i,n,s)}),!0;return t.slideTo(v,i,n,s)}function vn(i,n,s){n===void 0&&(n=!0);const t=this;if(!t.destroyed)return typeof i>"u"&&(i=t.params.speed),t.slideTo(t.activeIndex,i,n,s)}function jn(i,n,s,t){n===void 0&&(n=!0),t===void 0&&(t=.5);const r=this;if(r.destroyed)return;typeof i>"u"&&(i=r.params.speed);let a=r.activeIndex;const o=Math.min(r.params.slidesPerGroupSkip,a),l=o+Math.floor((a-o)/r.params.slidesPerGroup),c=r.rtlTranslate?r.translate:-r.translate;if(c>=r.snapGrid[l]){const d=r.snapGrid[l],f=r.snapGrid[l+1];c-d>(f-d)*t&&(a+=r.params.slidesPerGroup)}else{const d=r.snapGrid[l-1],f=r.snapGrid[l];c-d<=(f-d)*t&&(a-=r.params.slidesPerGroup)}return a=Math.max(a,0),a=Math.min(a,r.slidesGrid.length-1),r.slideTo(a,i,n,s)}function yn(){const i=this;if(i.destroyed)return;const{params:n,slidesEl:s}=i,t=n.slidesPerView==="auto"?i.slidesPerViewDynamic():n.slidesPerView;let r=i.getSlideIndexWhenGrid(i.clickedIndex),a;const o=i.isElement?"swiper-slide":`.${n.slideClass}`,l=i.grid&&i.params.grid&&i.params.grid.rows>1;if(n.loop){if(i.animating)return;a=parseInt(i.clickedSlide.getAttribute("data-swiper-slide-index"),10),n.centeredSlides?i.slideToLoop(a):r>(l?(i.slides.length-t)/2-(i.params.grid.rows-1):i.slides.length-t)?(i.loopFix(),r=i.getSlideIndex(G(s,`${o}[data-swiper-slide-index="${a}"]`)[0]),ve(()=>{i.slideTo(r)})):i.slideTo(r)}else i.slideTo(r)}var Nn={slideTo:xn,slideToLoop:gn,slideNext:bn,slidePrev:wn,slideReset:vn,slideToClosest:jn,slideToClickedSlide:yn};function Sn(i,n){const s=this,{params:t,slidesEl:r}=s;if(!t.loop||s.virtual&&s.params.virtual.enabled)return;const a=()=>{G(r,`.${t.slideClass}, swiper-slide`).forEach((g,u)=>{g.setAttribute("data-swiper-slide-index",u)})},o=()=>{const b=G(r,`.${t.slideBlankClass}`);b.forEach(g=>{g.remove()}),b.length>0&&(s.recalcSlides(),s.updateSlides())},l=s.grid&&t.grid&&t.grid.rows>1;t.loopAddBlankSlides&&(t.slidesPerGroup>1||l)&&o();const c=t.slidesPerGroup*(l?t.grid.rows:1),d=s.slides.length%c!==0,f=l&&s.slides.length%t.grid.rows!==0,m=b=>{for(let g=0;g<b;g+=1){const u=s.isElement?Q("swiper-slide",[t.slideBlankClass]):Q("div",[t.slideClass,t.slideBlankClass]);s.slidesEl.append(u)}};if(d){if(t.loopAddBlankSlides){const b=c-s.slides.length%c;m(b),s.recalcSlides(),s.updateSlides()}else K("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");a()}else if(f){if(t.loopAddBlankSlides){const b=t.grid.rows-s.slides.length%t.grid.rows;m(b),s.recalcSlides(),s.updateSlides()}else K("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");a()}else a();s.loopFix({slideRealIndex:i,direction:t.centeredSlides?void 0:"next",initial:n})}function Tn(i){let{slideRealIndex:n,slideTo:s=!0,direction:t,setTranslate:r,activeSlideIndex:a,initial:o,byController:l,byMousewheel:c}=i===void 0?{}:i;const d=this;if(!d.params.loop)return;d.emit("beforeLoopFix");const{slides:f,allowSlidePrev:m,allowSlideNext:b,slidesEl:g,params:u}=d,{centeredSlides:x,initialSlide:y}=u;if(d.allowSlidePrev=!0,d.allowSlideNext=!0,d.virtual&&u.virtual.enabled){s&&(!u.centeredSlides&&d.snapIndex===0?d.slideTo(d.virtual.slides.length,0,!1,!0):u.centeredSlides&&d.snapIndex<u.slidesPerView?d.slideTo(d.virtual.slides.length+d.snapIndex,0,!1,!0):d.snapIndex===d.snapGrid.length-1&&d.slideTo(d.virtual.slidesBefore,0,!1,!0)),d.allowSlidePrev=m,d.allowSlideNext=b,d.emit("loopFix");return}let v=u.slidesPerView;v==="auto"?v=d.slidesPerViewDynamic():(v=Math.ceil(parseFloat(u.slidesPerView,10)),x&&v%2===0&&(v=v+1));const p=u.slidesPerGroupAuto?v:u.slidesPerGroup;let h=x?Math.max(p,Math.ceil(v/2)):p;h%p!==0&&(h+=p-h%p),h+=u.loopAdditionalSlides,d.loopedSlides=h;const w=d.grid&&u.grid&&u.grid.rows>1;f.length<v+h||d.params.effect==="cards"&&f.length<v+h*2?K("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"):w&&u.grid.fill==="row"&&K("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");const j=[],T=[],_=w?Math.ceil(f.length/u.grid.rows):f.length,z=o&&_-y<v&&!x;let E=z?y:d.activeIndex;typeof a>"u"?a=d.getSlideIndex(f.find(k=>k.classList.contains(u.slideActiveClass))):E=a;const N=t==="next"||!t,S=t==="prev"||!t;let C=0,P=0;const I=(w?f[a].column:a)+(x&&typeof r>"u"?-v/2+.5:0);if(I<h){C=Math.max(h-I,p);for(let k=0;k<h-I;k+=1){const L=k-Math.floor(k/_)*_;if(w){const O=_-L-1;for(let H=f.length-1;H>=0;H-=1)f[H].column===O&&j.push(H)}else j.push(_-L-1)}}else if(I+v>_-h){P=Math.max(I-(_-h*2),p),z&&(P=Math.max(P,v-_+y+1));for(let k=0;k<P;k+=1){const L=k-Math.floor(k/_)*_;w?f.forEach((O,H)=>{O.column===L&&T.push(H)}):T.push(L)}}if(d.__preventObserver__=!0,requestAnimationFrame(()=>{d.__preventObserver__=!1}),d.params.effect==="cards"&&f.length<v+h*2&&(T.includes(a)&&T.splice(T.indexOf(a),1),j.includes(a)&&j.splice(j.indexOf(a),1)),S&&j.forEach(k=>{f[k].swiperLoopMoveDOM=!0,g.prepend(f[k]),f[k].swiperLoopMoveDOM=!1}),N&&T.forEach(k=>{f[k].swiperLoopMoveDOM=!0,g.append(f[k]),f[k].swiperLoopMoveDOM=!1}),d.recalcSlides(),u.slidesPerView==="auto"?d.updateSlides():w&&(j.length>0&&S||T.length>0&&N)&&d.slides.forEach((k,L)=>{d.grid.updateSlide(L,k,d.slides)}),u.watchSlidesProgress&&d.updateSlidesOffset(),s){if(j.length>0&&S){if(typeof n>"u"){const k=d.slidesGrid[E],O=d.slidesGrid[E+C]-k;c?d.setTranslate(d.translate-O):(d.slideTo(E+Math.ceil(C),0,!1,!0),r&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-O,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-O))}else if(r){const k=w?j.length/u.grid.rows:j.length;d.slideTo(d.activeIndex+k,0,!1,!0),d.touchEventsData.currentTranslate=d.translate}}else if(T.length>0&&N)if(typeof n>"u"){const k=d.slidesGrid[E],O=d.slidesGrid[E-P]-k;c?d.setTranslate(d.translate-O):(d.slideTo(E-P,0,!1,!0),r&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-O,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-O))}else{const k=w?T.length/u.grid.rows:T.length;d.slideTo(d.activeIndex-k,0,!1,!0)}}if(d.allowSlidePrev=m,d.allowSlideNext=b,d.controller&&d.controller.control&&!l){const k={slideRealIndex:n,direction:t,setTranslate:r,activeSlideIndex:a,byController:!0};Array.isArray(d.controller.control)?d.controller.control.forEach(L=>{!L.destroyed&&L.params.loop&&L.loopFix({...k,slideTo:L.params.slidesPerView===u.slidesPerView?s:!1})}):d.controller.control instanceof d.constructor&&d.controller.control.params.loop&&d.controller.control.loopFix({...k,slideTo:d.controller.control.params.slidesPerView===u.slidesPerView?s:!1})}d.emit("loopFix")}function kn(){const i=this,{params:n,slidesEl:s}=i;if(!n.loop||!s||i.virtual&&i.params.virtual.enabled)return;i.recalcSlides();const t=[];i.slides.forEach(r=>{const a=typeof r.swiperSlideIndex>"u"?r.getAttribute("data-swiper-slide-index")*1:r.swiperSlideIndex;t[a]=r}),i.slides.forEach(r=>{r.removeAttribute("data-swiper-slide-index")}),t.forEach(r=>{s.append(r)}),i.recalcSlides(),i.slideTo(i.realIndex,0)}var _n={loopCreate:Sn,loopFix:Tn,loopDestroy:kn};function zn(i){const n=this;if(!n.params.simulateTouch||n.params.watchOverflow&&n.isLocked||n.params.cssMode)return;const s=n.params.touchEventsTarget==="container"?n.el:n.wrapperEl;n.isElement&&(n.__preventObserver__=!0),s.style.cursor="move",s.style.cursor=i?"grabbing":"grab",n.isElement&&requestAnimationFrame(()=>{n.__preventObserver__=!1})}function Cn(){const i=this;i.params.watchOverflow&&i.isLocked||i.params.cssMode||(i.isElement&&(i.__preventObserver__=!0),i[i.params.touchEventsTarget==="container"?"el":"wrapperEl"].style.cursor="",i.isElement&&requestAnimationFrame(()=>{i.__preventObserver__=!1}))}var En={setGrabCursor:zn,unsetGrabCursor:Cn};function Pn(i,n){n===void 0&&(n=this);function s(t){if(!t||t===R()||t===q())return null;t.assignedSlot&&(t=t.assignedSlot);const r=t.closest(i);return!r&&!t.getRootNode?null:r||s(t.getRootNode().host)}return s(n)}function me(i,n,s){const t=q(),{params:r}=i,a=r.edgeSwipeDetection,o=r.edgeSwipeThreshold;return a&&(s<=o||s>=t.innerWidth-o)?a==="prevent"?(n.preventDefault(),!0):!1:!0}function Mn(i){const n=this,s=R();let t=i;t.originalEvent&&(t=t.originalEvent);const r=n.touchEventsData;if(t.type==="pointerdown"){if(r.pointerId!==null&&r.pointerId!==t.pointerId)return;r.pointerId=t.pointerId}else t.type==="touchstart"&&t.targetTouches.length===1&&(r.touchId=t.targetTouches[0].identifier);if(t.type==="touchstart"){me(n,t,t.targetTouches[0].pageX);return}const{params:a,touches:o,enabled:l}=n;if(!l||!a.simulateTouch&&t.pointerType==="mouse"||n.animating&&a.preventInteractionOnTransition)return;!n.animating&&a.cssMode&&a.loop&&n.loopFix();let c=t.target;if(a.touchEventsTarget==="wrapper"&&!De(c,n.wrapperEl)||"which"in t&&t.which===3||"button"in t&&t.button>0||r.isTouched&&r.isMoved)return;const d=!!a.noSwipingClass&&a.noSwipingClass!=="",f=t.composedPath?t.composedPath():t.path;d&&t.target&&t.target.shadowRoot&&f&&(c=f[0]);const m=a.noSwipingSelector?a.noSwipingSelector:`.${a.noSwipingClass}`,b=!!(t.target&&t.target.shadowRoot);if(a.noSwiping&&(b?Pn(m,c):c.closest(m))){n.allowClick=!0;return}if(a.swipeHandler&&!c.closest(a.swipeHandler))return;o.currentX=t.pageX,o.currentY=t.pageY;const g=o.currentX,u=o.currentY;if(!me(n,t,g))return;Object.assign(r,{isTouched:!0,isMoved:!1,allowTouchCallbacks:!0,isScrolling:void 0,startMoving:void 0}),o.startX=g,o.startY=u,r.touchStartTime=U(),n.allowClick=!0,n.updateSize(),n.swipeDirection=void 0,a.threshold>0&&(r.allowThresholdMove=!1);let x=!0;c.matches(r.focusableElements)&&(x=!1,c.nodeName==="SELECT"&&(r.isTouched=!1)),s.activeElement&&s.activeElement.matches(r.focusableElements)&&s.activeElement!==c&&(t.pointerType==="mouse"||t.pointerType!=="mouse"&&!c.matches(r.focusableElements))&&s.activeElement.blur();const y=x&&n.allowTouchMove&&a.touchStartPreventDefault;(a.touchStartForcePreventDefault||y)&&!c.isContentEditable&&t.preventDefault(),a.freeMode&&a.freeMode.enabled&&n.freeMode&&n.animating&&!a.cssMode&&n.freeMode.onTouchStart(),n.emit("touchStart",t)}function In(i){const n=R(),s=this,t=s.touchEventsData,{params:r,touches:a,rtlTranslate:o,enabled:l}=s;if(!l||!r.simulateTouch&&i.pointerType==="mouse")return;let c=i;if(c.originalEvent&&(c=c.originalEvent),c.type==="pointermove"&&(t.touchId!==null||c.pointerId!==t.pointerId))return;let d;if(c.type==="touchmove"){if(d=[...c.changedTouches].find(j=>j.identifier===t.touchId),!d||d.identifier!==t.touchId)return}else d=c;if(!t.isTouched){t.startMoving&&t.isScrolling&&s.emit("touchMoveOpposite",c);return}const f=d.pageX,m=d.pageY;if(c.preventedByNestedSwiper){a.startX=f,a.startY=m;return}if(!s.allowTouchMove){c.target.matches(t.focusableElements)||(s.allowClick=!1),t.isTouched&&(Object.assign(a,{startX:f,startY:m,currentX:f,currentY:m}),t.touchStartTime=U());return}if(r.touchReleaseOnEdges&&!r.loop)if(s.isVertical()){if(m<a.startY&&s.translate<=s.maxTranslate()||m>a.startY&&s.translate>=s.minTranslate()){t.isTouched=!1,t.isMoved=!1;return}}else{if(o&&(f>a.startX&&-s.translate<=s.maxTranslate()||f<a.startX&&-s.translate>=s.minTranslate()))return;if(!o&&(f<a.startX&&s.translate<=s.maxTranslate()||f>a.startX&&s.translate>=s.minTranslate()))return}if(n.activeElement&&n.activeElement.matches(t.focusableElements)&&n.activeElement!==c.target&&c.pointerType!=="mouse"&&n.activeElement.blur(),n.activeElement&&c.target===n.activeElement&&c.target.matches(t.focusableElements)){t.isMoved=!0,s.allowClick=!1;return}t.allowTouchCallbacks&&s.emit("touchMove",c),a.previousX=a.currentX,a.previousY=a.currentY,a.currentX=f,a.currentY=m;const b=a.currentX-a.startX,g=a.currentY-a.startY;if(s.params.threshold&&Math.sqrt(b**2+g**2)<s.params.threshold)return;if(typeof t.isScrolling>"u"){let j;s.isHorizontal()&&a.currentY===a.startY||s.isVertical()&&a.currentX===a.startX?t.isScrolling=!1:b*b+g*g>=25&&(j=Math.atan2(Math.abs(g),Math.abs(b))*180/Math.PI,t.isScrolling=s.isHorizontal()?j>r.touchAngle:90-j>r.touchAngle)}if(t.isScrolling&&s.emit("touchMoveOpposite",c),typeof t.startMoving>"u"&&(a.currentX!==a.startX||a.currentY!==a.startY)&&(t.startMoving=!0),t.isScrolling||c.type==="touchmove"&&t.preventTouchMoveFromPointerMove){t.isTouched=!1;return}if(!t.startMoving)return;s.allowClick=!1,!r.cssMode&&c.cancelable&&c.preventDefault(),r.touchMoveStopPropagation&&!r.nested&&c.stopPropagation();let u=s.isHorizontal()?b:g,x=s.isHorizontal()?a.currentX-a.previousX:a.currentY-a.previousY;r.oneWayMovement&&(u=Math.abs(u)*(o?1:-1),x=Math.abs(x)*(o?1:-1)),a.diff=u,u*=r.touchRatio,o&&(u=-u,x=-x);const y=s.touchesDirection;s.swipeDirection=u>0?"prev":"next",s.touchesDirection=x>0?"prev":"next";const v=s.params.loop&&!r.cssMode,p=s.touchesDirection==="next"&&s.allowSlideNext||s.touchesDirection==="prev"&&s.allowSlidePrev;if(!t.isMoved){if(v&&p&&s.loopFix({direction:s.swipeDirection}),t.startTranslate=s.getTranslate(),s.setTransition(0),s.animating){const j=new window.CustomEvent("transitionend",{bubbles:!0,cancelable:!0,detail:{bySwiperTouchMove:!0}});s.wrapperEl.dispatchEvent(j)}t.allowMomentumBounce=!1,r.grabCursor&&(s.allowSlideNext===!0||s.allowSlidePrev===!0)&&s.setGrabCursor(!0),s.emit("sliderFirstMove",c)}if(new Date().getTime(),r._loopSwapReset!==!1&&t.isMoved&&t.allowThresholdMove&&y!==s.touchesDirection&&v&&p&&Math.abs(u)>=1){Object.assign(a,{startX:f,startY:m,currentX:f,currentY:m,startTranslate:t.currentTranslate}),t.loopSwapReset=!0,t.startTranslate=t.currentTranslate;return}s.emit("sliderMove",c),t.isMoved=!0,t.currentTranslate=u+t.startTranslate;let h=!0,w=r.resistanceRatio;if(r.touchReleaseOnEdges&&(w=0),u>0?(v&&p&&t.allowThresholdMove&&t.currentTranslate>(r.centeredSlides?s.minTranslate()-s.slidesSizesGrid[s.activeIndex+1]-(r.slidesPerView!=="auto"&&s.slides.length-r.slidesPerView>=2?s.slidesSizesGrid[s.activeIndex+1]+s.params.spaceBetween:0)-s.params.spaceBetween:s.minTranslate())&&s.loopFix({direction:"prev",setTranslate:!0,activeSlideIndex:0}),t.currentTranslate>s.minTranslate()&&(h=!1,r.resistance&&(t.currentTranslate=s.minTranslate()-1+(-s.minTranslate()+t.startTranslate+u)**w))):u<0&&(v&&p&&t.allowThresholdMove&&t.currentTranslate<(r.centeredSlides?s.maxTranslate()+s.slidesSizesGrid[s.slidesSizesGrid.length-1]+s.params.spaceBetween+(r.slidesPerView!=="auto"&&s.slides.length-r.slidesPerView>=2?s.slidesSizesGrid[s.slidesSizesGrid.length-1]+s.params.spaceBetween:0):s.maxTranslate())&&s.loopFix({direction:"next",setTranslate:!0,activeSlideIndex:s.slides.length-(r.slidesPerView==="auto"?s.slidesPerViewDynamic():Math.ceil(parseFloat(r.slidesPerView,10)))}),t.currentTranslate<s.maxTranslate()&&(h=!1,r.resistance&&(t.currentTranslate=s.maxTranslate()+1-(s.maxTranslate()-t.startTranslate-u)**w))),h&&(c.preventedByNestedSwiper=!0),!s.allowSlideNext&&s.swipeDirection==="next"&&t.currentTranslate<t.startTranslate&&(t.currentTranslate=t.startTranslate),!s.allowSlidePrev&&s.swipeDirection==="prev"&&t.currentTranslate>t.startTranslate&&(t.currentTranslate=t.startTranslate),!s.allowSlidePrev&&!s.allowSlideNext&&(t.currentTranslate=t.startTranslate),r.threshold>0)if(Math.abs(u)>r.threshold||t.allowThresholdMove){if(!t.allowThresholdMove){t.allowThresholdMove=!0,a.startX=a.currentX,a.startY=a.currentY,t.currentTranslate=t.startTranslate,a.diff=s.isHorizontal()?a.currentX-a.startX:a.currentY-a.startY;return}}else{t.currentTranslate=t.startTranslate;return}!r.followFinger||r.cssMode||((r.freeMode&&r.freeMode.enabled&&s.freeMode||r.watchSlidesProgress)&&(s.updateActiveIndex(),s.updateSlidesClasses()),r.freeMode&&r.freeMode.enabled&&s.freeMode&&s.freeMode.onTouchMove(),s.updateProgress(t.currentTranslate),s.setTranslate(t.currentTranslate))}function An(i){const n=this,s=n.touchEventsData;let t=i;t.originalEvent&&(t=t.originalEvent);let r;if(t.type==="touchend"||t.type==="touchcancel"){if(r=[...t.changedTouches].find(j=>j.identifier===s.touchId),!r||r.identifier!==s.touchId)return}else{if(s.touchId!==null||t.pointerId!==s.pointerId)return;r=t}if(["pointercancel","pointerout","pointerleave","contextmenu"].includes(t.type)&&!(["pointercancel","contextmenu"].includes(t.type)&&(n.browser.isSafari||n.browser.isWebView)))return;s.pointerId=null,s.touchId=null;const{params:o,touches:l,rtlTranslate:c,slidesGrid:d,enabled:f}=n;if(!f||!o.simulateTouch&&t.pointerType==="mouse")return;if(s.allowTouchCallbacks&&n.emit("touchEnd",t),s.allowTouchCallbacks=!1,!s.isTouched){s.isMoved&&o.grabCursor&&n.setGrabCursor(!1),s.isMoved=!1,s.startMoving=!1;return}o.grabCursor&&s.isMoved&&s.isTouched&&(n.allowSlideNext===!0||n.allowSlidePrev===!0)&&n.setGrabCursor(!1);const m=U(),b=m-s.touchStartTime;if(n.allowClick){const j=t.path||t.composedPath&&t.composedPath();n.updateClickedSlide(j&&j[0]||t.target,j),n.emit("tap click",t),b<300&&m-s.lastClickTime<300&&n.emit("doubleTap doubleClick",t)}if(s.lastClickTime=U(),ve(()=>{n.destroyed||(n.allowClick=!0)}),!s.isTouched||!s.isMoved||!n.swipeDirection||l.diff===0&&!s.loopSwapReset||s.currentTranslate===s.startTranslate&&!s.loopSwapReset){s.isTouched=!1,s.isMoved=!1,s.startMoving=!1;return}s.isTouched=!1,s.isMoved=!1,s.startMoving=!1;let g;if(o.followFinger?g=c?n.translate:-n.translate:g=-s.currentTranslate,o.cssMode)return;if(o.freeMode&&o.freeMode.enabled){n.freeMode.onTouchEnd({currentPos:g});return}const u=g>=-n.maxTranslate()&&!n.params.loop;let x=0,y=n.slidesSizesGrid[0];for(let j=0;j<d.length;j+=j<o.slidesPerGroupSkip?1:o.slidesPerGroup){const T=j<o.slidesPerGroupSkip-1?1:o.slidesPerGroup;typeof d[j+T]<"u"?(u||g>=d[j]&&g<d[j+T])&&(x=j,y=d[j+T]-d[j]):(u||g>=d[j])&&(x=j,y=d[d.length-1]-d[d.length-2])}let v=null,p=null;o.rewind&&(n.isBeginning?p=o.virtual&&o.virtual.enabled&&n.virtual?n.virtual.slides.length-1:n.slides.length-1:n.isEnd&&(v=0));const h=(g-d[x])/y,w=x<o.slidesPerGroupSkip-1?1:o.slidesPerGroup;if(b>o.longSwipesMs){if(!o.longSwipes){n.slideTo(n.activeIndex);return}n.swipeDirection==="next"&&(h>=o.longSwipesRatio?n.slideTo(o.rewind&&n.isEnd?v:x+w):n.slideTo(x)),n.swipeDirection==="prev"&&(h>1-o.longSwipesRatio?n.slideTo(x+w):p!==null&&h<0&&Math.abs(h)>o.longSwipesRatio?n.slideTo(p):n.slideTo(x))}else{if(!o.shortSwipes){n.slideTo(n.activeIndex);return}n.navigation&&(t.target===n.navigation.nextEl||t.target===n.navigation.prevEl)?t.target===n.navigation.nextEl?n.slideTo(x+w):n.slideTo(x):(n.swipeDirection==="next"&&n.slideTo(v!==null?v:x+w),n.swipeDirection==="prev"&&n.slideTo(p!==null?p:x))}}function xe(){const i=this,{params:n,el:s}=i;if(s&&s.offsetWidth===0)return;n.breakpoints&&i.setBreakpoint();const{allowSlideNext:t,allowSlidePrev:r,snapGrid:a}=i,o=i.virtual&&i.params.virtual.enabled;i.allowSlideNext=!0,i.allowSlidePrev=!0,i.updateSize(),i.updateSlides(),i.updateSlidesClasses();const l=o&&n.loop;(n.slidesPerView==="auto"||n.slidesPerView>1)&&i.isEnd&&!i.isBeginning&&!i.params.centeredSlides&&!l?i.slideTo(i.slides.length-1,0,!1,!0):i.params.loop&&!o?i.slideToLoop(i.realIndex,0,!1,!0):i.slideTo(i.activeIndex,0,!1,!0),i.autoplay&&i.autoplay.running&&i.autoplay.paused&&(clearTimeout(i.autoplay.resizeTimeout),i.autoplay.resizeTimeout=setTimeout(()=>{i.autoplay&&i.autoplay.running&&i.autoplay.paused&&i.autoplay.resume()},500)),i.allowSlidePrev=r,i.allowSlideNext=t,i.params.watchOverflow&&a!==i.snapGrid&&i.checkOverflow()}function Ln(i){const n=this;n.enabled&&(n.allowClick||(n.params.preventClicks&&i.preventDefault(),n.params.preventClicksPropagation&&n.animating&&(i.stopPropagation(),i.stopImmediatePropagation())))}function qn(){const i=this,{wrapperEl:n,rtlTranslate:s,enabled:t}=i;if(!t)return;i.previousTranslate=i.translate,i.isHorizontal()?i.translate=-n.scrollLeft:i.translate=-n.scrollTop,i.translate===0&&(i.translate=0),i.updateActiveIndex(),i.updateSlidesClasses();let r;const a=i.maxTranslate()-i.minTranslate();a===0?r=0:r=(i.translate-i.minTranslate())/a,r!==i.progress&&i.updateProgress(s?-i.translate:i.translate),i.emit("setTranslate",i.translate,!1)}function On(i){const n=this;J(n,i.target),!(n.params.cssMode||n.params.slidesPerView!=="auto"&&!n.params.autoHeight)&&n.update()}function Bn(){const i=this;i.documentTouchHandlerProceeded||(i.documentTouchHandlerProceeded=!0,i.params.touchReleaseOnEdges&&(i.el.style.touchAction="auto"))}const _e=(i,n)=>{const s=R(),{params:t,el:r,wrapperEl:a,device:o}=i,l=!!t.nested,c=n==="on"?"addEventListener":"removeEventListener",d=n;!r||typeof r=="string"||(s[c]("touchstart",i.onDocumentTouchStart,{passive:!1,capture:l}),r[c]("touchstart",i.onTouchStart,{passive:!1}),r[c]("pointerdown",i.onTouchStart,{passive:!1}),s[c]("touchmove",i.onTouchMove,{passive:!1,capture:l}),s[c]("pointermove",i.onTouchMove,{passive:!1,capture:l}),s[c]("touchend",i.onTouchEnd,{passive:!0}),s[c]("pointerup",i.onTouchEnd,{passive:!0}),s[c]("pointercancel",i.onTouchEnd,{passive:!0}),s[c]("touchcancel",i.onTouchEnd,{passive:!0}),s[c]("pointerout",i.onTouchEnd,{passive:!0}),s[c]("pointerleave",i.onTouchEnd,{passive:!0}),s[c]("contextmenu",i.onTouchEnd,{passive:!0}),(t.preventClicks||t.preventClicksPropagation)&&r[c]("click",i.onClick,!0),t.cssMode&&a[c]("scroll",i.onScroll),t.updateOnWindowResize?i[d](o.ios||o.android?"resize orientationchange observerUpdate":"resize observerUpdate",xe,!0):i[d]("observerUpdate",xe,!0),r[c]("load",i.onLoad,{capture:!0}))};function Dn(){const i=this,{params:n}=i;i.onTouchStart=Mn.bind(i),i.onTouchMove=In.bind(i),i.onTouchEnd=An.bind(i),i.onDocumentTouchStart=Bn.bind(i),n.cssMode&&(i.onScroll=qn.bind(i)),i.onClick=Ln.bind(i),i.onLoad=On.bind(i),_e(i,"on")}function Fn(){_e(this,"off")}var Gn={attachEvents:Dn,detachEvents:Fn};const ge=(i,n)=>i.grid&&n.grid&&n.grid.rows>1;function Hn(){const i=this,{realIndex:n,initialized:s,params:t,el:r}=i,a=t.breakpoints;if(!a||a&&Object.keys(a).length===0)return;const o=R(),l=t.breakpointsBase==="window"||!t.breakpointsBase?t.breakpointsBase:"container",c=["window","container"].includes(t.breakpointsBase)||!t.breakpointsBase?i.el:o.querySelector(t.breakpointsBase),d=i.getBreakpoint(a,l,c);if(!d||i.currentBreakpoint===d)return;const m=(d in a?a[d]:void 0)||i.originalParams,b=ge(i,t),g=ge(i,m),u=i.params.grabCursor,x=m.grabCursor,y=t.enabled;b&&!g?(r.classList.remove(`${t.containerModifierClass}grid`,`${t.containerModifierClass}grid-column`),i.emitContainerClasses()):!b&&g&&(r.classList.add(`${t.containerModifierClass}grid`),(m.grid.fill&&m.grid.fill==="column"||!m.grid.fill&&t.grid.fill==="column")&&r.classList.add(`${t.containerModifierClass}grid-column`),i.emitContainerClasses()),u&&!x?i.unsetGrabCursor():!u&&x&&i.setGrabCursor(),["navigation","pagination","scrollbar"].forEach(T=>{if(typeof m[T]>"u")return;const _=t[T]&&t[T].enabled,z=m[T]&&m[T].enabled;_&&!z&&i[T].disable(),!_&&z&&i[T].enable()});const v=m.direction&&m.direction!==t.direction,p=t.loop&&(m.slidesPerView!==t.slidesPerView||v),h=t.loop;v&&s&&i.changeDirection(),B(i.params,m);const w=i.params.enabled,j=i.params.loop;Object.assign(i,{allowTouchMove:i.params.allowTouchMove,allowSlideNext:i.params.allowSlideNext,allowSlidePrev:i.params.allowSlidePrev}),y&&!w?i.disable():!y&&w&&i.enable(),i.currentBreakpoint=d,i.emit("_beforeBreakpoint",m),s&&(p?(i.loopDestroy(),i.loopCreate(n),i.updateSlides()):!h&&j?(i.loopCreate(n),i.updateSlides()):h&&!j&&i.loopDestroy()),i.emit("breakpoint",m)}function $n(i,n,s){if(n===void 0&&(n="window"),!i||n==="container"&&!s)return;let t=!1;const r=q(),a=n==="window"?r.innerHeight:s.clientHeight,o=Object.keys(i).map(l=>{if(typeof l=="string"&&l.indexOf("@")===0){const c=parseFloat(l.substr(1));return{value:a*c,point:l}}return{value:l,point:l}});o.sort((l,c)=>parseInt(l.value,10)-parseInt(c.value,10));for(let l=0;l<o.length;l+=1){const{point:c,value:d}=o[l];n==="window"?r.matchMedia(`(min-width: ${d}px)`).matches&&(t=c):d<=s.clientWidth&&(t=c)}return t||"max"}var Vn={setBreakpoint:Hn,getBreakpoint:$n};function Rn(i,n){const s=[];return i.forEach(t=>{typeof t=="object"?Object.keys(t).forEach(r=>{t[r]&&s.push(n+r)}):typeof t=="string"&&s.push(n+t)}),s}function Wn(){const i=this,{classNames:n,params:s,rtl:t,el:r,device:a}=i,o=Rn(["initialized",s.direction,{"free-mode":i.params.freeMode&&s.freeMode.enabled},{autoheight:s.autoHeight},{rtl:t},{grid:s.grid&&s.grid.rows>1},{"grid-column":s.grid&&s.grid.rows>1&&s.grid.fill==="column"},{android:a.android},{ios:a.ios},{"css-mode":s.cssMode},{centered:s.cssMode&&s.centeredSlides},{"watch-progress":s.watchSlidesProgress}],s.containerModifierClass);n.push(...o),r.classList.add(...n),i.emitContainerClasses()}function Yn(){const i=this,{el:n,classNames:s}=i;!n||typeof n=="string"||(n.classList.remove(...s),i.emitContainerClasses())}var Xn={addClasses:Wn,removeClasses:Yn};function Jn(){const i=this,{isLocked:n,params:s}=i,{slidesOffsetBefore:t}=s;if(t){const r=i.slides.length-1,a=i.slidesGrid[r]+i.slidesSizesGrid[r]+t*2;i.isLocked=i.size>a}else i.isLocked=i.snapGrid.length===1;s.allowSlideNext===!0&&(i.allowSlideNext=!i.isLocked),s.allowSlidePrev===!0&&(i.allowSlidePrev=!i.isLocked),n&&n!==i.isLocked&&(i.isEnd=!1),n!==i.isLocked&&i.emit(i.isLocked?"lock":"unlock")}var Un={checkOverflow:Jn},be={init:!0,direction:"horizontal",oneWayMovement:!1,swiperElementNodeName:"SWIPER-CONTAINER",touchEventsTarget:"wrapper",initialSlide:0,speed:300,cssMode:!1,updateOnWindowResize:!0,resizeObserver:!0,nested:!1,createElements:!1,eventsPrefix:"swiper",enabled:!0,focusableElements:"input, select, option, textarea, button, video, label",width:null,height:null,preventInteractionOnTransition:!1,userAgent:null,url:null,edgeSwipeDetection:!1,edgeSwipeThreshold:20,autoHeight:!1,setWrapperSize:!1,virtualTranslate:!1,effect:"slide",breakpoints:void 0,breakpointsBase:"window",spaceBetween:0,slidesPerView:1,slidesPerGroup:1,slidesPerGroupSkip:0,slidesPerGroupAuto:!1,centeredSlides:!1,centeredSlidesBounds:!1,slidesOffsetBefore:0,slidesOffsetAfter:0,normalizeSlideIndex:!0,centerInsufficientSlides:!1,watchOverflow:!0,roundLengths:!1,touchRatio:1,touchAngle:45,simulateTouch:!0,shortSwipes:!0,longSwipes:!0,longSwipesRatio:.5,longSwipesMs:300,followFinger:!0,allowTouchMove:!0,threshold:5,touchMoveStopPropagation:!1,touchStartPreventDefault:!0,touchStartForcePreventDefault:!1,touchReleaseOnEdges:!1,uniqueNavElements:!0,resistance:!0,resistanceRatio:.85,watchSlidesProgress:!1,grabCursor:!1,preventClicks:!0,preventClicksPropagation:!0,slideToClickedSlide:!1,loop:!1,loopAddBlankSlides:!0,loopAdditionalSlides:0,loopPreventsSliding:!0,rewind:!1,allowSlidePrev:!0,allowSlideNext:!0,swipeHandler:null,noSwiping:!0,noSwipingClass:"swiper-no-swiping",noSwipingSelector:null,passiveListeners:!0,maxBackfaceHiddenSlides:10,containerModifierClass:"swiper-",slideClass:"swiper-slide",slideBlankClass:"swiper-slide-blank",slideActiveClass:"swiper-slide-active",slideVisibleClass:"swiper-slide-visible",slideFullyVisibleClass:"swiper-slide-fully-visible",slideNextClass:"swiper-slide-next",slidePrevClass:"swiper-slide-prev",wrapperClass:"swiper-wrapper",lazyPreloaderClass:"swiper-lazy-preloader",lazyPreloadPrevNext:0,runCallbacksOnInit:!0,_emitClasses:!1};function Kn(i,n){return function(t){t===void 0&&(t={});const r=Object.keys(t)[0],a=t[r];if(typeof a!="object"||a===null){B(n,t);return}if(i[r]===!0&&(i[r]={enabled:!0}),r==="navigation"&&i[r]&&i[r].enabled&&!i[r].prevEl&&!i[r].nextEl&&(i[r].auto=!0),["pagination","scrollbar"].indexOf(r)>=0&&i[r]&&i[r].enabled&&!i[r].el&&(i[r].auto=!0),!(r in i&&"enabled"in a)){B(n,t);return}typeof i[r]=="object"&&!("enabled"in i[r])&&(i[r].enabled=!0),i[r]||(i[r]={enabled:!1}),B(n,t)}}const re={eventsEmitter:Ye,update:an,translate:pn,transition:mn,slide:Nn,loop:_n,grabCursor:En,events:Gn,breakpoints:Vn,checkOverflow:Un,classes:Xn},le={};class F{constructor(){let n,s;for(var t=arguments.length,r=new Array(t),a=0;a<t;a++)r[a]=arguments[a];r.length===1&&r[0].constructor&&Object.prototype.toString.call(r[0]).slice(8,-1)==="Object"?s=r[0]:[n,s]=r,s||(s={}),s=B({},s),n&&!s.el&&(s.el=n);const o=R();if(s.el&&typeof s.el=="string"&&o.querySelectorAll(s.el).length>1){const f=[];return o.querySelectorAll(s.el).forEach(m=>{const b=B({},s,{el:m});f.push(new F(b))}),f}const l=this;l.__swiper__=!0,l.support=Ne(),l.device=Se({userAgent:s.userAgent}),l.browser=Te(),l.eventsListeners={},l.eventsAnyListeners=[],l.modules=[...l.__modules__],s.modules&&Array.isArray(s.modules)&&l.modules.push(...s.modules);const c={};l.modules.forEach(f=>{f({params:s,swiper:l,extendParams:Kn(s,c),on:l.on.bind(l),once:l.once.bind(l),off:l.off.bind(l),emit:l.emit.bind(l)})});const d=B({},be,c);return l.params=B({},d,le,s),l.originalParams=B({},l.params),l.passedParams=B({},s),l.params&&l.params.on&&Object.keys(l.params.on).forEach(f=>{l.on(f,l.params.on[f])}),l.params&&l.params.onAny&&l.onAny(l.params.onAny),Object.assign(l,{enabled:l.params.enabled,el:n,classNames:[],slides:[],slidesGrid:[],snapGrid:[],slidesSizesGrid:[],isHorizontal(){return l.params.direction==="horizontal"},isVertical(){return l.params.direction==="vertical"},activeIndex:0,realIndex:0,isBeginning:!0,isEnd:!1,translate:0,previousTranslate:0,progress:0,velocity:0,animating:!1,cssOverflowAdjustment(){return Math.trunc(this.translate/2**23)*2**23},allowSlideNext:l.params.allowSlideNext,allowSlidePrev:l.params.allowSlidePrev,touchEventsData:{isTouched:void 0,isMoved:void 0,allowTouchCallbacks:void 0,touchStartTime:void 0,isScrolling:void 0,currentTranslate:void 0,startTranslate:void 0,allowThresholdMove:void 0,focusableElements:l.params.focusableElements,lastClickTime:0,clickTimeout:void 0,velocities:[],allowMomentumBounce:void 0,startMoving:void 0,pointerId:null,touchId:null},allowClick:!0,allowTouchMove:l.params.allowTouchMove,touches:{startX:0,startY:0,currentX:0,currentY:0,diff:0},imagesToLoad:[],imagesLoaded:0}),l.emit("_swiper"),l.params.init&&l.init(),l}getDirectionLabel(n){return this.isHorizontal()?n:{width:"height","margin-top":"margin-left","margin-bottom ":"margin-right","margin-left":"margin-top","margin-right":"margin-bottom","padding-left":"padding-top","padding-right":"padding-bottom",marginRight:"marginBottom"}[n]}getSlideIndex(n){const{slidesEl:s,params:t}=this,r=G(s,`.${t.slideClass}, swiper-slide`),a=Z(r[0]);return Z(n)-a}getSlideIndexByData(n){return this.getSlideIndex(this.slides.find(s=>s.getAttribute("data-swiper-slide-index")*1===n))}getSlideIndexWhenGrid(n){return this.grid&&this.params.grid&&this.params.grid.rows>1&&(this.params.grid.fill==="column"?n=Math.floor(n/this.params.grid.rows):this.params.grid.fill==="row"&&(n=n%Math.ceil(this.slides.length/this.params.grid.rows))),n}recalcSlides(){const n=this,{slidesEl:s,params:t}=n;n.slides=G(s,`.${t.slideClass}, swiper-slide`)}enable(){const n=this;n.enabled||(n.enabled=!0,n.params.grabCursor&&n.setGrabCursor(),n.emit("enable"))}disable(){const n=this;n.enabled&&(n.enabled=!1,n.params.grabCursor&&n.unsetGrabCursor(),n.emit("disable"))}setProgress(n,s){const t=this;n=Math.min(Math.max(n,0),1);const r=t.minTranslate(),o=(t.maxTranslate()-r)*n+r;t.translateTo(o,typeof s>"u"?0:s),t.updateActiveIndex(),t.updateSlidesClasses()}emitContainerClasses(){const n=this;if(!n.params._emitClasses||!n.el)return;const s=n.el.className.split(" ").filter(t=>t.indexOf("swiper")===0||t.indexOf(n.params.containerModifierClass)===0);n.emit("_containerClasses",s.join(" "))}getSlideClasses(n){const s=this;return s.destroyed?"":n.className.split(" ").filter(t=>t.indexOf("swiper-slide")===0||t.indexOf(s.params.slideClass)===0).join(" ")}emitSlidesClasses(){const n=this;if(!n.params._emitClasses||!n.el)return;const s=[];n.slides.forEach(t=>{const r=n.getSlideClasses(t);s.push({slideEl:t,classNames:r}),n.emit("_slideClass",t,r)}),n.emit("_slideClasses",s)}slidesPerViewDynamic(n,s){n===void 0&&(n="current"),s===void 0&&(s=!1);const t=this,{params:r,slides:a,slidesGrid:o,slidesSizesGrid:l,size:c,activeIndex:d}=t;let f=1;if(typeof r.slidesPerView=="number")return r.slidesPerView;if(r.centeredSlides){let m=a[d]?Math.ceil(a[d].swiperSlideSize):0,b;for(let g=d+1;g<a.length;g+=1)a[g]&&!b&&(m+=Math.ceil(a[g].swiperSlideSize),f+=1,m>c&&(b=!0));for(let g=d-1;g>=0;g-=1)a[g]&&!b&&(m+=a[g].swiperSlideSize,f+=1,m>c&&(b=!0))}else if(n==="current")for(let m=d+1;m<a.length;m+=1)(s?o[m]+l[m]-o[d]<c:o[m]-o[d]<c)&&(f+=1);else for(let m=d-1;m>=0;m-=1)o[d]-o[m]<c&&(f+=1);return f}update(){const n=this;if(!n||n.destroyed)return;const{snapGrid:s,params:t}=n;t.breakpoints&&n.setBreakpoint(),[...n.el.querySelectorAll('[loading="lazy"]')].forEach(o=>{o.complete&&J(n,o)}),n.updateSize(),n.updateSlides(),n.updateProgress(),n.updateSlidesClasses();function r(){const o=n.rtlTranslate?n.translate*-1:n.translate,l=Math.min(Math.max(o,n.maxTranslate()),n.minTranslate());n.setTranslate(l),n.updateActiveIndex(),n.updateSlidesClasses()}let a;if(t.freeMode&&t.freeMode.enabled&&!t.cssMode)r(),t.autoHeight&&n.updateAutoHeight();else{if((t.slidesPerView==="auto"||t.slidesPerView>1)&&n.isEnd&&!t.centeredSlides){const o=n.virtual&&t.virtual.enabled?n.virtual.slides:n.slides;a=n.slideTo(o.length-1,0,!1,!0)}else a=n.slideTo(n.activeIndex,0,!1,!0);a||r()}t.watchOverflow&&s!==n.snapGrid&&n.checkOverflow(),n.emit("update")}changeDirection(n,s){s===void 0&&(s=!0);const t=this,r=t.params.direction;return n||(n=r==="horizontal"?"vertical":"horizontal"),n===r||n!=="horizontal"&&n!=="vertical"||(t.el.classList.remove(`${t.params.containerModifierClass}${r}`),t.el.classList.add(`${t.params.containerModifierClass}${n}`),t.emitContainerClasses(),t.params.direction=n,t.slides.forEach(a=>{n==="vertical"?a.style.width="":a.style.height=""}),t.emit("changeDirection"),s&&t.update()),t}changeLanguageDirection(n){const s=this;s.rtl&&n==="rtl"||!s.rtl&&n==="ltr"||(s.rtl=n==="rtl",s.rtlTranslate=s.params.direction==="horizontal"&&s.rtl,s.rtl?(s.el.classList.add(`${s.params.containerModifierClass}rtl`),s.el.dir="rtl"):(s.el.classList.remove(`${s.params.containerModifierClass}rtl`),s.el.dir="ltr"),s.update())}mount(n){const s=this;if(s.mounted)return!0;let t=n||s.params.el;if(typeof t=="string"&&(t=document.querySelector(t)),!t)return!1;t.swiper=s,t.parentNode&&t.parentNode.host&&t.parentNode.host.nodeName===s.params.swiperElementNodeName.toUpperCase()&&(s.isElement=!0);const r=()=>`.${(s.params.wrapperClass||"").trim().split(" ").join(".")}`;let o=t&&t.shadowRoot&&t.shadowRoot.querySelector?t.shadowRoot.querySelector(r()):G(t,r())[0];return!o&&s.params.createElements&&(o=Q("div",s.params.wrapperClass),t.append(o),G(t,`.${s.params.slideClass}`).forEach(l=>{o.append(l)})),Object.assign(s,{el:t,wrapperEl:o,slidesEl:s.isElement&&!t.parentNode.host.slideSlots?t.parentNode.host:o,hostEl:s.isElement?t.parentNode.host:t,mounted:!0,rtl:t.dir.toLowerCase()==="rtl"||V(t,"direction")==="rtl",rtlTranslate:s.params.direction==="horizontal"&&(t.dir.toLowerCase()==="rtl"||V(t,"direction")==="rtl"),wrongRTL:V(o,"display")==="-webkit-box"}),!0}init(n){const s=this;if(s.initialized||s.mount(n)===!1)return s;s.emit("beforeInit"),s.params.breakpoints&&s.setBreakpoint(),s.addClasses(),s.updateSize(),s.updateSlides(),s.params.watchOverflow&&s.checkOverflow(),s.params.grabCursor&&s.enabled&&s.setGrabCursor(),s.params.loop&&s.virtual&&s.params.virtual.enabled?s.slideTo(s.params.initialSlide+s.virtual.slidesBefore,0,s.params.runCallbacksOnInit,!1,!0):s.slideTo(s.params.initialSlide,0,s.params.runCallbacksOnInit,!1,!0),s.params.loop&&s.loopCreate(void 0,!0),s.attachEvents();const r=[...s.el.querySelectorAll('[loading="lazy"]')];return s.isElement&&r.push(...s.hostEl.querySelectorAll('[loading="lazy"]')),r.forEach(a=>{a.complete?J(s,a):a.addEventListener("load",o=>{J(s,o.target)})}),de(s),s.initialized=!0,de(s),s.emit("init"),s.emit("afterInit"),s}destroy(n,s){n===void 0&&(n=!0),s===void 0&&(s=!0);const t=this,{params:r,el:a,wrapperEl:o,slides:l}=t;return typeof t.params>"u"||t.destroyed||(t.emit("beforeDestroy"),t.initialized=!1,t.detachEvents(),r.loop&&t.loopDestroy(),s&&(t.removeClasses(),a&&typeof a!="string"&&a.removeAttribute("style"),o&&o.removeAttribute("style"),l&&l.length&&l.forEach(c=>{c.classList.remove(r.slideVisibleClass,r.slideFullyVisibleClass,r.slideActiveClass,r.slideNextClass,r.slidePrevClass),c.removeAttribute("style"),c.removeAttribute("data-swiper-slide-index")})),t.emit("destroy"),Object.keys(t.eventsListeners).forEach(c=>{t.off(c)}),n!==!1&&(t.el&&typeof t.el!="string"&&(t.el.swiper=null),Ae(t)),t.destroyed=!0),null}static extendDefaults(n){B(le,n)}static get extendedDefaults(){return le}static get defaults(){return be}static installModule(n){F.prototype.__modules__||(F.prototype.__modules__=[]);const s=F.prototype.__modules__;typeof n=="function"&&s.indexOf(n)<0&&s.push(n)}static use(n){return Array.isArray(n)?(n.forEach(s=>F.installModule(s)),F):(F.installModule(n),F)}}Object.keys(re).forEach(i=>{Object.keys(re[i]).forEach(n=>{F.prototype[n]=re[i][n]})});F.use([Re,We]);function ze(i,n,s,t){return i.params.createElements&&Object.keys(t).forEach(r=>{if(!s[r]&&s.auto===!0){let a=G(i.el,`.${t[r]}`)[0];a||(a=Q("div",t[r]),a.className=t[r],i.el.append(a)),s[r]=a,n[r]=a}}),s}function Qn(i){let{swiper:n,extendParams:s,on:t,emit:r}=i;s({navigation:{nextEl:null,prevEl:null,hideOnClick:!1,disabledClass:"swiper-button-disabled",hiddenClass:"swiper-button-hidden",lockClass:"swiper-button-lock",navigationDisabledClass:"swiper-navigation-disabled"}}),n.navigation={nextEl:null,prevEl:null};function a(u){let x;return u&&typeof u=="string"&&n.isElement&&(x=n.el.querySelector(u)||n.hostEl.querySelector(u),x)?x:(u&&(typeof u=="string"&&(x=[...document.querySelectorAll(u)]),n.params.uniqueNavElements&&typeof u=="string"&&x&&x.length>1&&n.el.querySelectorAll(u).length===1?x=n.el.querySelector(u):x&&x.length===1&&(x=x[0])),u&&!x?u:x)}function o(u,x){const y=n.params.navigation;u=A(u),u.forEach(v=>{v&&(v.classList[x?"add":"remove"](...y.disabledClass.split(" ")),v.tagName==="BUTTON"&&(v.disabled=x),n.params.watchOverflow&&n.enabled&&v.classList[n.isLocked?"add":"remove"](y.lockClass))})}function l(){const{nextEl:u,prevEl:x}=n.navigation;if(n.params.loop){o(x,!1),o(u,!1);return}o(x,n.isBeginning&&!n.params.rewind),o(u,n.isEnd&&!n.params.rewind)}function c(u){u.preventDefault(),!(n.isBeginning&&!n.params.loop&&!n.params.rewind)&&(n.slidePrev(),r("navigationPrev"))}function d(u){u.preventDefault(),!(n.isEnd&&!n.params.loop&&!n.params.rewind)&&(n.slideNext(),r("navigationNext"))}function f(){const u=n.params.navigation;if(n.params.navigation=ze(n,n.originalParams.navigation,n.params.navigation,{nextEl:"swiper-button-next",prevEl:"swiper-button-prev"}),!(u.nextEl||u.prevEl))return;let x=a(u.nextEl),y=a(u.prevEl);Object.assign(n.navigation,{nextEl:x,prevEl:y}),x=A(x),y=A(y);const v=(p,h)=>{p&&p.addEventListener("click",h==="next"?d:c),!n.enabled&&p&&p.classList.add(...u.lockClass.split(" "))};x.forEach(p=>v(p,"next")),y.forEach(p=>v(p,"prev"))}function m(){let{nextEl:u,prevEl:x}=n.navigation;u=A(u),x=A(x);const y=(v,p)=>{v.removeEventListener("click",p==="next"?d:c),v.classList.remove(...n.params.navigation.disabledClass.split(" "))};u.forEach(v=>y(v,"next")),x.forEach(v=>y(v,"prev"))}t("init",()=>{n.params.navigation.enabled===!1?g():(f(),l())}),t("toEdge fromEdge lock unlock",()=>{l()}),t("destroy",()=>{m()}),t("enable disable",()=>{let{nextEl:u,prevEl:x}=n.navigation;if(u=A(u),x=A(x),n.enabled){l();return}[...u,...x].filter(y=>!!y).forEach(y=>y.classList.add(n.params.navigation.lockClass))}),t("click",(u,x)=>{let{nextEl:y,prevEl:v}=n.navigation;y=A(y),v=A(v);const p=x.target;let h=v.includes(p)||y.includes(p);if(n.isElement&&!h){const w=x.path||x.composedPath&&x.composedPath();w&&(h=w.find(j=>y.includes(j)||v.includes(j)))}if(n.params.navigation.hideOnClick&&!h){if(n.pagination&&n.params.pagination&&n.params.pagination.clickable&&(n.pagination.el===p||n.pagination.el.contains(p)))return;let w;y.length?w=y[0].classList.contains(n.params.navigation.hiddenClass):v.length&&(w=v[0].classList.contains(n.params.navigation.hiddenClass)),r(w===!0?"navigationShow":"navigationHide"),[...y,...v].filter(j=>!!j).forEach(j=>j.classList.toggle(n.params.navigation.hiddenClass))}});const b=()=>{n.el.classList.remove(...n.params.navigation.navigationDisabledClass.split(" ")),f(),l()},g=()=>{n.el.classList.add(...n.params.navigation.navigationDisabledClass.split(" ")),m()};Object.assign(n.navigation,{enable:b,disable:g,update:l,init:f,destroy:m})}function W(i){return i===void 0&&(i=""),`.${i.trim().replace(/([\.:!+\/()[\]])/g,"\\$1").replace(/ /g,".")}`}function Zn(i){let{swiper:n,extendParams:s,on:t,emit:r}=i;const a="swiper-pagination";s({pagination:{el:null,bulletElement:"span",clickable:!1,hideOnClick:!1,renderBullet:null,renderProgressbar:null,renderFraction:null,renderCustom:null,progressbarOpposite:!1,type:"bullets",dynamicBullets:!1,dynamicMainBullets:1,formatFractionCurrent:p=>p,formatFractionTotal:p=>p,bulletClass:`${a}-bullet`,bulletActiveClass:`${a}-bullet-active`,modifierClass:`${a}-`,currentClass:`${a}-current`,totalClass:`${a}-total`,hiddenClass:`${a}-hidden`,progressbarFillClass:`${a}-progressbar-fill`,progressbarOppositeClass:`${a}-progressbar-opposite`,clickableClass:`${a}-clickable`,lockClass:`${a}-lock`,horizontalClass:`${a}-horizontal`,verticalClass:`${a}-vertical`,paginationDisabledClass:`${a}-disabled`}}),n.pagination={el:null,bullets:[]};let o,l=0;function c(){return!n.params.pagination.el||!n.pagination.el||Array.isArray(n.pagination.el)&&n.pagination.el.length===0}function d(p,h){const{bulletActiveClass:w}=n.params.pagination;p&&(p=p[`${h==="prev"?"previous":"next"}ElementSibling`],p&&(p.classList.add(`${w}-${h}`),p=p[`${h==="prev"?"previous":"next"}ElementSibling`],p&&p.classList.add(`${w}-${h}-${h}`)))}function f(p,h,w){if(p=p%w,h=h%w,h===p+1)return"next";if(h===p-1)return"previous"}function m(p){const h=p.target.closest(W(n.params.pagination.bulletClass));if(!h)return;p.preventDefault();const w=Z(h)*n.params.slidesPerGroup;if(n.params.loop){if(n.realIndex===w)return;const j=f(n.realIndex,w,n.slides.length);j==="next"?n.slideNext():j==="previous"?n.slidePrev():n.slideToLoop(w)}else n.slideTo(w)}function b(){const p=n.rtl,h=n.params.pagination;if(c())return;let w=n.pagination.el;w=A(w);let j,T;const _=n.virtual&&n.params.virtual.enabled?n.virtual.slides.length:n.slides.length,z=n.params.loop?Math.ceil(_/n.params.slidesPerGroup):n.snapGrid.length;if(n.params.loop?(T=n.previousRealIndex||0,j=n.params.slidesPerGroup>1?Math.floor(n.realIndex/n.params.slidesPerGroup):n.realIndex):typeof n.snapIndex<"u"?(j=n.snapIndex,T=n.previousSnapIndex):(T=n.previousIndex||0,j=n.activeIndex||0),h.type==="bullets"&&n.pagination.bullets&&n.pagination.bullets.length>0){const E=n.pagination.bullets;let N,S,C;if(h.dynamicBullets&&(o=oe(E[0],n.isHorizontal()?"width":"height"),w.forEach(P=>{P.style[n.isHorizontal()?"width":"height"]=`${o*(h.dynamicMainBullets+4)}px`}),h.dynamicMainBullets>1&&T!==void 0&&(l+=j-(T||0),l>h.dynamicMainBullets-1?l=h.dynamicMainBullets-1:l<0&&(l=0)),N=Math.max(j-l,0),S=N+(Math.min(E.length,h.dynamicMainBullets)-1),C=(S+N)/2),E.forEach(P=>{const M=[...["","-next","-next-next","-prev","-prev-prev","-main"].map(I=>`${h.bulletActiveClass}${I}`)].map(I=>typeof I=="string"&&I.includes(" ")?I.split(" "):I).flat();P.classList.remove(...M)}),w.length>1)E.forEach(P=>{const M=Z(P);M===j?P.classList.add(...h.bulletActiveClass.split(" ")):n.isElement&&P.setAttribute("part","bullet"),h.dynamicBullets&&(M>=N&&M<=S&&P.classList.add(...`${h.bulletActiveClass}-main`.split(" ")),M===N&&d(P,"prev"),M===S&&d(P,"next"))});else{const P=E[j];if(P&&P.classList.add(...h.bulletActiveClass.split(" ")),n.isElement&&E.forEach((M,I)=>{M.setAttribute("part",I===j?"bullet-active":"bullet")}),h.dynamicBullets){const M=E[N],I=E[S];for(let k=N;k<=S;k+=1)E[k]&&E[k].classList.add(...`${h.bulletActiveClass}-main`.split(" "));d(M,"prev"),d(I,"next")}}if(h.dynamicBullets){const P=Math.min(E.length,h.dynamicMainBullets+4),M=(o*P-o)/2-C*o,I=p?"right":"left";E.forEach(k=>{k.style[n.isHorizontal()?I:"top"]=`${M}px`})}}w.forEach((E,N)=>{if(h.type==="fraction"&&(E.querySelectorAll(W(h.currentClass)).forEach(S=>{S.textContent=h.formatFractionCurrent(j+1)}),E.querySelectorAll(W(h.totalClass)).forEach(S=>{S.textContent=h.formatFractionTotal(z)})),h.type==="progressbar"){let S;h.progressbarOpposite?S=n.isHorizontal()?"vertical":"horizontal":S=n.isHorizontal()?"horizontal":"vertical";const C=(j+1)/z;let P=1,M=1;S==="horizontal"?P=C:M=C,E.querySelectorAll(W(h.progressbarFillClass)).forEach(I=>{I.style.transform=`translate3d(0,0,0) scaleX(${P}) scaleY(${M})`,I.style.transitionDuration=`${n.params.speed}ms`})}h.type==="custom"&&h.renderCustom?(he(E,h.renderCustom(n,j+1,z)),N===0&&r("paginationRender",E)):(N===0&&r("paginationRender",E),r("paginationUpdate",E)),n.params.watchOverflow&&n.enabled&&E.classList[n.isLocked?"add":"remove"](h.lockClass)})}function g(){const p=n.params.pagination;if(c())return;const h=n.virtual&&n.params.virtual.enabled?n.virtual.slides.length:n.grid&&n.params.grid.rows>1?n.slides.length/Math.ceil(n.params.grid.rows):n.slides.length;let w=n.pagination.el;w=A(w);let j="";if(p.type==="bullets"){let T=n.params.loop?Math.ceil(h/n.params.slidesPerGroup):n.snapGrid.length;n.params.freeMode&&n.params.freeMode.enabled&&T>h&&(T=h);for(let _=0;_<T;_+=1)p.renderBullet?j+=p.renderBullet.call(n,_,p.bulletClass):j+=`<${p.bulletElement} ${n.isElement?'part="bullet"':""} class="${p.bulletClass}"></${p.bulletElement}>`}p.type==="fraction"&&(p.renderFraction?j=p.renderFraction.call(n,p.currentClass,p.totalClass):j=`<span class="${p.currentClass}"></span> / <span class="${p.totalClass}"></span>`),p.type==="progressbar"&&(p.renderProgressbar?j=p.renderProgressbar.call(n,p.progressbarFillClass):j=`<span class="${p.progressbarFillClass}"></span>`),n.pagination.bullets=[],w.forEach(T=>{p.type!=="custom"&&he(T,j||""),p.type==="bullets"&&n.pagination.bullets.push(...T.querySelectorAll(W(p.bulletClass)))}),p.type!=="custom"&&r("paginationRender",w[0])}function u(){n.params.pagination=ze(n,n.originalParams.pagination,n.params.pagination,{el:"swiper-pagination"});const p=n.params.pagination;if(!p.el)return;let h;typeof p.el=="string"&&n.isElement&&(h=n.el.querySelector(p.el)),!h&&typeof p.el=="string"&&(h=[...document.querySelectorAll(p.el)]),h||(h=p.el),!(!h||h.length===0)&&(n.params.uniqueNavElements&&typeof p.el=="string"&&Array.isArray(h)&&h.length>1&&(h=[...n.el.querySelectorAll(p.el)],h.length>1&&(h=h.find(w=>ye(w,".swiper")[0]===n.el))),Array.isArray(h)&&h.length===1&&(h=h[0]),Object.assign(n.pagination,{el:h}),h=A(h),h.forEach(w=>{p.type==="bullets"&&p.clickable&&w.classList.add(...(p.clickableClass||"").split(" ")),w.classList.add(p.modifierClass+p.type),w.classList.add(n.isHorizontal()?p.horizontalClass:p.verticalClass),p.type==="bullets"&&p.dynamicBullets&&(w.classList.add(`${p.modifierClass}${p.type}-dynamic`),l=0,p.dynamicMainBullets<1&&(p.dynamicMainBullets=1)),p.type==="progressbar"&&p.progressbarOpposite&&w.classList.add(p.progressbarOppositeClass),p.clickable&&w.addEventListener("click",m),n.enabled||w.classList.add(p.lockClass)}))}function x(){const p=n.params.pagination;if(c())return;let h=n.pagination.el;h&&(h=A(h),h.forEach(w=>{w.classList.remove(p.hiddenClass),w.classList.remove(p.modifierClass+p.type),w.classList.remove(n.isHorizontal()?p.horizontalClass:p.verticalClass),p.clickable&&(w.classList.remove(...(p.clickableClass||"").split(" ")),w.removeEventListener("click",m))})),n.pagination.bullets&&n.pagination.bullets.forEach(w=>w.classList.remove(...p.bulletActiveClass.split(" ")))}t("changeDirection",()=>{if(!n.pagination||!n.pagination.el)return;const p=n.params.pagination;let{el:h}=n.pagination;h=A(h),h.forEach(w=>{w.classList.remove(p.horizontalClass,p.verticalClass),w.classList.add(n.isHorizontal()?p.horizontalClass:p.verticalClass)})}),t("init",()=>{n.params.pagination.enabled===!1?v():(u(),g(),b())}),t("activeIndexChange",()=>{typeof n.snapIndex>"u"&&b()}),t("snapIndexChange",()=>{b()}),t("snapGridLengthChange",()=>{g(),b()}),t("destroy",()=>{x()}),t("enable disable",()=>{let{el:p}=n.pagination;p&&(p=A(p),p.forEach(h=>h.classList[n.enabled?"remove":"add"](n.params.pagination.lockClass)))}),t("lock unlock",()=>{b()}),t("click",(p,h)=>{const w=h.target,j=A(n.pagination.el);if(n.params.pagination.el&&n.params.pagination.hideOnClick&&j&&j.length>0&&!w.classList.contains(n.params.pagination.bulletClass)){if(n.navigation&&(n.navigation.nextEl&&w===n.navigation.nextEl||n.navigation.prevEl&&w===n.navigation.prevEl))return;const T=j[0].classList.contains(n.params.pagination.hiddenClass);r(T===!0?"paginationShow":"paginationHide"),j.forEach(_=>_.classList.toggle(n.params.pagination.hiddenClass))}});const y=()=>{n.el.classList.remove(n.params.pagination.paginationDisabledClass);let{el:p}=n.pagination;p&&(p=A(p),p.forEach(h=>h.classList.remove(n.params.pagination.paginationDisabledClass))),u(),g(),b()},v=()=>{n.el.classList.add(n.params.pagination.paginationDisabledClass);let{el:p}=n.pagination;p&&(p=A(p),p.forEach(h=>h.classList.add(n.params.pagination.paginationDisabledClass))),x()};Object.assign(n.pagination,{enable:y,disable:v,render:g,update:b,init:u,destroy:x})}const es=`* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

h1,
h2,
h3,
h4,
h5,
h6,
p,
figure,
span,
a {
    margin: 0;
    padding: 0;
}

html {
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
}

body {
    background: #f9f9f9;
    font-family:
        -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial,
        sans-serif;
}

img,
picture,
video,
canvas,
svg {
    display: block;
    max-width: 100%;
}

a {
    text-decoration: none;
    color: inherit;
}

ul,
ol {
    list-style: none;
}

button,
input,
textarea,
select {
    font: inherit;
    border: none;
    outline: none;
    background: none;
}

.light_header {
    width: 100%;
    background: #0074a3;
    padding: 14px 0;
}

.light_header img {
    display: block;
    max-width: 100%;
    height: auto;
}

.light_header .light_nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.light_header .light_logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 140px;
    height: 50px;
    background: #fff;
    border-radius: 40px;
}

.light_header .light_logo img {
    width: 80%;
    height: auto;
    display: block;
    aspect-ratio: 224 / 63;
}

.light_header .light_nav_links {
    display: flex;
    gap: 18px;
    align-items: center;
}

.light_header .light_nav_links a {
    font-size: 16px;
    line-height: 22px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: #fff;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 30px;
    background: rgba(0, 90, 130, 0.4);
    border: 1px solid rgba(0, 90, 130, 0.4);
    transition: 0.3s ease;
    text-decoration: none;
}

.light_header .light_nav_links a:hover {
    border-color: #fff;
}

.light_header .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    color: #fff;
    background: #fff;
}

.light_header .light_nav_links svg {
    width: 6px;
    height: 6px;
    fill: currentColor;
}

.light_header .light_toggle {
    width: 35px;
    height: 35px;
    border-radius: 5px;
    border: 1px solid #fff;
    display: none;
    background: none;
    cursor: pointer;
    color: #fff;
}

.light_header .light_toggle svg {
    width: 22px;
    height: 22px;
    stroke: currentColor;
}

.light_header .light_sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 260px;
    height: 100vh;
    background: #fff;
    padding: 20px 10px;
    box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    z-index: 2000;
}

.light_header .light_sidebar.active {
    transform: translateX(0);
}

.light_header .light_sidebar_top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    border-bottom: 1px solid #666;
    padding-bottom: 20px;
}

.light_header .light_sidebar_top img {
    height: 40px;
    width: 130px;
    object-fit: contain;
}

.light_header .light_sidebar_top button {
    width: 35px;
    height: 35px;
    border: 2px solid rgba(0, 90, 130, 0.4);
    border-radius: 5px;
    color: #272343;
    background: none;
    cursor: pointer;
}

.light_header .light_sidebar_top button:hover {
    background: #0074a3;
    color: #fff;
}

.light_header .light_sidebar_links {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.light_header .light_sidebar_links a {
    font-size: 12px;
    line-height: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
    color: #fff;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 30px;
    background: rgba(0, 90, 130, 0.4);
    border: 1px solid rgba(0, 90, 130, 0.4);
    transition: 0.3s ease;
    text-decoration: none;
}

.light_header .light_overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    opacity: 0;
    visibility: hidden;
    transition: 0.3s ease;
    z-index: 1500;
}

.light_header .light_overlay.active {
    opacity: 1;
    visibility: visible;
}

@media screen and (max-width: 1199px) {
    .light_header .light_nav_links a {
        font-size: 14px;
        line-height: 20px;
        padding: 8px 12px;
    }
}

@media screen and (max-width: 991px) {
    .container {
        max-width: 959px;
    }

    .light_header {
        padding: 10px 0px;
    }

    .light_header .light_logo {
        width: 100px;
        height: 40px;
    }

    .light_header .light_nav_links a {
        font-size: 12px;
        line-height: 18px;
        padding: 6px 10px;
    }

    .light_header .light_nav_links {
        display: flex;
        gap: 10px;
    }
}

@media screen and (max-width: 767px) {
    .light_header .light_nav_links {
        display: none;
    }

    .light_header .light_toggle {
        display: block;
    }
}

.hero {
    padding: 70px 0px;
    overflow: hidden;
    position: relative;
    z-index: 1;
}

.hero .blurry {
    position: relative;
}

.hero .blurry {
    content: "";
    position: absolute;
    right: -150px;
    width: 400px;
    height: 400px;
    background: radial-gradient(
        50% 50% at 50% 50%,
        rgba(0, 169, 218, 0.33) 0%,
        rgba(0, 169, 218, 0) 100%
    );
    filter: blur(40px);
    pointer-events: none;
    z-index: 1;
}

.hero .blur1 {
    top: -150px;
    left: -12%;
    z-index: -1;
}

.hero .blur2 {
    position: absolute;
    top: 0%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: -1;
}

.hero .blur3 {
    top: unset;
    right: 0%;
    bottom: 0%;
    z-index: -1;
    display: none;
}

.hero .blur3.active {
    display: block;
}

.hero .saas {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.hero h1 {
    width: 64%;
    font-size: 40px;
    line-height: 46px;
    color: #272343;
    font-weight: 700;
}

.hero .saas p {
    width: 64%;
    font-size: 16px;
    line-height: 22px;
    color: #333333;
    font-weight: 400;
}

.hero .pill {
    font-size: 16px;
    line-height: 22px;
    font-weight: 600;
    border: 2px solid #00a9da26;
    padding: 10px;
    border-radius: 20px;
    color: #666;
}

.hero .kicker {
    background: #fff;
    padding: 15px 5px;
    border-radius: 50px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.hero .fa-circle {
    position: relative;
    top: -2px;
    font-size: 6px;
    width: 8px;
}

.hero .instant {
    color: #333;
    font-size: 16px;
    line-height: 22px;
    font-weight: 500;
}

.hero .feature_list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.hero .feature_list li {
    position: relative;
    padding-left: 15px;
}

.hero .feature_list li i {
    width: 8px;
    height: 8px;
    color: #a34f02;
}

.hero .ctaRow {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;
}

.hero .ctaRow .btn1,
.hero .ctaRow .btn2 {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 12px 24px;
    border-radius: 50px;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: all 0.3s ease;
    border: none;
}

.hero .ctaRow .btn1 {
    background: #0074a3;
    color: #fff;
}

.hero .ctaRow .btn1:hover {
    background: #333;
}

.hero .ctaRow .btn2 {
    background: transparent;
    border: 2px solid #111;
    color: #111;
}

.hero .ctaRow .btn2:hover {
    background: #111;
    color: #fff;
}

.hero .parentbox {
    position: relative;
}

.hero #chatToggle {
    position: absolute;
    bottom: 28px;
    right: 28px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: #0074a3;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(0, 116, 163, 0.45);
    display: flex;
    align-items: center;
    justify-content: center;
    transition:
        transform 0.2s,
        box-shadow 0.2s;
    z-index: 9999;
    display: none;
}

.hero #chatToggle i {
    color: #fff;
    font-size: 22px;
    transition: opacity 0.2s;
}

.hero #chatToggle .ico-close {
    display: none;
}

/* Notification dot */
.hero #chatToggle .notif {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #ff4757;
    border: 2px solid #fff;
    font-size: 8px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
}

/* ── Chat Window ── */
.hero #chatBox {
    width: 370px;
    max-height: 480px;
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 16px 60px rgba(0, 0, 0, 0.18);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    transform: translateY(20px) scale(0.96);
    opacity: 0;
    pointer-events: none;
    transition:
        transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
        opacity 0.2s ease;
    z-index: 9998;
}

.hero #chatBox.open {
    transform: translateY(0) scale(1);
    opacity: 1;
    pointer-events: all;
}

/* Header */
.hero .chat-header {
    background: #0074a3;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 12px;
}

.hero .chat-header .avatar {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
}

.hero .chat-header .avatar img {
    width: 28px;
    height: 28px;
    object-fit: contain;
}

.hero .chat-header .info {
    display: flex;
    flex-direction: column;
}

.hero .chat-header .info .support {
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    line-height: 1.2;
}

.hero .chat-header .info span {
    color: #fff;
    font-size: 12px;
}

.hero .chat-header .status-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #2bff88;
    display: inline-block;
    margin-right: 5px;
    box-shadow: 0 0 0 3px rgba(43, 255, 136, 0.25);
    animation: pulse 2s infinite;
}

@keyframes pulse {
    0%,
    100% {
        box-shadow: 0 0 0 3px rgba(43, 255, 136, 0.25);
    }

    50% {
        box-shadow: 0 0 0 6px rgba(43, 255, 136, 0.08);
    }
}

.chat-header .mode-pills {
    display: flex;
    gap: 6px;
    margin-left: auto;
}

.hero .mode-pill {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    background: rgba(0, 90, 130, 0.4);
    color: #fff;
    cursor: pointer;
    transition: background 0.2s;
    border: none;
}

.hero .mode-pill.active {
    background: rgba(255, 255, 255, 0.9);
    color: #0074a3;
}

/* Messages */
.hero .chat-msgs {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    scroll-behavior: smooth;
}

.hero .chat-msgs::-webkit-scrollbar {
    width: 4px;
}

.hero .chat-msgs::-webkit-scrollbar-track {
    background: transparent;
}

.hero .chat-msgs::-webkit-scrollbar-thumb {
    background: #d0dce8;
    border-radius: 4px;
}

/* Message bubbles */
.hero .msg-row {
    display: flex;
    gap: 8px;
    max-width: 90%;
}

.hero .msg-row.user {
    align-self: flex-end;
    flex-direction: row-reverse;
}

.hero .msg-row.bot {
    align-self: flex-start;
}

.hero .msg-avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    flex-shrink: 0;
    background: #e8f4fb;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: #0074a3;
    font-weight: 700;
    align-self: flex-end;
}

.hero .msg-row.user .msg-avatar {
    background: #0074a3;
    color: #fff;
}

.hero .bubble {
    padding: 10px 14px;
    border-radius: 16px;
    font-size: 13.5px;
    line-height: 1.5;
    max-width: 260px;
    word-break: break-word;
}

.hero .msg-row.bot .bubble {
    background: #f0f6fb;
    color: #1a2a38;
    border-bottom-left-radius: 4px;
}

.hero .msg-row.user .bubble {
    background: #0074a3;
    color: #fff;
    border-bottom-right-radius: 4px;
}

.hero .msg-time {
    font-size: 10px;
    color: #666;
    margin-top: 4px;
    text-align: right;
}

.hero .msg-row.bot .msg-time {
    text-align: left;
}

/* System message */
.hero .sys-msg {
    text-align: center;
    font-size: 11.5px;
    color: #666;
    background: #f5f8fa;
    padding: 6px 14px;
    border-radius: 20px;
    align-self: center;
}

/* Typing */
.hero .typing-bubble {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 12px 16px;
}

.hero .typing-bubble span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #0074a3;
    opacity: 0.4;
    animation: blink 1.2s infinite;
}

.hero .typing-bubble span:nth-child(2) {
    animation-delay: 0.2s;
}

.hero .typing-bubble span:nth-child(3) {
    animation-delay: 0.4s;
}

@keyframes blink {
    0%,
    80%,
    100% {
        opacity: 0.15;
    }

    40% {
        opacity: 0.85;
    }
}

/* Quick replies */
.hero .quick-replies {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 0 16px 10px;
}

.hero .quick-btn {
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    background: #fff;
    color: #0074a3;
    border: 1.5px solid #0074a3;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
}

.hero .quick-btn:hover {
    background: #0074a3;
    color: #fff;
}

/* Input area */
.hero .chat-input {
    padding: 12px 14px;
    border-top: 1px solid #edf2f7;
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fff;
}

.hero .chat-input input {
    flex: 1;
    padding: 9px 14px;
    border-radius: 24px;
    font-size: 13.5px;
    background: #f0f4f8;
    border: 1.5px solid transparent;
    transition: border 0.2s;
    font-family: inherit;
}

.hero .chat-input input:focus {
    border-color: #0074a3;
    background: #fff;
    outline: none;
}

.hero .chat-input button {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #0074a3;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition:
        transform 0.15s,
        background 0.15s;
}

.hero .chat-input button:hover {
    transform: scale(1.07);
    background: #005f88;
}

.hero .chat-input button i {
    color: #fff;
    font-size: 14px;
}

/* Footer note */
.hero .chat-footer {
    text-align: center;
    font-size: 10.5px;
    color: #666;
    padding: 6px 0 10px;
}

.hero .chat-footer span {
    color: #272343;
}

@media screen and (max-width: 1400px) {
    .hero #chatBox {
        width: 360px;
    }

    .hero #chatToggle {
        width: 45px;
        height: 45px;
    }
}

@media screen and (max-width: 1199px) {
    .hero h1 {
        width: 100%;
    }

    .hero .saas p {
        width: 100%;
    }

    .hero #chatToggle {
        right: 102%;
    }

    .hero .instant {
        font-size: 14px;
        line-height: 20px;
    }

    .hero .pill {
        font-size: 12px;
        line-height: 18px;
    }

    .hero .kicker {
        padding: 6px 5px;
    }
}

@media screen and (max-width: 991px) {
    .hero {
        padding: 50px 0px;
    }

    .hero .row {
        row-gap: 20px;
    }

    .hero .saas {
        align-items: center;
        justify-content: center;
        gap: 12px;
    }

    .hero .saas p,
    .hero h1 {
        text-align: center;
    }

    .hero .parentbox {
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .hero #chatToggle {
        right: 20%;
    }

    .hero .blur1 {
        display: none;
    }
}

@media screen and (max-width: 767px) {
    .hero {
        padding: 30px 0px;
    }

    .hero .kicker {
        flex-direction: column;
    }

    .hero #chatToggle {
        right: 0%;
    }

    .hero .kicker {
        background: transparent;
    }

    .hero .blurry {
        width: 100%;
        height: 200px;
    }

    .hero .blur2 {
        left: 0%;
    }

    .hero h1 {
        font-size: 30px;
        line-height: 36px;
    }

    .hero #chatBox {
        width: 100%;
        max-width: 360px;
    }
}

@media screen and (max-width: 767px) {
    .explanatory,
    .how_it_works,
    .pricing,
    .portals,
    .testimonials,
    .faqs,
    .cta_section,
    .footer {
        display: none;
    }
}

@media screen and (max-width: 480px) {
    .hero .parentbox {
        justify-content: start;
    }

    .hero .chat-header .avatar {
        width: 30px;
        height: 30px;
        font-size: 12px;
    }

    .hero .chat-header .info .support {
        font-size: 10px;
        line-height: 16px;
    }

    .hero .chat-header .info span {
        font-size: 10px;
        display: flex;
        align-items: center;
    }

    .hero .chat-header .info {
        display: flex;
        flex-direction: column;
    }

    .hero .chat-header .status-dot {
        width: 4px;
        height: 4px;
    }

    .hero .sys-msg {
        text-align: center;
        font-size: 8px;
    }

    .hero .bubble {
        padding: 8px 10px;
        border-radius: 16px;
        font-size: 10px;
        line-height: 16px;
    }

    .hero .quick-btn {
        padding: 4px 8px;
        border-radius: 20px;
        font-size: 10px;
    }

    .hero .msg-avatar {
        width: 20px;
        height: 20px;
    }

    .hero .chat-input input {
        font-size: 10px;
    }

    .hero #chatToggle {
        width: 35px;
        height: 35px;
        font-size: 10px;
        bottom: 0px;
    }

    .hero .ctaRow .btn1,
    .hero .ctaRow .btn2 {
        padding: 8px 15px;
        font-size: 12px;
        line-height: 18px;
    }

    .hero .feature_list li,
    .hero .saas p {
        font-size: 14px;
        line-height: 20px;
    }

    .hero .instant {
        display: none;
    }
}

.explanatory {
    padding: 50px 0px;
}

.explanatory .row {
    row-gap: 20px;
}

.explanatory .content {
    width: 60%;
    margin: auto;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 15px;
    padding-bottom: 30px;
}

.explanatory .ai_box {
    height: 100%;
    background: #ffffff;
    padding: 30px 50px;
    border-radius: 10px;
    box-shadow: 0px 23.33px 46.67px -15.56px #0a0d121f;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 10px;
    border: 3px solid #fff;
    transition: all 0.3s ease-in;
}

.explanatory .ai_box:hover {
    border-color: #00a9da26;
    cursor: pointer;
}

.explanatory .ai_box:hover .icon {
    background: #00a9da26;
    color: #272343;
}

.explanatory .icon {
    width: 45px;
    height: 45px;
    font-size: 16px;
    border-radius: 50%;
    color: #fff;
    background: #0074a3;
    border: 5px solid #00a9da26;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease-in;
}

.explanatory h2 {
    font-size: 40px;
    line-height: 46px;
    font-weight: 700;
    color: #272343;
}

.explanatory p {
    font-size: 16px;
    line-height: 22px;
    font-weight: 400;
    color: #666666;
}

.explanatory .title {
    font-size: 20px;
    line-height: 26px;
    font-weight: 700;
    color: #272343;
}

@media screen and (max-width: 991px) {
    .explanatory .content {
        width: 100%;
    }

    .explanatory .ai_box {
        padding: 20px 20px;
    }
}

@media screen and (max-width: 767px) {
    .explanatory {
        padding: 30px 0px;
    }

    .explanatory h2 {
        font-size: 30px;
        line-height: 36px;
    }

    .explanatory p {
        font-size: 12px;
        line-height: 18px;
    }

    .explanatory .title {
        font-size: 16px;
        line-height: 22px;
    }
}

@media screen and (max-width: 480px) {
    .explanatory .ai_box {
        padding: 10px 10px;
        gap: 5px;
    }

    .explanatory .ai_box p {
        font-size: 10px;
        line-height: 16px;
    }

    .explanatory .icon {
        width: 40px;
        height: 40px;
        font-size: 14px;
    }
}

.how_it_works {
    padding: 50px 0;
}

.how_it_works .how-content {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.how_it_works .how-grid {
    width: 90%;
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: center;
}

.how_it_works .how-image img {
    width: 100%;
    border-radius: 25px;
    object-fit: cover;
}

.how_it_works .how-content h2 {
    font-size: 40px;
    line-height: 46px;
    font-weight: 700;
    color: #272343;
}

.how_it_works h3 {
    font-size: 24px;
    line-height: 30px;
    font-weight: 600;
    color: #272343;
}

.how_it_works p {
    font-size: 16px;
    line-height: 22px;
    color: #666;
}

.how_it_works .step-box {
    display: flex;
    gap: 20px;
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 15px;
    background: #fff;
    transition: 0.3s ease;
}

.how_it_works .step-box:hover {
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.06);
}

.how_it_works .step-num {
    min-width: 45px;
    height: 45px;
    background: #ff8c1a;
    color: #fff;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
}

.how_it_works .swiper-button-next::after,
.how_it_works .swiper-button-prev::after {
    display: none;
}

.how_it_works .swiper-button-next,
.how_it_works .swiper-button-prev {
    width: 35px;
    height: 35px;
    background: #e2e2e2;
    border-radius: 50%;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #272343;
    transition: 0.3s ease;
}

.how_it_works .swiper-button-next:hover,
.how_it_works .swiper-button-prev:hover {
    background: #0074a3;
    color: #fff;
}

.how_it_works .swiper-pagination-bullet-active {
    background: #0074a3;
    width: 20px;
    background: #0074a3;
    height: 10px;
    border-radius: 5px;
}

.how_it_works .swiper-pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
}

.how_it_works .swiper-pagination-bullet::before {
    content: "";
    width: 10px;
    height: 10px;
    background: #ccc;
    border-radius: 50%;
    transition: 0.3s ease;
}

.how_it_works .swiper-pagination-bullet-active::before {
    width: 20px;
    height: 10px;
    border-radius: 5px;
    background: #0074a3;
}

.how_it_works .howSwiper {
    padding-bottom: 50px;
}

@media screen and (max-width: 991px) {
    .how_it_works {
        padding: 30px 0;
    }

    .how_it_works .swiper-button-next,
    .how_it_works .swiper-button-prev {
        display: none !important;
    }

    .how_it_works .step-box {
        gap: 10px;
        padding: 10px;
    }

    .how_it_works .how-grid {
        width: 100%;
    }

    .how_it_works .how-content h2 {
        font-size: 30px;
        line-height: 36px;
    }

    .how_it_works p {
        font-size: 14px;
        line-height: 20px;
    }

    .how_it_works h3 {
        font-size: 18px;
        line-height: 24px;
    }
}

@media screen and (max-width: 767px) {
    .how_it_works {
        padding: 0px 0px 30px;
    }

    .how_it_works .how-image {
        display: none;
    }

    .how_it_works .how-grid {
        grid-template-columns: 1fr;
    }
}

.pricing {
    padding: 0px 0px 70px;
    width: 100%;
}

.pricing .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 12px;
    padding-bottom: 50px;
}

.pricing .content h2 {
    font-size: 32px;
    font-weight: 800;
    color: #0f172a;
}

.pricing .content p {
    color: #64748b;
    font-size: 14px;
}

.pricing .wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}

.pricing .box_wrapper {
    position: relative;
}

.pricing .box_wrapper .card {
    background: #fbfbfb;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.pricing .box_wrapper:nth-child(1) .card {
    width: 300px;
    z-index: 1;
    border-radius: 16px 0 0 16px;
    padding: 32px 28px;
    box-shadow:
        -4px 0 20px rgba(0, 0, 0, 0.06),
        0 4px 16px rgba(0, 0, 0, 0.06);
}
.pricing .box_wrapper:nth-child(1) .card:hover {
    border: 2px solid #0074a3 !important;
}

.pricing .box_wrapper:nth-child(3) .card {
    width: 300px;
    z-index: 1;
    border-radius: 0 16px 16px 0;
    padding: 32px 28px;
    box-shadow:
        4px 0 20px rgba(0, 0, 0, 0.06),
        0 4px 16px rgba(0, 0, 0, 0.06);
}
.pricing .box_wrapper:nth-child(3) .card:hover {
    border: 2px solid #0074a3 !important;
}
.pricing .box_wrapper:nth-child(2) {
    z-index: 3;
    margin-top: -28px;
    margin-bottom: -28px;
}

.pricing .box_wrapper:nth-child(2) .card {
    width: 350px;
    border-radius: 16px;
    border: 2px solid #0074a3;
    box-shadow: 0 12px 48px rgba(28, 111, 168, 0.22);
    padding: 0 28px 32px 28px;
}

.pricing .box_wrapper:nth-child(2) .card .badge {
    display: block;
    background: #0074a3;
    color: #ffffff;
    font-size: 13px;
    font-weight: 600;
    padding: 11px 0;
    text-align: center;
    letter-spacing: 0.03em;
    margin-left: -28px;
    margin-right: -28px;
    border-radius: 14px 14px 0 0;
}

.pricing .price {
    text-align: center;
}

.pricing .card h3 {
    font-size: 18px;
    font-weight: 600;
    color: #272343;
    text-align: center;
}

.pricing .box_wrapper .card .price h4 {
    font-size: 44px;
    font-weight: 700;
    color: #272343;
    line-height: 50px;
    text-align: center;
}

.pricing .box_wrapper .card .price h4 sub {
    font-size: 16px;
    font-weight: 600;
    color: #666;
}

.pricing .box_wrapper .card ul {
    display: flex;
    flex-direction: column;
    border-top: 1px solid #666;
    gap: 10px;
    margin: 0px;
    padding: 15px 0px;
}

.pricing .box_wrapper .card ul li {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 14px;
    color: #666;
}

.pricing .box_wrapper .card ul li i {
    color: #f38521;
    font-size: 12px;
}

.pricing .box_wrapper .card .btn {
    display: block;
    width: 100%;
    padding: 11px 0;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    border: 1.5px solid #0074a3;
    background: transparent;
    color: #0074a3;
    text-align: center;
    text-decoration: none;
    transition: all 0.2s ease;
}

.pricing .box_wrapper .card .btn:hover {
    background: #0074a3;
    color: #fff;
}

.pricing .box_wrapper:nth-child(2) .card .btn {
    background: #0074a3;
    color: #ffffff;
    border-color: #0074a3;
}

.pricing .box_wrapper:nth-child(2) .card .btn:hover {
    background: transparent;
    color: #0074a3;
    border-color: #0074a3;
}

@media screen and (max-width: 991px) {
    .pricing .box_wrapper:nth-child(3) .card,
    .pricing .box_wrapper:nth-child(1) .card {
        width: 225px;
        padding: 20px 20px;
    }

    .pricing .box_wrapper:nth-child(2) .card {
        width: 280px;
        padding: 0px 20px 20px 20px;
    }

    .pricing .box_wrapper:nth-child(2) .card .badge {
        margin-left: -20px;
        margin-right: -20px;
    }
}

@media screen and (max-width: 767px) {
    .pricing .wrapper {
        flex-direction: column;
        gap: 20px;
    }

    .pricing .content {
        padding-bottom: 20px;
    }

    .pricing .box_wrapper:nth-child(2) {
        margin-top: 0px;
        margin-bottom: 0px;
    }

    .pricing .box_wrapper:nth-child(3) .card,
    .pricing .box_wrapper:nth-child(1) .card {
        width: 280px;
        border-radius: 16px 16px 16px 16px;
    }

    .pricing {
        padding: 0px 0px 30px;
    }
}

.portals {
    padding: 0px 0px 50px;
}

.portals .content {
    text-align: center;
    margin-bottom: 40px;
}

.portals .content h2 {
    font-size: 40px;
    line-height: 46px;
    font-weight: 800;
    color: #272343;
}

.portals .content p {
    font-size: 14px;
    color: #64748b;
}

.portals .portal_card {
    padding: 14px;
    background: #ffffff;
    border-radius: 12px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.07);
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.portals .portal_card:hover {
    border-color: #0074a3;
    box-shadow:
        0 6px 18px rgba(0, 116, 163, 0.25),
        0 0 12px rgba(0, 116, 163, 0.35);
}

.portals .portal_card figure {
    width: 100%;
    height: 200px;
    border-radius: 16px;
    overflow: hidden;
    position: relative;
}

.portals .portal_card figure img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border-radius: 16px;
    transition: transform 0.6s ease;
    transform-origin: center;
}
.portals .portal_card figure::before {
    content: "";
    position: absolute;
    top: 0;
    left: -75%;
    z-index: 2;
    width: 50%;
    height: 100%;
    background: linear-gradient(
        to right,
        rgba(255, 255, 255, 0) 0,
        rgba(255, 255, 255, 0.4) 50%,
        rgba(255, 255, 255, 0) 100%
    );
    transform: skewX(-25deg);
    pointer-events: none;
}
.portals .portal_card:hover img {
    transform: scale(1.1) rotate(2deg);
}
.portals .portal_card:hover figure::before {
    animation: shine 0.9s ease;
}

@keyframes shine {
    0% {
        left: -75%;
    }

    100% {
        left: 125%;
    }
}

.portals .portal_card h3 {
    font-size: 17px;
    line-height: 23px;
    font-weight: 600;
    color: #0f172a;
}

.portals .portal_card p {
    font-size: 13px;
    color: #4b5563;
    line-height: 19px;
}

.portals .portal_card .btns {
    display: flex;
    align-items: center;
    gap: 10px;
}

.portals .portal_card .btns a {
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    padding: 9px 16px;
    border-radius: 6px;
    transition: all 0.2s ease;
}

.portals .portal_card .btns a:first-child {
    background: #0074a3;
    color: #ffffff;
    border: 1.5px solid #0074a3;
}

.portals .portal_card .btns a:first-child:hover {
    background: transparent;
    border-color: #cbd5e1;
    color: #0f172a;
}

.portals .portal_card .btns a:last-child {
    background: transparent;
    color: #0f172a;
    border: 1.5px solid #cbd5e1;
}

.portals .portal_card .btns a:last-child:hover {
    background: #0074a3;
    border-color: #0074a3;
    color: #ffffff;
}

@media screen and (max-width: 1199px) {
    .portals .portal_card .btns {
        flex-direction: column;
    }

    .portals .portal_card .btns a {
        width: 100%;
        text-align: center;
    }

    .portals .content {
        margin-bottom: 20px;
    }
}

@media screen and (max-width: 991px) {
    .portals .content h2 {
        font-size: 30px;
        line-height: 36px;
    }

    .portals {
        padding: 0px 0px 30px;
    }

    .portals .portal_card figure {
        height: 160px;
    }
}

@media screen and (max-width: 767px) {
    .portals .portal_card figure {
        height: 200px;
    }
}

.testimonials {
    overflow: hidden;
}

.testimonials .tes_header {
    width: 60%;
    margin: auto;
    text-align: center;
    margin-bottom: 50px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.testimonials .tes_header h2 {
    font-size: 40px;
    font-weight: 700;
    color: #272343;
    line-height: 46px;
}

.testimonials .tes_header p {
    color: #666;
    font-size: 16px;
    line-height: 22px;
}

.testimonials .marquee-wrapper {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.testimonials .marquee-row {
    display: flex;
    width: 100%;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(
        to right,
        transparent 0%,
        black 6%,
        black 94%,
        transparent 100%
    );
    mask-image: linear-gradient(
        to right,
        transparent 0%,
        black 6%,
        black 94%,
        transparent 100%
    );
}

.testimonials .marquee-track {
    display: flex;
    gap: 20px;
    will-change: transform;
}

.testimonials .marquee-row:hover .marquee-track {
    animation-play-state: paused;
}

.testimonials .row-ltr .marquee-track {
    animation: scrollLeft 38s linear infinite;
}

.testimonials .row-rtl .marquee-track {
    animation: scrollRight 42s linear infinite;
}

.testimonials .track-slow {
    animation-duration: 33s;
}

@keyframes scrollLeft {
    0% {
        transform: translateX(0);
    }

    100% {
        transform: translateX(-50%);
    }
}

@keyframes scrollRight {
    0% {
        transform: translateX(-50%);
    }

    100% {
        transform: translateX(0);
    }
}

.testimonials .testimonial-card {
    background: #ffffff;
    border-radius: 18px;
    padding: 22px 22px 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 300px;
    max-width: 300px;
    flex-shrink: 0;
    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;
    cursor: default;
}

.testimonials .testimonial-card:hover {
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.13);
}

.testimonials .card-top {
    display: flex;
    align-items: center;
    gap: 14px;
}

.testimonials .card-top img {
    width: 49px;
    height: 49px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #fff;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12);
}

.testimonials .card-top .info h3 {
    font-size: 16px;
    font-weight: 500;
    color: #272343;
    margin-bottom: 4px;
}

.testimonials .stars {
    color: #ff8d28;
    font-size: 12px;
    letter-spacing: 1px;
}

.testimonials .card-text {
    font-size: 14px;
    color: #666;
    line-height: 20px;
}

@media screen and (max-width: 991px) {
    .testimonials .tes_header {
        width: 80%;
        margin-bottom: 30px;
    }

    .testimonials .section-header {
        margin-bottom: 36px;
        padding: 0 16px;
    }

    .testimonials .tes_header h2 {
        font-size: 30px;
        line-height: 36px;
    }

    .testimonials .section-header p {
        font-size: 14px;
        line-height: 20px;
    }

    .testimonials .marquee-wrapper {
        gap: 16px;
    }

    .testimonials .testimonial-card {
        min-width: 260px;
        max-width: 260px;
        padding: 18px 18px 16px;
    }

    .testimonials .card-top img {
        width: 48px;
        height: 48px;
    }

    .testimonials .card-top .info h3 {
        font-size: 14px;
        line-height: 20px;
    }

    .testimonials .card-text {
        font-size: 12px;
        line-height: 18px;
    }
}

@media screen and (max-width: 767px) {
    .testimonials .tes_header {
        width: 100%;
        margin-bottom: 28px;
    }

    .testimonials .tes_header p {
        font-size: 14px;
        line-height: 20px;
    }

    .testimonials .marquee-wrapper {
        gap: 12px;
    }

    .testimonials .testimonial-card {
        min-width: 220px;
        max-width: 220px;
        padding: 14px 14px 12px;
        border-radius: 14px;
        gap: 10px;
    }

    .testimonials .card-top {
        gap: 10px;
    }

    .testimonials .card-top img {
        width: 42px;
        height: 42px;
    }

    .testimonials .card-top .info h3 {
        font-size: 14px;
        line-height: 20px;
        margin-bottom: 3px;
    }

    .testimonials .stars {
        font-size: 10px;
    }

    .testimonials .card-text {
        font-size: 12px;
        line-height: 18px;
    }

    .testimonials .marquee-row:nth-child(3) {
        display: none;
    }
}

.faqs {
    padding: 50px 0px;
}

.faqs .section-header {
    width: 80%;
    margin: auto;
    text-align: center;
    margin-bottom: 50px;
}

.faqs .section-header h2 {
    font-size: 40px;
    font-weight: 700;
    color: #272343;
    line-height: 46px;
    margin-bottom: 16px;
}

.faqs .section-header p {
    font-size: 16px;
    line-height: 22px;
    color: #666;
}

.faqs .faq-wrapper {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.faqs .faq-item {
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    overflow: hidden;
    transition: box-shadow 0.25s ease;
}

.faqs .faq-item.open {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.07);
}

.faqs .faq-question {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 22px 24px;
    cursor: pointer;
    user-select: none;
    background: transparent;
    border: none;
    width: 100%;
    text-align: left;
}

.faqs .faq-question span {
    font-size: 16px;
    font-weight: 700;
    line-height: 22px;
    color: #1a1f36;
    flex: 1;
}

.faqs .faq-icon {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: #1a1f36;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 15px;
    transition: background 0.25s ease;
}

.faqs .faq-item.open .faq-icon {
    background: #1e7fa6;
}

.faqs .faq-icon .fa-plus {
    display: block;
}

.faqs .faq-icon .fa-minus {
    display: none;
}

.faqs .faq-item.open .faq-icon .fa-plus {
    display: none;
}

.faqs .faq-item.open .faq-icon .fa-minus {
    display: block;
}

.faqs .faq-answer {
    max-height: 0;
    overflow: hidden;
    transition:
        max-height 0.35s ease,
        padding 0.35s ease;
    padding: 0 24px;
}

.faqs .faq-item.open .faq-answer {
    max-height: 300px;
    padding: 0 24px 22px;
}

.faqs .faq-answer p {
    font-size: 14px;
    line-height: 24px;
    color: #6b7280;
}

@media screen and (max-width: 991px) {
    .faqs {
        padding: 55px 0 65px;
    }

    .faqs .section-header {
        width: 100%;
        margin-bottom: 30px;
    }

    .faqs .section-header h2 {
        font-size: 30px;
        line-height: 36px;
    }

    .faqs .section-header p {
        font-size: 14px;
        line-height: 20px;
        padding: 0 12px;
    }

    .faqs .faq-wrapper {
        gap: 12px;
    }
}

@media screen and (max-width: 767px) {
    .faqs {
        padding: 30px 0px;
    }

    .faqs .section-header h2 {
        font-size: 24px;
        line-height: 30px;
    }

    .faqs .section-header p {
        font-size: 14px;
        line-height: 20px;
    }

    .faqs .faq-question span {
        font-size: 14px;
        line-height: 20px;
    }

    .faqs .faq-answer p {
        font-size: 12px;
        line-height: 18px;
    }

    .faqs .faq-icon {
        width: 32px;
        height: 32px;
        font-size: 12px;
    }
}

.cta_section {
    padding: 50px 0px;
    background-color: #0074a3;
}

.cta_section .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
}

.cta_section .content h2 {
    color: #fff;
    font-size: 40px;
    line-height: 46px;
    font-weight: 700;
    text-align: center;
}

.cta_section .content p {
    color: #fff;
    font-size: 18px;
    line-height: 28px;
    font-weight: 400;
    max-width: 600px;
    text-align: center;
}

.cta_section .content .cta_btns {
    display: flex;
    align-items: center;
    gap: 20px;
}

.cta_section .content .cta_btns .btn1 {
    padding: 15px 30px;
    background-color: #fff;
    border: 2px solid #fff;
    color: #272343;
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    border-radius: 50px;
    text-decoration: none;
}

.cta_section .content .cta_btns .btn2 {
    padding: 15px 30px;
    background-color: transparent;
    color: #fff;
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    border-radius: 50px;
    border: 2px solid #fff;
    text-decoration: none;
}

.cta_section .content .cta_btns .btn1:hover {
    background-color: transparent;
    color: #fff;
}

.cta_section .content .cta_btns .btn2:hover {
    background-color: #fff;
    color: #272343;
}

@media screen and (max-width: 991px) {
    .cta_section .content h2 {
        font-size: 30px;
        line-height: 36px;
    }

    .cta_section .content p {
        font-size: 16px;
        line-height: 24px;
    }

    .cta_section .content .cta_btns .btn1,
    .cta_section .content .cta_btns .btn2 {
        padding: 10px 20px;
    }

    .cta_section {
        padding: 30px 0px;
    }
}

@media screen and (max-width: 420px) {
    .cta_section .content .cta_btns {
        width: 100%;
        flex-direction: column;
    }

    .cta_section .content .cta_btns .btn1,
    .cta_section .content .cta_btns .btn2 {
        width: 100%;
        text-align: center;
    }

    .cta_section .content {
        gap: 14px;
    }
}

footer .topLine {
    margin: 50px 0px;
}

footer hr {
    opacity: 0.4;
    width: 100%;
    height: 1px;
    color: #666;
    background: #666;
    margin: 20px 0;
}

footer .Part_A {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

footer .eze-logo {
    width: 191px;
    aspect-ratio: 191 / 50;
}

footer .F_Logo {
    max-width: 100%;
    height: auto;
    object-fit: cover;
}

footer .social {
    display: flex;
    align-items: center;
    gap: 20px;
}

footer .social a i {
    color: #0074a3;
    width: 38px;
    height: 38px;
    font-size: 16px;
    border-radius: 50%;
    border: 1px solid #0074a3;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease-in;
}

footer .social a i:hover {
    color: #fff;
    background: #0074a3;
}

footer .Apps_Wrap {
    display: flex;
    align-items: center;
    gap: 20px;
}

footer p {
    color: #666666;
    font-size: 16px;
    line-height: 22px;
    font-weight: 500;
}

footer .footer_text {
    width: 100%;
    text-align: center;
    color: #272343;
    font-size: 16px;
    line-height: 22px;
    font-weight: 500;
    margin: auto;
    padding-bottom: 20px;
}

footer .Apps_Wrap img {
    width: 120px;
    height: 40px;
    object-fit: cover;
}

footer .Part_B {
    width: 98%;
    margin: auto;
    display: flex;
    justify-content: space-between;
}

footer .Part_B .footer-menu h3 {
    font-size: 18px;
    line-height: 22px;
    color: #272343;
    font-weight: 700;
}

footer .Part_B .footer-menu {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

footer .Part_B ul {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 0px;
    margin: 0px;
}

footer .Part_B a {
    color: #666666;
    font-size: 16px;
    line-height: 22px;
    font-weight: 500;
    transition: all 0.3s ease-in;
}

footer .Part_B a:hover {
    color: #0074a3;
}

footer .Part_C {
    display: flex;
    flex-direction: column;
}

footer .Part_C label {
    font-size: 18px;
    line-height: 22px;
    color: #272343;
    font-weight: 700;
}

footer .sub_email {
    display: flex;
    align-items: center;
    gap: 10px;
}

footer form {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 15px;
}

footer form button {
    background: #272343;
    border: 1px solid #272343;
    font-size: 16px;
    color: #fff;
    padding: 10px 10px;
    border-radius: 10px;
    transition: all 0.3s ease-in;
}

footer form button:hover {
    background: #f38521;
    border: 1px solid #f38521;
}

footer form input {
    border: 1px solid #e1e3e5;
    font-size: 16px;
    color: #272343;
    background: #fff0;
    padding: 10px 10px;
    outline: 0;
    border-radius: 10px;
}

.back-to-top {
    position: fixed;
    bottom: 15px;
    right: 20px;
    z-index: 100000;
    display: none;
    width: 50px;
    height: 42px;
    background-color: #0074a3;
    border: none;
    border-radius: 6px;
    color: #fff;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition:
        opacity 0.4s ease-in-out,
        visibility 0.4s ease-in-out;
    display: flex;
    align-items: center;
    justify-content: center;
}

.back-to-top:hover {
    border-color: #0074a3;
    box-shadow:
        0 6px 18px rgba(0, 116, 163, 0.25),
        0 0 12px rgba(0, 116, 163, 0.35);
}

.back-to-top:focus {
    background: #f38521;
    border-color: #f38521;
    box-shadow:
        0 6px 18px rgba(243, 133, 33, 0.25),
        0 0 12px rgba(243, 133, 33, 0.35);
}

.back-to-top i {
    font-size: 18px;
    animation: jump 2s infinite;
}

@keyframes jump {
    0%,
    100% {
        transform: translateY(4px);
    }

    50% {
        transform: translateY(-6px);
    }
}

.back-to-top.show {
    display: block;
    opacity: 1;
    visibility: visible;
}

.back-to-top.hide {
    opacity: 0;
    visibility: hidden;
}

@media screen and (max-width: 1400px) {
    footer .Part_B {
        width: 96%;
    }

    footer .footer_text {
        width: 61%;
    }

    footer p {
        font-size: 14px;
        line-height: 20px;
    }

    footer .Part_B a {
        font-size: 14px;
        line-height: 20px;
    }
}

@media screen and (max-width: 1199px) {
    footer .Apps_Wrap img {
        width: 100px;
        height: 35px;
    }

    footer .footer_app {
        border-radius: 10px;
        overflow: hidden;
    }

    footer .Part_B .footer-menu {
        width: 30%;
    }

    footer .footer_text {
        width: 76%;
    }
}

@media screen and (max-width: 991px) {
    footer figure {
        width: 200px;
    }

    footer .row {
        row-gap: 30px;
    }

    footer .Part_B .footer-menu {
        width: 26%;
    }

    footer .footer_text {
        width: 100%;
    }
}

@media screen and (max-width: 767px) {
    footer figure {
        width: 150px;
    }

    footer .Part_A {
        gap: 15px;
        align-items: center;
        text-align: center;
        justify-content: center;
    }

    footer .Part_C p {
        text-align: center;
    }

    footer .Part_B {
        width: 100%;
    }

    footer .Part_C {
        gap: 8px;
    }

    footer .Part_B .footer-menu {
        width: 30%;
    }

    footer .Part_B .footer-menu h3 {
        font-size: 16px;
        line-height: 18px;
    }

    footer .Part_C label {
        font-size: 16px;
        line-height: 20px;
    }
}

@media screen and (max-width: 480px) {
    footer .Part_B a {
        font-size: 12px;
        line-height: 18px;
    }

    footer .Part_B ul {
        gap: 0px;
    }
}

@media screen and (max-width: 360px) {
    footer .Part_B {
        flex-wrap: wrap;
    }

    footer .Part_B .footer-menu {
        width: 33%;
    }

    footer p {
        font-size: 12px;
        line-height: 18px;
    }
}

@media screen and (max-width: 767px) {
    .back-to-top {
        width: 40px;
        height: 35px;
    }

    .back-to-top i {
        font-size: 16px;
    }
}
`;function ns(i,n){const s=i.toLowerCase();return n==="agent"?/refund/.test(s)?"I can help with that! Please share your invoice ID and the reason for the refund. I’ll verify eligibility and help with the next step.":/bug|error|issue/.test(s)?"Could you share the steps to reproduce the issue? I’ll help you work through it.":/upgrade|plan/.test(s)?"Tell me your current plan and expected number of agents, and I can guide you through the options.":"Thanks for reaching out! Could you share a little more detail about what you were trying to do?":/billing|invoice|payment/.test(s)?"Your company administrator can help you with billing and subscription questions. What would you like to know?":/password|reset/.test(s)?"Contact your company administrator if you need help accessing your account.":/agent|invite|add/.test(s)?"To add an agent, open your Company workspace → Team members → Invite team member. Enter their details to send their login credentials by email.":/analytic|dashboard|report|csat/.test(s)?"The company dashboard shows your open and resolved conversations, plus your team size. Agents can track their assigned and waiting conversations.":/automat|workflow|rout/.test(s)?"AI can help answer customer questions, with human agents able to join conversations from their inbox.":/pricing|plan|cost/.test(s)?"Company workspaces support Free, Pro, and Enterprise plans. A platform administrator can manage your company’s plan.":/integrat|api|webhook/.test(s)?"Connect a website in your company workspace, then copy its installation script to add the customer chat widget.":/hi|hello|hey/.test(s)?"Hey! 👋 I can help you explore the Ezead workspace. Ask me about agents, conversations, or connecting your website.":"Our platform brings AI assistance and human support together. Could you share more details so I can guide you?"}function ss(){const[i,n]=D.useState(!0),[s,t]=D.useState("ai"),[r,a]=D.useState(""),[o,l]=D.useState(!1),[c,d]=D.useState([{type:"system",text:"👋 Welcome to the EzeAD support demo!"},{type:"bot",text:"Hi there! I’m your support assistant. How can I help you today?"}]),f=D.useRef(null),m=D.useRef(null),b=D.useRef(null);D.useEffect(()=>{f.current&&(f.current.scrollTop=f.current.scrollHeight)},[c,o]),D.useEffect(()=>{const x=()=>{n(!0),requestAnimationFrame(()=>m.current?.focus({preventScroll:!0}))};return window.addEventListener("open-chat-demo",x),()=>{window.removeEventListener("open-chat-demo",x),clearTimeout(b.current)}},[]);const g=(x=r)=>{!x.trim()||o||(a(""),l(!0),d(y=>[...y,{type:"user",text:x.trim()}]),b.current=setTimeout(()=>{d(y=>[...y,{type:"bot",text:ns(x,s)}]),l(!1)},650))},u=x=>{t(x),d(y=>[...y,{type:"system",text:x==="ai"?"🤖 Switched to AI mode — demo responses.":"👤 Switched to Agent mode — simulated live support."}])};return e.jsxs(e.Fragment,{children:[e.jsxs("button",{id:"chatToggle","aria-label":i?"Close chat demo":"Open chat demo","aria-expanded":i,onClick:()=>n(!i),style:{display:"flex"},children:[e.jsx("i",{className:"fa-solid fa-comment-dots ico-open",style:{display:i?"none":"inline-block"}}),e.jsx("i",{className:"fa-solid fa-xmark ico-close",style:{display:i?"inline-block":"none"}}),e.jsx("div",{className:"notif",style:{display:i?"none":"flex"},children:"1"})]}),e.jsxs("div",{id:"chatBox",className:i?"open":"",children:[e.jsxs("div",{className:"chat-header",children:[e.jsx("div",{className:"avatar",children:e.jsx(ee,{name:"robot"})}),e.jsxs("div",{className:"info",children:[e.jsx("span",{className:"support",children:"EzeAD Support"}),e.jsxs("span",{children:[e.jsx("span",{className:"status-dot"}),"Interactive demo"]})]}),e.jsxs("div",{className:"mode-pills",children:[e.jsx("button",{className:`mode-pill ${s==="ai"?"active":""}`,id:"pillAI",onClick:()=>u("ai"),children:"AI"}),e.jsx("button",{className:`mode-pill ${s==="agent"?"active":""}`,id:"pillAgent",onClick:()=>u("agent"),children:"Agent"})]})]}),e.jsxs("div",{className:"chat-msgs",id:"msgs",ref:f,role:"log","aria-live":"polite",children:[c.map((x,y)=>x.type==="system"?e.jsx("div",{className:"sys-msg",children:x.text},y):e.jsxs("div",{className:`msg-row ${x.type}`,children:[e.jsx("div",{className:"msg-avatar",children:x.type==="user"?"U":e.jsx(ee,{name:"robot"})}),e.jsx("div",{children:e.jsx("div",{className:"bubble",children:x.text})})]},y)),o&&e.jsx("div",{className:"msg-row bot",children:e.jsxs("div",{className:"bubble typing-bubble",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]})})]}),c.length<3&&e.jsx("div",{className:"quick-replies",id:"quickReplies",children:["💳 Billing","🔑 Reset Password","👥 Add Agent","📊 Analytics","🤖 Automations"].map(x=>e.jsx("button",{className:"quick-btn",onClick:()=>g(x),disabled:o,children:x},x))}),e.jsxs("form",{className:"chat-input",onSubmit:x=>{x.preventDefault(),g()},children:[e.jsx("input",{ref:m,id:"msgInput",type:"text",placeholder:"Type your message…",autoComplete:"off","aria-label":"Demo message",value:r,onChange:x=>a(x.target.value)}),e.jsx("button",{id:"sendBtn","aria-label":"Send message",disabled:o||!r.trim(),children:e.jsx(ee,{name:"paper-plane"})})]}),e.jsxs("div",{className:"chat-footer",children:["Powered by ",e.jsx("span",{children:"EzeAD AI"})," · Demo"]})]})]})}function is(i,n,s){const t=[],r=(g,u,x)=>{g&&(g.addEventListener(u,x),t.push(()=>g.removeEventListener(u,x)))},a=i.querySelector("#light_sidebar"),o=i.querySelector("#light_overlay"),l=g=>{a?.classList.toggle("active",g),o?.classList.toggle("active",g),i.querySelector("#light_openSidebar")?.setAttribute("aria-expanded",String(g))};r(i.querySelector("#light_openSidebar"),"click",()=>l(!0)),r(i.querySelector("#light_closeSidebar"),"click",()=>l(!1)),r(o,"click",()=>l(!1)),r(document,"keydown",g=>{g.key==="Escape"&&l(!1)}),i.querySelectorAll(".light_sidebar_links a").forEach(g=>r(g,"click",()=>l(!1))),i.querySelectorAll(".faq-question").forEach(g=>r(g,"click",()=>{const u=g.closest(".faq-item"),x=!u.classList.contains("open");i.querySelectorAll(".faq-item").forEach(y=>{y.classList.remove("open"),y.querySelector(".faq-question")?.setAttribute("aria-expanded","false")}),u.classList.toggle("open",x),g.setAttribute("aria-expanded",String(x))}));const c=i.querySelector(".howSwiper");if(c){const g=new n(c,{modules:s,loop:!0,spaceBetween:30,navigation:{nextEl:i.querySelector(".swiper-button-next"),prevEl:i.querySelector(".swiper-button-prev")},pagination:{el:i.querySelector(".swiper-pagination"),clickable:!0}});t.push(()=>g.destroy(!0,!0))}r(i.querySelector("#demoBtn"),"click",()=>{window.dispatchEvent(new Event("open-chat-demo")),i.querySelector("#chatBox")?.scrollIntoView({behavior:"smooth",block:"center"})});const d=i.querySelector(".hero .blur3");d&&(d.style.display="block",d.classList.add("active"));const f=i.querySelector(".back-to-top");let m;const b=()=>{clearTimeout(m),f?.classList.toggle("show",window.scrollY>0),f?.classList.remove("hide"),m=setTimeout(()=>f?.classList.add("hide"),5e3)};return r(window,"scroll",b),r(document,"mousemove",b),r(f,"click",()=>window.scrollTo({top:0,behavior:"smooth"})),t.push(()=>clearTimeout(m)),()=>t.forEach(g=>g())}function as(){const i=D.useRef(null);return D.useEffect(()=>is(i.current,F,[Qn,Zn]),[]),e.jsxs("div",{ref:i,className:"landing-page",children:[e.jsx(Pe,{title:"AI-Powered Customer Support"}),e.jsx("style",{children:es}),e.jsxs("header",{className:"light_header",children:[e.jsx("div",{className:"container",children:e.jsxs("div",{className:"light_nav",children:[e.jsx("div",{className:"light_brand",children:e.jsx($,{href:"/",className:"light_logo",children:e.jsx("img",{src:"https://eze.pics/ezead-chat-images/logo2.png",width:"224",height:"63",loading:"eager",alt:"Logo"})})}),e.jsxs("nav",{className:"light_nav_links",children:[e.jsxs("a",{href:"#features",children:[e.jsx("span",{className:"dot","aria-hidden":"true"}),"Features"]}),e.jsxs("a",{href:"#pricing",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Pricing"]}),e.jsxs($,{href:"/company/login",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Company Login"]}),e.jsxs($,{href:"/admin/login",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Admin Login"]}),e.jsxs($,{href:"/agent/login",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Agent Login"]}),e.jsxs("a",{href:"#get-started",className:"light_btn_primary",children:[e.jsx("span",{className:"dot","aria-hidden":"true"}),"Get Started"]})]}),e.jsx("button",{className:"light_toggle",id:"light_openSidebar","aria-label":"Open Sidebar",children:e.jsx("i",{className:"fa-solid fa-bars"})})]})}),e.jsxs("aside",{className:"light_sidebar",id:"light_sidebar",children:[e.jsxs("div",{className:"light_sidebar_top",children:[e.jsx("img",{src:"https://eze.pics/ezead-chat-images/logo2.png",width:"224",height:"63",loading:"eager",alt:"Logo"}),e.jsx("button",{id:"light_closeSidebar","aria-label":"Close Sidebar",children:e.jsx("i",{className:"fa-solid fa-xmark"})})]}),e.jsxs("nav",{className:"light_sidebar_links",children:[e.jsxs("a",{href:"#features",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Features"]}),e.jsxs("a",{href:"#pricing",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Pricing"]}),e.jsxs($,{href:"/company/login",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Company Login"]}),e.jsxs($,{href:"/admin/login",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Admin Login"]}),e.jsxs($,{href:"/agent/login",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," ","Agent Login"]}),e.jsxs("a",{href:"#get-started",className:"light_btn_primary",children:[e.jsx("span",{className:"dot","aria-hidden":"true"})," Get Started"]})]})]}),e.jsx("div",{className:"light_overlay",id:"light_overlay"})]}),e.jsxs("main",{id:"LandMark",children:[e.jsxs("section",{className:"hero",children:[e.jsx("div",{className:"blur1 blurry"}),e.jsx("div",{className:"blur2 blurry"}),e.jsx("div",{className:"container",children:e.jsxs("div",{className:"row",children:[e.jsx("div",{className:"col-lg-7",children:e.jsxs("div",{className:"saas",children:[e.jsxs("div",{className:"kicker",children:[e.jsxs("span",{className:"pill",children:[e.jsx("i",{className:"fa-solid fa-robot"})," ","AI + Human Hybrid"]}),e.jsxs("span",{className:"instant",children:[e.jsx("i",{className:"fa-solid fa-circle"})," ","Instant replies • Smart routing • Analytics • Automation"]})]}),e.jsx("h1",{children:"AI-Powered SaaS Support Chat System"}),e.jsx("p",{className:"subhead",children:"Deliver lightning-fast customer support with an AI Agent that resolves FAQs, triages requests, and escalates to the right human agent automatically—while admins get full analytics and control."}),e.jsxs("ul",{className:"feature_list",children:[e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-circle"})," ","Real-time chat + conversation history"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-circle"})," ","AI Agent with knowledge-base answers"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-circle"})," ","Role-based access (Company / Admin / Agent)"]})]}),e.jsxs("div",{className:"ctaRow",id:"get-started",children:[e.jsxs("a",{className:"btn1",href:"#roles",role:"button","aria-label":"Launch portals",children:[e.jsx("span",{children:"Launch Portals"}),e.jsx("span",{"aria-hidden":"true",children:e.jsx("i",{className:"fa-solid fa-arrow-right"})})]}),e.jsx("button",{className:"btn2",id:"demoBtn",type:"button",children:"Run Interactive Demo"})]})]})}),e.jsx("div",{className:"col-lg-5",children:e.jsxs("div",{className:"parentbox",children:[e.jsx("div",{className:"blur3 blurry"}),e.jsx(ss,{})]})})]})})]}),e.jsx("section",{className:"explanatory",id:"features",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"content",children:[e.jsx("h2",{children:"Everything you built, made self-explanatory"}),e.jsx("p",{children:"A complete support platform: real-time chat, AI automation, role dashboards, secure access, and data-driven optimization, wrapped in an interactive UI."})]}),e.jsxs("div",{className:"row",children:[e.jsx("div",{className:"col-lg-4 col-md-4 col-sm-6 col-6",children:e.jsxs("div",{className:"ai_box",children:[e.jsx("span",{className:"icon",children:e.jsx("i",{className:"fa-solid fa-clock"})}),e.jsx("p",{className:"title",children:"Live Chat + History"}),e.jsx("p",{children:"Real-time messaging, transcripts, internal notes, tags, and customer timeline built for fast resolution."})]})}),e.jsx("div",{className:"col-lg-4 col-md-4 col-sm-6 col-6",children:e.jsxs("div",{className:"ai_box",children:[e.jsx("span",{className:"icon",children:e.jsx("i",{className:"fa-solid fa-bolt"})}),e.jsx("p",{className:"title",children:"Enterprise Security"}),e.jsx("p",{children:"Role-based permissions, audit-friendly actions, and safe-by-default design for SaaS multi-tenant usage."})]})}),e.jsx("div",{className:"col-lg-4 col-md-4 col-sm-6 col-6",children:e.jsxs("div",{className:"ai_box",children:[e.jsx("span",{className:"icon",children:e.jsx("i",{className:"fa-solid fa-gear"})}),e.jsx("p",{className:"title",children:"AI Agent Layer"}),e.jsx("p",{children:"Instant answers, intent detection, knowledge-based responses, and smart escalation to human agents."})]})}),e.jsx("div",{className:"col-lg-4 col-md-4 col-sm-6 col-6",children:e.jsxs("div",{className:"ai_box",children:[e.jsx("span",{className:"icon",children:e.jsx("i",{className:"fa-solid fa-chart-column"})}),e.jsx("p",{className:"title",children:"Analytics Dashboard"}),e.jsx("p",{children:"Measure CSAT, response time, AI resolution rate, agent performance, and conversation trends."})]})}),e.jsx("div",{className:"col-lg-4 col-md-4 col-sm-6 col-6",children:e.jsxs("div",{className:"ai_box",children:[e.jsx("span",{className:"icon",children:e.jsx("i",{className:"fa-solid fa-diagram-project"})}),e.jsx("p",{className:"title",children:"Automation Workflows"}),e.jsx("p",{children:"Auto-assign, route by skill, trigger follow-ups, escalate rules, and integrate webhooks hands-free ops."})]})}),e.jsx("div",{className:"col-lg-4 col-md-4 col-sm-6 col-6",children:e.jsxs("div",{className:"ai_box",children:[e.jsx("span",{className:"icon",children:e.jsx("i",{className:"fa-brands fa-battle-net"})}),e.jsx("p",{className:"title",children:"Multi-Channel Ready"}),e.jsx("p",{children:"Embed on websites, apps, portals, single unified inbox. Consistent branding + customizable widget."})]})})]})]})}),e.jsx("section",{className:"how_it_works",id:"get-started",children:e.jsx("div",{className:"container",children:e.jsxs("div",{className:"swiper howSwiper",children:[e.jsxs("div",{className:"swiper-wrapper",children:[e.jsx("div",{className:"swiper-slide",children:e.jsxs("div",{className:"how-grid",children:[e.jsx("div",{className:"how-image",children:e.jsx("img",{src:"images/how1.png",width:"500",height:"333",loading:"lazy",alt:"AI Chat"})}),e.jsxs("div",{className:"how-content",children:[e.jsx("h2",{children:"How It Works"}),e.jsx("p",{className:"sub",children:"From first message to resolution—AI handles the first layer, humans handle the edge cases, and analytics improve everything."}),e.jsxs("div",{className:"step-box",children:[e.jsx("span",{className:"step-num",children:"1"}),e.jsxs("div",{children:[e.jsx("h3",{children:"Customer Initiates Chat"}),e.jsx("p",{children:"Widget loads instantly on your site/app. Conversations start with minimal friction."})]})]}),e.jsxs("div",{className:"step-box",children:[e.jsx("span",{className:"step-num",children:"2"}),e.jsxs("div",{children:[e.jsx("h3",{children:"AI Responds In Seconds"}),e.jsx("p",{children:"AI answers FAQs, collects structured info, and detects intent + urgency."})]})]})]})]})}),e.jsx("div",{className:"swiper-slide",children:e.jsxs("div",{className:"how-grid",children:[e.jsx("div",{className:"how-image",children:e.jsx("img",{src:"images/how2.png",width:"500",height:"333",loading:"lazy",alt:"Human Support"})}),e.jsxs("div",{className:"how-content",children:[e.jsx("h2",{children:"Smart Escalation"}),e.jsx("p",{className:"sub",children:"When automation reaches limits, conversations move smoothly to human agents."}),e.jsxs("div",{className:"step-box",children:[e.jsx("span",{className:"step-num",children:"3"}),e.jsxs("div",{children:[e.jsx("h3",{children:"Seamless Handoff"}),e.jsx("p",{children:"AI transfers chat with full context so customers never repeat themselves."})]})]}),e.jsxs("div",{className:"step-box",children:[e.jsx("span",{className:"step-num",children:"4"}),e.jsxs("div",{children:[e.jsx("h3",{children:"Resolution & Insights"}),e.jsx("p",{children:"Analytics capture insights to continuously improve support quality."})]})]})]})]})})]}),e.jsx("div",{className:"swiper-button-prev",children:e.jsx("i",{className:"fa-solid fa-chevron-left"})}),e.jsx("div",{className:"swiper-button-next",children:e.jsx("i",{className:"fa-solid fa-chevron-right"})}),e.jsx("div",{className:"swiper-pagination"})]})})}),e.jsx("section",{className:"pricing",id:"pricing",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"content",children:[e.jsx("h2",{children:"Pricing"}),e.jsx("p",{children:"Dummy pricing you can replace later. Structured for SaaS tiers (Starter → Pro → Enterprise)."})]}),e.jsxs("div",{className:"wrapper",children:[e.jsx("div",{className:"box_wrapper",children:e.jsxs("div",{className:"card",children:[e.jsx("h3",{children:"Starter"}),e.jsx("div",{className:"price",children:e.jsxs("h4",{children:["$29",e.jsx("sub",{children:"/Month"})]})}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"1 admin workspace"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Up to 3 agents"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Basic AI replies"]})]}),e.jsx("a",{href:"#",className:"btn",children:"Get Started"})]})}),e.jsx("div",{className:"box_wrapper",children:e.jsxs("div",{className:"card",children:[e.jsx("div",{className:"badge",children:"Most popular ✦"}),e.jsx("h3",{children:"Pro"}),e.jsx("div",{className:"price",children:e.jsxs("h4",{children:["$79",e.jsx("sub",{children:"/Month"})]})}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Multiple teams / inboxes"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Up to 15 agents"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Advanced AI training"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Automation workflows"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Priority support"]})]}),e.jsx("a",{href:"#",className:"btn",children:"Get Started"})]})}),e.jsx("div",{className:"box_wrapper",children:e.jsxs("div",{className:"card",children:[e.jsx("h3",{children:"Enterprise"}),e.jsx("div",{className:"price",children:e.jsxs("h4",{children:["$199",e.jsx("sub",{children:"/Month"})]})}),e.jsxs("ul",{children:[e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Unlimited agents"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Dedicated infrastructure"]}),e.jsxs("li",{children:[e.jsx("i",{className:"fa-solid fa-check"}),"Custom AI model + policies"]})]}),e.jsx("a",{href:"#",className:"btn",children:"Get Started"})]})})]})]})}),e.jsx("section",{className:"portals",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"content",children:[e.jsx("h2",{children:"Portals"}),e.jsx("p",{children:"Three entry points (as you requested): Company portal, Admin console, and Agent desk."})]}),e.jsxs("div",{className:"row g-4",children:[e.jsx("div",{className:"col-md-4",children:e.jsxs("div",{className:"portal_card",children:[e.jsx("figure",{children:e.jsx("img",{src:"images/portal1.webp",alt:"company image",loading:"lazy"})}),e.jsx("h3",{children:"Company"}),e.jsx("p",{children:"Manage organization profile, channels, team structure, branding, billing, and support policies."}),e.jsxs("div",{className:"btns",children:[e.jsxs("a",{href:"#",children:["Open Company Portal"," ",e.jsx("i",{className:"fa-solid fa-arrow-right"})]}),e.jsxs("a",{href:"#",children:["View Features"," ",e.jsx("i",{className:"fa-solid fa-arrow-right"})]})]})]})}),e.jsx("div",{className:"col-md-4",children:e.jsxs("div",{className:"portal_card",children:[e.jsx("figure",{children:e.jsx("img",{src:"images/portal2.webp",alt:"admin image",loading:"lazy"})}),e.jsx("h3",{children:"Admin"}),e.jsx("p",{children:"Configure AI knowledge, routing rules, automation workflows, analytics, and compliance settings."}),e.jsxs("div",{className:"btns",children:[e.jsxs("a",{href:"#",children:["Open Admin Console"," ",e.jsx("i",{className:"fa-solid fa-arrow-right"})]}),e.jsxs("a",{href:"#",children:["See Process"," ",e.jsx("i",{className:"fa-solid fa-arrow-right"})]})]})]})}),e.jsx("div",{className:"col-md-4",children:e.jsxs("div",{className:"portal_card",children:[e.jsx("figure",{children:e.jsx("img",{src:"images/portal3.webp",alt:"agent image",loading:"lazy"})}),e.jsx("h3",{children:"Agent"}),e.jsx("p",{children:"Manage organization profile, channels, team structure, branding, billing, and support policies."}),e.jsxs("div",{className:"btns",children:[e.jsxs("a",{href:"#",children:["Open Agent Desk",e.jsx("i",{className:"fa-solid fa-arrow-right"})]}),e.jsxs("a",{href:"#",children:["Try Agent Model"," ",e.jsx("i",{className:"fa-solid fa-arrow-right"})]})]})]})})]})]})}),e.jsxs("section",{className:"testimonials",children:[e.jsx("div",{className:"container",children:e.jsxs("div",{className:"tes_header",children:[e.jsxs("h2",{children:["What people are saying about",e.jsx("br",{}),"Chatbot"]}),e.jsx("p",{children:"See why users love Chatbot, with over 100,000 reviews averaging 4.9 stars. Our chatbot delivers satisfaction, reliability, and powerful assistance that users trust worldwide. Discover what makes Chatbot a top choice in AI assistance!"})]})}),e.jsxs("div",{className:"marquee-wrapper",children:[e.jsx("div",{className:"marquee-row row-ltr",children:e.jsxs("div",{className:"marquee-track",children:[e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes1.png",width:"49",height:"49",loading:"lazy",alt:"Sarah K."}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Sarah K."}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of words and phrases."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes2.png",width:"49",height:"49",loading:"lazy",alt:"John Doe"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"John Doe"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of phrases and data."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes3.png",width:"49",height:"49",loading:"lazy",alt:"Mira Thompson"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Mira Thompson"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-regular fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of data entries."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes4.png",width:"49",height:"49",loading:"lazy",alt:"Robert Johnson"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Robert Johnson"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of content types."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes5.png",width:"49",height:"49",loading:"lazy",alt:"Kim Jin"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Kim Jin"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of options and more."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes1.png",width:"49",height:"49",loading:"lazy",alt:"Sarah K."}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Sarah K."}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of words and phrases."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes2.png",width:"49",height:"49",loading:"lazy",alt:"John Doe"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"John Doe"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of phrases and data."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes3.png",width:"49",height:"49",loading:"lazy",alt:"Mira Thompson"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Mira Thompson"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-regular fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of data entries."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes4.png",width:"49",height:"49",loading:"lazy",alt:"Robert Johnson"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Robert Johnson"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of content types."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes5.png",width:"49",height:"49",loading:"lazy",alt:"Kim Jin"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Kim Jin"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of options and more."})]})]})}),e.jsx("div",{className:"marquee-row row-rtl",children:e.jsxs("div",{className:"marquee-track",children:[e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes6.png",width:"49",height:"49",loading:"lazy",alt:"Nadia Abdullah"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Nadia Abdullah"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of layouts and grids."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes7.png",width:"49",height:"49",loading:"lazy",alt:"Mike Miller"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Mike Miller"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of templates."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes8.png",width:"49",height:"49",loading:"lazy",alt:"Deepika Sharma"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Deepika Sharma"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of modules."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes6.png",width:"49",height:"49",loading:"lazy",alt:"Sofia Martinez"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Sofia Martinez"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-regular fa-star"}),e.jsx("i",{className:"fa-regular fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of components."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes1.png",width:"49",height:"49",loading:"lazy",alt:"Alex Chen"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Alex Chen"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of variables."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes6.png",width:"49",height:"49",loading:"lazy",alt:"Nadia Abdullah"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Nadia Abdullah"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of layouts and grids."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes7.png",width:"49",height:"49",loading:"lazy",alt:"Mike Miller"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Mike Miller"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of templates."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes8.png",width:"49",height:"49",loading:"lazy",alt:"Deepika Sharma"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Deepika Sharma"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of modules."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes6.png",width:"49",height:"49",loading:"lazy",alt:"Sofia Martinez"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Sofia Martinez"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-regular fa-star"}),e.jsx("i",{className:"fa-regular fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of components."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes1.png",width:"49",height:"49",loading:"lazy",alt:"Alex Chen"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Alex Chen"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of variables."})]})]})}),e.jsx("div",{className:"marquee-row row-ltr row-slow",children:e.jsxs("div",{className:"marquee-track track-slow",children:[e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes2.png",width:"49",height:"49",loading:"lazy",alt:"Priya Patel"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Priya Patel"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of elements."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes3.png",width:"49",height:"49",loading:"lazy",alt:"Lucas Brown"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Lucas Brown"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of text blocks."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes4.png",width:"49",height:"49",loading:"lazy",alt:"Amina Hassan"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Amina Hassan"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of patterns."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes5.png",width:"49",height:"49",loading:"lazy",alt:"Tom Wilson"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Tom Wilson"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-regular fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of styles."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes6.png",width:"49",height:"49",loading:"lazy",alt:"Yuki Tanaka"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Yuki Tanaka"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of themes."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes2.png",width:"49",height:"49",loading:"lazy",alt:"Priya Patel"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Priya Patel"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of elements."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes3.png",width:"49",height:"49",loading:"lazy",alt:"Lucas Brown"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Lucas Brown"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of text blocks."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes4.png",width:"49",height:"49",loading:"lazy",alt:"Amina Hassan"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Amina Hassan"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of patterns."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes5.png",width:"49",height:"49",loading:"lazy",alt:"Tom Wilson"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Tom Wilson"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-regular fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of styles."})]}),e.jsxs("div",{className:"testimonial-card",children:[e.jsxs("div",{className:"card-top",children:[e.jsx("img",{src:"images/tes6.png",width:"49",height:"49",loading:"lazy",alt:"Yuki Tanaka"}),e.jsxs("div",{className:"info",children:[e.jsx("h3",{children:"Yuki Tanaka"}),e.jsxs("div",{className:"stars",children:[e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"}),e.jsx("i",{className:"fa-solid fa-star"})]})]})]}),e.jsx("p",{className:"card-text",children:"Free tool that generates dummy text containing a customizable set of themes."})]})]})})]})]}),e.jsx("section",{className:"faqs",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header",children:[e.jsx("h2",{children:"Have Questions?"}),e.jsx("p",{children:"Our FAQ section covers everything you need to know about Chatbot, from setup and customization to troubleshooting and support. Find quick, helpful answers to make integrating Chatbot into your website seamless and hassle-free."})]}),e.jsxs("div",{className:"row g-4",children:[e.jsx("div",{className:"col-12 col-md-6",children:e.jsxs("div",{className:"faq-wrapper",children:[e.jsxs("div",{className:"faq-item open",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"true",children:[e.jsx("span",{children:"How do I get started with Chatbot?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Simply download the app from Google Play or the App Store, follow the setup guide, and start using Chatbot instantly."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"Is Chatbot available in multiple languages?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Absolutely. Chatbot supports over 50 languages, enabling you to serve a global audience without any additional configuration."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"Can AI cancel my subscription?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"No. Only account administrators can manage or cancel subscriptions. All billing actions require human authorization through your account settings."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"Is my data secure with Chatbot?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Yes. We use end-to-end encryption and comply with GDPR, HIPAA, and SOC 2 standards to ensure your data remains private and secure."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"How does Chatbot integrate with my website?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Integration is simple — just paste a single line of JavaScript into your website's HTML, and Chatbot will appear as a widget automatically."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"Can I try Chatbot before purchasing?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Of course! We offer a 14-day free trial with full access to all features. No credit card required to get started."})})]})]})}),e.jsx("div",{className:"col-12 col-md-6",children:e.jsxs("div",{className:"faq-wrapper",children:[e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"Can I customize Chatbot's responses to fit my needs?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Yes! You can train Chatbot with your own data, set custom tones, and define response rules to match your brand's voice perfectly."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"What types of tasks can Chatbot assist with?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Chatbot can handle customer support, lead generation, appointment booking, FAQs, product recommendations, and much more."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"What kind of support is available if I encounter issues?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"We offer 24/7 live chat support, a detailed knowledge base, email support, and dedicated account managers for enterprise plans."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"Can Chatbot generate images?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Yes, with our Pro plan Chatbot can generate images using AI. Simply describe what you need and it will create visuals instantly."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"Does Chatbot work with third-party platforms?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"Yes! Chatbot integrates with Slack, HubSpot, Zapier, Shopify, WordPress, and dozens of other popular platforms out of the box."})})]}),e.jsxs("div",{className:"faq-item",children:[e.jsxs("button",{className:"faq-question","aria-expanded":"false",children:[e.jsx("span",{children:"How often is Chatbot updated with new features?"}),e.jsxs("div",{className:"faq-icon",children:[e.jsx("i",{className:"fa-solid fa-plus"}),e.jsx("i",{className:"fa-solid fa-minus"})]})]}),e.jsx("div",{className:"faq-answer",children:e.jsx("p",{children:"We ship new features and improvements every two weeks. All updates are automatic — you never need to reinstall or reconfigure anything."})})]})]})})]})]})}),e.jsx("section",{className:"cta_section",children:e.jsx("div",{className:"container",children:e.jsxs("div",{className:"content",children:[e.jsx("h2",{children:"Ready to Transform Your Communication?"}),e.jsx("p",{children:"Join the exclusive early access program and be among the first enterprises to deploy Ezead Al."}),e.jsxs("div",{className:"cta_btns",children:[e.jsx("a",{href:"#",className:"btn1",children:"Request Early Access"}),e.jsx("a",{href:"#",className:"btn2",children:"Talk to Sales"})]})]})})})]}),e.jsxs("footer",{className:"footer",children:[e.jsxs("div",{className:"container",children:[e.jsx("hr",{className:"topLine"}),e.jsxs("div",{className:"row",children:[e.jsx("div",{className:"col-lg-3 col-md-6 order-1",children:e.jsxs("div",{className:"Part_A",children:[e.jsx("figure",{className:"eze-logo",children:e.jsx($,{href:"/",children:e.jsx("img",{className:"F_Logo",src:"https://eze.pics/ezead-chat-images/logo2.png",width:"191",height:"50",alt:"Footer Logo"})})}),e.jsx("p",{children:"EzeAD - Your trusted platform for free classified and auction listings. Buy, sell and connect globally with ease."}),e.jsxs("div",{className:"social",children:[e.jsxs("a",{href:"#",target:"_blank",rel:"noopener",title:"Facebook",children:[e.jsx("i",{className:"fa-brands fa-facebook"}),e.jsx("span",{className:"sr-only",children:"Facebook"})]}),e.jsxs("a",{href:"#",target:"_blank",rel:"noopener",title:"Twitter",children:[e.jsx("i",{className:"fa-brands fa-twitter"}),e.jsx("span",{className:"sr-only",children:"twitter"})]}),e.jsxs("a",{href:"#",target:"_blank",rel:"noopener",title:"Instagram",children:[e.jsx("i",{className:"fa-brands fa-instagram"}),e.jsx("span",{className:"sr-only",children:"instagram"})]}),e.jsxs("a",{href:"#",target:"_blank",rel:"noopener",title:"Pinterest",children:[e.jsx("i",{className:"fa-brands fa-pinterest"}),e.jsx("span",{className:"sr-only",children:"pinterest"})]}),e.jsxs("a",{href:"#",target:"_blank",rel:"noopener",title:"LinkedIn",children:[e.jsx("i",{className:"fa-brands fa-linkedin"}),e.jsx("span",{className:"sr-only",children:"linkedin"})]})]})]})}),e.jsx("div",{className:"col-lg-6 col-md-12 order-3 order-lg-2",children:e.jsxs("div",{className:"Part_B d-flex justify-content-between",children:[e.jsxs("div",{className:"footer-menu",children:[e.jsx("h3",{id:"communityHeading",children:"Community"}),e.jsxs("ul",{"aria-labelledby":"communityHeading",children:[e.jsx("li",{children:e.jsx("a",{href:"#",children:"Home"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"Services"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"Testimonials"})}),e.jsx("li",{children:e.jsx("a",{href:"/blog",children:"Gallery"})})]})]}),e.jsxs("div",{className:"footer-menu",children:[e.jsx("h3",{id:"aboutHeading",children:"About Us"}),e.jsxs("ul",{"aria-labelledby":"aboutHeading",children:[e.jsx("li",{children:e.jsx("a",{href:"https://ezeadmedia.com/ezead-insight/",target:"_blank",rel:"noopener",children:"Insights"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"How it Works"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"Faqs"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"Anti-Scam"})})]})]}),e.jsxs("div",{className:"footer-menu",children:[e.jsx("h3",{id:"sitemapHeading",children:"Support"}),e.jsxs("ul",{"aria-labelledby":"sitemapHeading",children:[e.jsx("li",{children:e.jsx("a",{href:"#",children:"Help & Support"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"Terms & Conditions"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"Privacy Policy"})}),e.jsx("li",{children:e.jsx("a",{href:"#",children:"Help"})})]})]})]})}),e.jsx("div",{className:"col-lg-3 col-md-6 order-2 order-lg-3",children:e.jsxs("div",{className:"Part_C",children:[e.jsxs("form",{id:"newsletterForm",children:[e.jsx("label",{htmlFor:"sub_email",children:"Newsletter"}),e.jsx("input",{type:"email",id:"sub_email",name:"email",autoComplete:"email",placeholder:"Your Email",required:!0}),e.jsx("button",{type:"submit",title:"Subscribe",children:"Subscribe"}),e.jsx("span",{id:"newsletterMsg"})]}),e.jsx("p",{children:"Free classifieds platform to buy, sell, and bid worldwide. Join EzeAD and expand your reach!"})]})})]}),e.jsx("hr",{}),e.jsx("div",{className:"footer_text text-center",children:e.jsx("p",{children:"Free classifieds platform to buy, sell, and bid worldwide. Join EzeAD and expand your reach! @EzeAd 2003-2025"})})]}),e.jsx("button",{className:"back-to-top","aria-label":"Back to top",children:e.jsx("i",{className:"fa-solid fa-chevron-up"})})]}),e.jsx("script",{src:"http://127.0.0.1:8001/widget/ezead-chat.js","data-widget-key":"56d1bbca-c726-42ca-a700-3145737761e6"})]})}export{as as default};
