var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var x=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function oe(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var se=/\/+/g;function ce(e,t){return typeof e==`object`&&e&&e.key!=null?oe(``+e.key):t.toString(36)}function le(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ue(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ue(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ce(e,0):a,x(o)?(i=``,c!=null&&(i=c.replace(se,`$&/`)+`/`),ue(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(se,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(x(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ce(a,u),c+=ue(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ce(a,u++),c+=ue(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ue(le(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function de(e,t,n){if(e==null)return e;var r=[],i=0;return ue(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function fe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var pe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function me(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,pe)}catch(e){pe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function he(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else me(he.bind(null,e))}var ge={map:de,forEach:function(e,t,n){de(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return de(e,function(){t++}),t},toArray:function(e){return de(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ge,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=he,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:fe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=me,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ie());else{var t=n(l);t!==null&&se(ee,t.startTime-e)}}}var te=!1,x=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(x),x=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&se(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():te=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function se(t,n){x=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(x),x=-1):h=!0,se(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var ee=null,te=null;function x(e,t,n){return e===n||e===t&&(ee=e,!0)}function ne(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),oe=Symbol.for(`react.portal`),se=Symbol.for(`react.fragment`),ce=Symbol.for(`react.strict_mode`),le=Symbol.for(`react.profiler`),ue=Symbol.for(`react.consumer`),de=Symbol.for(`react.context`),fe=Symbol.for(`react.forward_ref`),pe=Symbol.for(`react.suspense`),me=Symbol.for(`react.suspense_list`),he=Symbol.for(`react.memo`),ge=Symbol.for(`react.lazy`),_e=Symbol.for(`react.activity`),ve=Symbol.for(`react.legacy_hidden`),ye=Symbol.for(`react.memo_cache_sentinel`),be=Symbol.for(`react.view_transition`),xe=Symbol.for(`react.recoverable`),Se=Symbol.iterator;function Ce(e){return typeof e!=`object`||!e?null:(e=Se&&e[Se]||e[`@@iterator`],typeof e==`function`?e:null)}var we=Symbol.for(`react.client.reference`);function Te(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===we?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case se:return`Fragment`;case le:return`Profiler`;case ce:return`StrictMode`;case pe:return`Suspense`;case me:return`SuspenseList`;case _e:return`Activity`;case be:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case oe:return`Portal`;case de:return e.displayName||`Context`;case ue:return(e._context.displayName||`Context`)+`.Consumer`;case fe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case he:return t=e.displayName||null,t===null?Te(e.type)||`Memo`:t;case ge:t=e._payload,e=e._init;try{return Te(e(t))}catch{}}return null}var Ee=Array.isArray,w=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,T=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De={pending:!1,data:null,method:null,action:null},Oe=[],ke=-1;function Ae(e){return{current:e}}function je(e){0>ke||(e.current=Oe[ke],Oe[ke]=null,ke--)}function E(e,t){ke++,Oe[ke]=e.current,e.current=t}var Me=Ae(null),Ne=Ae(null),Pe=Ae(null),Fe=Ae(null);function Ie(e,t){switch(E(Pe,t),E(Ne,e),E(Me,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}je(Me),E(Me,e)}function Le(){je(Me),je(Ne),je(Pe)}function Re(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,E(Fe,e)),t=Me.current;var n=dp(t,e.type);t!==n&&(E(Ne,e),E(Me,n))}function ze(e){Ne.current===e&&(je(Me),je(Ne)),Fe.current===e&&(je(Fe),sh._currentValue=De)}var Be,Ve;function He(e){if(Be===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Be=t&&t[1]||``,Ve=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Be+e+Ve}var Ue=!1;function We(e,t){if(!e||Ue)return``;Ue=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ue=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?He(n):``}function Ge(e,t){switch(e.tag){case 26:case 27:case 5:return He(e.type);case 16:return He(`Lazy`);case 13:return e.child!==t&&t!==null?He(`Suspense Fallback`):He(`Suspense`);case 19:return He(`SuspenseList`);case 0:case 15:return We(e.type,!1);case 11:return We(e.type.render,!1);case 1:return We(e.type,!0);case 31:return He(`Activity`);case 30:return He(`ViewTransition`);default:return``}}function Ke(e){try{var t=``,n=null;do t+=Ge(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var qe=Object.prototype.hasOwnProperty,Je=t.unstable_scheduleCallback,Ye=t.unstable_cancelCallback,Xe=t.unstable_shouldYield,Ze=t.unstable_requestPaint,Qe=t.unstable_now,$e=t.unstable_getCurrentPriorityLevel,et=t.unstable_ImmediatePriority,tt=t.unstable_UserBlockingPriority,nt=t.unstable_NormalPriority,rt=t.unstable_LowPriority,it=t.unstable_IdlePriority,at=t.log,ot=t.unstable_setDisableYieldValue,st=null,ct=null;function lt(e){if(typeof at==`function`&&ot(e),ct&&typeof ct.setStrictMode==`function`)try{ct.setStrictMode(st,e)}catch{}}var ut=Math.clz32?Math.clz32:pt,dt=Math.log,ft=Math.LN2;function pt(e){return e>>>=0,e===0?32:31-(dt(e)/ft|0)|0}var mt=256,ht=262144,gt=4194304;function _t(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function vt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=_t(n))):i=_t(o):i=_t(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=_t(n))):i=_t(o)):i=_t(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function yt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function bt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ut(n),i=1<<r;t|=e[r],n&=~i}return t}function xt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function St(){var e=gt;return gt<<=1,!(gt&62914560)&&(gt=4194304),e}function Ct(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Tt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ut(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Et(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Et(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ut(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Dt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ut(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Ot(e,t){var n=t&-t;return n=n&42?1:kt(n),(n&(e.suspendedLanes|t))===0?n:0}function kt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function At(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function jt(){var e=T.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Mt(e,t){var n=T.p;try{return T.p=e,t()}finally{T.p=n}}var Nt=Math.random().toString(36).slice(2),Pt=`__reactFiber$`+Nt,Ft=`__reactProps$`+Nt,It=`__reactContainer$`+Nt,Lt=`__reactEvents$`+Nt,Rt=`__reactListeners$`+Nt,zt=`__reactHandles$`+Nt,Bt=`__reactResources$`+Nt,Vt=`__reactMarker$`+Nt,Ht=`__reactLoad$`+Nt;function Ut(e){delete e[Pt],delete e[Ft],delete e[Rt],delete e[zt]}function Wt(e){var t;if(t=e[Pt])return t;for(var n=e.parentNode;n;){if(t=n[It]||n[Pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Pt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Gt(e){if(e=e[Pt]||e[It]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Kt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function qt(e){var t=e[Bt];return t||=e[Bt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Jt(e){e[Vt]=!0}function Yt(e){e[Ht]=void 0}var Xt=new Set,Zt={};function Qt(e,t){$t(e,t),$t(e+`Capture`,t)}function $t(e,t){for(Zt[e]=t,e=0;e<t.length;e++)Xt.add(t[e])}var en=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),tn={},nn={};function rn(e){return qe.call(nn,e)?!0:qe.call(tn,e)?!1:en.test(e)?nn[e]=!0:(tn[e]=!0,!1)}var D=!1;function an(){var e=D;return D=!1,e}function on(e,t,n){if(rn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function sn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function cn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ln(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function un(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function dn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function fn(e){if(!e._valueTracker){var t=un(e)?`checked`:`value`;e._valueTracker=dn(e,t,``+e[t])}}function pn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=un(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var mn=/[\n"\\]/g;function hn(e){return e.replace(mn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function gn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ln(t)):e.value!==``+ln(t)&&(e.value=``+ln(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):vn(e,ln(n)):o===`number`&&e.value==t?vn(e,ln(e.value)):vn(e,ln(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ln(s):e.removeAttribute(`name`)}function _n(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){fn(e);return}n=n==null?``:``+ln(n),t=t==null?n:``+ln(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),fn(e)}function vn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function yn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ln(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function bn(e,t,n){t!=null&&(t=``+ln(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ln(n)}function xn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Ee(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=ln(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),fn(e)}function Sn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Cn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function wn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||Cn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function Tn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,D=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(wn(e,a,r),D=!0)}else for(var o in t)t.hasOwnProperty(o)&&wn(e,o,t[o])}function En(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Dn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),On=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kn(e){return On.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function O(){}var An=null;function jn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Mn=null,Nn=null;function Pn(e){var t=Gt(e);if(t&&(e=t.stateNode)){var n=e[Ft]||null;switch(e=t.stateNode,t.type){case`input`:if(gn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+hn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Ft]||null;if(!a)throw Error(i(90));gn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&pn(r)}break;case`textarea`:bn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&yn(e,!!n.multiple,t,!1)}}}var Fn=!1;function In(e,t,n){if(Fn)return e(t,n);Fn=!0;try{return e(t)}finally{if(Fn=!1,(Mn!==null||Nn!==null)&&(zd(),Mn&&(t=Mn,e=Nn,Nn=Mn=null,Pn(t),e)))for(t=0;t<e.length;t++)Pn(e[t])}}function Ln(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ft]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Rn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,zn=!1;if(Rn)try{var Bn={};Object.defineProperty(Bn,"passive",{get:function(){zn=!0}}),window.addEventListener(`test`,Bn,Bn),window.removeEventListener(`test`,Bn,Bn)}catch{zn=!1}var Vn=null,Hn=null,Un=null;function Wn(){if(Un)return Un;var e,t=Hn,n=t.length,r,i=`value`in Vn?Vn.value:Vn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Un=i.slice(e,1<r?1-r:void 0)}function Gn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Kn(){return!0}function qn(){return!1}function Jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Kn:qn,this.isPropagationStopped=qn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Kn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Kn)},persist:function(){},isPersistent:Kn}),t}var Yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xn=Jn(Yn),Zn=C({},Yn,{view:0,detail:0}),Qn=Jn(Zn),$n,er,tr,nr=C({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==tr&&(tr&&e.type===`mousemove`?($n=e.screenX-tr.screenX,er=e.screenY-tr.screenY):er=$n=0,tr=e),$n)},movementY:function(e){return`movementY`in e?e.movementY:er}}),rr=Jn(nr),ir=Jn(C({},nr,{dataTransfer:0})),ar=Jn(C({},Zn,{relatedTarget:0})),or=Jn(C({},Yn,{animationName:0,elapsedTime:0,pseudoElement:0})),sr=Jn(C({},Yn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),cr=Jn(C({},Yn,{data:0})),lr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ur={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},dr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function fr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=dr[e])?!!t[e]:!1}function pr(){return fr}var mr=Jn(C({},Zn,{key:function(e){if(e.key){var t=lr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Gn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?ur[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pr,charCode:function(e){return e.type===`keypress`?Gn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Gn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),hr=Jn(C({},nr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),gr=Jn(C({},Yn,{submitter:0})),_r=Jn(C({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pr})),vr=Jn(C({},Yn,{propertyName:0,elapsedTime:0,pseudoElement:0})),yr=Jn(C({},nr,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),br=Jn(C({},Yn,{newState:0,oldState:0,source:0})),xr=[9,13,27,32],Sr=Rn&&`CompositionEvent`in window,Cr=null;Rn&&`documentMode`in document&&(Cr=document.documentMode);var wr=Rn&&`TextEvent`in window&&!Cr,Tr=Rn&&(!Sr||Cr&&8<Cr&&11>=Cr),Er=` `,Dr=!1;function Or(e,t){switch(e){case`keyup`:return xr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function kr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Ar=!1;function jr(e,t){switch(e){case`compositionend`:return kr(t);case`keypress`:return t.which===32?(Dr=!0,Er):null;case`textInput`:return e=t.data,e===Er&&Dr?null:e;default:return null}}function Mr(e,t){if(Ar)return e===`compositionend`||!Sr&&Or(e,t)?(e=Wn(),Un=Hn=Vn=null,Ar=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return Tr&&t.locale!==`ko`?null:t.data;default:return null}}var Nr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Nr[e.type]:t===`textarea`}function Fr(e,t,n,r){Mn?Nn?Nn.push(r):Nn=[r]:Mn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Xn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Ir=null,Lr=null;function Rr(e){Vf(e,0)}function zr(e){if(pn(Kt(e)))return e}function Br(e,t){if(e===`change`)return t}var Vr=!1;if(Rn){var Hr;if(Rn){var Ur=`oninput`in document;if(!Ur){var Wr=document.createElement(`div`);Wr.setAttribute(`oninput`,`return;`),Ur=typeof Wr.oninput==`function`}Hr=Ur}else Hr=!1;Vr=Hr&&(!document.documentMode||9<document.documentMode)}function Gr(){Ir&&(Ir.detachEvent(`onpropertychange`,Kr),Lr=Ir=null)}function Kr(e){if(e.propertyName===`value`&&zr(Lr)){var t=[];Fr(t,Lr,e,jn(e)),In(Rr,t)}}function qr(e,t,n){e===`focusin`?(Gr(),Ir=t,Lr=n,Ir.attachEvent(`onpropertychange`,Kr)):e===`focusout`&&Gr()}function Jr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return zr(Lr)}function Yr(e,t){if(e===`click`)return zr(t)}function Xr(e,t){if(e===`input`||e===`change`)return zr(t)}function Zr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Qr=typeof Object.is==`function`?Object.is:Zr;function $r(e,t){if(Qr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!qe.call(t,i)||!Qr(e[i],t[i]))return!1}return!0}function ei(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ti(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ni(e,t){var n=ti(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ti(n)}}function ri(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ri(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ii(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ei(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=ei(e.document)}return t}function ai(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var oi=Rn&&`documentMode`in document&&11>=document.documentMode,si=null,ci=null,li=null,ui=!1;function di(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ui||si==null||si!==ei(r)||(r=si,`selectionStart`in r&&ai(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),li&&$r(li,r)||(li=r,r=Jf(ci,`onSelect`),0<r.length&&(t=new Xn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=si)))}function fi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var pi={animationend:fi(`Animation`,`AnimationEnd`),animationiteration:fi(`Animation`,`AnimationIteration`),animationstart:fi(`Animation`,`AnimationStart`),transitionrun:fi(`Transition`,`TransitionRun`),transitionstart:fi(`Transition`,`TransitionStart`),transitioncancel:fi(`Transition`,`TransitionCancel`),transitionend:fi(`Transition`,`TransitionEnd`)},mi={},hi={};Rn&&(hi=document.createElement(`div`).style,`AnimationEvent`in window||(delete pi.animationend.animation,delete pi.animationiteration.animation,delete pi.animationstart.animation),`TransitionEvent`in window||delete pi.transitionend.transition);function gi(e){if(mi[e])return mi[e];if(!pi[e])return e;var t=pi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in hi)return mi[e]=t[n];return e}var _i=gi(`animationend`),vi=gi(`animationiteration`),yi=gi(`animationstart`),bi=gi(`transitionrun`),xi=gi(`transitionstart`),Si=gi(`transitioncancel`),Ci=gi(`transitionend`),wi=new Map,Ti=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);Ti.push(`scrollEnd`);function Ei(e,t){wi.set(e,t),Qt(t,[e])}var Di=0;function Oi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Di++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function ki(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ai(e,t){return e=ki(e),t=ki(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var ji=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Mi=[],Ni=0,Pi=0;function Fi(){for(var e=Ni,t=Pi=Ni=0;t<e;){var n=Mi[t];Mi[t++]=null;var r=Mi[t];Mi[t++]=null;var i=Mi[t];Mi[t++]=null;var a=Mi[t];if(Mi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&zi(n,i,a)}}function Ii(e,t,n,r){Mi[Ni++]=e,Mi[Ni++]=t,Mi[Ni++]=n,Mi[Ni++]=r,Pi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Li(e,t,n,r){return Ii(e,t,n,r),Bi(e)}function Ri(e,t){return Ii(e,null,null,t),Bi(e)}function zi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ut(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Bi(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Vi={};function Hi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ui(e,t,n,r){return new Hi(e,t,n,r)}function Wi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gi(e,t){var n=e.alternate;return n===null?(n=Ui(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ki(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function qi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Wi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Me.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case _e:return e=Ui(31,n,t,a),e.elementType=_e,e.lanes=o,e;case se:return Ji(n.children,a,o,t);case ce:s=8,a|=24;break;case le:return e=Ui(12,n,t,a|2),e.elementType=le,e.lanes=o,e;case pe:return e=Ui(13,n,t,a),e.elementType=pe,e.lanes=o,e;case me:return e=Ui(19,n,t,a),e.elementType=me,e.lanes=o,e;case ve:case be:return e=a|32,e=Ui(30,n,t,e),e.elementType=be,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case de:s=10;break e;case ue:s=9;break e;case fe:s=11;break e;case he:s=14;break e;case ge:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ui(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Ji(e,t,n,r){return e=Ui(7,e,r,t),e.lanes=n,e}function Yi(e,t,n){return e=Ui(6,e,null,t),e.lanes=n,e}function Xi(e){var t=Ui(18,null,null,0);return t.stateNode=e,t}function Zi(e,t,n){return t=Ui(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qi=new WeakMap;function $i(e,t){if(typeof e==`object`&&e){var n=Qi.get(e);return n===void 0?(t={value:e,source:t,stack:Ke(t)},Qi.set(e,t),t):n}return{value:e,source:t,stack:Ke(t)}}var ea=[],ta=0,na=null,ra=0,ia=[],aa=0,oa=null,sa=1,ca=``;function k(e,t){ea[ta++]=ra,ea[ta++]=na,na=e,ra=t}function la(e,t,n){ia[aa++]=sa,ia[aa++]=ca,ia[aa++]=oa,oa=e;var r=sa;e=ca;var i=32-ut(r)-1;r&=~(1<<i),n+=1;var a=32-ut(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,sa=1<<32-ut(t)+i|n<<i|r,ca=a+e}else sa=1<<a|n<<i|r,ca=e}function A(e){e.return!==null&&(k(e,1),la(e,1,0))}function ua(e){for(;e===na;)na=ea[--ta],ea[ta]=null,ra=ea[--ta],ea[ta]=null;for(;e===oa;)oa=ia[--aa],ia[aa]=null,ca=ia[--aa],ia[aa]=null,sa=ia[--aa],ia[aa]=null}function da(e,t){ia[aa++]=sa,ia[aa++]=ca,ia[aa++]=oa,sa=t.id,ca=t.overflow,oa=e}var fa=null,j=null,M=!1,pa=null,ma=!1,ha=Error(i(519));function ga(e){throw xa($i(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ha}function _a(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Pt]=e,t[Ft]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),_n(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),xn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=O),t=!0):t=!1,t||ga(e,!0)}function va(e){for(fa=e.return;fa;)switch(fa.tag){case 5:case 31:case 13:ma=!1;return;case 27:case 3:ma=!0;return;default:fa=fa.return}}function ya(e){if(e!==fa)return!1;if(!M)return va(e),M=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&j&&ga(e),va(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));j=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));j=dm(e)}else t===27?(t=j,Sp(e.type)?(e=um,um=null,j=e):j=t):j=fa?lm(e.stateNode.nextSibling):null;return!0}function ba(){j=fa=null,M=!1}function N(){var e=pa;return e!==null&&(fd===null?fd=e:fd.push.apply(fd,e),pa=null),e}function xa(e){pa===null?pa=[e]:pa.push(e)}var Sa=Ae(null),Ca=null,wa=null;function Ta(e,t,n){E(Sa,t._currentValue),t._currentValue=n}function Ea(e){e._currentValue=Sa.current,je(Sa)}function Da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Oa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Da(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ka(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Qr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Fe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Oa(t,e,n,r),t.flags|=262144,e!==null}function Aa(e){for(e=e.firstContext;e!==null;){if(!Qr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Ca=e,wa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function P(e){return Na(Ca,e)}function Ma(e,t){return Ca===null&&ja(e),Na(e,t)}function Na(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},wa===null){if(e===null)throw Error(i(308));wa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wa=wa.next=t;return n}var Pa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Fa=t.unstable_scheduleCallback,Ia=t.unstable_NormalPriority,La={$$typeof:de,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ra(){return{controller:new Pa,data:new Map,refCount:0}}function za(e){e.refCount--,e.refCount===0&&Fa(Ia,function(){e.controller.abort()})}function Ba(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Va=null;function Ha(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ua=null,Wa=0,Ga=0,Ka=null;function qa(e,t){if(Ua===null){var n=Ua=[];Wa=0,Ga=Pf(),Ka={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Wa++,t.then(Ja,Ja),t}function Ja(){if(--Wa===0&&(Va=null,Ua!==null)){Ka!==null&&(Ka.status=`fulfilled`);var e=Ua;Ua=null,Ga=0,Ka=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ya(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Xa=w.S;w.S=function(e,t){if(hd=Qe(),typeof t==`object`&&t&&typeof t.then==`function`&&qa(e,t),Va!==null)for(var n=bf;n!==null;)Ba(n,Va),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ba(r,n),r=r.next;if(Ga!==0){r=Va,r===null&&(r=Va=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Xa!==null&&Xa(e,t)};var Za=Ae(null);function Qa(){var e=Za.current;return e===null?q.pooledCache:e}function $a(e,t){t===null?E(Za,Za.current):E(Za,t.pool)}function eo(){var e=Qa();return e===null?null:{parent:La._currentValue,pool:e}}var to=Error(i(460)),no=Error(i(474)),ro=Error(i(542)),io={then:function(){}};function ao(e){return e=e.status,e===`fulfilled`||e===`rejected`}function oo(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(O,O),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(O,O);else{if(e=q,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,uo(e),e}throw co=t,to}}function so(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(co=e,to):e}}var co=null;function lo(){if(co===null)throw Error(i(459));var e=co;return co=null,e}function uo(e){if(e===to||e===ro)throw Error(i(483))}var fo=null,po=0;function mo(e){var t=po;return po+=1,fo===null&&(fo=[]),oo(fo,e,t)}function ho(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function go(e,t){throw t.$$typeof===ie?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function _o(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Gi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Yi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===se?(e=d(e,t,n.props.children,r,n.key),ho(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ge&&so(i)===t.type)?(t=a(t,n.props),ho(t,n),t.return=e,t):(t=qi(n.type,n.key,n.props,null,e.mode,r),ho(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Zi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Ji(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Yi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=qi(t.type,t.key,t.props,null,e.mode,n),ho(n,t),n.return=e,n;case oe:return t=Zi(t,e.mode,n),t.return=e,t;case ge:return t=so(t),f(e,t,n)}if(Ee(t)||Ce(t))return t=Ji(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,mo(t),n);if(t.$$typeof===de)return f(e,Ma(e,t),n);go(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case oe:return n.key===i?u(e,t,n,r):null;case ge:return n=so(n),p(e,t,n,r)}if(Ee(n)||Ce(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,mo(n),r);if(n.$$typeof===de)return p(e,t,Ma(e,n),r);go(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case oe:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ge:return r=so(r),m(e,t,n,r,i)}if(Ee(r)||Ce(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,mo(r),i);if(r.$$typeof===de)return m(e,t,n,Ma(t,r),i);go(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),M&&k(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return M&&k(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),M&&k(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),M&&k(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return M&&k(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),M&&k(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===se&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ae:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===se){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),ho(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ge&&so(l)===r.type){n(e,r.sibling),c=a(r,o.props),ho(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===se?(c=Ji(o.props.children,e.mode,c,o.key),ho(c,o),c.return=e,e=c):(c=qi(o.type,o.key,o.props,null,e.mode,c),ho(c,o),c.return=e,e=c)}return s(e);case oe:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Zi(o,e.mode,c),c.return=e,e=c}return s(e);case ge:return o=so(o),_(e,r,o,c)}if(Ee(o))return h(e,r,o,c);if(Ce(o)){if(l=Ce(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,mo(o),c);if(o.$$typeof===de)return _(e,r,Ma(e,o),c);go(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Yi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{po=0;var i=_(e,t,n,r);return fo=null,i}catch(t){if(t===to||t===ro)throw t;var a=Ui(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var vo=_o(!0),yo=_o(!1),bo=!1;function xo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function So(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Co(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Bi(e),zi(e,null,n),t}return Ii(e,r,t,n),Bi(e)}function To(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}function Eo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Do=!1;function Oo(){if(Do){var e=Ka;if(e!==null)throw e}}function ko(e,t,n,r){Do=!1;var i=e.updateQueue;bo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===Ga&&(Do=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:bo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),od|=o,e.lanes=o,e.memoizedState=d}}function Ao(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function jo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Ao(n[e],t)}var Mo=Ae(null),No=Ae(0);function Po(e,t){e=id,E(No,e),E(Mo,t),id=e|t.baseLanes}function Fo(){E(No,id),E(Mo,Mo.current)}function Io(){id=No.current,je(Mo),je(No)}var Lo=Ae(null),Ro=null;function zo(e){var t=e.alternate;E(Wo,Wo.current&1),E(Lo,e),Ro===null&&(t===null||Mo.current!==null||t.memoizedState!==null)&&(Ro=e)}function Bo(e){E(Wo,Wo.current),E(Lo,e),Ro===null&&(Ro=e)}function Vo(e){e.tag===22?(E(Wo,Wo.current),E(Lo,e),Ro===null&&(Ro=e)):Ho()}function Ho(){E(Wo,Wo.current),E(Lo,Lo.current)}function Uo(e){je(Lo),Ro===e&&(Ro=null),je(Wo)}var Wo=Ae(0);function Go(e,t){E(Lo,Lo.current),E(Wo,t)}function Ko(e){je(Wo),je(Lo),Ro===e&&(Ro=null)}function qo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Jo=0,F=null,I=null,Yo=null,Xo=!1,Zo=!1,Qo=!1,$o=0,es=0,ts=null,ns=0;function rs(){throw Error(i(321))}function is(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Qr(e[n],t[n]))return!1;return!0}function as(e,t,n,r,i,a){return Jo=a,F=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,w.H=e===null||e.memoizedState===null?vc:yc,Qo=!1,a=n(r,i),Qo=!1,Zo&&(a=ss(t,n,r,i)),os(e),a}function os(e){w.H=_c;var t=I!==null&&I.next!==null;if(Jo=0,Yo=I=F=null,Xo=!1,es=0,ts=null,t)throw Error(i(300));e===null||Fc||(e=e.dependencies,e!==null&&Aa(e)&&(Fc=!0))}function ss(e,t,n,r){F=e;var a=0;do{if(Zo&&(ts=null),es=0,Zo=!1,25<=a)throw Error(i(301));if(a+=1,Yo=I=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}w.H=bc,o=t(n,r)}while(Zo);return o}function cs(){var e=w.H,t=e.useState()[0];return t=typeof t.then==`function`?hs(t):t,e=e.useState()[0],(I===null?null:I.memoizedState)!==e&&(F.flags|=1024),t}function ls(){var e=$o!==0;return $o=0,e}function us(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ds(e){if(Xo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Xo=!1}Jo=0,Yo=I=F=null,Zo=!1,es=$o=0,ts=null}function fs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yo===null?F.memoizedState=Yo=e:Yo=Yo.next=e,Yo}function ps(){if(I===null){var e=F.alternate;e=e===null?null:e.memoizedState}else e=I.next;var t=Yo===null?F.memoizedState:Yo.next;if(t!==null)Yo=t,I=e;else{if(e===null)throw F.alternate===null?Error(i(467)):Error(i(310));I=e,e={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},Yo===null?F.memoizedState=Yo=e:Yo=Yo.next=e}return Yo}function ms(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hs(e){var t=es;return es+=1,ts===null&&(ts=[]),e=oo(ts,e,t),t=F,(Yo===null?t.memoizedState:Yo.next)===null&&(t=t.alternate,w.H=t===null||t.memoizedState===null?vc:yc),e}function gs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return hs(e);if(e.$$typeof===xe)return;if(e.$$typeof===de)return P(e)}throw Error(i(438,String(e)))}function _s(e){var t=null,n=F.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=F.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ms(),F.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ye;return t.index++,n}function vs(e,t){return typeof t==`function`?t(e):t}function ys(e){return bs(ps(),I,e)}function bs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Jo&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ga&&(d=!0);else if((Jo&p)===p){u=u.next,p===Ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,F.lanes|=p,od|=p;f=u.action,Qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,F.lanes|=f,od|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Qr(o,e.memoizedState)&&(Fc=!0,d&&(n=Ka,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function xs(e){var t=ps(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Qr(o,t.memoizedState)||(Fc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ss(e,t,n){var r=F,a=ps(),o=M;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Qr((I||a).memoizedState,n);if(s&&(a.memoizedState=n,Fc=!0),a=a.queue,qs(Ts.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Yo!==null&&!!(Yo.memoizedState.tag&1),Hs(e?9:8,{destroy:void 0},ws.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||Jo&127||Cs(r,t,n)}return n}function Cs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=F.updateQueue,t===null?(t=ms(),F.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ws(e,t,n,r){t.value=n,t.getSnapshot=r,Es(t)&&Ds(e)}function Ts(e,t,n){return n(function(){Es(t)&&Ds(e)})}function Es(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Qr(e,n)}catch{return!0}}function Ds(e){var t=Ri(e,2);t!==null&&Pd(t,e,2)}function Os(e){var t=fs();if(typeof e==`function`){var n=e;if(e=n(),Qo){lt(!0);try{n()}finally{lt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vs,lastRenderedState:e},t}function ks(e,t,n,r){return e.baseState=n,bs(e,I,typeof r==`function`?r:vs)}function As(e,t,n,r,a){if(mc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};w.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,js(t,o)):(o.next=n.next,t.pending=n.next=o)}}function js(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=w.T,o={};o.types=a===null?null:a.types,w.T=o;try{var s=n(i,r),c=w.S;c!==null&&c(o,s),Ms(e,t,s)}catch(n){Ps(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),w.T=a}}else try{a=n(i,r),Ms(e,t,a)}catch(n){Ps(e,t,n)}}function Ms(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Ns(e,t,n)},function(n){return Ps(e,t,n)}):Ns(e,t,n)}function Ns(e,t,n){t.status=`fulfilled`,t.value=n,Fs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,js(e,n)))}function Ps(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Fs(t),t=t.next;while(t!==r)}e.action=null}function Fs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Is(e,t){return t}function Ls(e,t){if(M){var n=q.formState;if(n!==null){e:{var r=F;if(M){if(j){t:{for(var i=j,a=ma;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){j=lm(i.nextSibling),r=i.data===`F!`;break e}}ga(r)}r=!1}r&&(t=n[0])}}return n=fs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Is,lastRenderedState:t},n.queue=r,n=B.bind(null,F,r),r.dispatch=n,r=Os(!1),a=pc.bind(null,F,!1,r.queue),r=fs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=As.bind(null,F,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Rs(e){return zs(ps(),I,e)}function zs(e,t,n){if(t=bs(e,t,Is)[0],e=ys(vs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=hs(t)}catch(e){throw e===to?ro:e}else r=t;t=ps();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(F.flags|=2048,Hs(9,{destroy:void 0},Bs.bind(null,i,n),null)),[r,a,e]}function Bs(e,t){e.action=t}function Vs(e){var t=ps(),n=I;if(n!==null)return zs(t,n,e);ps(),t=t.memoizedState,n=ps();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Hs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=F.updateQueue,t===null&&(t=ms(),F.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Us(){return ps().memoizedState}function Ws(e,t,n,r){var i=fs();F.flags|=e,i.memoizedState=Hs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Gs(e,t,n,r){var i=ps();r=r===void 0?null:r;var a=i.memoizedState.inst;I!==null&&r!==null&&is(r,I.memoizedState.deps)?i.memoizedState=Hs(t,a,n,r):(F.flags|=e,i.memoizedState=Hs(1|t,a,n,r))}function Ks(e,t){Ws(8390656,8,e,t)}function qs(e,t){Gs(2048,8,e,t)}function Js(e){F.flags|=4;var t=F.updateQueue;if(t===null)t=ms(),F.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ys(e){var t=ps().memoizedState;return Js({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Xs(e,t){return Gs(4,2,e,t)}function Zs(e,t){return Gs(4,4,e,t)}function Qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function $s(e,t,n){n=n==null?null:n.concat([e]),Gs(4,4,Qs.bind(null,t,e),n)}function ec(){}function tc(e,t){var n=ps();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&is(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function nc(e,t){var n=ps();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&is(t,r[1]))return r[0];if(r=e(),Qo){lt(!0);try{e()}finally{lt(!1)}}return n.memoizedState=[r,t],r}function rc(e,t,n){return n===void 0||Jo&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),F.lanes|=e,od|=e,n)}function L(e,t,n,r){return Qr(n,t)?n:Mo.current===null?!(Jo&106)||Jo&0x40000000&&!(Y&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),F.lanes|=e,od|=e,t):(e=rc(e,n,r),Qr(e,t)||(Fc=!0),e)}function ic(e,t,n,r,i){var a=T.p;T.p=a!==0&&8>a?a:8;var o=w.T,s={};s.types=o===null?null:o.types,w.T=s,pc(e,!1,t,n);try{var c=i(),l=w.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,Ya(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{T.p=a,o!==null&&s.types!==null&&(o.types=s.types),w.T=o}}function ac(){}function R(e,t,n,r){if(e.tag!==5)throw Error(i(476));ic(e,oc(e).queue,t,De,n===null?ac:function(){return sc(e),n(r)})}function oc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:De,baseState:De,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vs,lastRenderedState:De},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function sc(e){var t=oc(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function cc(){return P(sh)}function lc(){return ps().memoizedState}function uc(){return ps().memoizedState}function z(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=Co(n);var r=wo(t,e,n);r!==null&&(Pd(r,t,n),To(r,t,n)),t={cache:Ra()},e.payload=t;return}t=t.return}}function dc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=Li(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function B(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Qr(s,o))return Ii(e,t,i,0),q===null&&Fi(),!1}catch{}if(n=Li(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(i(479))}else t=Li(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===F||t!==null&&t===F}function hc(e,t){Zo=Xo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Dt(e,n)}}var _c={readContext:P,use:gs,useCallback:rs,useContext:rs,useEffect:rs,useImperativeHandle:rs,useLayoutEffect:rs,useInsertionEffect:rs,useMemo:rs,useReducer:rs,useRef:rs,useState:rs,useDebugValue:rs,useDeferredValue:rs,useTransition:rs,useSyncExternalStore:rs,useId:rs,useHostTransitionStatus:rs,useFormState:rs,useActionState:rs,useOptimistic:rs,useMemoCache:rs,useCacheRefresh:rs,useEffectEvent:rs},vc={readContext:P,use:gs,useCallback:function(e,t){return fs().memoizedState=[e,t===void 0?null:t],e},useContext:P,useEffect:Ks,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Ws(4194308,4,Qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ws(4194308,4,e,t)},useInsertionEffect:function(e,t){Ws(4,2,e,t)},useMemo:function(e,t){var n=fs();t=t===void 0?null:t;var r=e();if(Qo){lt(!0);try{e()}finally{lt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=fs();if(n!==void 0){var i=n(t);if(Qo){lt(!0);try{n(t)}finally{lt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=dc.bind(null,F,e),[r.memoizedState,e]},useRef:function(e){var t=fs();return e={current:e},t.memoizedState=e},useState:function(e){e=Os(e);var t=e.queue,n=B.bind(null,F,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ec,useDeferredValue:function(e,t){return rc(fs(),e,t)},useTransition:function(){var e=Os(!1);return e=ic.bind(null,F,e.queue,!0,!1),fs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=F,a=fs();if(M){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||Cs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Ks(Ts.bind(null,r,o,e),[e]),r.flags|=2048,Hs(9,{destroy:void 0},ws.bind(null,r,o,n,t),null),n},useId:function(){var e=fs(),t=q.identifierPrefix;if(M){var n=ca,r=sa;n=(r&~(1<<32-ut(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=$o++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=ns++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:cc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e){var t=fs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,F,!0,n),n.dispatch=t,[e,t]},useMemoCache:_s,useCacheRefresh:function(){return fs().memoizedState=z.bind(null,F)},useEffectEvent:function(e){var t=fs(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:P,use:gs,useCallback:tc,useContext:P,useEffect:qs,useImperativeHandle:$s,useInsertionEffect:Xs,useLayoutEffect:Zs,useMemo:nc,useReducer:ys,useRef:Us,useState:function(){return ys(vs)},useDebugValue:ec,useDeferredValue:function(e,t){return L(ps(),I.memoizedState,e,t)},useTransition:function(){var e=ys(vs)[0],t=ps().memoizedState;return[typeof e==`boolean`?e:hs(e),t]},useSyncExternalStore:Ss,useId:lc,useHostTransitionStatus:cc,useFormState:Rs,useActionState:Rs,useOptimistic:function(e,t){return ks(ps(),I,e,t)},useMemoCache:_s,useCacheRefresh:uc,useEffectEvent:Ys},bc={readContext:P,use:gs,useCallback:tc,useContext:P,useEffect:qs,useImperativeHandle:$s,useInsertionEffect:Xs,useLayoutEffect:Zs,useMemo:nc,useReducer:xs,useRef:Us,useState:function(){return xs(vs)},useDebugValue:ec,useDeferredValue:function(e,t){var n=ps();return I===null?rc(n,e,t):L(n,I.memoizedState,e,t)},useTransition:function(){var e=xs(vs)[0],t=ps().memoizedState;return[typeof e==`boolean`?e:hs(e),t]},useSyncExternalStore:Ss,useId:lc,useHostTransitionStatus:cc,useFormState:Vs,useActionState:Vs,useOptimistic:function(e,t){var n=ps();return I===null?(n.baseState=e,[e,n.queue.dispatch]):ks(n,I,e,t)},useMemoCache:_s,useCacheRefresh:uc,useEffectEvent:Ys};function V(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=Co(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=wo(e,i,r),t!==null&&(Pd(t,e,r),To(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=Co(n);r.tag=2,t!=null&&(r.callback=t),t=wo(e,r,n),t!==null&&(Pd(t,e,n),To(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!$r(n,r)||!$r(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){ji(e)}function Ec(e){console.error(e)}function Dc(e){ji(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=Co(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=Co(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(vd===null?vd=new Set([this]):vd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ka(t,n,a,!0),n=Lo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ro===null?Kd():n.alternate===null&&ad===0&&(ad=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===io?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===io?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(M)return t=Lo.current,t===null?(r!==ha&&(t=Error(i(423),{cause:r}),xa($i(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=$i(r,n),a=Ac(e.stateNode,r,a),Eo(e,a),ad!==4&&(ad=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ha&&(e=Error(i(422),{cause:r}),xa($i(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=$i(o,n),dd===null?dd=[o]:dd.push(o),ad!==4&&(ad=2),t===null)return!0;r=$i(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ac(n.stateNode,r,e),Eo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(vd===null||!vd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=jc(a),Mc(a,e,n,r),Eo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(i(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?yo(t,null,n,r):vo(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ja(t),r=as(e,t,n,o,a,i),s=ls(),e!==null&&!Fc?(us(e,t,i),dl(e,t,i)):(M&&s&&A(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Wi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=qi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?$r:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Gi(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if($r(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&$a(t,a===null?null:a.cachePool),a===null?Fo():Po(t,a),Vo(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&$a(t,null),Fo(),Ho()):($a(t,a.cachePool),Po(t,a),Ho(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=Qa();return a=a===null?null:{parent:La._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&$a(t,null),Fo(),Vo(t),e!==null&&ka(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return vo(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Uo(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(M){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Bo(t),(e=j)?(e=am(e,ma),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oa===null?null:{id:sa,overflow:ca},retryLane:536870912,hydrationErrors:null},n=Xi(e),n.return=t,t.child=n,fa=t,j=null)):e=null,e===null)throw ga(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Bo(t),a){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Fc||ka(e,t,n,!1),a=(n&e.childLanes)!==0,Fc||a){if(Mo.current===null){if(r=q,r!==null&&(s=Ot(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,Ri(e,s),Pd(r,e,s),Pc;Kd()}t=Wc(e,t,n)}else e=o.treeContext,j=lm(s.nextSibling),fa=t,M=!0,pa=null,ma=!1,e!==null&&da(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Gi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return ja(t),n=as(e,t,n,r,void 0,i),r=ls(),e!==null&&!Fc?(us(e,t,i),dl(e,t,i)):(M&&r&&A(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return ja(t),t.updateQueue=null,n=ss(t,r,n,i),os(e),r=ls(),e!==null&&!Fc?(us(e,t,a),dl(e,t,a)):(M&&r&&A(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(ja(t),t.stateNode===null){var a=Vi,o=n.contextType;typeof o==`object`&&o&&(a=P(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},xo(t),o=n.contextType,a.context=typeof o==`object`&&o?P(o):Vi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(V(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),ko(t,r,a,i),Oo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Vi,typeof u==`object`&&u&&(o=P(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),bo=!1;var f=t.memoizedState;a.state=f,ko(t,r,a,i),Oo(),l=t.memoizedState,s||f!==l||bo?(typeof d==`function`&&(V(t,n,d,r),l=t.memoizedState),(c=bo||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,So(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Vi,typeof l==`object`&&l&&(c=P(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),bo=!1,f=t.memoizedState,a.state=f,ko(t,r,a,i),Oo();var p=t.memoizedState;o!==d||f!==p||bo||e!==null&&e.dependencies!==null&&Aa(e.dependencies)?(typeof s==`function`&&(V(t,n,s,r),p=t.memoizedState),(u=bo||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Aa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=vo(t,e.child,null,i),t.child=vo(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return ba(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:eo()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ld),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Wo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(M){if(i?zo(t):Ho(),(e=j)?(e=am(e,ma),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:oa===null?null:{id:sa,overflow:ca},retryLane:536870912,hydrationErrors:null},n=Xi(e),n.return=t,t.child=n,fa=t,j=null)):e=null,e===null)throw ga(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ho(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=Ji(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(zo(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Ho(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Gi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ji(i,a,n,null),i.flags|=2):i=Gi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=eo():(s=La._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(zo(t),n=e.child,e=n.sibling,n=Gi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Ui(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return vo(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(zo(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Ho(),o=a.fallback,s=t.mode,a=nl({mode:`visible`,children:a.children},s),o=Ji(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,vo(t,e.child,null,c),a=t.child,a.memoizedState=Qc(c),a.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,a)):(Ho(),t.child=e.child,t.flags|=128,null);if(zo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,xa({value:a,source:null,stack:null})),rl(e,t,c)}if(Fc||ka(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Mo.current!==null)return rl(e,t,c);if(r=q,r!==null&&(a=Ot(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,Ri(e,a),Pd(r,e,a),Pc;return om(o)||Kd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,j=lm(o.nextSibling),fa=t,M=!0,pa=null,ma=!1,e!==null&&da(t,e),t=tl(t,a.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Da(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&qo(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Wo.current;if(t.flags&128)return Go(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Go(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=M?ra:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&qo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return Ta(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),od|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ka(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Gi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Aa(e)))}function pl(e,t,n){switch(t.tag){case 3:Ie(t,t.stateNode.containerInfo),Ta(t,La,e.memoizedState.cache),ba();break;case 27:case 5:Re(t);break;case 4:Ie(t,t.stateNode.containerInfo);break;case 10:Ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Bo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return zo(t),t.flags|=128,null;r=ka(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(zo(t),e=dl(e,t,n),e===null?null:e.sibling)}zo(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ka(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Go(t,Wo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:Ta(t,La,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,M&&t.flags&1048576&&la(t,ra,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=so(t.elementType),t.type=e,typeof e==`function`)Wi(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===fe){t.tag=11,t=Lc(null,t,e,r,n);break e}if(a===he){t.tag=14,t=Rc(null,t,e,r,n);break e}if(a===de){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=Te(e)||e,Error(i(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=wc(r,t.pendingProps),Yc(e,t,r,a,n);case 3:e:{if(Ie(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,So(e,t),ko(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Ta(t,La,r),r!==o.cache&&Oa(t,[La],n,!0),Oo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==a){a=$i(Error(i(424)),t),xa(a),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,j=lm(e.firstChild),fa=t,M=!0,pa=null,ma=!0,n=yo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ba(),r===a){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:M||(t.stateNode=fp(t.type,t.pendingProps,Pe.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Re(t),e===null&&M&&(r=t.stateNode=hm(t.type,t.pendingProps,Pe.current),fa=t,ma=!0,a=j,Sp(t.type)?(um=a,j=lm(r.firstChild)):j=a),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&M&&((a=r=j)&&(r=rm(r,t.type,t.pendingProps,ma),r===null?a=!1:(t.stateNode=r,fa=t,j=lm(r.firstChild),ma=!1,a=!0)),a||ga(t)),Re(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=as(e,t,cs,null,null,n),sh._currentValue=a),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&M&&((e=n=j)&&(n=im(n,t.pendingProps,ma),n===null?e=!1:(t.stateNode=n,fa=t,j=null,e=!0)),e||ga(t)),null;case 13:return el(e,t,n);case 4:return Ie(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=vo(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ja(t),a=P(a),r=r(a),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return ja(t),r=P(La),e===null?(a=Qa(),a===null&&(a=q,o=Ra(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},xo(t),Ta(t,La,a)):((e.lanes&n)!==0&&(So(e,t),ko(t,null,null,n),Oo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Ta(t,La,r),r!==a.cache&&Oa(t,[La],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ta(t,La,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:M&&A(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw co=io,no}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw co=io,no}}function H(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:St(),e.lanes|=t,ud|=t)}function vl(e,t){if(!M)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function yl(e,t,n){var r=t.pendingProps;switch(ua(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Ea(La),Le(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ya(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,N())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(hl(t),o===null?(U(t),gl(t,a,null,r,n)):(U(t),_l(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(hl(t),U(t),_l(t,o)):(e=e.memoizedProps,e!==r&&hl(t),U(t),gl(t,a,e,r,n)),null;case 27:if(ze(t),n=Pe.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),t.subtreeFlags&=-33554433,null}e=Me.current,ya(t)?_a(t,e):(e=hm(a,r,n),t.stateNode=e,hl(t))}return U(t),t.subtreeFlags&=-33554433,null;case 5:if(ze(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),t.subtreeFlags&=-33554433,null}if(o=Me.current,ya(t))_a(t,o);else{var s=lp(Pe.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Pt]=t,o[Ft]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return U(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=Pe.current,ya(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=fa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Pt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ga(t,!0)}else e=lp(e).createTextNode(r),e[Pt]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ya(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Pt]=t}else ba(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=N(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Uo(t),t):(Uo(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ya(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Pt]=t}else ba(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=N(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Uo(t),t):(Uo(t),null)}return Uo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),H(t,t.updateQueue),U(t),null);case 4:return Le(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,U(t),null;case 10:return Ea(t.type),U(t),null;case 19:if(Ko(t),r=t.memoizedState,r===null)return U(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)vl(r,!1);else{if(ad!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=qo(e),o!==null){for(t.flags|=128,vl(r,!1),e=o.updateQueue,t.updateQueue=e,H(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ki(n,e),n=n.sibling;return Go(t,Wo.current&1|2),M&&k(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Qe()>gd&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=qo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,H(t,e),vl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!M)return U(t),null}else 2*Qe()-r.renderingStartTime>gd&&n!==536870912&&(t.flags|=128,a=!0,vl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Qe(),e.sibling=null,o=Wo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||M?Go(t,o):(n=o,E(Lo,t),E(Wo,n),Ro===null&&(Ro=t)),M&&k(t,r.treeForkCount),e}return U(t),null;case 22:case 23:return Uo(t),Io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&H(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&je(Za),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ea(La),U(t),null;case 25:return null;case 30:return t.flags|=33554432,U(t),null}throw Error(i(156,t.tag))}function bl(e,t){switch(ua(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ea(La),Le(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ze(t),null;case 31:if(t.memoizedState!==null){if(Uo(t),t.alternate===null)throw Error(i(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Uo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ba()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Le(),null;case 10:return Ea(t.type),null;case 22:case 23:return Uo(t),Io(),e!==null&&je(Za),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ea(La),null;default:return null}}function xl(e,t){switch(ua(t),t.tag){case 3:Ea(La),Le();break;case 26:case 27:case 5:ze(t);break;case 4:Le();break;case 31:t.memoizedState!==null&&Uo(t);break;case 13:Uo(t);break;case 19:Ko(t);break;case 10:Ea(t.type);break;case 22:case 23:Uo(t),Io(),e!==null&&je(Za);break;case 24:Ea(La)}}function Sl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Cl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function wl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jo(t,n)}catch(t){Z(e,e.return,t)}}}function Tl(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function El(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Oi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Dl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Ol(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function kl(e){for(var t=e.return;t!==null&&(Ml(t)&&em(e.stateNode,t.stateNode),!jl(t));)t=t.return}function Al(e){for(var t=e.return;t!==null&&(Ml(t)&&tm(e.stateNode,t.stateNode),!jl(t));)t=t.return}function jl(e){return e.tag===5||e.tag===3||e.tag===27}function Ml(e){return e&&e.tag===7&&e.stateNode!==null}function Nl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Pl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ft]=t}catch(t){Z(e,e.return,t)}}function Fl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Il(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ll(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=O)),Ol(e,r),D=!0;else if(i!==4&&(i===27&&(Ol(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ll(e,t,n,r),e=e.sibling;e!==null;)Ll(e,t,n,r),e=e.sibling}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Ol(e,r),D=!0;else if(i!==4&&(i===27&&(Ol(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Pt]=e,t[Ft]=n}catch(t){Z(e,e.return,t)}}var Bl=!1,Vl=null;function Hl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Bl=!0)}var Ul=null;function Wl(){var e=Ul;return Ul=null,e}var Gl=0;function Kl(e,t,n,r,i){return Gl=0,ql(e.child,t,n,r,i)}function ql(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Bl=!0,Tp(o,Gl===0?t:t+`_`+Gl,n),Gl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||ql(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Jl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Jl(e.child,t),e=e.sibling}function Yl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Yl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ai(t.default,t.share),t!==`none`&&(Kl(e,n,t,null,!1)||Jl(e.child,!1))}e=e.sibling}}function Xl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Oi(r,n),a=Ai(r.default,n.paired?r.share:r.enter);a===`none`?Yl(e):Kl(e,i,a,null,!1)?(Yl(e),n.paired||t||Nd(e,r.onEnter)):Jl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xl(e,t),e=e.sibling;else Yl(e)}function Zl(e){if(Vl!==null&&Vl.size!==0){var t=Vl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ai(n.default,n.share);if(a!==`none`&&(Kl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Jl(e.child,!1)),t.delete(r),t.size===0)break}}}Zl(e)}e=e.sibling}}}function Ql(e){if(e.tag===30){var t=e.memoizedProps,n=Oi(t,e.stateNode),r=Vl===null?void 0:Vl.get(n),i=Ai(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Kl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Vl.delete(n),Nd(e,t.onShare)):Jl(e.child,!1)),Vl!==null&&Zl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e),e=e.sibling;else Vl!==null&&Zl(e)}function $l(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Oi(t,e.stateNode);t=Ai(t.default,t.update),e.flags&=-5,t!==`none`&&Kl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&$l(e);e=e.sibling}}function eu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Jl(e.child,!1))}eu(e)}e=e.sibling}}function tu(e){if(e.tag===30)e.stateNode.paired=null,Jl(e.child,!1),eu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tu(e),e=e.sibling;else eu(e)}function nu(e){for(e=e.child;e!==null;)e.tag===30?Jl(e.child,!1):e.subtreeFlags&33554432&&nu(e),e=e.sibling}function ru(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Gl<a.length){var l=a[Gl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Gl===0?n:n+`_`+Gl,i),s&&e.flags&4||(Ul===null&&(Ul=[]),Ul.push(c,Gl===0?r:r+`_`+Gl,t.memoizedProps)),Gl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:ru(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function iu(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Oi(n,r),a=Ai(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Gl=0,i=ru(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&iu(e,t);e=e.sibling}}var W=!1,G=!1,au=!1,ou=!1,su=typeof WeakSet==`function`?WeakSet:Set,cu=null,lu=!1,uu=!1,du=!1,fu=!1;function pu(e,t,n){if(e=e.containerInfo,sp=gh,e=ii(e),ai(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,cu=t,t=n?9270:1024;cu!==null;){if(e=cu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Ql(r[a]);if(e.alternate===null&&e.flags&2)n&&Hl(e),mu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Ql(r),mu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Hl(e),mu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cu=r):(n&&$l(e),mu(n))}}Vl=null}function mu(e){for(;cu!==null;){var t=cu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=wc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Oi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ai(a.default,a.update),a!==`none`&&Kl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,cu=r;break}cu=t.return}}function hu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Fu(e,n),r&4&&Sl(5,n);break;case 1:if(Fu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&wl(n),r&512&&El(n,n.return);break;case 3:if(Fu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{jo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&zl(n);case 26:case 5:Fu(e,n),t===null&&r&4&&Nl(n),r&512&&El(n,n.return);break;case 12:Fu(e,n);break;case 31:Fu(e,n),r&4&&wu(e,n);break;case 13:Fu(e,n),r&4&&Tu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||W,!r){var a=t!==null&&t.memoizedState!==null||G;t=W,i=G,W=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Lu(e,n,r)):Fu(e,n),W=t,G=i}break;case 30:Fu(e,n),r&512&&El(n,n.return);break;case 7:r&512&&El(n,n.return);default:Fu(e,n)}}function gu(e,t){for(e=e.child;e!==null;)_u(e,t),e=e.sibling}function _u(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,D=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gu(e,t);break;default:gu(e,t)}}function vu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_u(n,r);break e;case 22:n.memoizedState===null&&vu(n,r);break e;default:vu(n,r)}}e=e.sibling}}function yu(e){var t=e.alternate;t!==null&&(e.alternate=null,yu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ut(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bu=null,xu=!1;function Su(e,t,n){for(n=n.child;n!==null;)Cu(e,t,n),n=n.sibling}function Cu(e,t,n){if(ct&&typeof ct.onCommitFiberUnmount==`function`)try{ct.onCommitFiberUnmount(st,n)}catch{}switch(n.tag){case 26:G||Dl(n,t),Su(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:G||Dl(n,t),Al(n);var r=bu,i=xu;Sp(n.type)&&(bu=n.stateNode,xu=!1),Su(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),bu=r,xu=i;break;case 5:G||Dl(n,t),Al(n);case 6:if(n.tag===6&&Al(n),r=bu,i=xu,bu=null,Su(e,t,n),bu=r,xu=i,bu!==null){if(xu)try{(bu.nodeType===9?bu.body:bu.nodeName===`HTML`?bu.ownerDocument.body:bu).removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}else try{bu.removeChild(n.stateNode),D=!0}catch(e){Z(n,t,e)}}break;case 18:bu!==null&&(xu?(e=bu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(bu,n.stateNode));break;case 4:r=bu,i=xu,bu=n.stateNode.containerInfo,xu=!0,Su(e,t,n),bu=r,xu=i;break;case 0:case 11:case 14:case 15:Cl(2,n,t),G||Cl(4,n,t),Su(e,t,n);break;case 1:G||(Dl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Tl(n,t,r)),Su(e,t,n);break;case 21:Su(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,Su(e,t,n),G=r;break;case 30:Dl(n,t),Su(e,t,n);break;case 7:G||Dl(n,t),Su(e,t,n);break;default:Su(e,t,n)}}function wu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Eu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new su),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new su),t;default:throw Error(i(435,e.tag))}}function Du(e,t){var n=Eu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Ou(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){bu=l.stateNode,xu=!1;break e}break;case 5:bu=l.stateNode,xu=!1;break e;case 3:case 4:bu=l.stateNode.containerInfo,xu=!0;break e}l=l.return}if(bu===null)throw Error(i(160));Cu(s,c,o),bu=null,xu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Au(t,e,n),t=t.sibling}var ku=null;function Au(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Ou(t,e,n),ju(e),a&4&&(Cl(3,e,e.return),Sl(3,e),Cl(5,e,e.return));break;case 1:Ou(t,e,n),ju(e),a&512&&(G||r===null||Dl(r,r.return)),a&64&&W&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ku,Ou(t,e,n),ju(e),a&512&&(G||r===null||Dl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(W)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Vt]||r[Pt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Pt]=e,Jt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Pt]=e,Jt(r),t=r}e.stateNode=t}}else W||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Pl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||G||t.parentNode.removeChild(t)):a.count--,n===null?W||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Ou(t,e,n),ju(e),a&512&&(G||r===null||Dl(r,r.return)),r!==null&&a&4&&Pl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=au,au=!1,Ou(t,e,n),au=o,ju(e),a&512&&(G||r===null||Dl(r,r.return)),e.flags&32){t=e.stateNode;try{Sn(t,``),D=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Pl(e,t,r===null?t:r.memoizedProps)),a&1024&&(ou=!0);break;case 6:if(Ou(t,e,n),ju(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,D=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(D=!1,Wm=null,o=ku,ku=bm(t.containerInfo),Ou(t,e,n),ku=o,ju(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}ou&&(ou=!1,Mu(e)),D=!1;break;case 4:a=au,au=W,r=an(),o=ku,ku=bm(e.stateNode.containerInfo),Ou(t,e,n),ju(e),ku=o,D&&uu&&(du=!0),D=r,au=a;break;case 12:Ou(t,e,n),ju(e);break;case 31:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 13:Ou(t,e,n),ju(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(md=Qe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=W,l=G,u=au;W=c||o,au=u||o,G=l||s,Ou(t,e,n),G=l,au=u,W=c,ju(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||W||G||(t=s||G,n=W,r=G,W=o||W,G=t,Iu(e,2),W=n,G=r),!o&&au||gu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Du(e,n))));break;case 19:Ou(t,e,n),ju(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Du(e,t)));break;case 30:a&512&&(G||r===null||Dl(r,r.return)),a=an(),o=uu,s=(n&335544064)===n,c=e.memoizedProps,uu=s&&Ai(c.default,c.update)!==`none`,Ou(t,e,n),ju(e),s&&r!==null&&D&&(e.flags|=4),uu=o,D=a;break;case 21:break;case 7:a&512&&(G||r===null||Dl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Ou(t,e,n),ju(e)}}function ju(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Fl(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Ml(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(jl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;Rl(e,Il(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(Sn(l,``),n.flags&=-33),Rl(e,Il(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ll(e,Il(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Mu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Mu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Nu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Pu(t,e),t=t.sibling;else iu(t,!1)}function Pu(e,t){var n=e.alternate;if(n===null)Xl(e,!1);else switch(e.tag){case 3:if(fu=lu=!1,Wl(),Nu(t,e),!lu&&!du){if(e=Ul,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fu=!0}Ul=null;break;case 5:Nu(t,e);break;case 4:r=lu,lu=!1,Nu(t,e),lu&&(du=!0),lu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Nu(t,e):Xl(e,!1));break;case 30:r=lu,i=Wl(),lu=!1,Nu(t,e),lu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Oi(a,o),o=Oi(n.memoizedProps,o);var s=Ai(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Gl=0,t=ru(e,n,t,o,s,a,!0),Gl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Ul=i):i!==null&&(i.push.apply(i,Ul),Ul=i),lu=e.flags&32?!0:r;break;default:Nu(t,e)}}function Fu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hu(e,t.alternate,t),t=t.sibling}function Iu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Cl(4,n,n.return),Iu(n,r);break;case 1:Dl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Tl(n,n.return,i),Iu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Dl(n,n.return),n.tag!==5&&n.tag!==27||Al(n),Iu(n,r);break;case 6:Al(n);break;case 26:Dl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Iu(n,r);break;case 22:n.memoizedState===null&&Iu(n,r);break;case 30:Dl(n,n.return),Iu(n,r);break;case 7:Dl(n,n.return);default:Iu(n,r)}e=e.sibling}}function Lu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Lu(i,a,n),Sl(4,a);break;case 1:if(Lu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Ao(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&wl(a),El(a,a.return);break;case 27:n&2&&zl(a);case 5:a.tag!==5&&a.tag!==27||kl(a),Lu(i,a,n),s&&r===null&&o&4&&Nl(a),El(a,a.return);break;case 6:kl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||W||Km(bm(c.ownerDocument),a.type,c),Lu(i,a,n),s&&r===null&&o&4&&Nl(a),El(a,a.return);break;case 12:Lu(i,a,n);break;case 31:Lu(i,a,n),s&&o&4&&wu(i,a);break;case 13:Lu(i,a,n),s&&o&4&&Tu(i,a);break;case 22:a.memoizedState===null&&Lu(i,a,n),El(a,a.return);break;case 30:Lu(i,a,n),El(a,a.return);break;case 7:El(a,a.return);default:Lu(i,a,n)}t=t.sibling}}function Ru(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&za(n))}function zu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&za(e))}function Bu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Vu(e,t,n,r),t=t.sibling;else i&&nu(t)}function Vu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&tu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Bu(e,t,n,r),a&2048&&Sl(9,t);break;case 1:Bu(e,t,n,r);break;case 3:Bu(e,t,n,r),i&&fu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&za(a)));break;case 12:if(a&2048){Bu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Bu(e,t,n,r);break;case 31:case 13:Bu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&tu(t),o._visibility&2?Bu(e,t,n,r):(o._visibility|=2,Hu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&tu(s),o._visibility&2?Bu(e,t,n,r):Uu(e,t)),a&2048&&Ru(s,t);break;case 24:Bu(e,t,n,r),a&2048&&zu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Jl(a.child,!0),Jl(t.child,!0))),Bu(e,t,n,r);break;default:Bu(e,t,n,r)}}function Hu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Hu(a,o,s,c,i),Sl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Hu(a,o,s,c,i)):u._visibility&2?Hu(a,o,s,c,i):Uu(a,o),i&&l&2048&&Ru(o.alternate,o);break;case 24:Hu(a,o,s,c,i),i&&l&2048&&zu(o.alternate,o);break;default:Hu(a,o,s,c,i)}t=t.sibling}}function Uu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Uu(n,r),i&2048&&Ru(r.alternate,r);break;case 24:Uu(n,r),i&2048&&zu(r.alternate,r);break;default:Uu(n,r)}t=t.sibling}}var Wu=8192;function Gu(e,t,n){if(e.subtreeFlags&Wu)for(e=e.child;e!==null;)Ku(e,t,n),e=e.sibling}function Ku(e,t,n){switch(e.tag){case 26:Gu(e,t,n),e.flags&Wu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ku,e.memoizedState,e.memoizedProps));break;case 5:Gu(e,t,n),e.flags&Wu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ku;ku=bm(e.stateNode.containerInfo),Gu(e,t,n),ku=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Wu,Wu=16777216,Gu(e,t,n),Wu=r):Gu(e,t,n));break;case 30:if((e.flags&Wu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Vl===null&&(Vl=new Map),Vl.set(r,i)}Gu(e,t,n);break;default:Gu(e,t,n)}}function qu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ju(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Yu(e),e=e.sibling}function Yu(e){switch(e.tag){case 0:case 11:case 15:Ju(e),e.flags&2048&&Cl(9,e,e.return);break;case 3:case 12:Ju(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Xu(e)):Ju(e);break;default:Ju(e)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cu=r,Zu(r,e)}qu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Cl(8,t,t.return),Xu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Xu(t));break;default:Xu(t)}e=e.sibling}}function Zu(e,t){for(;cu!==null;){var n=cu;switch(n.tag){case 0:case 11:case 15:Cl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:za(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,cu=r;else for(n=e;cu!==null;){r=cu;var i=r.sibling,a=r.return;if(yu(r),r===n){cu=null;break}if(i!==null){i.return=a,cu=i;break}cu=a}}}var Qu={getCacheForType:function(e){var t=P(La),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return P(La).controller.signal}},$u=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,ed=null,td=!1,nd=!1,rd=!1,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=null,fd=null,pd=!1,md=0,hd=0,gd=1/0,_d=null,vd=null,yd=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return K&2&&Y!==0?Y&-Y:w.T===null?jt():Pf()}function Md(){if(ld===0){if(!(Y&536870912)||M){var e=ht;ht<<=1,!(ht&3932160)&&(ht=262144),ld=e}else ld=536870912}return e=Lo.current,e!==null&&(e.flags|=32),ld}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Oi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,Y,ld,!1)),wt(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(sd|=n),ad===4&&Rd(e,Y,ld,!1)),Ef(e))}function Fd(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||yt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){nd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=dd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(rd&&!l){c.errorRecoveryDisabledLanes|=o,sd|=o,a=4;break e}o=fd,fd=a,o!==null&&(fd===null?fd=o:fd.push.apply(fd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ld,!td);break e;case 2:fd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=md+300-Qe(),10<a)){if(Rd(r,t,ld,!td),vt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,fd,_d,pd,t,ld,sd,ud,td,o,`Throttled`,-0,0),a);break e}Id(r,n,fd,_d,pd,t,ld,sd,ud,td,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:O},Vl=null,Ku(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?md-Qe():(a&4194048)===a?hd-Qe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Qr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=bt(e,t),t&=~cd,t&=~sd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ut(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Et(e,n,t)}function zd(){return K&6?!0:(Df(0,!1),!1)}function Bd(){if(J!==null){if(X===0)var e=J.return;else e=J,wa=Ca=null,ds(e),fo=null,po=0,e=J;for(;e!==null;)xl(e.alternate,e),e=e.return;J=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),q=e,J=n=Gi(e.current,null),Y=t,X=0,ed=null,td=!1,nd=yt(e,t),rd=!1,ud=ld=cd=sd=od=ad=0,fd=dd=null,pd=!1,id=bt(e,t),Fi(),n}function Hd(e,t){F=null,w.H=_c,t===to||t===ro?(t=lo(),X=3):t===no?(t=lo(),X=4):X=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,ed=t,J===null&&(ad=1,Oc(e,$i(t,e.current)))}function Ud(){var e=Lo.current;return e===null?!0:(Y&4194048)===Y?Ro===null:(Y&62914560)===Y||Y&536870912?e===Ro:!1}function Wd(){var e=w.H;return w.H=_c,e===null?_c:e}function Gd(){var e=w.A;return w.A=Qu,e}function Kd(){ad=4,td||(Y&4194048)!==Y&&Lo.current!==null||(nd=!0),!(od&0x7ffffff)&&!(sd&0x7ffffff)||q===null||Rd(q,Y,ld,!1)}function qd(e,t,n){var r=K;K|=2;var i=Wd(),a=Gd();(q!==e||Y!==t)&&(_d=null,Vd(e,t)),t=!1;var o=ad;e:do try{if(X!==0&&J!==null){var s=J,c=ed;switch(X){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Lo.current===null&&(t=!0);var l=X;if(X=0,ed=null,$d(e,s,c,l),n&&nd){o=0;break e}break;default:l=X,X=0,ed=null,$d(e,s,c,l)}}Jd(),o=ad;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,wa=Ca=null,K=r,w.H=i,w.A=a,J===null&&(q=null,Y=0,Fi()),o}function Jd(){for(;J!==null;)Zd(J)}function Yd(e,t){var n=K;K|=2;var r=Wd(),a=Gd();q!==e||Y!==t?(_d=null,gd=Qe()+500,Vd(e,t)):nd=yt(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=ed;t:switch(X){case 1:X=0,ed=null,$d(e,t,o,1);break;case 2:case 9:if(ao(o)){X=0,ed=null,Qd(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),Ef(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:ao(o)?(X=0,ed=null,Qd(t)):(X=0,ed=null,$d(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?Ym(s):c.stateNode.complete){X=0,ed=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,ef(u))}break t}}X=0,ed=null,$d(e,t,o,5);break;case 6:X=0,ed=null,$d(e,t,o,6);break;case 8:Bd(),ad=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return wa=Ca=null,w.H=r,w.A=a,K=n,J===null?(q=null,Y=0,Fi(),ad):0}function Xd(){for(;J!==null&&!Xe();)Zd(J)}function Zd(e){var t=ml(e.alternate,e,id);e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:ds(t);var r=t;r===fa&&(M?(va(r),r.tag===5&&r.stateNode!=null&&(j=r.stateNode)):(va(r),M=!0));default:xl(n,t),t=J=Ki(t,id),t=ml(n,t,id)}e.memoizedProps=e.pendingProps,t===null?ef(e):J=t}function $d(e,t,n,r){wa=Ca=null,ds(t),fo=null,po=0;var i=t.return;try{if(Nc(e,i,t,n,Y)){ad=1,Oc(e,$i(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;ad=1,Oc(e,$i(n,e.current)),J=null;return}t.flags&32768?(M||r===1?e=!0:nd||Y&536870912?e=!1:(td=e=!0,(r===2||r===9||r===3||r===6)&&(r=Lo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,td);return}e=t.return;var n=yl(t.alternate,t,id);if(n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);ad===0&&(ad=5)}function tf(e,t){do{var n=bl(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){J=e;return}J=e=n}while(e!==null);ad=6,J=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(yd!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Pi,Tt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ha(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(nt,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Bl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=w.T,w.T=null,i=T.p,T.p=2,a=K,K|=4;try{pu(e,t,n)}finally{K=a,T.p=i,w.T=r}}yd=1,Bl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){yd!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){yd===3&&(yd=0,Pu(xd,bd),yd=4)}function sf(){if(yd===1){yd=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=w.T,w.T=null;var i=T.p;T.p=2;var a=K;K|=4;try{uu=du=!1,Au(t,e,n),n=cp;var o=ii(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ri(s.ownerDocument.documentElement,s)){if(c!==null&&ai(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=ni(s,h),v=ni(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{K=a,T.p=i,w.T=r}}e.current=t,yd=2}}function cf(){if(yd===2){yd=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=w.T,w.T=null;var r=T.p;T.p=2;var i=K;K|=4;try{hu(e,t.alternate,t)}finally{K=i,T.p=r,w.T=n}}yd=3}}function lf(){if(yd===4||yd===3){yd=0;var e=Ed;Ed=null,Ze();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?yd=5:(yd=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(vd=null),At(r),n=n.stateNode,ct&&typeof ct.onCommitFiberRoot==`function`)try{ct.onCommitFiberRoot(st,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=w.T,a=T.p,T.p=2,w.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{w.T=n,T.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,za(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(yd!==5)return!1;var e=bd,t=Cd;Cd=0;var n=At(Sd),r=w.T,a=T.p;try{T.p=32>n?32:n,w.T=null,n=wd,wd=null;var o=bd,s=Sd;if(yd=0,xd=bd=null,Sd=0,K&6)throw Error(i(331));var c=K;if(K|=4,Yu(o.current),Vu(o,o.current,s,n),K=c,Df(0,!1),ct&&typeof ct.onPostCommitFiberRoot==`function`)try{ct.onPostCommitFiberRoot(st,o)}catch{}return!0}finally{T.p=a,w.T=r,uf(e,t)}}function pf(e,t,n){t=$i(n,t),t=Ac(e.stateNode,t,2),e=wo(e,t,2),e!==null&&(wt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(vd===null||!vd.has(r))){e=$i(n,e),n=jc(2),r=wo(t,n,2),r!==null&&(Mc(n,r,t,e),wt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $u;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(rd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(ad===4||ad===3&&(Y&62914560)===Y&&300>Qe()-md?K&2?cd|=n:Vd(e,0):cd|=n,ud===Y&&(ud=0)),Ef(e)}function gf(e,t){t===0&&(t=St()),e=Ri(e,t),e!==null&&(wt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Je(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ut(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Y,a=vt(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||yt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Qe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}yd!==0&&yd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ut(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=xt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=vt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ye(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||yt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ye(r),At(n)){case 2:case 8:n=tt;break;case 32:n=nt;break;case 268435456:n=it;break;default:n=nt}return r=jf.bind(null,e),n=Je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ye(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(yd!==0&&yd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=Y;return r=vt(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Qe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){K&6?Je(et,Of):kf()})}function Pf(){if(Tf===0){var e=Ga;e===0&&(e=mt,mt<<=1,!(mt&261888)&&(mt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:kn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Ft]||null).action),o=r.submitter;o&&(t=(t=o[Ft]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Xn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);R(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),R(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<Ti.length;Lf++){var Rf=Ti[Lf];Ei(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}Ei(_i,`onAnimationEnd`),Ei(vi,`onAnimationIteration`),Ei(yi,`onAnimationStart`),Ei(`dblclick`,`onDoubleClick`),Ei(`focusin`,`onFocus`),Ei(`focusout`,`onBlur`),Ei(bi,`onTransitionRun`),Ei(xi,`onTransitionStart`),Ei(Si,`onTransitionCancel`),Ei(Ci,`onTransitionEnd`),$t(`onMouseEnter`,[`mouseout`,`mouseover`]),$t(`onMouseLeave`,[`mouseout`,`mouseover`]),$t(`onPointerEnter`,[`pointerout`,`pointerover`]),$t(`onPointerLeave`,[`pointerout`,`pointerover`]),Qt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Qt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Qt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Qt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Qt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Qt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ji(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){ji(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Lt];n===void 0&&(n=t[Lt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Xt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!zn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Wt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}In(function(){var r=a,i=jn(n),s=[];e:{var c=wi.get(e);if(c!==void 0){var l=Xn,u=e;switch(e){case`keypress`:if(Gn(n)===0)break e;case`keydown`:case`keyup`:l=mr;break;case`focusin`:u=`focus`,l=ar;break;case`focusout`:u=`blur`,l=ar;break;case`beforeblur`:case`afterblur`:l=ar;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=rr;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=ir;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=_r;break;case _i:case vi:case yi:l=or;break;case Ci:l=vr;break;case`scroll`:case`scrollend`:l=Qn;break;case`wheel`:l=yr;break;case`copy`:case`cut`:case`paste`:l=sr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=hr;break;case`submit`:l=gr;break;case`toggle`:case`beforetoggle`:l=br}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Ln(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==An&&(u=n.relatedTarget||n.fromElement)&&(Wt(u)||u[It]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Wt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=rr,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=hr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Kt(c),h=l==null?u:Kt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Wt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Kt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Br;else if(Pr(c)){if(Vr)_=Xr;else{_=Jr;var v=qr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&En(r.elementType)&&(_=Br):_=Yr;if(_&&=_(e,r)){Fr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Kt(r):window,e){case`focusin`:(Pr(v)||v.contentEditable===`true`)&&(si=v,ci=r,li=null);break;case`focusout`:li=ci=si=null;break;case`mousedown`:ui=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ui=!1,di(s,n,i);break;case`selectionchange`:if(oi)break;case`keydown`:case`keyup`:di(s,n,i)}var y;if(Sr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Ar?Or(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(Tr&&n.locale!==`ko`&&(Ar||b!==`onCompositionStart`?b===`onCompositionEnd`&&Ar&&(y=Wn()):(Vn=i,Hn=`value`in Vn?Vn.value:Vn.textContent,Ar=!0)),v=Jf(r,b),0<v.length&&(b=new cr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=kr(n),y!==null&&(b.data=y)))),(y=wr?jr(e,n):Mr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new cr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Ln(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Ln(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Ln(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Ln(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||Sn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&Sn(e,``+r);else return;break;case`className`:sn(e,`class`,r);break;case`tabIndex`:sn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:sn(e,n,r);break;case`style`:Tn(e,r,o);return;case`data`:if(t!==`object`){sn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=kn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=kn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=O);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=kn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),on(e,`popover`,r);break;case`xlinkActuate`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:cn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:on(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Dn.get(n)||n,on(e,n,r);else return}D=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:Tn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)Sn(e,r);else if(typeof r==`number`||typeof r==`bigint`)Sn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=O);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Zt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Ft]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}D=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):on(e,n,r)}return}D=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}_n(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&yn(e,!!r,n,!0):yn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}xn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(En(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(D=!0),o=m;break;case`name`:m!==f&&(D=!0),a=m;break;case`checked`:m!==f&&(D=!0),u=m;break;case`defaultChecked`:m!==f&&(D=!0),d=m;break;case`value`:m!==f&&(D=!0),s=m;break;case`defaultValue`:m!==f&&(D=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}gn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(D=!0),p=o;break;case`defaultValue`:o!==l&&(D=!0),c=o;break;case`multiple`:o!==l&&(D=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?yn(e,!!n,n?[]:``,!1):yn(e,!!n,t,!0)):yn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(D=!0),p=a;break;case`defaultValue`:a!==o&&(D=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}bn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(D=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(En(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Pt]=r,n[Ft]=t,np(n,e,t),Jt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Vt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Wt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,x,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ut(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Vt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===O&&(e.onclick=null),Ut(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ut(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=T.d;T.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Gt(e);t!==null&&t.tag===5&&t.type===`form`?sc(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=hn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Jt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+hn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+hn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+hn(n.imageSizes)+`"]`)):i+=`[href="`+hn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Ht]=!0,o.onload=o.onerror=function(){Yt(o)}),Jt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+hn(r)+`"][href="`+hn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Jt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=qt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Jt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=qt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Jt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=qt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Jt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=Pe.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=qt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=qt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=qt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+hn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Ht]){r.loading=1;return}}else t=e.createElement(`link`),t[Ht]=!0,t.onload=t.onerror=Yt.bind(null,t),np(t,`link`,n),Jt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+hn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+hn(n.href)+`"]`);if(r)return t.instance=r,Jt(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Jt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Jt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Jt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Jt(a),a):(r=n,(a=vm.get(o))&&(r=C({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Jt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Vt]||a[Pt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Jt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Jt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:de,Provider:null,Consumer:null,_currentValue:De,_currentValue2:De,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ct(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.hiddenUpdates=Ct(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ui(3,null,null,t),e.current=a,a.stateNode=e,t=Ra(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},xo(a),e}function uh(e){return e?(e=Vi,e):Vi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=Co(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=wo(e,r,t),n!==null&&(Pd(n,e,t),To(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ri(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=kt(t);var n=Ri(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=2,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function vh(e,t,n,r){var i=w.T;w.T=null;var a=T.p;try{T.p=8,yh(e,t,n,r)}finally{T.p=a,w.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Gt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=_t(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ut(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(K&6)&&(gd=Qe()+500,Df(0,!1))}}break;case 31:case 13:s=Ri(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=jn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Wt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch($e()){case et:return 2;case tt:return 8;case nt:case rt:return 32;case it:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Gt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Wt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Mt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);An=r,n.target.dispatchEvent(r),An=null}else return t=Gt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Gt(n);a!==null&&(e.splice(t,3),t-=3,R(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ft]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ft]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[It]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=jt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));T.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:w,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{st=Jh.inject(qh),ct=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Tc,s=Ec,c=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[It]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=o((e=>{var t=u();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useSyncExternalStore,a=t.useRef,o=t.useEffect,s=t.useMemo,c=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,l,u){var d=a(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=s(function(){function e(e){if(!i){if(i=!0,a=e,e=l(e),u!==void 0&&f.hasValue){var t=f.value;if(u(t,e))return o=t}return o=e}if(t=o,r(a,e))return t;var n=l(e);return u!==void 0&&u(t,n)?(a=e,t):(a=e,o=n)}var i=!1,a,o,s=n===void 0?null:n;return[function(){return e(t())},s===null?void 0:function(){return e(s())}]},[t,n,l,u]);var p=i(e,d[0],d[1]);return o(function(){f.hasValue=!0,f.value=p},[p]),c(p),p}})),v=o(((e,t)=>{t.exports=_()})),y=g(),b=c(u(),1),ee=v();function te(e){e()}function x(){let e=null,t=null;return{clear(){e=null,t=null},notify(){te(()=>{let t=e;for(;t;)t.callback(),t=t.next})},get(){let t=[],n=e;for(;n;)t.push(n),n=n.next;return t},subscribe(n){let r=!0,i=t={callback:n,next:null,prev:t};return i.prev?i.prev.next=i:e=i,function(){r&&e!==null&&(r=!1,i.next?i.next.prev=i.prev:t=i.prev,i.prev?i.prev.next=i.next:e=i.next)}}}}var ne={notify(){},get:()=>[]};function S(e,t){let n,r=ne,i=0,a=!1;function o(e){u();let t=r.subscribe(e),n=!1;return()=>{n||(n=!0,t(),d())}}function s(){r.notify()}function c(){m.onStateChange&&m.onStateChange()}function l(){return a}function u(){i++,n||(n=t?t.addNestedSub(c):e.subscribe(c),r=x())}function d(){i--,n&&i===0&&(n(),n=void 0,r.clear(),r=ne)}function f(){a||(a=!0,u())}function p(){a&&(a=!1,d())}let m={addNestedSub:o,notifyNestedSubs:s,handleChangeWrapper:c,isSubscribed:l,trySubscribe:f,tryUnsubscribe:p,getListeners:()=>r};return m}var re=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,C=typeof navigator<`u`&&navigator.product===`ReactNative`,ie=re||C?b.useLayoutEffect:b.useEffect;function ae(e,t){return e===t?e!==0||t!==0||1/e==1/t:e!==e&&t!==t}function oe(e,t){if(ae(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;let n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(let r=0;r<n.length;r++)if(!Object.prototype.hasOwnProperty.call(t,n[r])||!ae(e[n[r]],t[n[r]]))return!1;return!0}var se=Symbol.for(`react-redux-context`),ce=typeof globalThis<`u`?globalThis:{};function le(){if(!b.createContext)return{};let e=ce[se]??=new Map,t=e.get(b.createContext);return t||(t=b.createContext(null),e.set(b.createContext,t)),t}var ue=le();function de(e){let{children:t,context:n,serverState:r,store:i}=e,a=b.useMemo(()=>{let e=S(i);return{store:i,subscription:e,getServerState:r==null?void 0:()=>r}},[i,r]),o=b.useMemo(()=>i.getState(),[i]);ie(()=>{let{subscription:e}=a;return e.onStateChange=e.notifyNestedSubs,e.trySubscribe(),o!==i.getState()&&e.notifyNestedSubs(),()=>{e.tryUnsubscribe(),e.onStateChange=void 0}},[a,o]);let s=n||ue;return b.createElement(s.Provider,{value:a},t)}function fe(e=ue){return function(){return b.useContext(e)}}var pe=fe();function me(e=ue){let t=e===ue?pe:fe(e),n=()=>{let{store:e}=t();return e};return Object.assign(n,{withTypes:()=>n}),n}var he=me();function ge(e=ue){let t=e===ue?he:me(e),n=()=>t().dispatch;return Object.assign(n,{withTypes:()=>n}),n}var _e=ge(),ve=(e,t)=>e===t;function ye(e=ue){let t=e===ue?pe:fe(e),n=(e,n={})=>{let{equalityFn:r=ve}=typeof n==`function`?{equalityFn:n}:n,{store:i,subscription:a,getServerState:o}=t();b.useRef(!0);let s=b.useCallback({[e.name](t){return e(t)}}[e.name],[e]),c=(0,ee.useSyncExternalStoreWithSelector)(a.addNestedSub,i.getState,o||i.getState,s,r);return b.useDebugValue(c),c};return Object.assign(n,{withTypes:()=>n}),n}var be=ye();function xe(e){return`Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var Se=typeof Symbol==`function`&&Symbol.observable||`@@observable`,Ce=()=>Math.random().toString(36).substring(7).split(``).join(`.`),we={INIT:`@@redux/INIT${Ce()}`,REPLACE:`@@redux/REPLACE${Ce()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Ce()}`};function Te(e){if(typeof e!=`object`||!e)return!1;let t=e;for(;Object.getPrototypeOf(t)!==null;)t=Object.getPrototypeOf(t);return Object.getPrototypeOf(e)===t||Object.getPrototypeOf(e)===null}function Ee(e,t,n){if(typeof e!=`function`)throw Error(xe(2));if(typeof t==`function`&&typeof n==`function`||typeof n==`function`&&typeof arguments[3]==`function`)throw Error(xe(0));if(typeof t==`function`&&n===void 0&&(n=t,t=void 0),n!==void 0){if(typeof n!=`function`)throw Error(xe(1));return n(Ee)(e,t)}let r=e,i=t,a=new Map,o=a,s=0,c=!1;function l(){o===a&&(o=new Map,a.forEach((e,t)=>{o.set(t,e)}))}function u(){if(c)throw Error(xe(3));return i}function d(e){if(typeof e!=`function`)throw Error(xe(4));if(c)throw Error(xe(5));let t=!0;l();let n=s++;return o.set(n,e),function(){if(t){if(c)throw Error(xe(6));t=!1,l(),o.delete(n),a=null}}}function f(e){if(!Te(e))throw Error(xe(7));if(e.type===void 0)throw Error(xe(8));if(typeof e.type!=`string`)throw Error(xe(17));if(c)throw Error(xe(9));try{c=!0,i=r(i,e)}finally{c=!1}return(a=o).forEach(e=>{e()}),e}function p(e){if(typeof e!=`function`)throw Error(xe(10));r=e,f({type:we.REPLACE})}function m(){let e=d;return{subscribe(t){if(typeof t!=`object`||!t)throw Error(xe(11));function n(){let e=t;e.next&&e.next(u())}return n(),{unsubscribe:e(n)}},[Se](){return this}}}return f({type:we.INIT}),{dispatch:f,subscribe:d,getState:u,replaceReducer:p,[Se]:m}}function w(e){Object.keys(e).forEach(t=>{let n=e[t];if(n(void 0,{type:we.INIT})===void 0)throw Error(xe(12));if(n(void 0,{type:we.PROBE_UNKNOWN_ACTION()})===void 0)throw Error(xe(13))})}function T(e){let t=Object.keys(e),n={};for(let r=0;r<t.length;r++){let i=t[r];typeof e[i]==`function`&&(n[i]=e[i])}let r=Object.keys(n),i;try{w(n)}catch(e){i=e}return function(e={},t){if(i)throw i;let a=!1,o={};for(let i=0;i<r.length;i++){let s=r[i],c=n[s],l=e[s],u=c(l,t);if(u===void 0)throw t&&t.type,Error(xe(14));o[s]=u,a||=u!==l}return a||=r.length!==Object.keys(e).length,a?o:e}}function De(...e){return e.length===0?e=>e:e.length===1?e[0]:e.reduce((e,t)=>(...n)=>e(t(...n)))}function Oe(...e){return t=>(n,r)=>{let i=t(n,r),a=()=>{throw Error(xe(15))},o={getState:i.getState,dispatch:(e,...t)=>a(e,...t)};return a=De(...e.map(e=>e(o)))(i.dispatch),{...i,dispatch:a}}}function ke(e){return({dispatch:t,getState:n})=>r=>i=>typeof i==`function`?i(t,n,e):r(i)}var Ae=ke(),je=ke,E=typeof window<`u`&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]==`object`?De:De.apply(null,arguments)};typeof window<`u`&&window.__REDUX_DEVTOOLS_EXTENSION__&&window.__REDUX_DEVTOOLS_EXTENSION__;var Me=class e extends Array{constructor(...t){super(...t),Object.setPrototypeOf(this,e.prototype)}static get[Symbol.species](){return e}concat(...e){return super.concat.apply(this,e)}prepend(...t){return t.length===1&&Array.isArray(t[0])?new e(...t[0].concat(this)):new e(...t.concat(this))}};function Ne(e){return typeof e==`boolean`}var Pe=()=>function(e){let{thunk:t=!0,immutableCheck:n=!0,serializableCheck:r=!0,actionCreatorCheck:i=!0}=e??{},a=new Me;return t&&(Ne(t)?a.push(Ae):a.push(je(t.extraArgument))),a},Fe=`RTK_autoBatch`,Ie=e=>t=>{setTimeout(t,e)},Le=(e,t,n)=>r=>{let i=!1,a,o,s=()=>{i||(i=!0,t?.(a),clearTimeout(o),r())};a=e(s),o=setTimeout(s,n)},Re=(e={type:`raf`})=>t=>(...n)=>{let r=t(...n),i=!0,a=!1,o=!1,s=new Set,c=e.type===`tick`?queueMicrotask:e.type===`raf`?typeof window<`u`&&window.requestAnimationFrame?Le(window.requestAnimationFrame,window.cancelAnimationFrame,100):Ie(10):e.type===`callback`?e.queueNotification:Ie(e.timeout),l=()=>{o=!1,a&&(a=!1,s.forEach(e=>e()))};return Object.assign({},r,{subscribe(e){let t=r.subscribe(()=>i&&e());return s.add(e),()=>{t(),s.delete(e)}},dispatch(e){try{return i=!e?.meta?.[Fe],a=!i,a&&(o||(o=!0,c(l))),r.dispatch(e)}finally{i=!0}}})},ze=e=>function(t){let{autoBatch:n=!0}=t??{},r=new Me(e);return n&&r.push(Re(typeof n==`object`?n:void 0)),r};function Be(e){let t=Pe(),{reducer:n=void 0,middleware:r,devTools:i=!0,duplicateMiddlewareCheck:a=!0,preloadedState:o=void 0,enhancers:s=void 0}=e||{},c;if(typeof n==`function`)c=n;else if(Te(n))c=T(n);else throw Error(He(1));let l;l=typeof r==`function`?r(t):t();let u=De;i&&(u=E({trace:!1,...typeof i==`object`&&i}));let d=ze(Oe(...l)),f=typeof s==`function`?s(d):d(),p=u(...f);return Ee(c,o,p)}var{assign:Ve}=Object;function He(e){return`Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `}var Ue=`PRESS_POWER`,We=`BOOT_COMPLETE`,Ge=`SHUTDOWN_COMPLETE`,Ke=`KEY_PRESS`,qe=`MOVE_MOUSE`,Je=`MOUSE_CLICK`,Ye=`OPEN_APP`,Xe=`CLOSE_APP`,Ze=`START_SCREENSAVER`,Qe=`BUG_HUNT_START`,$e=`BUG_SQUASHED`,et=`TYPE_RUSH_START`,tt=`GAME_TICK`,nt=`TURN_KNOB`,rt=`TOGGLE_LAMP`,it=`SIP_COFFEE`,at=`CAFFEINE_WORE_OFF`,ot=`SPILL_COFFEE`,st=`WIPE_SPILL`,ct=`ADD_MONITOR`,lt=`REMOVE_MONITOR`,ut=`RESIZE_MONITOR`,dt=`TOGGLE_MONITOR`,ft=`LAYOUT_MONITORS`,pt=`SET_DESK`,mt=`SET_DESK_LOOK`,ht=`SET_MONITOR_MOUNT`,gt=`ROTATE_MONITOR`,_t=`SET_KEYBOARD`,vt=`TOGGLE_ITEM`,yt=`MOVE_ITEM`,bt=`RESET_ARRANGEMENT`,xt=`LOAD_SETUP`,St=`RESTORE_STATE`,Ct=`RESET_DESK`,wt=`SET_CONNECTIONS`,Tt=`TOGGLE_LOG`,Et=`booting`,Dt=`shuttingDown`,Ot=`crashed`,kt=3600,At=1600,jt=3e4,Mt=2e4,Nt=`ArrowUp`,Pt=`ArrowDown`,Ft=`ArrowLeft`,It=`ArrowRight`,Lt=[{id:`notes`,title:`Notes`,icon:`📝`},{id:`bugHunt`,title:`Bug Hunt`,icon:`🐞`},{id:`typeRush`,title:`Type Rush`,icon:`⌨️`},{id:`camera`,title:`Camera`,icon:`📷`}],Rt=`REACT.REDUX.STORE.ACTION.REDUCER.STATE.PROPS.RENDER.DISPATCH.CONNECT.MOUSE.KEYBOARD.MONITOR.TOWER.SPEAKER.CAMERA.DESK.COFFEE.LAMP.PIXEL.CURSOR.BUTTON.SCREEN.HOOK.MOUNT.UPDATE.EVENT.CLICK.DRAG.DROP.BUNDLE.DEBUG.COMMIT.MERGE.BRANCH.DEPLOY`.split(`.`),zt=`medium`,Bt=[`small`,`medium`,`large`],Vt=[{id:`stand`,label:`Stand`},{id:`arm`,label:`Arm`}],Ht={small:{label:`S`,width:300,height:160},medium:{label:`M`,width:380,height:200},large:{label:`L`,width:460,height:240},laptop:{label:``,width:300,height:180}};function Ut(e){let{width:t,height:n}=Ht[e.size];return e.rotated?{width:n,height:t}:{width:t,height:n}}var Wt=e=>e.filter(e=>e.id!==0);function Gt(e){let t=Math.max(0,e-1);return{x:190+80*t,y:100+30*t}}var Kt=`normal`,qt=`standing`,Jt=[Kt,qt],Yt=[{id:`oak`,label:`Oak`,top:`#b07a45`,back:`#a8733f`,edge:`#6f4722`,side:`#8a5a2e`},{id:`walnut`,label:`Walnut`,top:`#6e4a30`,back:`#664329`,edge:`#3d2616`,side:`#52341f`},{id:`bamboo`,label:`Bamboo`,top:`#dcbb80`,back:`#d3b074`,edge:`#a98650`,side:`#bf9d62`},{id:`white`,label:`White`,top:`#ecebe6`,back:`#e0ded7`,edge:`#b4b2a9`,side:`#cfcdc5`},{id:`black`,label:`Black`,top:`#34363c`,back:`#2d2f34`,edge:`#17181b`,side:`#232428`},{id:`blush`,label:`Blush`,top:`#f0b7c4`,back:`#e7aab8`,edge:`#bd7d8d`,side:`#d596a5`}],Xt=[{id:`small`,label:`120 cm`,width:880},{id:`medium`,label:`160 cm`,width:1180},{id:`large`,label:`200 cm`,width:1480}],Zt=`medium`,Qt=e=>Yt.find(t=>t.id===e)??Yt[0],$t=e=>(Xt.find(t=>t.id===e)??Xt[1]).width,en=[{key:`tower`,label:`Tower`},{key:`keyboard`,label:`Keyboard`},{key:`mouse`,label:`Mouse`},{key:`speakerLeft`,label:`Left speaker`},{key:`speakerRight`,label:`Right speaker`},{key:`camera`,label:`Camera`},{key:`lamp`,label:`Lamp`},{key:`mug`,label:`Coffee mug`},{key:`laptop`,label:`Laptop`,initially:!1},{key:`laptopStand`,label:`Laptop stand`,initially:!1,needs:`laptop`},{key:`plant`,label:`Plant`,initially:!1,decor:!0},{key:`cactus`,label:`Cactus`,initially:!1,decor:!0},{key:`books`,label:`Books`,initially:!1,decor:!0},{key:`frame`,label:`Photo frame`,initially:!1,decor:!0}],tn=en.map(e=>e.key);function nn(e){return Object.fromEntries(tn.map((t,n)=>[t,e(t,n)]))}var rn=nn((e,t)=>en[t].initially!==!1),D=e=>tn.includes(e),an=[{id:`off`,label:`Off`},{id:`cables`,label:`Cables`},{id:`wireless`,label:`Wireless`}],on=`note`,sn=e=>`monitor-${e}`,cn=[{id:`mechanical`,label:`Mechanical`},{id:`slim`,label:`Slim`},{id:`retro`,label:`Retro`}],ln=[{id:`en`,label:`English (QWERTY)`,rows:[`1234567890`,`QWERTYUIOP`,`ASDFGHJKL`,`ZXCVBNM,./`],names:[`delete`,`return`,`space`]},{id:`de`,label:`Deutsch (QWERTZ)`,rows:[`1234567890ß`,`QWERTZUIOPÜ`,`ASDFGHJKLÖÄ`,`YXCVBNM,.-`],names:[`löschen`,`eingabe`,`leertaste`]},{id:`fr`,label:`Français (AZERTY)`,rows:[`1234567890`,`AZERTYUIOP`,`QSDFGHJKLM`,`WXCVBN,;:!`],names:[`suppr`,`entrée`,`espace`]},{id:`es`,label:`Español (QWERTY)`,rows:[`1234567890`,`QWERTYUIOP`,`ASDFGHJKLÑ`,`ZXCVBNM,.-`],names:[`borrar`,`intro`,`espacio`]}],un=ln.map(({id:e,label:t})=>({id:e,label:t})),dn={type:`mechanical`,language:`en`},fn=e=>Array.from(e).map(e=>({value:e}));function pn(e){let t=ln.find(t=>t.id===e)??ln[0],[n,r,i]=t.names;return[[...fn(t.rows[0]),{value:`\b`,label:n,width:50,accent:`delete`}],fn(t.rows[1]),[...fn(t.rows[2]),{value:`
`,label:r,width:50,accent:`return`}],fn(t.rows[3]),[{value:` `,label:i,width:150,accent:`space`},{value:Ft,label:`←`,accent:`arrow`},{value:Nt,label:`↑`,accent:`arrow`},{value:Pt,label:`↓`,accent:`arrow`},{value:It,label:`→`,accent:`arrow`}]]}var mn=e=>cn.some(t=>t.id===e),hn=e=>ln.some(t=>t.id===e),gn=(e,t,n)=>Math.max(t,Math.min(n,e));function _n(e){return e.reduce((e,t)=>{let n=Ut(t);return{width:Math.max(e.width,t.x+n.width),height:Math.max(e.height,t.y+n.height)}},{width:0,height:0})}function vn(e){let{monitors:t,mousePosition:n}=e,r=Gt(t.length),i=_n(t),a=gn(n.x/r.x,0,1)*(i.width-1),o=gn(n.y/r.y,0,1)*(i.height-1),s=null,c=1/0;return t.forEach(e=>{let t=Ut(e),n=gn(a,e.x,e.x+t.width-1),r=gn(o,e.y,e.y+t.height-1),i=(n-a)*(n-a)+(r-o)*(r-o);i<c&&(c=i,s={monitorId:e.id,x:Math.round(n-e.x),y:Math.round(r-e.y)})}),s}function yn(e,t,n){let r=e.monitors.find(e=>e.id===t);if(!r)return null;let i=Ut(r),a=Gt(e.monitors.length),o=_n(e.monitors),s={x:r.x+gn(n.x,0,i.width-1),y:r.y+gn(n.y,0,i.height-1)};return{x:o.width>1?s.x/(o.width-1)*a.x:0,y:o.height>1?s.y/(o.height-1)*a.y:0}}function bn(e){return e.items.lamp&&!e.lampOn}function xn(e){return e.tower||e.laptop}function Sn(e,t){return e.monitors.some(e=>e.app===t)}var Cn=[Nt,Nt,Pt,Pt,Ft,It,Ft,It,`B`,`A`].join(`,`),wn=`PARTY`,Tn=2e3,En=3,Dn=4294967296,On=(e=0)=>({status:`idle`,score:0,best:e,timeLeft:0,bug:{x:.5,y:.5}}),kn=(e=0)=>({status:`idle`,score:0,best:e,timeLeft:0,word:``,typed:``}),O={power:`off`,powerPresses:[],seed:1,mousePosition:{x:80,y:20},click:{id:0},monitors:[{id:1,size:zt,on:!1,mount:`stand`,rotated:!1,app:null,x:0,y:0}],nextMonitorId:2,desk:Kt,deskColor:`oak`,deskSize:Zt,keyboard:dn,items:rn,offsets:{},screensaver:!1,wallpaper:0,editorText:``,keyHistory:[],partyMode:!1,barrelRolls:0,bugHunt:On(),typeRush:kn(),sound:{id:0,name:null},volume:{left:2,right:2},lampOn:!0,coffee:3,caffeine:0,spill:!1,inspector:{connections:`cables`,log:!1}};function An(e){return e.power===`on`&&(e.bugHunt.status===`playing`||e.typeRush.status===`playing`)}function jn(e){let t=vn(e),n=t&&e.monitors.find(e=>e.id===t.monitorId);return n?n.app:null}function Mn(e,t,n){return{...e,monitors:e.monitors.map(e=>e.id===t?{...e,...n}:e)}}function Nn(e){if(e.length===0)return e;let t=Math.min(...e.map(e=>e.x)),n=Math.min(...e.map(e=>e.y));return e.map(e=>({...e,x:e.x-t,y:e.y-n}))}function Pn(e){let t=Gt(e.monitors.length);return{...e,mousePosition:{x:Math.min(e.mousePosition.x,t.x),y:Math.min(e.mousePosition.y,t.y)}}}function Fn(e,t){return{...e,sound:{id:e.sound.id+1,name:t}}}function In(e){return(e*1664525+0x3c6ef35f)%Dn}function Ln(e){let t=In(e.seed),n=In(t);return{...e,seed:n,bugHunt:{...e.bugHunt,bug:{x:t/Dn,y:n/Dn}}}}function Rn(e){let t=In(e.seed),n=Math.floor(t/Dn*Rt.length);return Rt[n]===e.typeRush.word&&(n=(n+1)%Rt.length),{...e,seed:t,typeRush:{...e.typeRush,word:Rt[n],typed:``}}}function zn(e){return{...e,bugHunt:Sn(e,`bugHunt`)?e.bugHunt:On(e.bugHunt.best),typeRush:Sn(e,`typeRush`)?e.typeRush:kn(e.typeRush.best)}}function Bn(e){let t=e.monitors.map(e=>({...e,app:null}));return{...zn({...e,monitors:t}),screensaver:!1,partyMode:!1,keyHistory:[]}}function Vn(e,t){let n=e.powerPresses.concat(t).filter(e=>t-e<Tn).slice(-3),r={...Bn(e),powerPresses:n};return e.power===`off`?n.length>=En?Fn({...r,power:Ot,powerPresses:[]},`error`):Fn({...r,power:Et,seed:Math.abs(t)%Dn},`beep`):e.power===`on`?Fn({...r,power:Dt},`shutdown`):{...r,power:`off`}}function Hn(e){if(e.power!==`on`||!Sn(e,`bugHunt`)||e.bugHunt.status===`playing`)return e;let t={...On(e.bugHunt.best),status:`playing`,timeLeft:30};return Fn(Ln({...e,bugHunt:t}),`beep`)}function Un(e){if(e.power!==`on`||!Sn(e,`typeRush`)||e.typeRush.status===`playing`)return e;let t={...kn(e.typeRush.best),status:`playing`,timeLeft:30};return Fn(Rn({...e,typeRush:t}),`beep`)}function Wn(e,t){return t===`\b`?{...e,editorText:e.editorText.slice(0,-1)}:t.length===1?{...e,editorText:(e.editorText+t).slice(-2e3)}:e}function Gn(e,t){let n=e.typeRush;if(n.status!==`playing`)return t===`
`?Un(e):e;if(!/^[A-Z]$/.test(t))return e;if(t!==n.word[n.typed.length])return Fn(e,`error`);let r=n.typed+t;return r.length<n.word.length?{...e,typeRush:{...n,typed:r}}:Fn(Rn({...e,typeRush:{...n,score:n.score+1}}),`score`)}function Kn(e){let t=e.keyHistory;return t.join(`,`)===Cn?Fn({...e,keyHistory:[],barrelRolls:e.barrelRolls+1},`fanfare`):t.slice(-5).join(``)===wn?Fn({...e,keyHistory:[],partyMode:!e.partyMode},`fanfare`):e}function qn(e,t){if(e.power!==`on`||typeof t!=`string`)return e;if(e.spill)return Fn(e,`error`);if(e.screensaver)return{...e,screensaver:!1};let n=jn(e),r=Fn(e,`key`);return n===`notes`?r=Wn(r,t):n===`typeRush`?r=Gn(r,t):n===`bugHunt`&&t===`
`&&(r=Hn(r)),Kn({...r,keyHistory:r.keyHistory.concat(t).slice(-10)})}function Jn(e,t){if(e.power!==`on`)return e;if(e.screensaver)return{...e,screensaver:!1};if(t===`right`){let t=jn(e)?e.wallpaper:(e.wallpaper+1)%4;return Fn({...e,wallpaper:t},`click`)}return Fn({...e,click:{id:e.click.id+1}},`click`)}function Yn(e){if(e.status!==`playing`)return e;let t=e.timeLeft-1;return t>0?{...e,timeLeft:t}:{...e,timeLeft:0,status:`over`,best:Math.max(e.best,e.score)}}function Xn(e){if(e.power!==`on`)return e;let t=Yn(e.bugHunt),n=Yn(e.typeRush),r={...e,bugHunt:t,typeRush:n};return t.status===`over`&&e.bugHunt.status===`playing`||n.status===`over`&&e.typeRush.status===`playing`?Fn(r,`gameover`):r}function Zn(e,t,n){let r=_n(e.monitors),i={id:t,size:n,on:!0,mount:`stand`,rotated:!1,app:null,x:r.width+60,y:r.height-Ht[n].height};return{...e,monitors:Nn(e.monitors.concat(i))}}function Qn(e){return Wt(e.monitors).length>=3?e:{...Zn(e,e.nextMonitorId,zt),nextMonitorId:e.nextMonitorId+1}}function $n(e,t){let n=e.monitors.filter(e=>e.id!==t);if(n.length===e.monitors.length)return e;let r={...e.offsets};return delete r[sn(t)],Pn(zn({...e,offsets:r,monitors:Nn(n)}))}function er(e,t){let n=e.monitors.map(e=>{let n=t[e.id];return n?{...e,x:n.x,y:n.y}:e});return{...e,monitors:Nn(n)}}function tr(e,t){if(!D(t))return e;let n=nn(n=>n===t?!e.items[n]:e.items[n]),r={...e,items:n};return t===`laptop`&&(r=n.laptop?Zn(r,0,`laptop`):$n(r,0)),xn(n)?r:{...Bn(r),power:`off`,powerPresses:[]}}function nr(e,t){let n={...t.offsets},r=t.monitors.slice(0,3).map((e,t)=>{let r=t+1;return n[sn(r)]=e.offset,{id:r,size:e.size,on:e.on,mount:e.mount,rotated:e.rotated,app:null,x:t*1e3,y:0}});return t.items.laptop&&r.push({id:0,size:`laptop`,on:!0,mount:`stand`,rotated:!1,app:null,x:r.length*1e3,y:0}),{...O,inspector:e.inspector,deskColor:t.deskColor,deskSize:t.deskSize,keyboard:t.keyboard,sound:e.sound,editorText:e.editorText,bugHunt:On(e.bugHunt.best),typeRush:kn(e.typeRush.best),desk:t.desk,items:t.items,offsets:n,monitors:r,nextMonitorId:Wt(r).length+1,lampOn:t.lampOn,wallpaper:t.wallpaper,volume:t.volume}}function rr(e=O,t){switch(t.type){case Ue:return e.items[t.payload.computer]===!0&&xn(e.items)?Vn(e,t.payload.at):e;case We:return e.power===`booting`?Fn({...e,power:`on`},`chime`):e;case Ge:return e.power===`shuttingDown`?{...e,power:`off`}:e;case Ke:return qn(e,t.payload);case qe:return{...e,mousePosition:t.payload,screensaver:!1};case Je:return Jn(e,t.payload.button);case Ye:return e.power!==`on`||!Lt.some(e=>e.id===t.payload.app)?e:Mn(e,t.payload.monitorId,{app:t.payload.app});case Xe:return zn(Mn(e,t.payload.monitorId,{app:null}));case ct:return Qn(e);case lt:return t.payload.monitorId===0?e:$n(e,t.payload.monitorId);case ut:return!Bt.includes(t.payload.size)||t.payload.monitorId===0?e:Mn(e,t.payload.monitorId,{size:t.payload.size});case dt:{let n=Wt(e.monitors).find(e=>e.id===t.payload.monitorId);return n?Mn(e,n.id,{on:!n.on}):e}case ht:return!Vt.some(e=>e.id===t.payload.mount)||t.payload.monitorId===0?e:Mn(e,t.payload.monitorId,{mount:t.payload.mount});case gt:{let n=Wt(e.monitors).find(e=>e.id===t.payload.monitorId);return n?Mn(e,n.id,{rotated:!n.rotated}):e}case mt:{let{color:n,size:r}=t.payload;return{...e,deskColor:Yt.some(e=>e.id===n)&&n?n:e.deskColor,deskSize:Xt.some(e=>e.id===r)&&r?r:e.deskSize}}case _t:{let{type:n,language:r}=t.payload;return{...e,keyboard:{type:mn(n)?n:e.keyboard.type,language:hn(r)?r:e.keyboard.language}}}case ft:return er(e,t.payload.positions);case pt:return Jt.includes(t.payload.desk)?{...e,desk:t.payload.desk}:e;case vt:return tr(e,t.payload.key);case yt:return{...e,offsets:{...e.offsets,[t.payload.itemId]:t.payload.offset}};case bt:return{...e,offsets:{}};case xt:return nr(e,t.payload.setup);case St:return t.payload.state;case Ct:return{...O,sound:e.sound};case Ze:return e.power!==`on`||Sn(e,`camera`)||An(e)?e:{...e,screensaver:!0};case Qe:return Hn(e);case $e:return e.power!==`on`||e.bugHunt.status!==`playing`?e:Fn(Ln({...e,bugHunt:{...e.bugHunt,score:e.bugHunt.score+1}}),`score`);case et:return Un(e);case tt:return Xn(e);case nt:{let n=e=>(e+1)%4,r=t.payload.side===`left`?{...e.volume,left:n(e.volume.left)}:{...e.volume,right:n(e.volume.right)},i={...e,volume:r};return e.power===`on`?Fn(i,`beep`):i}case rt:return{...e,lampOn:!e.lampOn};case it:return e.spill?e:e.coffee===0?{...e,coffee:3}:{...e,coffee:e.coffee-1,caffeine:e.caffeine+1};case at:return{...e,caffeine:0};case ot:return!e.items.mug||e.coffee===0||e.spill?e:{...e,coffee:0,spill:!0};case st:return e.spill?{...e,spill:!1}:e;case wt:return an.some(e=>e.id===t.payload.style)?{...e,inspector:{...e.inspector,connections:t.payload.style}}:e;case Tt:return{...e,inspector:{...e.inspector,log:!e.inspector.log}};default:return e}}function ir(e=Date.now(),t=`tower`){return{type:Ue,payload:{at:e,computer:t}}}function ar(){return{type:We}}function or(){return{type:Ge}}function sr(e){return{type:Ke,payload:e}}function cr(e){return{type:qe,payload:e}}function lr(e){return{type:Je,payload:{button:e}}}function ur(e,t){return{type:Ye,payload:{app:e,monitorId:t}}}function dr(e){return{type:Xe,payload:{monitorId:e}}}function fr(){return{type:ct}}function pr(e){return{type:lt,payload:{monitorId:e}}}function mr(e,t){return{type:ut,payload:{monitorId:e,size:t}}}function hr(e,t){return{type:ht,payload:{monitorId:e,mount:t}}}function gr(e){return{type:gt,payload:{monitorId:e}}}function _r(e){return{type:dt,payload:{monitorId:e}}}function vr(e){return{type:ft,payload:{positions:e}}}function yr(){return{type:Ze}}function br(){return{type:Qe}}function xr(){return{type:$e}}function Sr(){return{type:et}}function Cr(){return{type:tt}}function wr(e){return{type:nt,payload:{side:e}}}function Tr(){return{type:rt}}function Er(){return{type:it}}function Dr(){return{type:ot}}function Or(e){return{type:st,payload:{by:e}}}function kr(){return{type:at}}function Ar(e){return{type:pt,payload:{desk:e}}}function jr(e){return{type:mt,payload:e}}function Mr(e){return{type:_t,payload:e}}function Nr(e){return{type:vt,payload:{key:e}}}function Pr(e,t){return{type:yt,payload:{itemId:e,offset:t}}}function Fr(){return{type:bt}}function Ir(e){return{type:xt,payload:{setup:e}}}function Lr(e){return{type:St,payload:{state:e}}}function Rr(){return{type:Ct}}function zr(e){return{type:wt,payload:{style:e}}}function Br(){return{type:Tt}}var Vr=[Ke,qe,Je,Ze],Hr=e=>{let t,n,r,i;return a=>o=>{let s=e.getState(),c=a(o),l=e.getState(),u=o.type,d=l.power!==s.power;d&&(clearTimeout(t),l.power===`booting`?t=setTimeout(()=>e.dispatch(ar()),kt):l.power===`shuttingDown`&&(t=setTimeout(()=>e.dispatch(or()),At)));let f=An(l),p=f!==An(s);return p&&(clearInterval(n),f&&(n=setInterval(()=>e.dispatch(Cr()),1e3))),(d||p||Vr.includes(u))&&(clearTimeout(r),l.power===`on`&&!l.screensaver&&(r=setTimeout(()=>e.dispatch(yr()),jt))),(u===`SIP_COFFEE`||u===`RESTORE_STATE`&&l.caffeine>0)&&(clearTimeout(i),i=setTimeout(()=>e.dispatch(kr()),Mt)),c}},Ur=`menu`,Wr=`timers`,Gr=`desk`,Kr=`page`,qr=e=>`display-${e}`,Jr=[`tower`,`keyboard`,`mouse`,`speakerLeft`,`speakerRight`,`camera`,`lamp`,`mug`];function Yr(e){return[...Jr.filter(t=>e.items[t]),...e.monitors.map(e=>qr(e.id))]}function Xr(e){return{tower:`tower`,keyboard:`keyboard`,mouse:`mouse`,camera:`camera`,lamp:`lamp`,mug:`mug`,speakerLeft:`left speaker`,speakerRight:`right speaker`,[qr(0)]:`laptop`,menu:`menu`,timers:`timers middleware`,desk:`desk`,page:`page load`}[e]??e.replace(`display-`,`screen `)}function Zr(e,t){switch(t){case`tower`:return[e.power,e.partyMode];case`keyboard`:return[e.keyboard,e.partyMode,e.spill];case`mouse`:return[e.mousePosition,e.monitors.length];case`speakerLeft`:return[e.sound.id,e.volume.left,e.partyMode];case`speakerRight`:return[e.sound.id,e.volume.right,e.partyMode];case`camera`:return[e.power===`on`&&Sn(e,`camera`)];case`lamp`:return[e.lampOn];case`mug`:return[e.coffee,e.spill];default:{let n=e.monitors.find(e=>qr(e.id)===t);if(!n)return[];let r=vn(e),i=e.power===`on`&&r!==null&&r.monitorId===n.id;return[e.power,n.size,n.on,n.app,e.wallpaper,e.screensaver,e.caffeine>=3,i,i?r.x:0,i?r.y:0,i?e.click.id:0,n.app===`notes`?e.editorText:null,n.app===`bugHunt`?e.bugHunt:null,n.app===`typeRush`?e.typeRush:null]}}}var Qr=[We,Ge,tt,Ze,at];function $r(e,t){switch(e.type){case Ke:return`keyboard`;case qe:case Je:return`mouse`;case Ue:return e.payload.computer===`laptop`?qr(0):`tower`;case nt:return e.payload.side===`left`?`speakerLeft`:`speakerRight`;case rt:return`lamp`;case it:case ot:return`mug`;case st:return e.payload.by;case Ye:case Xe:case lt:case ut:case dt:return qr(e.payload.monitorId);case Qe:case $e:case et:{let e=vn(t);return e?qr(e.monitorId):Gr}case yt:case ft:return Gr;case xt:case St:return Kr;default:return Qr.includes(e.type)?Wr:Ur}}function ei(e,t,n){let r=Yr(n).filter(e=>{let r=Zr(t,e),i=Zr(n,e);return r.length!==i.length||i.some((e,t)=>e!==r[t])}),i=Object.keys(n).filter(e=>n[e]!==t[e]);return{source:$r(e,t),receivers:r,changed:i}}var ti=90,ni=[],ri=1,ii=new Set,ai=new Set;function oi(e){if(e===void 0)return``;let t=JSON.stringify(e)??``;return t.length>ti?`${t.slice(0,ti)}…`:t}var si=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]);function ci(e,t,n){let r=ni[ni.length-1],i=r!==void 0&&r.type===e&&r.source===n.source&&si(r.receivers,n.receivers)&&si(r.changed,n.changed),a=i?{...r,payload:oi(t),count:r.count+1}:{...n,id:ri++,type:e,payload:oi(t),count:1};ni=(i?ni.slice(0,-1):ni).concat(a).slice(-60),ii.forEach(e=>e()),ai.forEach(e=>e(a))}function li(){ni=[],ii.forEach(e=>e())}function ui(e){return ii.add(e),()=>{ii.delete(e)}}var di=()=>ni;function fi(e){return ai.add(e),()=>{ai.delete(e)}}var pi=e=>t=>n=>{let r=e.getState(),i=t(n),a=n;return ci(a.type,`payload`in a?a.payload:void 0,ei(a,r,e.getState())),i},mi={key:[[1400,0,.03,`square`,.12]],click:[[700,0,.04,`square`,.16]],beep:[[880,0,.14,`square`,.16]],chime:[[523,0,.5,`triangle`,.3],[659,.12,.5,`triangle`,.3],[784,.24,.5,`triangle`,.3],[1047,.36,.8,`triangle`,.3]],shutdown:[[784,0,.25,`triangle`,.3],[587,.15,.25,`triangle`,.3],[392,.3,.6,`triangle`,.3]],error:[[150,0,.35,`sawtooth`,.25],[110,.12,.4,`sawtooth`,.25]],score:[[880,0,.08,`triangle`,.3],[1320,.07,.14,`triangle`,.3]],gameover:[[660,0,.18,`triangle`,.3],[494,.16,.18,`triangle`,.3],[330,.32,.45,`triangle`,.3]],fanfare:[[523,0,.1,`square`,.16],[523,.12,.1,`square`,.16],[523,.24,.1,`square`,.16],[698,.36,.25,`square`,.16],[880,.6,.5,`square`,.16]]},hi=[262,330,392,523,392,330,294,392],gi=190,_i=null,vi=null,yi=null;function bi(){if(_i)return _i;let e=window.AudioContext||window.webkitAudioContext;if(!e)return null;_i=new e;let t=_i.createChannelMerger(2);return vi=_i.createGain(),yi=_i.createGain(),vi.connect(t,0,0),yi.connect(t,0,1),t.connect(_i.destination),_i}function xi(e,t){let n=bi();if(!n||!vi||!yi)return;let r=vi,i=yi;n.state===`suspended`&&n.resume(),r.gain.value=t.left/3,i.gain.value=t.right/3,e.forEach(([e,t,a,o,s])=>{let c=n.currentTime+t,l=n.createOscillator(),u=n.createGain();l.type=o,l.frequency.value=e,u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(s,c+.008),u.gain.exponentialRampToValueAtTime(1e-4,c+a),l.connect(u),u.connect(r),u.connect(i),l.start(c),l.stop(c+a+.02)})}function Si(e){return{left:e.items.speakerLeft?e.volume.left:0,right:e.items.speakerRight?e.volume.right:0}}function Ci(e){let t=e.getState().sound.id,n=null,r=0;e.subscribe(()=>{let i=e.getState();i.sound.id!==t&&(t=i.sound.id,i.sound.name&&xi(mi[i.sound.name],Si(i))),i.partyMode&&!n?n=setInterval(()=>{let t=hi[r%hi.length];r+=1,xi([[t,0,.16,`square`,.1]],Si(e.getState()))},gi):!i.partyMode&&n&&(clearInterval(n),n=null)})}var wi=1,Ti=5e3,Ei=`#desk=`,Di=e=>typeof e==`number`&&Number.isFinite(e)?Math.max(-5e3,Math.min(Ti,Math.round(e))):0,Oi=e=>Array.isArray(e)?{x:Di(e[0]),y:Di(e[1])}:{x:0,y:0},ki=(e,t,n)=>typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=t?e:n,Ai=e=>Array.isArray(e)?e:[];function ji(e){let t=t=>e.offsets[t]||{x:0,y:0};return{desk:e.desk,deskColor:e.deskColor,deskSize:e.deskSize,keyboard:e.keyboard,items:e.items,monitors:Wt(e.monitors).map(e=>({size:e.size,on:e.on,mount:e.mount,rotated:e.rotated,offset:t(sn(e.id))})),offsets:nn(t),lampOn:e.lampOn,wallpaper:e.wallpaper,volume:e.volume}}function Mi(e){let t={v:wi,d:+(e.desk===`standing`),i:tn.map(t=>+!!e.items[t]),o:tn.map(t=>[e.offsets[t].x,e.offsets[t].y]),m:e.monitors.map(e=>[Bt.indexOf(e.size),+!!e.on,e.offset.x,e.offset.y,Vt.findIndex(t=>t.id===e.mount),+!!e.rotated]),c:[Yt.findIndex(t=>t.id===e.deskColor),Xt.findIndex(t=>t.id===e.deskSize)],k:[cn.findIndex(t=>t.id===e.keyboard.type),un.findIndex(t=>t.id===e.keyboard.language)],l:+!!e.lampOn,w:e.wallpaper,s:[e.volume.left,e.volume.right]};return btoa(JSON.stringify(t)).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function Ni(e){let t;try{t=JSON.parse(atob(String(e).replace(/-/g,`+`).replace(/_/g,`/`)))}catch{return null}if(!t||typeof t!=`object`||t.v!==wi)return null;let n=Ai(t.i),r=Ai(t.o),i=Ai(t.s),a=Ai(t.k),o=Ai(t.c);return{desk:t.d===1?qt:Kt,deskColor:Yt[ki(o[0],Yt.length-1,-1)]?.id??`oak`,deskSize:Xt[ki(o[1],Xt.length-1,-1)]?.id??`medium`,keyboard:{type:cn[ki(a[0],cn.length-1,0)].id,language:un[ki(a[1],un.length-1,0)].id},items:nn((e,t)=>t<n.length?n[t]!==0:rn[e]),offsets:nn((e,t)=>Oi(r[t])),monitors:Ai(t.m).slice(0,3).filter(Array.isArray).map(e=>({size:Bt[e[0]]||Bt[1],on:e[1]!==0,mount:Vt[ki(e[4],Vt.length-1,0)].id,rotated:e[5]===1,offset:Oi([e[2],e[3]])})),lampOn:t.l!==0,wallpaper:ki(t.w,3,0),volume:{left:ki(i[0],3,2),right:ki(i[1],3,2)}}}function Pi(e,t){return`${t.origin}${t.pathname}${Ei}${Mi(ji(e))}`}function Fi(e){return e&&e.startsWith(Ei)?Ni(e.slice(6)):null}var Ii=`my-desk-in-react-redux`,Li=1,Ri=1e4,zi=[`off`,Et,`on`,Dt,Ot],Bi=[`idle`,`playing`,`over`],Vi=e=>typeof e==`object`&&!!e&&!Array.isArray(e),Hi=e=>Vi(e)?e:{},Ui=(e,t)=>typeof e==`boolean`?e:t,Wi=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.max(t,Math.min(n,e)):r,Gi=(e,t,n,r)=>Math.round(Wi(e,t,n,r)),Ki=(e,t,n)=>t.includes(e)?e:n,qi=(e,t,n,r)=>{let i=Hi(e);return{x:Wi(i.x,t,n,r.x),y:Wi(i.y,t,n,r.y)}},Ji=Lt.map(e=>e.id);function Yi(e,t){let n=(Array.isArray(e)?e:[]).map(Hi),r=new Set,i=[],a=e=>({app:Ki(e.app,Ji,null),x:Gi(e.x,0,Ri,0),y:Gi(e.y,0,Ri,0)});if(n.forEach(e=>{let t=Gi(e.id,1,1e6,0);t===0||r.has(t)||i.length>=3||(r.add(t),i.push({id:t,size:Ki(e.size,Bt,`medium`),on:Ui(e.on,!0),mount:Ki(e.mount,Vt.map(e=>e.id),`stand`),rotated:Ui(e.rotated,!1),...a(e)}))}),t){let e=n.find(e=>e.id===0)??{};i.push({id:0,size:`laptop`,on:!0,mount:`stand`,rotated:!1,...a(e)})}return i}function Xi(e){let t=Hi(e);return{status:Ki(t.status,Bi,`idle`),score:Gi(t.score,0,1e5,0),best:Gi(t.best,0,1e5,0),timeLeft:Gi(t.timeLeft,0,30,0)}}function Zi(e,t){let n=Xi(e);return!t||n.status===`playing`&&n.timeLeft===0?{...O.bugHunt,best:n.best}:{...n,bug:qi(Hi(e).bug,0,1,O.bugHunt.bug)}}function Qi(e,t){let n=Xi(e),r=Hi(e),i=Ki(r.word,Rt,``),a=typeof r.typed==`string`&&i.startsWith(r.typed)&&r.typed!==i?r.typed:``;return!t||n.status===`playing`&&(n.timeLeft===0||i===``)?{...O.typeRush,best:n.best}:{...n,word:i,typed:a}}function $i(e){let t;try{t=JSON.parse(e??``)}catch{return null}if(!Vi(t)||t.version!==Li||!Vi(t.state))return null;let n=t.state,r=nn(e=>Ui(Hi(n.items)[e],rn[e])),i=r.tower||r.laptop?Ki(n.power,zi,`off`):`off`,a=i===`on`,o=Yi(n.monitors,r.laptop).map(e=>a?e:{...e,app:null}),s=e=>o.some(t=>t.app===e),c=Hi(n.offsets),l={};[...tn,on,...o.map(e=>sn(e.id))].forEach(e=>{Vi(c[e])&&(l[e]=qi(c[e],-1e4,Ri,{x:0,y:0}))});let u=Gt(o.length),d=Hi(n.volume),f=Hi(n.keyboard),p=Hi(n.inspector),m=Math.max(0,...o.map(e=>e.id));return{powerPresses:[],click:{id:0},keyHistory:[],screensaver:!1,barrelRolls:0,sound:{id:0,name:null},power:i,seed:Gi(n.seed,0,0xffffffff,O.seed),mousePosition:{x:Wi(Hi(n.mousePosition).x,0,u.x,O.mousePosition.x),y:Wi(Hi(n.mousePosition).y,0,u.y,O.mousePosition.y)},monitors:o,nextMonitorId:Gi(n.nextMonitorId,m+1,0xf4241,m+1),desk:Ki(n.desk,Jt,O.desk),deskColor:Ki(n.deskColor,Yt.map(e=>e.id),O.deskColor),deskSize:Ki(n.deskSize,Xt.map(e=>e.id),O.deskSize),keyboard:{type:Ki(f.type,cn.map(e=>e.id),O.keyboard.type),language:Ki(f.language,un.map(e=>e.id),O.keyboard.language)},items:r,offsets:l,wallpaper:Gi(n.wallpaper,0,3,0),editorText:typeof n.editorText==`string`?n.editorText.slice(-2e3):``,partyMode:a&&Ui(n.partyMode,!1),bugHunt:Zi(n.bugHunt,a&&s(`bugHunt`)),typeRush:Qi(n.typeRush,a&&s(`typeRush`)),volume:{left:Gi(d.left,0,3,O.volume.left),right:Gi(d.right,0,3,O.volume.right)},lampOn:Ui(n.lampOn,!0),coffee:Gi(n.coffee,0,3,3),caffeine:Gi(n.caffeine,0,1e3,0),spill:Ui(n.spill,!1),inspector:{connections:Ki(p.connections,an.map(e=>e.id),O.inspector.connections),log:Ui(p.log,O.inspector.log)}}}function ea(e){return JSON.stringify({version:Li,state:e})}function ta(){try{return $i(window.localStorage.getItem(Ii))}catch{return null}}function na(e){try{window.localStorage.setItem(Ii,ea(e))}catch{}}var ra=300,ia=Be({reducer:rr,middleware:e=>e().concat(Hr,pi)}),aa=ta();aa&&ia.dispatch(Lr(aa)),Ci(ia);function oa(){let e=Fi(window.location.hash);e&&(ia.dispatch(Ir(e)),window.history.replaceState(null,``,window.location.pathname+window.location.search))}oa(),window.addEventListener(`hashchange`,oa);var sa,ca=()=>{clearTimeout(sa),na(ia.getState())};ia.subscribe(()=>{clearTimeout(sa),sa=setTimeout(ca,ra)}),window.addEventListener(`pagehide`,ca),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&ca()});var k=`-ms-`,la=`-moz-`,A=`-webkit-`,ua=`comm`,da=`rule`,fa=`decl`,j=`@import`,M=`@namespace`,pa=`@keyframes`,ma=`@layer`,ha=Math.abs,ga=String.fromCharCode,_a=Object.assign;function va(e,t){return Sa(e,0)^45?(((t<<2^Sa(e,0))<<2^Sa(e,1))<<2^Sa(e,2))<<2^Sa(e,3):0}function ya(e){return e.trim()}function ba(e,t){return(e=t.exec(e))?e[0]:e}function N(e,t,n){return e.replace(t,n)}function xa(e,t,n){return e.indexOf(t,n)}function Sa(e,t){return e.charCodeAt(t)|0}function Ca(e,t,n){return e.slice(t,n)}function wa(e){return e.length}function Ta(e){return e.length}function Ea(e,t){return t.push(e),e}function Da(e,t){return e.map(t).join(``)}function Oa(e,t){return e.filter(function(e){return!ba(e,t)})}var ka=1,Aa=1,ja=0,P=0,Ma=0,Na=``;function Pa(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:ka,column:Aa,length:o,return:``,siblings:s}}function Fa(e,t){return _a(Pa(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function Ia(e){for(;e.root;)e=Fa(e.root,{children:[e]});Ea(e,e.siblings)}function La(){return Ma}function Ra(){return Ma=P>0?Sa(Na,--P):0,Aa--,Ma===10&&(Aa=1,ka--),Ma}function za(){return Ma=P<ja?Sa(Na,P++):0,Aa++,Ma===10&&(Aa=1,ka++),Ma}function Ba(){return Sa(Na,P)}function Va(){return P}function Ha(e,t){return Ca(Na,e,t)}function Ua(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Wa(e){return ka=Aa=1,ja=wa(Na=e),P=0,[]}function Ga(e){return Na=``,e}function Ka(e){return ya(Ha(P-1,Ya(e===91?e+2:e===40?e+1:e)))}function qa(e){for(;(Ma=Ba())&&Ma<33;)za();return Ua(e)>2||Ua(Ma)>3?``:` `}function Ja(e,t){for(;--t&&za()&&!(Ma<48||Ma>102||Ma>57&&Ma<65||Ma>70&&Ma<97););return Ha(e,Va()+(t<6&&Ba()==32&&za()==32))}function Ya(e){for(;za();)switch(Ma){case e:return P;case 34:case 39:e!==34&&e!==39&&Ya(Ma);break;case 40:e===41&&Ya(e);break;case 92:za()}return P}function Xa(e,t){for(;za()&&e+Ma!==57&&(e+Ma!==84||Ba()!==47););return`/*`+Ha(t,P-1)+`*`+ga(e===47?e:za())}function Za(e){for(;!Ua(Ba());)za();return Ha(e,P)}function Qa(e){return Ga($a(``,null,null,null,[``],e=Wa(e),0,[0],e))}function $a(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,ee=a,te=r,x=y;g;)switch(m=v,v=za()){case 40:if(m!=108&&Sa(x,d-1)==58){xa(x+=N(Ka(v),`&`,`&\f`),`&\f`,ha(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:x+=Ka(v);break;case 9:case 10:case 13:case 32:x+=qa(m);break;case 92:x+=Ja(Va()-1,7);continue;case 47:switch(Ba()){case 42:case 47:Ea(to(Xa(za(),Va()),t,n,c),c),(Ua(m||1)==5||Ua(Ba()||1)==5)&&wa(x)&&Ca(x,-1,void 0)!==` `&&(x+=` `);break;default:x+=`/`}break;case 123*h:s[l++]=wa(x)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(x=N(x,/\f/g,``)),p>0&&(wa(x)-d||h===0&&m===47)&&Ea(p>32?no(x+`;`,r,n,d-1,c):no(N(x,` `,``)+`;`,r,n,d-2,c),c);break;case 59:x+=`;`;default:if(Ea(te=eo(x,t,n,l,u,i,s,y,b=[],ee=[],d,a),a),v===123){if(u===0)$a(x,t,te,te,b,a,d,s,ee);else{switch(f){case 99:if(Sa(x,3)===110)break;case 108:if(Sa(x,2)===97)break;default:u=0;case 100:case 109:case 115:}u?$a(e,te,te,r&&Ea(eo(e,te,te,0,0,i,s,y,i,b=[],d,ee),ee),i,ee,d,s,r?b:ee):$a(x,te,te,te,[``],ee,0,s,ee)}}}l=u=p=0,h=_=1,y=x=``,d=o;break;case 58:d=1+wa(x),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&Ra()==125)continue}switch(x+=ga(v),v*h){case 38:_=u>0?1:(x+=`\f`,-1);break;case 44:s[l++]=(wa(x)-1)*_,_=1;break;case 64:Ba()===45&&(x+=Ka(za())),f=Ba(),u=d=wa(y=x+=Za(Va())),v++;break;case 45:m===45&&wa(x)==2&&(h=0)}}return a}function eo(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=Ta(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=Ca(e,f+1,f=ha(g=o[h])),b=e;v<m;++v)(b=ya(g>0?p[v]+` `+y:N(y,/&\f/g,p[v])))&&(c[_++]=b);return Pa(e,t,n,i===0?da:s,c,l,u,d)}function to(e,t,n,r){return Pa(e,t,n,ua,ga(La()),Ca(e,2,-2),0,r)}function no(e,t,n,r,i){return Pa(e,t,n,fa,Ca(e,0,r),Ca(e,r+1,-1),r,i)}function ro(e,t,n){switch(va(e,t)){case 5103:return A+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return A+e+e;case 4855:return A+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return la+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return A+e+la+e+k+e+e;case 5936:switch(Sa(e,t+11)){case 114:return A+e+k+N(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return A+e+k+N(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return A+e+k+N(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return A+e+k+e+e;case 6165:return A+e+k+`flex-`+e+e;case 5187:return A+e+N(e,/(\w+).+(:[^]+)/,A+`box-$1$2`+k+`flex-$1$2`)+e;case 5443:return A+e+k+`flex-item-`+N(e,/flex-|-self/g,``)+(ba(e,/flex-|baseline/)?``:k+`grid-row-`+N(e,/flex-|-self/g,``))+e;case 4675:return A+e+k+`flex-line-pack`+N(e,/align-content|flex-|-self/g,``)+e;case 5548:return A+e+k+N(e,`shrink`,`negative`)+e;case 5292:return A+e+k+N(e,`basis`,`preferred-size`)+e;case 6060:return A+`box-`+N(e,`-grow`,``)+A+e+k+N(e,`grow`,`positive`)+e;case 4554:return A+N(e,/([^-])(transform)/g,`$1`+A+`$2`)+e;case 6187:return N(N(N(e,/(zoom-|grab)/,A+`$1`),/(image-set)/,A+`$1`),e,``)+e;case 5495:case 3959:return N(e,/(image-set\([^]*)/,A+"$1$`$1");case 4968:return N(N(e,/(.+:)(flex-)?(.*)/,A+`box-pack:$3`+k+`flex-pack:$3`),/space-between/,`justify`)+A+e+e;case 4200:if(!ba(e,/flex-|baseline/))return k+`grid-column-align`+Ca(e,t)+e;break;case 2592:case 3360:return k+N(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,ba(e.props,/grid-\w+-end/)})?~xa(e+(n=n[t].value),`span`,0)?e:k+N(e,`-start`,``)+e+k+`grid-row-span:`+(~xa(n,`span`,0)?ba(n,/\d+/):+ba(n,/\d+/)-ba(e,/\d+/))+`;`:k+N(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return ba(e.props,/grid-\w+-start/)})?e:k+N(N(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return N(e,/(.+)-inline(.+)/,A+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(wa(e)-1-t>6)switch(Sa(e,t+1)){case 109:if(Sa(e,t+4)!==45)break;case 102:return N(e,/(.+:)(.+)-([^]+)/,`$1`+A+`$2-$3$1`+la+(Sa(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~xa(e,`stretch`,0)?ro(N(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return N(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return k+n+`:`+r+s+(i?k+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(Sa(e,t+6)===121)return N(e,`:`,`:`+A)+e;break;case 6444:switch(Sa(e,Sa(e,14)===45?18:11)){case 120:return N(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+A+(Sa(e,14)===45?`inline-`:``)+`box$3$1`+A+`$2$3$1`+k+`$2box$3`)+e;case 100:return N(e,`:`,`:`+k)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return N(e,`scroll-`,`scroll-snap-`)+e}return e}function io(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function ao(e,t,n,r){switch(e.type){case ma:if(e.children.length)break;case j:case M:case fa:return e.return=e.return||e.value;case ua:return``;case pa:return e.return=e.value+`{`+io(e.children,r)+`}`;case da:if(!wa(e.value=e.props.join(`,`)))return``}return wa(n=io(e.children,r))?e.return=e.value+`{`+n+`}`:``}function oo(e){var t=Ta(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function so(e){return function(t){t.root||(t=t.return)&&e(t)}}function co(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case fa:e.return=ro(e.value,e.length,n);return;case pa:return io([Fa(e,{value:N(e.value,`@`,`@`+A)})],r);case da:if(e.length)return Da(n=e.props,function(t){switch(ba(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:Ia(Fa(e,{props:[N(t,/:(read-\w+)/,`:`+la+`$1`)]})),Ia(Fa(e,{props:[t]})),_a(e,{props:Oa(n,r)});break;case`::placeholder`:Ia(Fa(e,{props:[N(t,/:(plac\w+)/,`:`+A+`input-$1`)]})),Ia(Fa(e,{props:[N(t,/:(plac\w+)/,`:`+la+`$1`)]})),Ia(Fa(e,{props:[N(t,/:(plac\w+)/,k+`input-$1`)]})),Ia(Fa(e,{props:[t]})),_a(e,{props:Oa(n,r)})}return``})}}function lo(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var uo=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,fo=`active`,po=`data-styled-version`,mo=`6.7.0`,ho=`/*!sc*/
`,go=typeof window<`u`&&typeof document<`u`;if(!b.createContext)throw lo(19);function _o(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var vo=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:_o(`REACT_APP_SC_DISABLE_SPEEDY`)??_o(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),yo=`sc-keyframes-`,bo={},xo=new Map,So=new Map,Co=1,wo=e=>{if(xo.has(e))return xo.get(e);for(;So.has(Co);)Co++;let t=Co++;return xo.set(e,t),So.set(t,e),t},To=e=>So.get(e),Eo=(e,t)=>{Co=t+1,xo.set(e,t),So.set(t,e)},Do=Object.freeze([]),Oo=Object.freeze({});function ko(e,t,n=Oo){return e.theme!==n.theme&&e.theme||t||n.theme}var Ao=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,jo=/(^-|-$)/g;function Mo(e){return e.replace(Ao,`-`).replace(jo,``)}var No=/(a)(d)/gi,Po=e=>String.fromCharCode(e+(e>25?39:97));function Fo(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Po(t%52)+n;return(Po(t%52)+n).replace(No,`$1-$2`)}var Io=5381,Lo=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},Ro=e=>Lo(Io,e);function zo(e){return Fo(Ro(e)>>>0)}function Bo(e){return e.displayName||e.name||`Component`}function Vo(e){return typeof e==`string`&&!0}function Ho(e){return Vo(e)?`styled.${e}`:`Styled(${Bo(e)})`}var Uo=Symbol.for(`react.memo`),Wo=Symbol.for(`react.forward_ref`),Go={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Ko={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},qo={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Jo={[Wo]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Uo]:qo};function F(e){return(`type`in(t=e)&&t.type.$$typeof)===Uo?qo:`$$typeof`in e?Jo[e.$$typeof]:Go;var t}var I=Object.defineProperty,Yo=Object.getOwnPropertyNames,Xo=Object.getOwnPropertySymbols,Zo=Object.getOwnPropertyDescriptor,Qo=Object.getPrototypeOf,$o=Object.prototype;function es(e,t,n){if(typeof t!=`string`){let r=Qo(t);r&&r!==$o&&es(e,r,n);let i=Yo(t).concat(Xo(t)),a=F(e),o=F(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in Ko||n&&n[s]||o&&s in o||a&&s in a)){let n=Zo(t,s);try{I(e,s,n)}catch{}}}}return e}function ts(e){return typeof e==`function`}var ns=Symbol.for(`react.forward_ref`);function rs(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===ns&&(is(e)||!0===e.styledComponentId)}function is(e){let t=e.styledComponentId;return typeof t==`string`&&t.length>0}function as(e,t){return e&&t?e+` `+t:e||t||``}function os(e,t){return e.join(t||``)}function ss(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function cs(e,t,n=!1){if(!n&&!ss(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=cs(e[n],t[n]);else if(ss(t))for(let n in t)e[n]=cs(e[n],t[n]);return e}function ls(e,t){Object.defineProperty(e,"toString",{value:t})}var us=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw lo(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+ho;return t}},ds=`style[${uo}][${po}="${mo}"]`,fs=RegExp(`^${uo}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),ps=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,ms=e=>{if(!e)return document;if(ps(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(ps(t))return t}return document},hs=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},gs=(e,t)=>{let n=(t.textContent??``).split(ho),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(fs);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(Eo(n,t),hs(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},_s=e=>{let t=ms(e.options.target).querySelectorAll(ds);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(uo)!==fo&&(gs(e,r),r.parentNode&&r.parentNode.removeChild(r))}},vs=!1;function ys(){if(!1!==vs)return vs;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return vs=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return vs=t.getAttribute(`content`)||void 0}return vs=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var bs=(e,t)=>{if(typeof document>`u`)throw lo(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${uo}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(uo,fo),i.setAttribute(po,mo);let s=t||ys();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},xs=class{constructor(e,t){this.element=bs(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw lo(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},Ss=class{constructor(e,t){this.element=bs(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Cs=go,ws={isServer:!go,useCSSOMInjection:!vo},Ts=class e{static registerId(e){return wo(e)}constructor(e=Oo,t={},n){this.options=Object.assign(Object.assign({},ws),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&go&&Cs&&(Cs=!1,_s(this)),ls(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=To(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=uo+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&go&&_s(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&go&&t.target!==this.options.target&&ms(this.options.target)!==ms(t.target)&&_s(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new xs(t,n):new Ss(t,n))(this.options),new us(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){wo(e),e.startsWith(yo)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(wo(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(wo(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},Es=new WeakSet,Ds=new Set(`WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom`.split(` `));function Os(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||Ds.has(e)||e.startsWith(`--`)?String(t).trim():t+`px`}var ks=47;function As(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var js=Symbol.for(`sc-keyframes`);function Ms(e){return typeof e==`object`&&!!e&&js in e}function Ns(e){return ts(e)&&!(e.prototype&&e.prototype.isReactComponent)}var Ps=e=>e==null||!1===e||e===``,Fs=Symbol.for(`react.client.reference`);function Is(e){return e.$$typeof===Fs}function Ls(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!Ps(r)&&(Array.isArray(r)&&Es.has(r)||ts(r)?t.push(As(n)+`:`,r,`;`):ss(r)?(t.push(n+` {`),Ls(r,t),t.push(`}`)):t.push(As(n)+`: `+Os(n,r)+`;`))}}function Rs(e,t,n,r,i=[]){if(Ps(e))return i;if(typeof e==`string`)return i.push(e),i;if(typeof e==`function`)return Is(e)?i:is(e)?(i.push(`.${e.styledComponentId}`),i):Ns(e)&&t?Rs(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)Rs(e[a],t,n,r,i);return i}if(typeof e==`object`){if(Is(e))return i;if(is(e))return i.push(`.${e.styledComponentId}`),i;if(Ms(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(ss(e))return e.toString===Object.prototype.toString?(Ls(e,i),i):(i.push(e.toString()),i)}return i.push(e.toString()),i}var zs=Ro(mo),Bs=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=Lo(zs,t),this.baseStyle=n,Ts.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(Ns(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=os(Rs(r,e,t,n)))}else i+=os(Rs(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=Fo(Lo(Lo(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=as(r,a)}}return r}},Vs=/&/g;function Hs(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Us(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==ks||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===ks&&(o=!1,c++);else if(l!==34&&l!==39||Hs(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function Ws(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&Ws(a.children,t)}return e}function Gs({options:e=Oo,plugins:t=Do}=Oo){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(Vs,r).replace(i,a))}),e.prefix&&o.push(co),o.push(ao);let s=[],c=oo(o.concat(so(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return Us(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||Hs(e,o)){if(s===0){if(t===ks&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==ks);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===ks)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===ks&&o+1<r&&e.charCodeAt(o+1)===ks){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:Us(i)):l===0?e:Us(e)}(t),d=Qa(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=Ws(d,e.namespace)),s=[],io(d,c),s},u=e,d=Io;for(let e=0;e<t.length;e++){if(!t[e].name)throw lo(15);d=Lo(d,t[e].name)}return u!=null&&u.namespace&&(d=Lo(d,u.namespace)),u!=null&&u.prefix&&(d=Lo(d,`p`)),l.hash=d===Io?``:d.toString(),l}var Ks=new Ts,qs=Gs(),Js=b.createContext({shouldForwardProp:void 0,styleSheet:Ks,stylis:qs,stylisPlugins:void 0});Js.Consumer;function Ys(){return b.useContext(Js)}var Xs=b.createContext(void 0);Xs.Consumer;function Zs(e){let t=b.useContext(Xs),n=b.useMemo(()=>function(e,t){if(!e)throw lo(14);if(ts(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw lo(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?b.createElement(Xs.Provider,{value:n},e.children):null}var Qs={};function $s(e,t){let n=typeof e==`string`?Mo(e):`sc`;Qs[n]=(Qs[n]||0)+1;let r=n+`-`+zo(mo+n+Qs[n]);return t?t+`-`+r:r}function ec(e,t,n){let r=rs(e),i=e,a=!Vo(e),{attrs:o=Do,componentId:s=$s(t.displayName,t.parentComponentId),displayName:c=Ho(e)}=t,l=t.displayName&&t.componentId?Mo(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new Bs(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=b.useContext(Xs),u=Ys(),d=e.shouldForwardProp||u.shouldForwardProp,f=ko(t,l,a)||Oo,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=ts(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=as(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=as(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=Vo(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=as(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),(0,b.createElement)(g,v)}(m,e,t)}p.displayName=c;let m=b.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?as(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)cs(e,n,!0);return e}({},i.defaultProps,e):e}}),ls(m,()=>`.${m.styledComponentId}`),a&&es(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var tc=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function nc(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var rc=e=>(Es.add(e),e);function L(e,...t){if(ts(e)||ss(e))return rc(Rs(nc(Do,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?Rs(n):rc(Rs(nc(n,t)))}function ic(e,t,n=Oo){if(!t)throw lo(1,t);let r=(r,...i)=>e(t,n,L(r,...i));return r.attrs=r=>ic(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>ic(e,t,Object.assign(Object.assign({},n),r)),r}var ac=e=>ic(ec,e),R=ac;tc.forEach(e=>{R[e]=ac(e)});var oc=new WeakMap,sc=class{constructor(e,t){this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1)if(ts(e[t]))return!1;return!0}(e),Ts.registerId(this.componentId)}removeStyles(e,t){(function(e,t,n){let r=oc.get(e),i=r?.get(t);r!==void 0&&i!==void 0&&(i.delete(n),i.size===0&&r.delete(t))})(t,this.componentId,e),this.rebuildGroup(t,oc.get(t)?.get(this.componentId))}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))(function(e,t,n){return(oc.get(e)?.get(t))?.get(n)})(n,i,e)===void 0&&this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.buildEntry(e,t,n,r),o=this.entriesFor(n),s=o.get(e);if(o.set(e,a),n.server&&!s)n.insertRules(i,a.name,a.rules);else{if(!n.server&&s){let e=s.rules,t=a.rules;if(e.length===t.length){let n=!0;for(let r=0;r<e.length;r++)if(e[r]!==t[r]){n=!1;break}if(n)return}}this.rebuildGroup(n,o)}}buildEntry(e,t,n,r){let i=os(Rs(this.rules,t,n,r));return{name:this.componentId+e,rules:r(i,``)}}computeRules(e,t,n,r){let i=this.buildEntry(e,t,n,r);return this.entriesFor(n).set(e,i),i}entriesFor(e){let t=oc.get(e);t===void 0&&(t=new Map,oc.set(e,t));let n=t.get(this.componentId);return n===void 0&&(n=new Map,t.set(this.componentId,n)),n}rebuildGroup(e,t){if(e.clearRules(this.componentId),t!==void 0)for(let n of t.values())e.insertRules(this.componentId,n.name,n.rules)}};function cc(e,...t){let n=L(e,...t),r=`sc-global-${zo(JSON.stringify(n))}`,i=new sc(n,r),a=e=>{let t=Ys(),n=b.useContext(Xs),a;{let e=b.useRef(null);e.current!==null&&e.current.sheet===t.styleSheet||(e.current={instance:t.styleSheet.allocateGSInstance(r),sheet:t.styleSheet}),a=e.current.instance}return t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis),b.useLayoutEffect(()=>{t.styleSheet.server||o(a,e,t.styleSheet,n,t.stylis)},i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i]),b.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i]),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,bo,n,o);else{let s=Object.assign(Object.assign({},t),{theme:ko(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return b.memo(a)}var lc,uc=class{constructor(e,t){this[lc]=!0,this.inject=(e,t=qs)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=yo+e,this.rules=t,wo(this.id),ls(this,()=>{throw lo(12,String(this.name))})}getName(e=qs){return e.hash?this.name+Fo(e.hash>>>0):this.name}};function z(e,...t){let n=os(L(e,...t));return new uc(zo(n),n)}lc=js,`${uo}`,`${uo}`,`${uo}`;var dc=_e.withTypes(),B=be.withTypes(),fc=e=>L`
    transition: filter 0.4s;
    filter: ${({theme:t})=>t.dark?`brightness(${e})`:`none`};
`,pc=(e,t,n,r=.45)=>`calc(var(--shadow-x, 0px) * ${e}) ${t}px ${n}px rgba(0, 0, 0, calc(${r} * var(--shadow-strength, 1)))`,mc=(e,t,n,r)=>L`
    transition: filter 0.4s;
    filter: ${({theme:t})=>t.dark?`brightness(${e}) `:``}drop-shadow(${pc(t,n,r,.4)});
`,hc=e=>L`
    ${({theme:t})=>t.dark?`color-mix(in srgb, ${e} 30%, #0b0908)`:e}
`,gc={action:{lit:`#7a35e0`,dark:`#b98cff`},state:{lit:`#0b6bc2`,dark:`#61dafb`}},_c=e=>L`
    ${({theme:t})=>t.dark?gc[e].dark:gc[e].lit}
`,vc=e=>gc[e].dark,yc=[`#ff5d8f`,`#ffd35c`,`#5cffa1`,`#5cc8ff`],bc=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),V=o(((e,t)=>{t.exports=bc()}))(),xc=4,Sc=z`
    to { visibility: hidden; }
`,Cc=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    ${fc(.6)}
`,wc=R.div`
    position: relative;
    width: 60px;
    height: 30px;
    border-radius: 15px;
    background-color: #1c1c20;
    background-image: linear-gradient(#3a3a41, #121214);
    box-shadow: inset 0 0 0 1px #4a4a52, 0 3px 5px rgba(0, 0, 0, 0.35);
`,Tc=R.div`
    position: absolute;
    top: 4px;
    left: 19px;
    box-sizing: border-box;
    width: 22px;
    height: 22px;
    border: 2px solid #0c0c0e;
    border-radius: 50%;
    background-color: #ffffff;
    background-image: radial-gradient(circle at 35% 30%, #ffffff 0%, #ffffff 40%, #cfd2d8 100%);
`,Ec=R.div`
    position: absolute;
    top: 5px;
    left: 5px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #101014;

    &::after {
        content: '';
        position: absolute;
        top: 1px;
        left: 1px;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        background-color: #ffffff;
    }
`,Dc=R.div`
    position: absolute;
    top: 12px;
    right: 7px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: #3a3a41;

    ${({$recording:e})=>e&&L`
        background-color: #ff3b30;
        box-shadow: 0 0 6px 1px #ff3b30;
        animation: ${Sc} 1s steps(2, start) infinite;
    `}
`,Oc=R.div`
    width: 26px;
    height: 7px;
    border-radius: 0 0 2px 2px;
    background-color: #121214;
`;function kc(){let e=B(e=>e.power===`on`&&Sn(e,`camera`)),t=(0,b.useRef)(null),n=(0,b.useRef)(null);return(0,b.useEffect)(()=>{let e=e=>{if(!t.current||!n.current)return;let r=t.current.getBoundingClientRect(),i=e.clientX-(r.left+r.width/2),a=e.clientY-(r.top+r.height/2),o=Math.sqrt(i*i+a*a)||1,s=Math.min(xc,o/20);n.current.style.transform=`translate(${i/o*s}px, ${a/o*s}px)`};return window.addEventListener(`mousemove`,e),()=>window.removeEventListener(`mousemove`,e)},[]),(0,V.jsxs)(Cc,{"data-node":`camera`,children:[(0,V.jsxs)(wc,{children:[(0,V.jsx)(Tc,{ref:t,children:(0,V.jsx)(Ec,{ref:n})}),(0,V.jsx)(Dc,{$recording:e,"data-recording":e})]}),(0,V.jsx)(Oc,{})]})}var Ac=(0,b.createContext)(1);function jc(e){return e.offsetWidth>0?e.getBoundingClientRect().width/e.offsetWidth:1}var Mc=`store`,Nc=450,Pc=220,Fc=z`
    from { offset-distance: 0%; opacity: 1; }
    to { offset-distance: 100%; opacity: 1; }
`,Ic=z`
    from { transform: scale(0.4); opacity: 0.9; }
    to { transform: scale(2.4); opacity: 0; }
`,Lc=0,Rc=1e5,zc=10,Bc=R.div`
    position: absolute;
    inset: 0;
    z-index: ${({$layer:e})=>e};
    pointer-events: none;
    overflow: hidden;
`,Vc=R.svg`
    position: absolute;
    top: 0;
    left: 0;
`,Hc=R.path`
    fill: none;
    stroke: #1c1c20;
    stroke-width: 3;
    stroke-linecap: round;
    opacity: 0.7;
`,Uc=R.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
    border-radius: 50%;
    background-color: ${({$tone:e})=>_c(e)};
    box-shadow: 0 0 10px 3px ${({$tone:e})=>_c(e)};
    opacity: 0;
    animation: ${Fc} ${Nc}ms ease-in-out;
`,Wc=R.div`
    position: absolute;
    width: 28px;
    height: 28px;
    margin: -14px 0 0 -14px;
    border-radius: 50%;
    border: 3px solid ${({$tone:e})=>_c(e)};
    box-shadow: 0 0 12px ${({$tone:e})=>_c(e)};
    opacity: 0;
    animation: ${Ic} 500ms ease-out;
`;function Gc(e,t,n){if(e===`wireless`)return`M ${t.x} ${t.y} L ${n.x} ${n.y}`;let r=n.y-t.y;return`M ${t.x} ${t.y} C ${t.x} ${t.y+r*.6}, ${n.x} ${t.y+r*.4}, ${n.x} ${n.y}`}function Kc(e){let t=e.getBoundingClientRect(),n=jc(e),r={};return e.querySelectorAll(`[data-node]`).forEach(e=>{let i=e.getBoundingClientRect(),a=e.dataset.node===Mc;r[e.dataset.node??``]={x:Math.round((i.left+i.width/2-t.left)/n),y:Math.round(((a?i.bottom:i.top)-t.top)/n)}}),{width:e.offsetWidth,height:e.offsetHeight,anchors:r}}var qc=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Jc=1;function Yc({desk:e}){let t=B(e=>e.inspector.connections),n=he(),[r,i]=(0,b.useState)({width:0,height:0,anchors:{}}),[a,o]=(0,b.useState)([]),s=(0,b.useRef)({}),c=t!==`off`;(0,b.useEffect)(()=>{if(!c)return;let t=0,r=()=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>{if(e.current&&e.current.dataset.rolling!==`true`){let t=Kc(e.current);i(e=>qc(e,t)?e:t)}})};r();let a=n.subscribe(r);window.addEventListener(`resize`,r);let o=setInterval(r,400);return()=>{cancelAnimationFrame(t),a(),window.removeEventListener(`resize`,r),clearInterval(o)}},[c,e,n]),(0,b.useEffect)(()=>{if(!c)o([]);else return fi(e=>{let t=Date.now();t-(s.current[e.source]??0)<Pc||(s.current[e.source]=t,o(t=>{let n=e.source in r.anchors,i=n?Nc:0,a=(e,t,n,r,i)=>({id:Jc++,kind:e,tone:t,from:n,to:r,delay:i}),o=[...n?[a(`travel`,`action`,e.source,Mc,0)]:[],a(`flash`,`action`,Mc,Mc,i),...e.receivers.flatMap(e=>[a(`travel`,`state`,Mc,e,i),a(`flash`,`state`,e,e,i+Nc)])];return t.concat(o).slice(-40)}))})},[c,r.anchors]);let l=r.anchors[Mc];if(!c||!l)return null;let u=Object.keys(r.anchors).filter(e=>e!==Mc),d=e=>o(t=>t.filter(t=>t.id!==e));return(0,V.jsxs)(V.Fragment,{children:[t===`cables`&&(0,V.jsx)(Bc,{$layer:Lc,"data-cables":!0,children:(0,V.jsx)(Vc,{width:r.width,height:r.height,children:u.map(e=>{let n={x:r.anchors[e].x,y:r.anchors[e].y+zc};return(0,V.jsx)(Hc,{"data-connection":e,d:Gc(t,l,n)},e)})})}),(0,V.jsx)(Bc,{$layer:Rc,"data-connections":t,children:a.map(e=>{let n=r.anchors[e.from],i=r.anchors[e.to];if(!n||!i)return null;if(e.kind===`flash`)return(0,V.jsx)(Wc,{$tone:e.tone,"data-picture":`hide`,"data-flash":e.to,style:{left:i.x,top:i.y,animationDelay:`${e.delay}ms`},onAnimationEnd:()=>d(e.id)},e.id);let a=e.to===Mc,o=a?Gc(t,i,n):Gc(t,n,i);return(0,V.jsx)(Uc,{$tone:e.tone,"data-picture":`hide`,"data-travel":`${e.from}>${e.to}`,style:{offsetPath:`path("${o}")`,animationDelay:`${e.delay}ms`,animationDirection:a?`reverse`:`normal`},onAnimationEnd:()=>d(e.id)},e.id)})})]})}var Xc=z`
    0%, 100% { transform: rotate(0deg); }
    30% { transform: rotate(3deg); }
    70% { transform: rotate(-3deg); }
`,Zc=R.div`
    width: ${({$width:e})=>e}px;
    height: ${({$height:e})=>e}px;
    clip-path: polygon(0 0, 100% 0, 86% 100%, 14% 100%);
    background-color: ${({$color:e})=>e};
    background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.22), rgba(255, 255, 255, 0.12) 45%, rgba(0, 0, 0, 0.25));
`,Qc=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 96px;
    margin: 20px 6px 5px 6px;
    ${mc(.5,1.2,6,5)}
`,$c=R.div`
    position: relative;
    width: 96px;
    height: 104px;
    transform-origin: bottom center;

    ${Qc}:hover & {
        animation: ${Xc} 1.6s ease-in-out infinite;
    }
`,el=R.div`
    position: absolute;
    left: 50%;
    bottom: 0;
    width: 26px;
    height: ${({$length:e})=>e}px;
    margin-left: -13px;
    border-radius: 50% 50% 50% 50% / 68% 68% 32% 32%;
    background-color: ${({$shade:e})=>e};
    background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.18) 0%, rgba(0, 0, 0, 0.18) 48%, rgba(255, 255, 255, 0.14) 52%, rgba(255, 255, 255, 0) 100%);
    transform-origin: bottom center;
    transform: rotate(${({$angle:e})=>e}deg);
`,tl=[[-62,62,`#2f7d4a`],[58,66,`#2f7d4a`],[-36,84,`#3a9a5c`],[34,88,`#3a9a5c`],[-12,100,`#49b36c`],[14,96,`#41a763`],[0,76,`#5cc47e`]];function nl(){return(0,V.jsxs)(Qc,{"data-decor":`plant`,children:[(0,V.jsx)($c,{children:tl.map(([e,t,n])=>(0,V.jsx)(el,{$angle:e,$length:t,$shade:n},e))}),(0,V.jsx)(Zc,{$width:54,$height:44,$color:`#c8693f`})]})}var rl=R.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 56px;
    margin: 20px 14px 24px 14px;
    ${mc(.5,.6,6,5)}
`,il=R.div`
    position: relative;
    width: 24px;
    height: 46px;
    border-radius: 12px 12px 4px 4px;
    background-color: #3f9a5a;
    background-image: repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.16) 0px, rgba(0, 0, 0, 0.16) 1px, transparent 1px, transparent 6px);

    /* Arms */
    &::before,
    &::after {
        content: '';
        position: absolute;
        bottom: 12px;
        width: 9px;
        height: 18px;
        border: 6px solid #3f9a5a;
        border-top: 0;
        box-sizing: content-box;
    }

    &::before {
        left: -15px;
        border-right: 0;
        border-radius: 0 0 0 12px;
    }

    &::after {
        right: -15px;
        height: 12px;
        border-left: 0;
        border-radius: 0 0 12px 0;
    }
`,al=R.div`
    position: absolute;
    top: -5px;
    left: 50%;
    width: 10px;
    height: 10px;
    margin-left: -5px;
    border-radius: 50%;
    background-color: #ff7aa8;
    box-shadow: 0 0 0 2px #ffd35c inset;
`;function ol(){return(0,V.jsxs)(rl,{"data-decor":`cactus`,children:[(0,V.jsx)(al,{}),(0,V.jsx)(il,{}),(0,V.jsx)(Zc,{$width:40,$height:24,$color:`#f1efe8`})]})}var sl=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px 16px 24px 16px;
    ${mc(.5,.6,6,5)}
`,cl=R.div`
    position: relative;
    width: ${({$width:e})=>e}px;
    height: 15px;
    margin-left: ${({$shift:e})=>e}px;
    border-radius: 3px 2px 2px 3px;
    background-color: ${({$color:e})=>e};
    background-image: linear-gradient(rgba(255, 255, 255, 0.22), rgba(0, 0, 0, 0.18));

    /* Pages */
    &::after {
        content: '';
        position: absolute;
        top: 3px;
        bottom: 3px;
        right: 0;
        width: 7px;
        background-color: #f4efe2;
    }

    /* Title band on the spine */
    &::before {
        content: '';
        position: absolute;
        top: 5px;
        left: 12px;
        width: 34px;
        height: 4px;
        border-radius: 2px;
        background-color: rgba(255, 255, 255, 0.55);
    }
`;function ll(){return(0,V.jsxs)(sl,{"data-decor":`books`,children:[(0,V.jsx)(cl,{$width:72,$color:`#3b6fb6`,$shift:-8}),(0,V.jsx)(cl,{$width:86,$color:`#c9503f`,$shift:6}),(0,V.jsx)(cl,{$width:94,$color:`#2f8f6b`,$shift:0})]})}var ul=R.div`
    margin: 20px 12px 5px 12px;
    ${mc(.5,1,6,5)}
`,dl=R.div`
    width: 66px;
    height: 84px;
    padding: 8px;
    border-radius: 3px;
    background-color: #8a5a2e;
    background-image: linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(0, 0, 0, 0.2));
    transform: rotate(-2deg);
`,fl=R.div`
    width: 100%;
    height: 100%;
    background-color: #9ad0ec;
    background-image:
        radial-gradient(circle at 70% 28%, #fff3b0 0px, #fff3b0 8px, transparent 9px),
        radial-gradient(ellipse 60% 34% at 28% 100%, #3a9a5c 0%, #3a9a5c 99%, transparent 100%),
        radial-gradient(ellipse 70% 28% at 82% 100%, #2f7d4a 0%, #2f7d4a 99%, transparent 100%),
        linear-gradient(#7fc4e8, #d6efe0);
    box-shadow: inset 0 0 0 2px #f4efe2;
`;function pl(){return(0,V.jsx)(ul,{"data-decor":`frame`,children:(0,V.jsx)(dl,{children:(0,V.jsx)(fl,{})})})}var ml=o(((e,t)=>{t.exports=`SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`})),hl=o(((e,t)=>{var n=ml();function r(){}function i(){}i.resetWarningCache=r,t.exports=function(){function e(e,t,r,i,a,o){if(o!==n){var s=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name=`Invariant Violation`,s}}e.isRequired=e;function t(){return e}var a={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:i,resetWarningCache:r};return a.PropTypes=a,a}})),gl=o(((e,t)=>{t.exports=hl()()})),_l=c(m(),1),H=c(gl(),1);function vl(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=vl(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function U(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=vl(e))&&(r&&(r+=` `),r+=t);return r}function yl(e,t){for(let n=0,r=e.length;n<r;n++)if(t.apply(t,[e[n],n,e]))return e[n]}function bl(e){return typeof e==`function`||Object.prototype.toString.call(e)===`[object Function]`}function xl(e){return typeof e==`number`&&!isNaN(e)}function Sl(e){return parseInt(e,10)}function Cl(e,t,n){if(e[t])return Error(`Invalid prop ${t} passed to ${n} - do not set this, set it on the child.`)}var wl=[`Moz`,`Webkit`,`O`,`ms`];function Tl(e=`transform`){if(typeof window>`u`)return``;let t=window.document?.documentElement?.style;if(!t||e in t)return``;for(let n=0;n<wl.length;n++)if(El(e,wl[n])in t)return wl[n];return``}function El(e,t){return t?`${t}${Dl(e)}`:e}function Dl(e){let t=``,n=!0;for(let r=0;r<e.length;r++)n?(t+=e[r].toUpperCase(),n=!1):e[r]===`-`?n=!0:t+=e[r];return t}var Ol=Tl(),kl=``;function Al(e,t){kl||=yl([`matches`,`webkitMatchesSelector`,`mozMatchesSelector`,`msMatchesSelector`,`oMatchesSelector`],function(t){return bl(e[t])})??``;let n=e[kl];return bl(n)?!!n.call(e,t):!1}function jl(e,t,n){let r=e;do{if(Al(r,t))return!0;if(r===n)return!1;r=r.parentNode}while(r);return!1}function Ml(e,t,n,r){if(!e)return;let i={capture:!0,...r},a=n;e.addEventListener?e.addEventListener(t,a,i):e.attachEvent?e.attachEvent(`on`+t,a):e[`on`+t]=a}function Nl(e,t,n,r){if(!e)return;let i={capture:!0,...r},a=n;e.removeEventListener?e.removeEventListener(t,a,i):e.detachEvent?e.detachEvent(`on`+t,a):e[`on`+t]=null}function Pl(e){let t=e.clientHeight,n=e.ownerDocument.defaultView.getComputedStyle(e);return t+=Sl(n.borderTopWidth),t+=Sl(n.borderBottomWidth),t}function Fl(e){let t=e.clientWidth,n=e.ownerDocument.defaultView.getComputedStyle(e);return t+=Sl(n.borderLeftWidth),t+=Sl(n.borderRightWidth),t}function Il(e){let t=e.clientHeight,n=e.ownerDocument.defaultView.getComputedStyle(e);return t-=Sl(n.paddingTop),t-=Sl(n.paddingBottom),t}function Ll(e){let t=e.clientWidth,n=e.ownerDocument.defaultView.getComputedStyle(e);return t-=Sl(n.paddingLeft),t-=Sl(n.paddingRight),t}function Rl(e,t,n){let r=t===t.ownerDocument.body?{left:0,top:0}:t.getBoundingClientRect();return{x:(e.clientX+t.scrollLeft-r.left)/n,y:(e.clientY+t.scrollTop-r.top)/n}}function zl(e,t){let n=Vl(e,t,`px`);return{[El(`transform`,Ol)]:n}}function Bl(e,t){return Vl(e,t,``)}function Vl({x:e,y:t},n,r){let i=`translate(${e}${r},${t}${r})`;return n&&(i=`translate(${typeof n.x==`string`?n.x:n.x+r}, ${typeof n.y==`string`?n.y:n.y+r})`+i),i}function Hl(e,t){return e.targetTouches&&yl(e.targetTouches,e=>t===e.identifier)||e.changedTouches&&yl(e.changedTouches,e=>t===e.identifier)}function Ul(e){if(e.targetTouches&&e.targetTouches[0])return e.targetTouches[0].identifier;if(e.changedTouches&&e.changedTouches[0])return e.changedTouches[0].identifier}function Wl(){return typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}function Gl(e,t){if(!e)return;let n=e.getElementById(`react-draggable-style-el`);if(!n){n=e.createElement(`style`),n.type=`text/css`,n.id=`react-draggable-style-el`;let r=t??Wl();r&&n.setAttribute(`nonce`,r),n.innerHTML=`.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`,n.innerHTML+=`.react-draggable-transparent-selection *::selection {all: inherit;}
`,e.getElementsByTagName(`head`)[0].appendChild(n)}e.body&&Jl(e.body,`react-draggable-transparent-selection`)}function Kl(e){window.requestAnimationFrame?window.requestAnimationFrame(()=>{ql(e)}):ql(e)}function ql(e){if(e)try{e.body&&Yl(e.body,`react-draggable-transparent-selection`);let t=e.selection;if(t)t.empty();else{let t=(e.defaultView||window).getSelection();t&&t.type!==`Caret`&&t.removeAllRanges()}}catch{}}function Jl(e,t){e.classList?e.classList.add(t):e.className.match(RegExp(`(?:^|\\s)${t}(?!\\S)`))||(e.className+=` ${t}`)}function Yl(e,t){e.classList?e.classList.remove(t):e.className=e.className.replace(RegExp(`(?:^|\\s)${t}(?!\\S)`,`g`),``)}function Xl(e,t,n){if(!e.props.bounds)return[t,n];let{bounds:r}=e.props;r=typeof r==`string`?r:ru(r);let i=iu(e);if(typeof r==`string`){let{ownerDocument:e}=i,t=e.defaultView;if(!t)throw Error(`Cannot resolve the owner window of the draggable node.`);let n;if(n=r===`parent`?i.parentNode:i.getRootNode().querySelector(r),!(n instanceof t.HTMLElement))throw Error(`Bounds selector "`+r+`" could not find an element.`);let a=n,o=t.getComputedStyle(i),s=t.getComputedStyle(a);r={left:-i.offsetLeft+Sl(s.paddingLeft)+Sl(o.marginLeft),top:-i.offsetTop+Sl(s.paddingTop)+Sl(o.marginTop),right:Ll(a)-Fl(i)-i.offsetLeft+Sl(s.paddingRight)-Sl(o.marginRight),bottom:Il(a)-Pl(i)-i.offsetTop+Sl(s.paddingBottom)-Sl(o.marginBottom)}}return xl(r.right)&&(t=Math.min(t,r.right)),xl(r.bottom)&&(n=Math.min(n,r.bottom)),xl(r.left)&&(t=Math.max(t,r.left)),xl(r.top)&&(n=Math.max(n,r.top)),[t,n]}function Zl(e,t,n){return[Math.round(t/e[0])*e[0],Math.round(n/e[1])*e[1]]}function Ql(e){return e.props.axis===`both`||e.props.axis===`x`}function $l(e){return e.props.axis===`both`||e.props.axis===`y`}function eu(e,t,n){let r=typeof t==`number`?Hl(e,t):null;if(typeof t==`number`&&!r)return null;let i=iu(n),a=n.props.offsetParent||i.offsetParent||i.ownerDocument.body;return Rl(r||e,a,n.props.scale)}function tu(e,t,n){let r=!xl(e.lastX),i=iu(e);return r?{node:i,deltaX:0,deltaY:0,lastX:t,lastY:n,x:t,y:n}:{node:i,deltaX:t-e.lastX,deltaY:n-e.lastY,lastX:e.lastX,lastY:e.lastY,x:t,y:n}}function nu(e,t){let n=e.props.scale;return{node:t.node,x:e.state.x+t.deltaX/n,y:e.state.y+t.deltaY/n,deltaX:t.deltaX/n,deltaY:t.deltaY/n,lastX:e.state.x,lastY:e.state.y}}function ru(e){return{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}function iu(e){let t=e.findDOMNode();if(!t)throw Error(`<DraggableCore>: Unmounted during event!`);return t}var W=typeof process<`u`&&{}.DRAGGABLE_DEBUG?console.log.bind(console):function(){},G={touch:{start:`touchstart`,move:`touchmove`,stop:`touchend`},mouse:{start:`mousedown`,move:`mousemove`,stop:`mouseup`}},au=G.mouse,ou=class extends b.Component{constructor(){super(...arguments),this.dragging=!1,this.lastX=NaN,this.lastY=NaN,this.touchIdentifier=null,this.mounted=!1,this.handleDragStart=e=>{if(this.props.onMouseDown(e),!this.props.allowAnyClick&&(typeof e.button==`number`&&e.button!==0||e.ctrlKey))return!1;let t=this.findDOMNode();if(!t||!t.ownerDocument||!t.ownerDocument.body)throw Error(`<DraggableCore> not mounted on DragStart!`);let{ownerDocument:n}=t;if(this.props.disabled||!(e.target instanceof n.defaultView.Node)||this.props.handle&&!jl(e.target,this.props.handle,t)||this.props.cancel&&jl(e.target,this.props.cancel,t))return;e.type===`touchstart`&&!this.props.allowMobileScroll&&e.preventDefault();let r=Ul(e);this.touchIdentifier=r;let i=eu(e,r,this);if(i==null)return;let{x:a,y:o}=i,s=tu(this,a,o);W(`DraggableCore: handleDragStart: %j`,s),W(`calling`,this.props.onStart),this.props.onStart(e,s)!==!1&&this.mounted!==!1&&(this.props.enableUserSelectHack&&Gl(n,this.props.nonce),this.dragging=!0,this.lastX=a,this.lastY=o,Ml(n,au.move,this.handleDrag),Ml(n,au.stop,this.handleDragStop))},this.handleDrag=e=>{let t=eu(e,this.touchIdentifier,this);if(t==null)return;let{x:n,y:r}=t;if(Array.isArray(this.props.grid)){let e=n-this.lastX,t=r-this.lastY;if([e,t]=Zl(this.props.grid,e,t),!e&&!t)return;n=this.lastX+e,r=this.lastY+t}let i=tu(this,n,r);if(W(`DraggableCore: handleDrag: %j`,i),this.props.onDrag(e,i)===!1||this.mounted===!1)try{this.handleDragStop(new MouseEvent(`mouseup`))}catch{let e=document.createEvent(`MouseEvents`);e.initMouseEvent(`mouseup`,!0,!0,window,0,0,0,0,0,!1,!1,!1,!1,0,null),this.handleDragStop(e)}else this.lastX=n,this.lastY=r},this.handleDragStop=e=>{if(!this.dragging)return;let t=eu(e,this.touchIdentifier,this);if(t==null)return;let{x:n,y:r}=t;if(Array.isArray(this.props.grid)){let e=n-this.lastX||0,t=r-this.lastY||0;[e,t]=Zl(this.props.grid,e,t),n=this.lastX+e,r=this.lastY+t}let i=tu(this,n,r);if(this.props.onStop(e,i)===!1||this.mounted===!1)return!1;let a=this.findDOMNode();a&&this.props.enableUserSelectHack&&Kl(a.ownerDocument),W(`DraggableCore: handleDragStop: %j`,i),this.dragging=!1,this.lastX=NaN,this.lastY=NaN,a&&(W(`DraggableCore: Removing handlers`),Nl(a.ownerDocument,au.move,this.handleDrag),Nl(a.ownerDocument,au.stop,this.handleDragStop))},this.onMouseDown=e=>(au=G.mouse,this.handleDragStart(e)),this.onMouseUp=e=>(au=G.mouse,this.handleDragStop(e)),this.onTouchStart=e=>(au=G.touch,this.handleDragStart(e)),this.onTouchEnd=e=>(au=G.touch,this.handleDragStop(e))}componentDidMount(){this.mounted=!0;let e=this.findDOMNode();e&&Ml(e,G.touch.start,this.onTouchStart,{passive:!1})}componentWillUnmount(){this.mounted=!1;let e=this.findDOMNode();if(e){let{ownerDocument:t}=e;Nl(t,G.mouse.move,this.handleDrag),Nl(t,G.touch.move,this.handleDrag),Nl(t,G.mouse.stop,this.handleDragStop),Nl(t,G.touch.stop,this.handleDragStop),Nl(e,G.touch.start,this.onTouchStart,{passive:!1}),this.props.enableUserSelectHack&&Kl(t)}}findDOMNode(){if(this.props?.nodeRef)return this.props.nodeRef.current;let e=_l.default;return typeof e.findDOMNode==`function`?e.findDOMNode(this):(W(`react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef`),null)}render(){return b.cloneElement(b.Children.only(this.props.children),{onMouseDown:this.onMouseDown,onMouseUp:this.onMouseUp,onTouchEnd:this.onTouchEnd})}};ou.displayName=`DraggableCore`,ou.propTypes={allowAnyClick:H.default.bool,allowMobileScroll:H.default.bool,children:H.default.node.isRequired,disabled:H.default.bool,enableUserSelectHack:H.default.bool,offsetParent:function(e,t){if(e[t]&&e[t].nodeType!==1)throw Error(`Draggable's offsetParent must be a DOM Node.`)},grid:H.default.arrayOf(H.default.number),handle:H.default.string,cancel:H.default.string,nodeRef:H.default.object,nonce:H.default.string,onStart:H.default.func,onDrag:H.default.func,onStop:H.default.func,onMouseDown:H.default.func,scale:H.default.number,className:Cl,style:Cl,transform:Cl},ou.defaultProps={allowAnyClick:!1,allowMobileScroll:!1,disabled:!1,enableUserSelectHack:!0,onStart:function(){},onDrag:function(){},onStop:function(){},onMouseDown:function(){},scale:1};var su=class extends b.Component{constructor(e){super(e),this.onDragStart=(e,t)=>{if(W(`Draggable: onDragStart: %j`,t),this.props.onStart(e,nu(this,t))===!1)return!1;this.setState({dragging:!0,dragged:!0})},this.onDrag=(e,t)=>{if(!this.state.dragging)return!1;W(`Draggable: onDrag: %j`,t);let n=nu(this,t),r={x:n.x,y:n.y,slackX:0,slackY:0};if(this.props.bounds){let{x:e,y:t}=r;r.x+=this.state.slackX,r.y+=this.state.slackY;let[i,a]=Xl(this,r.x,r.y);r.x=i,r.y=a,r.slackX=this.state.slackX+(e-r.x),r.slackY=this.state.slackY+(t-r.y),n.x=r.x,n.y=r.y,n.deltaX=r.x-this.state.x,n.deltaY=r.y-this.state.y}if(this.props.onDrag(e,n)===!1)return!1;this.setState(r)},this.onDragStop=(e,t)=>{if(!this.state.dragging||this.props.onStop(e,nu(this,t))===!1)return!1;W(`Draggable: onDragStop: %j`,t);let n={dragging:!1,slackX:0,slackY:0};if(this.props.position){let{x:e,y:t}=this.props.position;n.x=e,n.y=t}this.setState(n)},this.state={dragging:!1,dragged:!1,x:e.position?e.position.x:e.defaultPosition.x,y:e.position?e.position.y:e.defaultPosition.y,prevPropsPosition:{...e.position},slackX:0,slackY:0,isElementSVG:!1},e.position&&!(e.onDrag||e.onStop)&&console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.")}static getDerivedStateFromProps({position:e},{prevPropsPosition:t}){return e&&(!t||e.x!==t.x||e.y!==t.y)?(W(`Draggable: getDerivedStateFromProps %j`,{position:e,prevPropsPosition:t}),{x:e.x,y:e.y,prevPropsPosition:{...e}}):null}componentDidMount(){window.SVGElement!==void 0&&this.findDOMNode()instanceof window.SVGElement&&this.setState({isElementSVG:!0})}componentWillUnmount(){this.state.dragging&&this.setState({dragging:!1})}findDOMNode(){if(this.props?.nodeRef)return this.props.nodeRef.current;let e=_l.default;return typeof e.findDOMNode==`function`?e.findDOMNode(this):null}render(){let{axis:e,bounds:t,children:n,defaultPosition:r,defaultClassName:i,defaultClassNameDragging:a,defaultClassNameDragged:o,position:s,positionOffset:c,scale:l,...u}=this.props,d={},f=null,p=!s||this.state.dragging,m=s||r,h={x:Ql(this)&&p?this.state.x:m.x,y:$l(this)&&p?this.state.y:m.y};this.state.isElementSVG?f=Bl(h,c):d=zl(h,c);let g=b.Children.only(n),_=U(g.props.className||``,i,{[a]:this.state.dragging,[o]:this.state.dragged});return b.createElement(ou,{...u,onStart:this.onDragStart,onDrag:this.onDrag,onStop:this.onDragStop},b.cloneElement(g,{className:_,style:{...g.props.style,...d},transform:f}))}};su.displayName=`Draggable`,su.propTypes={...ou.propTypes,axis:H.default.oneOf([`both`,`x`,`y`,`none`]),bounds:H.default.oneOfType([H.default.shape({left:H.default.number,right:H.default.number,top:H.default.number,bottom:H.default.number}),H.default.string,H.default.oneOf([!1])]),defaultClassName:H.default.string,defaultClassNameDragging:H.default.string,defaultClassNameDragged:H.default.string,defaultPosition:H.default.shape({x:H.default.number,y:H.default.number}),positionOffset:H.default.shape({x:H.default.oneOfType([H.default.number,H.default.string]),y:H.default.oneOfType([H.default.number,H.default.string])}),position:H.default.shape({x:H.default.number,y:H.default.number}),className:Cl,style:Cl,transform:Cl},su.defaultProps={...ou.defaultProps,axis:`both`,bounds:!1,defaultClassName:`react-draggable`,defaultClassNameDragging:`react-draggable-dragging`,defaultClassNameDragged:`react-draggable-dragged`,defaultPosition:{x:0,y:0},scale:1};var cu=su,lu={x:0,y:0},uu=`desk-item-handle`,du=1,fu=R.div`
    position: relative;
`,pu=R.div`
    position: absolute;
    top: 0;
    left: 0;
    z-index: 4;
    padding: 0 5px;
    font-size: 13px;
    line-height: 18px;
    color: #ffffff;
    background-color: rgba(20, 24, 30, 0.85);
    border-radius: 9px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
    cursor: move;
    opacity: 0.12;
    transition: opacity 0.2s;
    user-select: none;
    /* Dragging the grip with a finger must not scroll the page. */
    touch-action: none;

    /* Nothing can hover on a touch screen, so the grips stay visible and are easier to hit. */
    @media (hover: none) {
        padding: 4px 9px;
        opacity: 0.5;
    }

    ${fu}:hover > & {
        opacity: 1;
    }
`,mu=1400,hu=120;function gu({itemId:e,children:t,onShake:n}){let r=(0,b.useRef)(null),i=(e,t)=>{let i=performance.now(),a=r.current,o=a?i-a.at:0,s=a!==null&&o>0&&o<hu&&Math.hypot(e-a.x,t-a.y)/o*1e3>mu;s&&a?.fast&&n?.(),r.current={x:e,y:t,at:i,fast:s}},a=()=>{r.current=null,f()},o=B(t=>t.offsets[e])??lu,s=dc(),c=(0,b.useRef)(null),[l,u]=(0,b.useState)(1),d=(0,b.useContext)(Ac),f=()=>{du+=1,u(du)};return(0,V.jsx)(cu,{nodeRef:c,scale:d,handle:`.${uu}`,position:o,onStart:a,onDrag:(t,r)=>{n&&i(r.x,r.y),s(Pr(e,{x:Math.round(r.x),y:Math.round(r.y)}))},children:(0,V.jsxs)(fu,{ref:c,style:{zIndex:l},children:[(0,V.jsx)(pu,{className:uu,"data-picture":`hide`,title:`Drag to rearrange`,children:`⠿`}),t]})})}var _u=.75,vu=` `,yu={Backspace:`\b`,Enter:`
`};function bu(e,t){return e.key.length>1?yu[e.key]??e.key:t.has(e.key)?e.key:e.key.toUpperCase()}var xu={mechanical:{case:L`
            border-radius: 10px;
            background-color: #2d2f35;
            background-image: linear-gradient(#41444c, #23252a);
            box-shadow: inset 0 1px 0 #6a6e78, 0 6px 0 #15161a, ${pc(.7,14,12,.4)};
        `,caps:{plain:[`#a69f8d`,`#fdfaf1`,`#e2dac8`,`#8a8372`,`#3b3a36`],delete:[`#b8493d`,`#ff9488`,`#f2685a`,`#9c3a30`,`#ffffff`],return:[`#2a8f7c`,`#5fd6bf`,`#35b199`,`#217363`,`#ffffff`],space:[`#c79a1f`,`#ffe08a`,`#f8c53f`,`#a67d12`,`#5c4300`],arrow:[`#3b3e46`,`#70747f`,`#4f535d`,`#2a2c32`,`#ffffff`]},travel:2,radius:()=>`4px`},slim:{case:L`
            border-radius: 8px;
            background-color: #c9ccd3;
            background-image: linear-gradient(#e6e8ec, #b4b7be);
            box-shadow: inset 0 1px 0 #ffffff, 0 2px 0 #8b8e95, ${pc(.5,7,9,.35)};
        `,caps:{plain:[`#b9bcc4`,`#ffffff`,`#f3f4f6`,`#aeb1b9`,`#4a4d55`],delete:[`#b9bcc4`,`#f3f4f6`,`#e3e5ea`,`#aeb1b9`,`#c0392b`],return:[`#b9bcc4`,`#f3f4f6`,`#e3e5ea`,`#aeb1b9`,`#1f8a70`],space:[`#b9bcc4`,`#ffffff`,`#f3f4f6`,`#aeb1b9`,`#8b8e95`],arrow:[`#b9bcc4`,`#f3f4f6`,`#e3e5ea`,`#aeb1b9`,`#4a4d55`]},travel:1,radius:()=>`3px`},retro:{case:L`
            border-radius: 14px 14px 8px 8px;
            background-color: #d3c8ad;
            background-image: linear-gradient(#e6dcc3, #b9ad90);
            box-shadow: inset 0 2px 0 #f4ecd8, 0 8px 0 #8f8468, ${pc(.8,16,12,.4)};
        `,caps:{plain:[`#c9b88a`,`#4a4640`,`#1f1d1a`,`#0c0b0a`,`#f4ecd8`],delete:[`#c9b88a`,`#c85a4a`,`#8f2f23`,`#4f1711`,`#f4ecd8`],return:[`#c9b88a`,`#5f9e7a`,`#2f6b4a`,`#173a27`,`#f4ecd8`],space:[`#c9b88a`,`#4a4640`,`#1f1d1a`,`#0c0b0a`,`#f4ecd8`],arrow:[`#c9b88a`,`#6f6a61`,`#3d3a35`,`#1c1a18`,`#f4ecd8`]},travel:2,radius:e=>e?`12px`:`50%`}},Su=z`
    0%, 100% { background-color: ${yc[0]}; }
    25% { background-color: ${yc[1]}; }
    50% { background-color: ${yc[2]}; }
    75% { background-color: ${yc[3]}; }
`,Cu=z`
    0%, 100% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${yc[0]}; }
    25% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${yc[1]}; }
    50% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${yc[2]}; }
    75% { box-shadow: 0 6px 0 #15161a, 0 0 26px 4px ${yc[3]}; }
`,wu=R.div`
    position: relative;
    margin: 20px;
    padding: 10px;
    font-size: 10px;
    font-weight: bold;
    user-select: none;
    ${({$type:e})=>xu[e].case}

    ${({theme:e})=>e.party?L`animation: ${Cu} 1.2s linear infinite;`:fc(.5)}
`,Tu=R.ul`
    display: flex;
    list-style: none;
    margin: 1px;
    padding: 0;
    justify-content: center;
`,Eu=L`
    box-shadow: none;
    filter: brightness(0.88);
`,Du=R.li`
    flex: none;
    width: ${({$width:e})=>e}px;
    height: 15px;
    padding: 3px;
    margin: 1px;
    border: 1px solid ${({$type:e,$kind:t})=>xu[e].caps[t][0]};
    border-radius: ${({$type:e,$width:t})=>xu[e].radius(t>15)};
    background-color: ${({$type:e,$kind:t})=>xu[e].caps[t][2]};
    background-image: linear-gradient(${({$type:e,$kind:t})=>`${xu[e].caps[t][1]}, ${xu[e].caps[t][2]}`});
    box-shadow: 0 ${({$type:e})=>xu[e].travel}px 0 ${({$type:e,$kind:t})=>xu[e].caps[t][3]};
    color: ${({$type:e,$kind:t})=>xu[e].caps[t][4]};
    line-height: 15px;
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
    transition: transform 0.04s;

    &:hover {
        filter: brightness(1.08);
    }

    &:active {
        ${Eu}
        transform: translateY(${({$type:e})=>xu[e].travel}px);
    }

    ${({$held:e,$type:t})=>e&&L`
        ${Eu}
        transform: translateY(${xu[t].travel}px);
    `}

    /* In party mode the plain keys become a moving rainbow. */
    ${({theme:e,$kind:t})=>e.party&&t===`plain`&&L`
        background-image: none;
        color: #1b1b1f;
        animation: ${Su} 1.2s linear infinite;

        &:nth-child(3n+2) {
            animation-delay: -0.4s;
        }

        &:nth-child(3n) {
            animation-delay: -0.8s;
        }
    `}
`,Ou=R.textarea`
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    border: 0;
    opacity: 0;
    resize: none;
    /* Taps go to the keyboard itself, which decides whether to bring this up. */
    pointer-events: none;
    /* Below 16px, phones zoom the page in when a text field gets the focus. */
    font-size: 16px;
`,ku=R.button`
    position: absolute;
    inset: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: inherit;
    background-color: transparent;
    background-image:
        radial-gradient(ellipse 34% 46% at 22% 58%, rgba(90, 50, 22, 0.82) 0%, rgba(90, 50, 22, 0.82) 60%, transparent 62%),
        radial-gradient(ellipse 22% 30% at 46% 34%, rgba(90, 50, 22, 0.7) 0%, rgba(90, 50, 22, 0.7) 60%, transparent 62%),
        radial-gradient(ellipse 9% 13% at 62% 70%, rgba(90, 50, 22, 0.75) 0%, rgba(90, 50, 22, 0.75) 60%, transparent 62%),
        radial-gradient(ellipse 5% 8% at 74% 40%, rgba(90, 50, 22, 0.7) 0%, rgba(90, 50, 22, 0.7) 60%, transparent 62%);
    font: inherit;
    cursor: pointer;
`,Au=R.span`
    padding: 5px 12px;
    border-radius: 12px;
    background-color: rgba(20, 23, 29, 0.9);
    color: #ffffff;
    font-size: 11px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.4);
`;function ju(){let{type:e,language:t}=B(e=>e.keyboard),n=B(e=>e.spill),r=dc(),[i,a]=(0,b.useState)({}),o=(0,b.useMemo)(()=>pn(t),[t]),s=(0,b.useMemo)(()=>new Set(o.flat().map(e=>e.value)),[o]),c=(0,b.useContext)(Ac),l=(0,b.useRef)(null);(0,b.useEffect)(()=>{let e=l.current;if(!e)return;let t=e=>{let t=s.has(e)?e:e.toUpperCase();s.has(t)&&r(sr(t))},n=n=>{let{inputType:i,data:a}=n;i.startsWith(`delete`)?r(sr(`\b`)):i===`insertLineBreak`||a===`
`?r(sr(`
`)):Array.from(a??``).forEach(t),e.value=vu};return e.value=vu,e.addEventListener(`input`,n),()=>e.removeEventListener(`input`,n)},[r,s]);let u=e=>e.nativeEvent.pointerType===`touch`&&c<_u;return(0,b.useEffect)(()=>{let e=e=>{if(e.target===l.current)return;let t=bu(e,s);e.metaKey||e.ctrlKey||e.altKey||!s.has(t)||(e.preventDefault(),a(e=>({...e,[t]:!0})),r(sr(t)))},t=e=>{a(t=>({...t,[bu(e,s)]:!1}))},n=()=>a({});return window.addEventListener(`keydown`,e),window.addEventListener(`keyup`,t),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`keydown`,e),window.removeEventListener(`keyup`,t),window.removeEventListener(`blur`,n)}},[r,s]),(0,V.jsxs)(wu,{$type:e,"data-node":`keyboard`,"data-keyboard":!0,"data-keyboard-type":e,"data-keyboard-language":t,"data-sticky":n,onClick:e=>{u(e)&&l.current?.focus()},children:[(0,V.jsx)(Ou,{ref:l,"aria-label":`Type on the desk's keyboard`,autoCapitalize:`characters`,autoComplete:`off`,autoCorrect:`off`,spellCheck:!1,tabIndex:-1,"data-phone-input":!0}),n&&(0,V.jsx)(ku,{type:`button`,"data-wipe":!0,onClick:e=>{e.stopPropagation(),r(Or(`keyboard`))},children:(0,V.jsx)(Au,{children:`Coffee in the keys! Click to wipe`})}),o.map((t,n)=>(0,V.jsx)(Tu,{children:t.map(t=>(0,V.jsx)(Du,{$type:e,$kind:t.accent??`plain`,$width:t.width??15,$held:!!i[t.value],onClick:e=>{u(e)||r(sr(t.value))},children:t.label??t.value},t.value))},n))]})}var Mu=R.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 80px;
    margin: 20px 10px 5px 10px;
    cursor: pointer;
    ${fc(.5)}

    /* The cone of light under the shade. */
    ${({$on:e})=>e&&L`
        &::after {
            content: '';
            position: absolute;
            top: 42px;
            left: 50%;
            width: 60px;
            height: 0;
            margin-left: -70px;
            border-left: 40px solid transparent;
            border-right: 40px solid transparent;
            border-bottom: 112px solid rgba(255, 236, 150, 0.2);
            pointer-events: none;
        }
    `}
`,Nu=R.div`
    width: 30px;
    height: 0;
    border-left: 20px solid transparent;
    border-right: 20px solid transparent;
    border-bottom: 42px solid #e4572e;
    filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.3));
`,Pu=R.div`
    width: 24px;
    height: 12px;
    border-radius: 0 0 12px 12px;
    background-color: ${({$on:e})=>e?`#fff3b0`:`#8b8e95`};
    box-shadow: ${({$on:e})=>e?`0 6px 30px 14px rgba(255, 226, 122, 0.75)`:`none`};
`,Fu=R.div`
    width: 6px;
    height: 90px;
    background-image: linear-gradient(90deg, #9c7a2e, #f0d27a 50%, #9c7a2e);
`,Iu=R.div`
    width: 60px;
    height: 10px;
    border-radius: 8px 8px 2px 2px;
    background-image: linear-gradient(#f0d27a, #9c7a2e);
    box-shadow: 0 5px 6px rgba(0, 0, 0, 0.4);
`;function Lu(){let e=B(e=>e.lampOn),t=dc();return(0,V.jsxs)(Mu,{$on:e,"data-node":`lamp`,title:e?`Switch the lamp off`:`Switch the lamp on`,onClick:()=>t(Tr()),children:[(0,V.jsx)(Nu,{}),(0,V.jsx)(Pu,{$on:e}),(0,V.jsx)(Fu,{}),(0,V.jsx)(Iu,{})]})}var Ru=z`
    to { visibility: hidden; }
`,zu=R.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    box-sizing: border-box;
    height: 100%;
    padding: 5px 6px;
    overflow: hidden;
    background-color: #fffdf3;
    background-image: repeating-linear-gradient(transparent 0px, transparent 14px, #dfe6f5 14px, #dfe6f5 15px);
    line-height: 15px;
    color: #23262e;
`,Bu=R.div`
    flex-shrink: 0;
    margin-bottom: auto;
    white-space: pre-wrap;
    word-break: break-all;
`,Vu=R.span`
    display: inline-block;
    width: 6px;
    height: 12px;
    vertical-align: text-bottom;
    background-color: #2f6fd0;
    animation: ${Ru} 1s steps(2, start) infinite;
`;function Hu(){let e=B(e=>e.editorText);return(0,V.jsx)(zu,{children:(0,V.jsxs)(Bu,{"data-note":!0,children:[e,(0,V.jsx)(Vu,{})]})})}var Uu=R.div`
    display: flex;
    flex-direction: column;
    height: 100%;
`,Wu=R.div`
    display: flex;
    justify-content: space-around;
    height: 16px;
    line-height: 16px;
    font-size: 11px;
    background-color: #23262e;
    color: #ffd35c;
`,Gu=R.div`
    position: relative;
    flex: 1;
    min-height: 0;
    background-color: #e9f7df;
    background-image: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.7) 0%, transparent 70%);
    color: #23262e;
`,Ku=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    text-align: center;

    p {
        margin: 0 10px 12px 10px;
    }
`,qu=R.span`
    padding: 6px 14px;
    border: 1px solid #a67d12;
    border-radius: 12px;
    background-color: #ffd35c;
    box-shadow: 0 2px 0 #a67d12;
    font-weight: bold;

    &.is-hovered {
        background-color: #ffe596;
    }
`,Ju=28,Yu=R.span`
    position: absolute;
    width: ${Ju}px;
    height: ${Ju}px;
    font-size: 22px;
    line-height: ${Ju}px;
    text-align: center;
    border-radius: 50%;

    &.is-hovered {
        background-color: rgba(229, 72, 77, 0.3);
        box-shadow: 0 0 0 2px #e5484d;
    }
`;function Xu(){let e=B(e=>e.bugHunt),t=dc(),n=e.status===`over`;return(0,V.jsxs)(Uu,{children:[(0,V.jsxs)(Wu,{children:[(0,V.jsxs)(`span`,{children:[`Score `,e.score]}),(0,V.jsxs)(`span`,{children:[`Time `,e.timeLeft,`s`]}),(0,V.jsxs)(`span`,{children:[`Best `,e.best]})]}),(0,V.jsx)(Gu,{children:e.status===`playing`?(0,V.jsx)(Yu,{"data-clickable":!0,"data-bug":!0,onClick:()=>t(xr()),style:{left:`calc(${e.bug.x} * (100% - ${Ju}px))`,top:`calc(${e.bug.y} * (100% - ${Ju}px))`},children:`🐞`}):(0,V.jsxs)(Ku,{children:[(0,V.jsx)(`p`,{children:n?`Time is up! You squashed ${e.score}.`:`Point at the bugs and left click to squash them.`}),(0,V.jsx)(qu,{"data-clickable":!0,"data-start":!0,onClick:()=>t(br()),children:n?`Play again`:`Start`})]})})]})}var Zu=R.div`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    /* Smaller on a narrow (upright) screen, so the longest word still fits. */
    font-size: min(30px, 13cqw);
    font-weight: bold;
    letter-spacing: min(4px, 1.5cqw);
    color: #a9b2a2;
`,Qu=R.span`
    color: #1f9d55;
`;function $u(){let e=B(e=>e.typeRush),t=dc(),n=e.status===`over`;return(0,V.jsxs)(Uu,{children:[(0,V.jsxs)(Wu,{children:[(0,V.jsxs)(`span`,{children:[`Words `,e.score]}),(0,V.jsxs)(`span`,{children:[`Time `,e.timeLeft,`s`]}),(0,V.jsxs)(`span`,{children:[`Best `,e.best]})]}),(0,V.jsx)(Gu,{children:e.status===`playing`?(0,V.jsxs)(Zu,{"data-word":e.word,children:[(0,V.jsx)(Qu,{children:e.typed}),(0,V.jsx)(`span`,{children:e.word.slice(e.typed.length)})]}):(0,V.jsxs)(Ku,{children:[(0,V.jsx)(`p`,{children:n?`Time is up! You typed ${e.score} words.`:`Type each word as fast as you can.`}),(0,V.jsxs)(qu,{"data-clickable":!0,"data-start":!0,onClick:()=>t(Sr()),children:[n?`Play again`:`Start`,` (or press return)`]})]})})]})}var K=R.div`
    height: 100%;
    background-color: #000000;
    color: #ffffff;
`,q=R.video`
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scaleX(-1);
`,J=R.p`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    margin: 0;
    padding: 10px;
`;function Y(){let e=(0,b.useRef)(null),[t,n]=(0,b.useState)(`starting`);return(0,b.useEffect)(()=>{let t=null,r=!1;if(!navigator.mediaDevices?.getUserMedia)n(`unavailable`);else return navigator.mediaDevices.getUserMedia({video:!0,audio:!1}).then(i=>{r?i.getTracks().forEach(e=>e.stop()):(t=i,e.current&&(e.current.srcObject=i),n(`live`))}).catch(()=>{r||n(`unavailable`)}),()=>{r=!0,t?.getTracks().forEach(e=>e.stop())}},[]),(0,V.jsxs)(K,{children:[(0,V.jsx)(q,{ref:e,autoPlay:!0,muted:!0,playsInline:!0}),t===`starting`&&(0,V.jsx)(J,{children:`Waiting for the camera...`}),t===`unavailable`&&(0,V.jsx)(J,{children:`No camera signal. Allow camera access in your browser and reopen the app.`})]})}function X(){return B(e=>e.items.camera)?(0,V.jsx)(Y,{}):(0,V.jsx)(K,{children:(0,V.jsx)(J,{children:`No camera connected. Add one in the desk shop.`})})}var ed=`-apple-system, "Segoe UI", Helvetica, Arial, sans-serif`,td=`Menlo, Consolas, monospace`,nd=z`
    to { opacity: 1; }
`,rd=z`
    to { width: 100%; }
`,id=z`
    60% { opacity: 1; }
    to { opacity: 0; }
`,ad=z`
    to { transform: translateX(calc(100% - 98px)); }
`,od=z`
    to { top: calc(100% - 22px); }
`,sd=R.div`
    box-sizing: border-box;
    height: 100%;
    padding: 8px 10px;
    background-color: #000000;
    color: #39ff6a;
    text-shadow: 0 0 4px rgba(57, 255, 106, 0.6);
`,cd=R.p`
    margin: 0 0 4px 0;
    opacity: 0;
    animation: ${nd} 0.01s linear ${({$delay:e})=>e}s forwards;
`,ld=R.div`
    width: min(200px, 100%);
    box-sizing: border-box;
    height: 10px;
    margin-top: 8px;
    border: 1px solid #39ff6a;
    opacity: 0;
    animation: ${nd} 0.01s linear 1.9s forwards;
`,ud=R.div`
    width: 0;
    height: 100%;
    background-color: #39ff6a;
    animation: ${rd} 1.5s steps(12, end) 2s forwards;
`,dd=R.div`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background-color: #1d3557;
    background-image: linear-gradient(160deg, #1d3557, #0b1626);
    color: #ffffff;
    font-size: 14px;
    animation: ${id} 1.6s ease-in forwards;
`,fd=R.div`
    box-sizing: border-box;
    height: 100%;
    padding: 8px 14px;
    background-color: #0a39c9;
    color: #ffffff;
    font-size: 11px;

    p {
        margin: 0 0 6px 0;
    }
`,pd=R.p`
    font-size: 24px;

    && {
        margin-bottom: 2px;
    }
`,md=[`background-color: #3a7bd5;
     background-image:
        radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.45) 0%, transparent 35%),
        linear-gradient(160deg, #2f6fd0, #35c9f0);`,`background-color: #ff8a5c;
     background-image:
        radial-gradient(circle at 50% 110%, rgba(255, 244, 180, 0.9) 0%, transparent 45%),
        linear-gradient(170deg, #5b2a86, #ff5f6d 55%, #ffc371);`,`background-color: #11998e;
     background-image:
        radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.35) 0%, transparent 40%),
        linear-gradient(160deg, #0f8a80, #46e08a);`,`background-color: #2b1055;
     background-image:
        radial-gradient(circle at 15% 25%, #ffffff 0px, transparent 2px),
        radial-gradient(circle at 70% 15%, #ffffff 0px, transparent 2px),
        radial-gradient(circle at 45% 55%, #ffffff 0px, transparent 1px),
        radial-gradient(circle at 88% 62%, #ffffff 0px, transparent 2px),
        radial-gradient(circle at 30% 80%, #ffffff 0px, transparent 1px),
        linear-gradient(170deg, #12063a, #7b2cbf 70%, #ff8fab);`],hd=R.div`
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    color: #000000;
    font-family: ${ed};
    ${({$wallpaper:e})=>md[e]??md[0]}
`,gd=R.div`
    flex: 1;
    min-height: 0;
`,_d=R.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    padding: 12px 6px;
`,vd=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    flex: 1 1 60px;
    min-width: 0;
    max-width: 86px;
    padding: 6px 0;
    margin: 0 2px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: bold;
    color: #ffffff;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
    white-space: nowrap;

    &.is-hovered {
        outline: 1px solid rgba(255, 255, 255, 0.9);
        background-color: rgba(255, 255, 255, 0.35);
    }
`,yd=R.span`
    width: 40px;
    height: 40px;
    margin-bottom: 4px;
    border-radius: 10px;
    background-color: rgba(255, 255, 255, 0.85);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    font-size: 24px;
    line-height: 40px;
    text-align: center;
    text-shadow: none;
`,bd=R.div`
    display: flex;
    justify-content: space-between;
    height: 18px;
    padding: 0 8px;
    line-height: 18px;
    font-size: 10px;
    font-weight: bold;
    letter-spacing: 1px;
    background-color: rgba(16, 18, 26, 0.82);
    color: #ffffff;
`,xd=R.div`
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: #ffffff;
    font-family: ${td};
`,Sd=R.div`
    display: flex;
    justify-content: space-between;
    height: 18px;
    padding-left: 8px;
    line-height: 18px;
    font-size: 11px;
    font-weight: bold;
    font-family: ${ed};
    background-color: #e4e6eb;
    background-image: linear-gradient(#f6f7f9, #d5d8de);
    border-bottom: 1px solid #9a9da4;
    color: ${({$focused:e})=>e?`#2b2d33`:`#8d9099`};
`,Cd=R.span`
    width: 32px;
    text-align: center;
    background-color: #e5484d;
    color: #ffffff;
    opacity: ${({$focused:e})=>e?1:.55};

    &.is-hovered {
        background-color: #ff7b80;
    }
`,wd=R.div`
    position: relative;
    flex: 1;
    min-height: 0;
`,Td=R.div`
    position: absolute;
    inset: 0;
    background-color: #000000;
    color: #61dafb;
    font-family: ${td};
`,Ed=R.div`
    position: absolute;
    inset: 0;
    animation: ${ad} 5.3s linear infinite alternate;
`,Dd=R.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 96px;
    height: 20px;
    line-height: 20px;
    text-align: center;
    border: 1px solid #61dafb;
    border-radius: 4px;
    box-shadow: 0 0 8px rgba(97, 218, 251, 0.7);
    animation: ${od} 3.1s linear infinite alternate;
`,Od={notes:Hu,bugHunt:Xu,typeRush:$u,camera:X},kd=[`DeskBIOS v1.0`,`CPU: React 19 @ 60fps`,`Memory: 640K (should be enough)`,`Keyboard ... OK`,`Mouse ... OK`,`Loading Redux store`],Ad=[0,.4,.8,1.2,1.5,1.9],jd=e=>String(e).padStart(2,`0`);function Md(){let[e,t]=(0,b.useState)(()=>new Date);return(0,b.useEffect)(()=>{let e=setInterval(()=>t(new Date),5e3);return()=>clearInterval(e)},[]),(0,V.jsxs)(`span`,{children:[jd(e.getHours()),`:`,jd(e.getMinutes())]})}function Nd(){return(0,V.jsxs)(sd,{children:[kd.map((e,t)=>(0,V.jsx)(cd,{$delay:Ad[t],"data-picture":`show`,children:e},e)),(0,V.jsx)(ld,{"data-picture":`show`,children:(0,V.jsx)(ud,{"data-picture":`fill`})})]})}function Pd(){return(0,V.jsxs)(fd,{children:[(0,V.jsx)(pd,{children:`:(`}),(0,V.jsx)(`p`,{children:`Your desk ran into a problem: the power button was pressed too many times, too fast.`}),(0,V.jsx)(`p`,{children:`Stop code: POWER_BUTTON_MASHED`}),(0,V.jsx)(`p`,{children:`Press the tower's power button to switch it off, then try again. Gently.`})]})}function Fd(){return(0,V.jsx)(Td,{"data-screensaver":!0,children:(0,V.jsx)(Ed,{children:(0,V.jsx)(Dd,{children:`React · Redux`})})})}function Id({monitorId:e,focused:t}){let n=B(e=>e.power),r=B(t=>t.monitors.find(t=>t.id===e)?.app??null),i=B(e=>e.screensaver),a=B(e=>e.wallpaper),o=dc();if(n===`booting`)return(0,V.jsx)(Nd,{});if(n===`shuttingDown`)return(0,V.jsx)(dd,{children:`Shutting down...`});if(n===`crashed`)return(0,V.jsx)(Pd,{});if(n!==`on`)return null;let s=Lt.find(e=>e.id===r),c=s&&Od[s.id];return(0,V.jsxs)(hd,{$wallpaper:a,"data-desktop":!0,"data-wallpaper":a,children:[(0,V.jsx)(gd,{children:s&&c?(0,V.jsxs)(xd,{"data-window":s.id,"data-focused":t,children:[(0,V.jsxs)(Sd,{$focused:t,children:[(0,V.jsxs)(`span`,{children:[s.icon,` `,s.title]}),(0,V.jsx)(Cd,{$focused:t,"data-clickable":!0,"data-close":!0,onClick:()=>o(dr(e)),children:`x`})]}),(0,V.jsx)(wd,{children:(0,V.jsx)(c,{})})]}):(0,V.jsx)(_d,{children:Lt.map(t=>(0,V.jsxs)(vd,{"data-clickable":!0,"data-app-icon":t.id,onClick:()=>o(ur(t.id,e)),children:[(0,V.jsx)(yd,{children:t.icon}),(0,V.jsx)(`span`,{children:t.title})]},t.id))})}),(0,V.jsxs)(bd,{children:[(0,V.jsx)(`span`,{children:`DeskOS`}),(0,V.jsx)(Md,{})]}),i&&(0,V.jsx)(Fd,{})]})}var Ld=`is-hovered`,Rd=z`
    50% { color: #4d5c99; }
`,zd=z`
    0%, 100% { transform: translate(0, 0); }
    25% { transform: translate(3px, -2px); }
    50% { transform: translate(-2px, 3px); }
    75% { transform: translate(2px, 2px); }
`,Bd={monitor:L`
        border: 10px solid #18181b;
        border-bottom-width: 6px;
        border-radius: 12px 12px 0 0;
    `,laptop:L`
        border: 8px solid #18181b;
        border-radius: 10px 10px 2px 2px;
    `},Vd=R.div`
    position: relative;
    ${({$variant:e})=>Bd[e]}
    overflow: hidden;
    background-color: #08080a;
    color: #00ff00;
    font-size: 12px;
    font-family: Menlo, Consolas, monospace;
    user-select: none;
    box-shadow: 0 0 0 1px #33333a${({theme:e,$glowing:t})=>e.dark&&t?`, 0 0 50px 8px rgba(140, 180, 255, 0.4)`:``};

    /* Glass reflection over whatever the screen shows. */
    &::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
        background-image: linear-gradient(115deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.05) 30%, transparent 30.2%);
    }
`,Hd=R.div`
    position: absolute;
    inset: 0;
    /* Lets what is on the screen size itself to the screen (cqw units), whatever its size or rotation. */
    container-type: inline-size;
    pointer-events: none;
    opacity: ${({$visible:e})=>+!!e};
`,Ud=R.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background-color: #05070f;
    color: #9fb4ff;
    letter-spacing: 1px;
    animation: ${Rd} 2.4s ease-in-out infinite;
`,Wd=R.div`
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    width: 24px;
    height: 24px;
    pointer-events: none;
    opacity: ${({$visible:e})=>+!!e};
`,Gd=R.img`
    display: block;
    /* The tip of the arrow sits 4px into the image. */
    margin-left: -4px;
    filter: drop-shadow(0 0 1px #ffffff) drop-shadow(1px 2px 1px rgba(0, 0, 0, 0.4));
    animation: ${({$jittery:e})=>e?L`${zd} 0.18s linear infinite`:`none`};
`;function Kd(e,t,n){let r=e.getBoundingClientRect(),i=jc(e),a=r.left+(e.clientLeft+t)*i,o=r.top+(e.clientTop+n)*i,s=null;return e.querySelectorAll(`[data-clickable]`).forEach(e=>{let t=e.getBoundingClientRect();a>=t.left&&a<=t.right&&o>=t.top&&o<=t.bottom&&(s=e)}),s}var qd=10;function Jd({id:e,width:t,height:n,on:r,variant:i,onWake:a}){let o=dc(),s=he(),c=(0,b.useRef)(null),l=B(e=>e.power),u=B(vn,oe),d=B(e=>e.click.id),f=B(e=>e.caffeine>=3),p=(0,b.useRef)(null),m=(0,b.useRef)(null),h=(0,b.useRef)(d),g=l!==`off`,_=l===`on`&&u?.monitorId===e,v=_?u.x:0,y=_?u.y:0;return(0,b.useEffect)(()=>{let e=_&&p.current?Kd(p.current,v,y):null;e!==m.current&&(m.current?.classList.remove(Ld),e?.classList.add(Ld),m.current=e),h.current!==d&&(h.current=d,e?.click())}),(0,V.jsxs)(Vd,{ref:p,$variant:i,onPointerDown:e=>{c.current=e.pointerType===`touch`?{x:e.clientX,y:e.clientY}:null},onPointerUp:t=>{let n=c.current;if(c.current=null,!n||!p.current||Math.abs(t.clientX-n.x)+Math.abs(t.clientY-n.y)>qd)return;if(!r){a?.();return}let i=p.current.getBoundingClientRect(),u=jc(p.current),d=yn(s.getState(),e,{x:(t.clientX-i.left)/u-p.current.clientLeft,y:(t.clientY-i.top)/u-p.current.clientTop});d&&l===`on`&&(o(cr(d)),o(lr(`left`)))},$glowing:r&&g,"data-monitor-id":e,"data-node":qr(e),"data-on":r,style:{width:t,height:n},children:[r&&!g&&(0,V.jsx)(Ud,{children:`No input connection`}),(0,V.jsx)(Hd,{$visible:r,"data-picture-area":!0,children:(0,V.jsx)(Id,{monitorId:e,focused:_})}),_&&(0,V.jsx)(Wd,{$visible:r,"data-cursor":!0,style:{transform:`translate(${v}px, ${y}px)`},children:(0,V.jsx)(Gd,{$jittery:f,"data-jittery":f,src:`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%3e%3cpath%20d='M4%200l16%2012.279-6.951%201.17%204.325%208.817-3.596%201.734-4.35-8.879-5.428%204.702z'/%3e%3c/svg%3e`,alt:``})})]})}var Yd=Ht.laptop,Xd=Yd.width+16,Zd=22,Qd=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px 14px 5px 14px;
`,$d=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    ${fc(.55)}
`,ef=R.div`
    position: relative;
    width: ${Xd+44}px;
    height: 34px;
    clip-path: polygon(${Zd}px 0, calc(100% - ${Zd}px) 0, 100% 100%, 0 100%);
    background-color: #c4c7ce;
    background-image:
        /* trackpad */
        linear-gradient(90deg, transparent 42%, #aeb1b9 42%, #aeb1b9 58%, transparent 58%),
        linear-gradient(#b4b7be, #dcdee3);
    background-size: 100% 9px, 100% 100%;
    background-position: 0 100%, 0 0;
    background-repeat: no-repeat;

    /* rows of keys */
    &::before {
        content: '';
        position: absolute;
        top: 4px;
        left: 13%;
        right: 13%;
        height: 18px;
        border-radius: 2px;
        background-color: #2a2c32;
        background-image:
            repeating-linear-gradient(90deg, transparent 0px, transparent 9px, #c4c7ce 9px, #c4c7ce 10px),
            repeating-linear-gradient(0deg, transparent 0px, transparent 5px, #c4c7ce 5px, #c4c7ce 6px);
    }
`,tf=R.button`
    position: absolute;
    top: 5px;
    right: 5%;
    width: 16px;
    height: 16px;
    padding: 0;
    border: 2px solid #8b8e95;
    border-radius: 50%;
    background-color: ${({$running:e})=>e?`#36e0ff`:`#2a2c32`};
    box-shadow: ${({$running:e})=>e?`0 0 8px #36e0ff`:`none`};
    cursor: pointer;

    &:hover {
        border-color: #ffffff;
    }
`,nf={off:null,[Et]:`#ffb300`,on:`#3dff7a`,[Dt]:`#ffb300`,[Ot]:`#ff3b30`},rf=R.div`
    position: relative;

    /* Status light */
    &::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 50%;
        width: 18px;
        height: 2px;
        margin-left: -9px;
        border-radius: 1px;
        background-color: ${({$power:e})=>nf[e]??`#4a4d55`};
        box-shadow: ${({$power:e})=>nf[e]?`0 0 5px ${nf[e]}`:`none`};
    }

    width: ${Xd+44}px;
    height: 6px;
    border-radius: 0 0 8px 8px;
    background-image: linear-gradient(#9b9ea6, #6f727a);
    box-shadow: ${pc(1,5,7)};
`,af=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    ${fc(.55)}
`,of=R.div`
    width: ${Xd}px;
    height: 7px;
    border-radius: 2px 2px 4px 4px;
    background-image: linear-gradient(#f0f1f3, #a9acb3);
`,sf=R.div`
    width: 70px;
    height: 62px;
    background-image: linear-gradient(90deg, #8b8e95, #e2e4e8 45%, #8b8e95);
`,cf=R.div`
    width: 230px;
    height: 10px;
    border-radius: 8px 8px 3px 3px;
    background-image: linear-gradient(#e2e4e8, #8b8e95);
    box-shadow: ${pc(1,5,7)};
`;function lf(){let e=B(e=>e.items.laptopStand),t=B(e=>e.power),n=dc();return(0,V.jsxs)(Qd,{"data-laptop":!0,"data-stand":e,children:[(0,V.jsx)(Jd,{id:0,width:Yd.width,height:Yd.height,on:!0,variant:`laptop`}),(0,V.jsxs)($d,{children:[(0,V.jsx)(ef,{children:(0,V.jsx)(tf,{type:`button`,$running:t!==`off`,title:`Laptop power button`,"aria-label":`Laptop power button`,"data-laptop-power":!0,onClick:()=>n(ir(Date.now(),`laptop`))})}),(0,V.jsx)(rf,{$power:t})]}),e&&(0,V.jsxs)(af,{children:[(0,V.jsx)(of,{}),(0,V.jsx)(sf,{}),(0,V.jsx)(cf,{})]})]})}var uf=`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='iso-8859-1'?%3e%3c!--%20Generator:%20Adobe%20Illustrator%2018.1.1,%20SVG%20Export%20Plug-In%20.%20SVG%20Version:%206.00%20Build%200)%20--%3e%3csvg%20version='1.1'%20id='Capa_1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20x='0px'%20y='0px'%20viewBox='0%200%2030.143%2030.143'%20style='enable-background:new%200%200%2030.143%2030.143;'%20xml:space='preserve'%3e%3cg%3e%3cpath%20style='fill:%23ffffff;'%20d='M20.034,2.357v3.824c3.482,1.798,5.869,5.427,5.869,9.619c0,5.98-4.848,10.83-10.828,10.83%20c-5.982,0-10.832-4.85-10.832-10.83c0-3.844,2.012-7.215,5.029-9.136V2.689C4.245,4.918,0.731,9.945,0.731,15.801%20c0,7.921,6.42,14.342,14.34,14.342c7.924,0,14.342-6.421,14.342-14.342C29.412,9.624,25.501,4.379,20.034,2.357z'/%3e%3cpath%20style='fill:%23ffffff;'%20d='M14.795,17.652c1.576,0,1.736-0.931,1.736-2.076V2.08c0-1.148-0.16-2.08-1.736-2.08%20c-1.57,0-1.732,0.932-1.732,2.08v13.496C13.062,16.722,13.225,17.652,14.795,17.652z'/%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3cg%3e%3c/g%3e%3c/svg%3e`,df=20,ff=`linear-gradient(90deg, #7d8087, #d6d8dd 45%, #8b8e95)`,pf=`linear-gradient(90deg, #2c2e33, #6b6e75 45%, #2c2e33)`,Z=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`,mf=R.div`
    position: relative;
    height: 28px;
    width: 100%;
    border-radius: 0 0 12px 12px;
    background-color: #18181b;
    background-image: linear-gradient(#232327, #121214);
    box-shadow: 0 0 0 1px #33333a, ${pc(.6,10,14,.35)};

    &::before {
        content: 'DESKVIEW';
        position: absolute;
        left: 14px;
        top: 8px;
        font-size: 9px;
        letter-spacing: 4px;
        color: #6d6d75;
    }
`,hf=R.div`
    position: absolute;
    right: 38px;
    top: 12px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: ${({$color:e})=>e??`#2c2c31`};
    box-shadow: ${({$color:e})=>e?`0 0 6px ${e}`:`none`};
`,gf=R.div`
    position: absolute;
    right: 14px;
    top: 7px;
    width: 14px;
    height: 14px;
    cursor: pointer;
    opacity: 0.8;

    &:hover {
        opacity: 1;
    }

    img {
        display: block;
        width: 100%;
        height: 100%;
    }
`,_f=R.div`
    ${fc(.6)}
`,vf=R.div`
    width: 40px;
    height: 34px;
    margin: 0 auto;
    background-image: ${ff};
`,yf=R.div`
    width: 180px;
    height: 12px;
    margin: 0 auto;
    border-radius: 10px 10px 3px 3px;
    background-image: linear-gradient(#e2e4e8, #8b8e95);
    box-shadow: ${pc(1,5,7)};
    transition: box-shadow 0.4s;
`,bf=R.div`
    position: relative;
    width: 150px;
    height: 104px;
    ${fc(.6)}
`,xf=R.div`
    position: absolute;
    left: 96px;
    top: 26px;
    bottom: 10px;
    width: 14px;
    border-radius: 4px 4px 0 0;
    background-image: ${pf};
`,Sf=R.div`
    position: absolute;
    left: 71px;
    top: 0;
    width: 12px;
    height: 46px;
    border-radius: 6px;
    background-image: ${pf};
    transform-origin: top center;
    transform: rotate(-48deg);
`,Cf=R.div`
    position: absolute;
    left: ${({$left:e})=>e}px;
    top: ${({$top:e})=>e}px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #17181b;
    box-shadow: inset 0 0 0 4px #4a4d55;
`,wf=R.div`
    position: absolute;
    left: 78px;
    bottom: 0;
    width: 50px;
    height: 12px;
    border-radius: 3px;
    background-image: linear-gradient(#4a4d55, #17181b);
    box-shadow: ${pc(1,5,7)};
    transition: box-shadow 0.4s;
`;function Tf({id:e}){let t=B(e=>e.power!==`off`),n=B(t=>t.monitors.find(t=>t.id===e)),r=dc();if(!n)return null;let i=Ut(n),a=n.on?t?`#4d8dff`:`#ff3b30`:null;return(0,V.jsxs)(Z,{"data-monitor":!0,"data-mount":n.mount,"data-rotated":n.rotated,children:[(0,V.jsxs)(`div`,{style:{width:i.width+df},children:[(0,V.jsx)(Jd,{id:e,width:i.width,height:i.height,on:n.on,variant:`monitor`,onWake:()=>r(_r(e))}),(0,V.jsxs)(mf,{children:[(0,V.jsx)(hf,{$color:a}),(0,V.jsx)(gf,{"data-monitor-power":!0,onClick:()=>r(_r(e)),children:(0,V.jsx)(`img`,{src:uf,alt:`Monitor power button`})})]})]}),n.mount===`arm`?(0,V.jsxs)(bf,{children:[(0,V.jsx)(Sf,{}),(0,V.jsx)(xf,{}),(0,V.jsx)(Cf,{$left:65,$top:-6}),(0,V.jsx)(Cf,{$left:93,$top:20}),(0,V.jsx)(wf,{})]}):(0,V.jsxs)(_f,{children:[(0,V.jsx)(vf,{}),(0,V.jsx)(yf,{})]})]})}var Ef=30,Df=50,Of=3,kf=R.div`
    /* Makes the pad the mouse's offset parent, which its drag bounds rely on. */
    position: relative;
    margin: 20px;
    border-radius: 12px;
    background-color: #2f3742;
    background-image: radial-gradient(circle at 25% 15%, rgba(255, 255, 255, 0.12) 0%, transparent 60%);
    box-shadow: 0 3px 0 #1b2027, ${pc(.4,6,6,.4)};
    /* Stitched edge */
    outline: 1px dashed rgba(255, 255, 255, 0.3);
    outline-offset: -6px;
    ${fc(.5)}
    /* After the line above, which only knows about the filter. */
    transition: width 0.3s, height 0.3s, filter 0.4s;

    &::before {
        content: '⚛';
        position: absolute;
        top: 50%;
        left: 0;
        width: 100%;
        margin-top: -75px;
        line-height: 150px;
        text-align: center;
        font-size: 96px;
        color: rgba(255, 255, 255, 0.07);
        pointer-events: none;
    }
`,Af=R.div`
    position: relative;
    display: flex;
    box-sizing: border-box;
    width: ${Ef}px;
    height: ${Df}px;
    border-radius: 15px 15px 17px 17px;
    background-color: #e9ebef;
    background-image: linear-gradient(90deg, #c9ccd3, #ffffff 45%, #babdc5);
    box-shadow: ${pc(.6,5,6,.5)}, inset 0 -4px 5px rgba(0, 0, 0, 0.18);
    overflow: hidden;
    cursor: grab;
    touch-action: none;

    &:active {
        cursor: grabbing;
    }

    /* Scroll wheel */
    &::after {
        content: '';
        position: absolute;
        top: 5px;
        left: 13px;
        width: 4px;
        height: 10px;
        border-radius: 2px;
        background-color: #4a4d55;
        pointer-events: none;
    }
`,jf=R.div`
    box-sizing: border-box;
    width: 50%;
    height: 20px;
    border-bottom: 1px solid #9a9da4;
    border-right: ${({$side:e})=>e===`left`?`1px solid #9a9da4`:0};
    cursor: pointer;

    &:hover {
        background-color: rgba(0, 0, 0, 0.06);
    }

    &:active {
        background-color: rgba(0, 0, 0, 0.28);
    }
`;function Mf(){let e=B(e=>e.mousePosition),t=B(e=>e.monitors.length),n=dc(),r=(0,b.useRef)(null),i=(0,b.useRef)(e),a=(0,b.useContext)(Ac),o=Gt(t),s=(t,r)=>{r.button===0&&Math.abs(e.x-i.current.x)+Math.abs(e.y-i.current.y)<=Of&&n(lr(t))};return(0,V.jsx)(kf,{"data-mouse-pad":!0,style:{width:o.x+Ef,height:o.y+Df},children:(0,V.jsx)(cu,{nodeRef:r,scale:a,bounds:`parent`,position:e,onStart:()=>{i.current=e},onDrag:(e,t)=>{n(cr({x:t.x,y:t.y}))},children:(0,V.jsxs)(Af,{ref:r,"data-mouse":!0,"data-node":`mouse`,children:[(0,V.jsx)(jf,{$side:`left`,title:`Left click`,"data-mouse-button":`left`,onPointerUp:e=>s(`left`,e)}),(0,V.jsx)(jf,{$side:`right`,title:`Right click`,"data-mouse-button":`right`,onPointerUp:e=>s(`right`,e)})]})})})}var Nf=z`
    from { transform: translateY(8px); opacity: 0; }
    40% { opacity: 1; }
    to { transform: translateY(-8px); opacity: 0; }
`,Pf=z`
    from { transform: scale(0.1); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
`,Ff=R.div`
    position: relative;
    margin: 20px 34px 24px 14px;
    cursor: pointer;
    ${fc(.5)}
`,If=R.div`
    display: flex;
    justify-content: space-around;
    width: 42px;
    height: 22px;
`,Lf=R.span`
    width: 4px;
    height: 16px;
    border-radius: 4px;
    background-color: rgba(255, 255, 255, 0.75);
    animation: ${Nf} 1.6s ease-in infinite;

    &:last-child {
        animation-delay: -0.8s;
    }
`,Rf=R.div`
    position: absolute;
    left: 30px;
    bottom: -14px;
    width: 120px;
    height: 34px;
    border-radius: 48% 52% 55% 45% / 60% 50% 50% 40%;
    background-color: #5a3216;
    background-image: radial-gradient(ellipse at 30% 35%, rgba(255, 255, 255, 0.28) 0%, transparent 45%);
    box-shadow: 34px 10px 0 -9px #5a3216, 62px -6px 0 -11px #5a3216, inset 0 -3px 4px rgba(0, 0, 0, 0.25);
    opacity: 0.92;
    transform-origin: left center;
    animation: ${Pf} 0.5s ease-out;
`,zf=R.div`
    transform-origin: bottom right;
    transform: ${({$tipped:e})=>e?`rotate(88deg) translate(-4px, 6px)`:`none`};
    transition: transform 0.25s ease-in;
    position: relative;
    display: flex;
    align-items: flex-end;
    box-sizing: border-box;
    width: 42px;
    height: 46px;
    border: 3px solid rgba(255, 255, 255, 0.9);
    border-top-width: 1px;
    border-radius: 2px 2px 9px 9px;
    background-color: rgba(255, 255, 255, 0.28);
    box-shadow: ${pc(.7,5,6,.35)};

    /* Coaster */
    &::before {
        content: '';
        position: absolute;
        bottom: -9px;
        left: -12px;
        width: 60px;
        height: 6px;
        border-radius: 3px;
        background-color: #d7b98a;
        box-shadow: 0 2px 3px rgba(0, 0, 0, 0.35);
    }

    /* Highlight on the glass */
    &::after {
        content: '';
        position: absolute;
        top: 4px;
        left: 4px;
        width: 4px;
        height: 28px;
        border-radius: 2px;
        background-color: rgba(255, 255, 255, 0.55);
    }
`,Bf=R.div`
    box-sizing: border-box;
    width: 100%;
    border-radius: 0 0 6px 6px;
    background-color: #5a3216;
    background-image: linear-gradient(90deg, #4a2810, #6f4020 50%, #4a2810);
    border-top: ${({$empty:e})=>e?0:`3px solid #c69c6d`};
    transition: height 0.3s;
`,Vf=R.div`
    position: absolute;
    top: 7px;
    right: -17px;
    box-sizing: border-box;
    width: 15px;
    height: 22px;
    border: 4px solid rgba(255, 255, 255, 0.9);
    border-left: 0;
    border-radius: 0 12px 12px 0;
`;function Q(){let e=B(e=>e.coffee),t=B(e=>e.spill),n=dc(),r=e>0;return(0,V.jsxs)(Ff,{"data-node":`mug`,"data-mug":!0,"data-spilled":t,title:t?`Wipe up the coffee`:r?`Take a sip (and move it gently)`:`Refill the mug`,onClick:()=>n(t?Or(`mug`):Er()),children:[(0,V.jsxs)(If,{children:[r&&(0,V.jsx)(Lf,{}),r&&(0,V.jsx)(Lf,{})]}),t&&(0,V.jsx)(Rf,{"data-puddle":!0}),(0,V.jsxs)(zf,{$tipped:t,children:[(0,V.jsx)(Bf,{$empty:!r,style:{height:`${e/3*100}%`}}),(0,V.jsx)(Vf,{})]})]})}var Hf=[null,z`30% { transform: scale(1.06); box-shadow: 0 0 0 1px #77777f; }`,z`30% { transform: scale(1.14); box-shadow: 0 0 0 1px #aaaab3, 0 0 8px rgba(255, 255, 255, 0.35); }`,z`30% { transform: scale(1.24); box-shadow: 0 0 0 1px #ffffff, 0 0 14px rgba(255, 255, 255, 0.6); }`],Uf=z`
    0%, 100% { transform: scale(1.12); box-shadow: 0 0 12px 2px ${yc[0]}; }
    25% { transform: scale(1); box-shadow: 0 0 12px 2px ${yc[1]}; }
    50% { transform: scale(1.12); box-shadow: 0 0 12px 2px ${yc[2]}; }
    75% { transform: scale(1); box-shadow: 0 0 12px 2px ${yc[3]}; }
`,Wf=R.div`
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    width: 68px;
    height: 150px;
    margin: 20px 5px 5px 5px;
    padding: 12px 0 10px 0;
    border-radius: 6px;
    background-color: #1d1d21;
    background-image: linear-gradient(90deg, #6a4424 0px, #7d5330 6px, #17171a 6px, #2b2b30 34px, #17171a 62px, #7d5330 62px, #6a4424 68px);
    box-shadow: ${pc(1.3,8,10,.5)};
    ${fc(.6)}
    transition: filter 0.4s, box-shadow 0.4s;

    /* The top of the cabinet, seen slightly from above. */
    &::before {
        content: '';
        position: absolute;
        top: -7px;
        left: 0;
        right: 0;
        height: 8px;
        clip-path: polygon(10% 0, 90% 0, 100% 100%, 0 100%);
        background-image: linear-gradient(90deg, #8a5c36 0%, #8a5c36 12%, #3a3a40 12%, #3a3a40 88%, #8a5c36 88%);
    }

    /* Feet */
    &::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 8px;
        width: 14px;
        height: 5px;
        background-color: #0c0c0e;
        box-shadow: 38px 0 0 #0c0c0e;
    }
`,Gf=R.div`
    box-sizing: border-box;
    width: ${({$size:e})=>e}px;
    height: ${({$size:e})=>e}px;
    border-radius: 50%;
    border: 3px solid #0a0a0b;
    background-color: #2a2a2d;
    background-image: radial-gradient(circle at 50% 50%, #6a6a70 0%, #3a3a3e 16%, #151517 19%, #3a3a3f 58%, #17171a 62%, #0c0c0d 100%);
    box-shadow: 0 0 0 1px #45454c;

    ${({$pulse:e})=>Hf[e]&&L`
        animation: ${Hf[e]} 0.3s ease-out;
    `}

    ${({theme:e,$side:t})=>e.party&&L`
        animation: ${Uf} 0.8s linear infinite;
        animation-delay: ${t===`right`?`-0.4s`:`0s`};
    `}
`,Kf=R.div`
    position: relative;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background-color: #b9bcc4;
    background-image: linear-gradient(135deg, #f4f5f7, #7d8087);
    box-shadow: 0 0 0 2px #0c0c0e, 0 2px 3px rgba(0, 0, 0, 0.6);
    cursor: pointer;
    transition: transform 0.15s;

    &::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 9px;
        width: 2px;
        height: 7px;
        border-radius: 1px;
        background-color: #e4572e;
    }
`;function qf({side:e}){let t=B(e=>e.sound.id),n=B(t=>t.volume[e]),r=dc(),i=t>0?n:0,a=i>0?t:`idle`;return(0,V.jsxs)(Wf,{"data-speaker":e,"data-node":e===`left`?`speakerLeft`:`speakerRight`,children:[(0,V.jsx)(Gf,{$size:24,$pulse:i,$side:e},`small-${a}`),(0,V.jsx)(Gf,{$size:48,$pulse:i,$side:e,"data-pulse":i},`large-${a}`),(0,V.jsx)(Kf,{style:{transform:`rotate(${-120+80*n}deg)`},title:`${e} volume: ${n}/3 (click to change)`,onClick:()=>r(wr(e))})]})}var Jf=z`
    to { transform: rotate(360deg); }
`,Yf=z`
    to { filter: hue-rotate(360deg); }
`,Xf=z`
    to { visibility: hidden; }
`,Zf=z`
    0%, 100% { background-color: ${yc[0]}; box-shadow: 0 0 10px ${yc[0]}; }
    25% { background-color: ${yc[1]}; box-shadow: 0 0 10px ${yc[1]}; }
    50% { background-color: ${yc[2]}; box-shadow: 0 0 10px ${yc[2]}; }
    75% { background-color: ${yc[3]}; box-shadow: 0 0 10px ${yc[3]}; }
`,Qf=R.div`
    position: relative;
    display: block;
    height: 250px;
    width: 120px;
    margin: 20px 30px 6px 30px;
    border-radius: 8px;
    background-color: #1c1c20;
    background-image: linear-gradient(90deg, #17171a, #303036 45%, #17171a);
    box-shadow: inset 0 0 0 1px #3d3d45, ${pc(1.6,9,12,.5)};
    transition: box-shadow 0.4s;

    /* The top of the case, seen slightly from above. */
    &::before {
        content: '';
        position: absolute;
        top: -9px;
        left: 0;
        right: 0;
        height: 10px;
        clip-path: polygon(9% 0, 91% 0, 100% 100%, 0 100%);
        background-image: linear-gradient(#4a4a52, #2a2a30);
    }

    /* Feet */
    &::after {
        content: '';
        position: absolute;
        bottom: -6px;
        left: 12px;
        width: 22px;
        height: 6px;
        border-radius: 0 0 3px 3px;
        background-color: #0c0c0e;
        box-shadow: 74px 0 0 #0c0c0e;
    }
`,$f=R.div`
    position: absolute;
    top: 14px;
    left: 14px;
    right: 14px;
    height: 26px;
    border-radius: 3px;
    background-color: #111114;
    background-image: linear-gradient(transparent 12px, #3d3d45 12px, #3d3d45 13px, transparent 13px);
    box-shadow: inset 0 0 0 1px #3d3d45;
`,ep=R.img`
    position: absolute;
    top: 52px;
    left: 50%;
    box-sizing: border-box;
    width: 40px;
    height: 40px;
    margin-left: -20px;
    padding: 9px;
    border-radius: 50%;
    background-image: linear-gradient(135deg, #5a5a63, #1d1d21);
    box-shadow: 0 0 0 2px #0c0c0e, ${({$running:e})=>e?`0 0 10px 3px rgba(80, 200, 255, 0.8)`:`0 2px 4px rgba(0, 0, 0, 0.6)`};
    cursor: pointer;
    transition: box-shadow 0.3s;

    &:hover {
        background-image: linear-gradient(135deg, #6c6c76, #26262b);
    }

    &:active {
        transform: scale(0.94);
    }
`,$=R.div`
    position: absolute;
    top: 106px;
    left: 12px;
    right: 12px;
    height: 112px;
    border-radius: 5px;
    background-color: #0b0b0d;
    background-image: linear-gradient(120deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 35%, transparent 35.2%);
    box-shadow: inset 0 0 0 1px #3d3d45;
    overflow: hidden;
`,tp=R.div`
    position: absolute;
    top: 14px;
    left: 50%;
    box-sizing: border-box;
    width: 84px;
    height: 84px;
    margin-left: -42px;
    border: 4px solid #2a2a30;
    border-radius: 50%;
    transition: border-color 0.5s, box-shadow 0.5s;

    ${({$running:e})=>e&&L`
        border-color: #36e0ff;
        box-shadow: 0 0 12px 2px #36e0ff, inset 0 0 12px 2px #36e0ff;
        animation: ${Yf} 6s linear infinite;
    `}
`,np=L`
    position: absolute;
    box-sizing: border-box;
    width: 68px;
    height: 68px;
    border: 34px solid transparent;
    border-radius: 50%;
`,rp=R.div`
    ${np}
    top: 4px;
    left: 4px;
    border-top-color: #3a3a42;
    border-bottom-color: #3a3a42;
    animation: ${({$running:e})=>e?L`${Jf} 0.5s linear infinite`:`none`};

    &::after {
        content: '';
        ${np}
        top: -34px;
        left: -34px;
        border-top-color: #2b2b31;
        border-bottom-color: #2b2b31;
        transform: rotate(90deg);
    }
`,ip={off:null,[Et]:`#ffb300`,on:`#3dff7a`,[Dt]:`#ffb300`,[Ot]:`#ff3b30`},ap=R.div`
    position: absolute;
    bottom: 12px;
    left: 0;
    right: 0;
    width: 44px;
    height: 4px;
    margin: 0 auto;
    border-radius: 2px;
    background-color: ${({$power:e})=>ip[e]??`#2c2c31`};
    box-shadow: ${({$power:e})=>ip[e]?`0 0 8px ${ip[e]}`:`none`};

    ${({$power:e})=>(e===`booting`||e===`shuttingDown`)&&L`
        animation: ${Xf} 0.3s steps(2, start) infinite;
    `}

    ${({theme:e})=>e.party&&L`
        animation: ${Zf} 0.8s linear infinite;
    `}
`;function op(){let e=B(e=>e.power),t=dc(),n=e!==`off`;return(0,V.jsxs)(Qf,{"data-tower":!0,"data-node":`tower`,children:[(0,V.jsx)($f,{}),(0,V.jsx)(ep,{$running:n,src:uf,alt:`Tower power button`,onClick:()=>t(ir(Date.now(),`tower`))}),(0,V.jsx)($,{children:(0,V.jsx)(tp,{$running:n,children:(0,V.jsx)(rp,{$running:n})})}),(0,V.jsx)(ap,{$power:e})]})}var sp=`-apple-system, "Segoe UI", Helvetica, Arial, sans-serif`,cp=`6%`,lp=58,up=30,dp=22,fp=`#b3cace`,pp=`#14171d`,mp=L`
    width: 100%;
    max-width: ${({theme:e})=>e.deskWidth}px;
    margin-left: auto;
    margin-right: auto;
`,hp=z`
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
`,gp=z`
    0%, 91%, 93%, 96%, 100% { opacity: 1; }
    92%, 95% { opacity: 0.45; }
`,_p=cc`
    body {
        margin: 0;
        padding: 0;
        min-height: 100vh;
        overflow-x: hidden;
        font-family: ${sp};
        background-color: ${({theme:e})=>e.dark?`#0b0908`:`#2e2622`};
        transition: background-color 0.4s;
    }
`,vp=R.div`
    overflow: hidden;
    background-color: ${({theme:e})=>e.dark?pp:fp};
    transition: background-color 0.4s;

    /* On small screens the buttons in the corner would cover the top of the scene. */
    @media (max-width: 700px) {
        padding-top: 64px;
    }
`,yp=R.div`
    transform-origin: top left;
`,bp=R.div`
    position: relative;
    overflow: hidden;
    /* A long press on a phone should drag things, not select text. */
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    font-family: ${sp};
    animation: ${({$rolling:e})=>e?L`${hp} 1.4s ease-in-out`:`none`};
`,xp=R.div`
    position: relative;
    background-color: ${({theme:e})=>e.dark?pp:fp};
    background-image: linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.28));
    transition: background-color 0.4s;

    /* The back of the desk top, which the standing devices rest on. */
    &::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: 0;
        z-index: 0;
        box-sizing: border-box;
        width: 100%;
        max-width: ${({theme:e})=>e.deskWidth}px;
        height: ${lp}px;
        transform: translateX(-50%);
        clip-path: polygon(
            ${up}px 0, calc(100% - ${up}px) 0,
            calc(100% - ${dp}px) 100%, ${dp}px 100%
        );
        background-color: ${({theme:e})=>hc(e.desk.back)};
        /* Darker towards the wall, where less light reaches. */
        background-image: linear-gradient(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.04));
        border-top: 2px solid ${({theme:e})=>hc(e.desk.edge)};
        transition: background-color 0.4s, border-color 0.4s, max-width 0.5s;
    }
`,Sp=R.div`
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    padding: 26px 20px 4px 20px;

`,Cp=R.div`
    ${mp}
    display: flex;
    justify-content: center;
    align-items: flex-end;
    flex-wrap: wrap;
    padding-bottom: ${({$back:e})=>e?`24px`:0};
    /* The back row is pulled up (inline) over wall that was left empty by dragging. */
    transition: margin-top 0.3s;
`,wp=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px 10px 5px 10px;
`,Tp=R.div`
    margin: 20px 20px 5px 20px;
`,Ep=R.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 10px;
`,Dp=R.div`
    display: flex;
    align-items: center;
    margin-top: -6px;
    padding: 5px 12px;
    border-radius: 0 0 10px 10px;
    background-color: #1d2129;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.35), inset 0 0 0 2px #2d323d;
    color: #c5cad6;
    font-size: 10px;
    font-weight: bold;
    letter-spacing: 2px;
`,Op=R.span`
    display: flex;
    align-items: center;
    margin-left: 12px;
    font-weight: normal;
    letter-spacing: 0;
    color: #8d94a3;

    &::before {
        content: '';
        width: 7px;
        height: 7px;
        margin-right: 5px;
        border-radius: 50%;
        background-color: ${({$color:e})=>e};
        box-shadow: 0 0 6px ${({$color:e})=>e};
    }
`,kp=R.h1`
    position: relative;
    margin: 0 30px 0 30px;
    padding: 12px 26px 14px 26px;
    border-radius: 14px;
    background-color: #1d2129;
    box-shadow: 0 6px 10px rgba(0, 0, 0, 0.35), inset 0 0 0 2px #2d323d;
    font-family: "Arial Rounded MT Bold", "Helvetica Rounded", Arial, sans-serif;
    font-size: 42px;
    font-weight: bold;
    line-height: 1;
    letter-spacing: 2px;
    white-space: nowrap;
`,Ap=(e,t)=>L`
    color: ${({theme:t})=>t.dark?`#f4fbff`:e};
    text-shadow: ${({theme:n})=>n.dark?`0 0 4px #ffffff, 0 0 12px ${t}, 0 0 30px ${t}, 0 0 70px ${t}`:`0 0 6px ${e}, 0 0 18px ${t}`};
`,jp=R.span`
    ${Ap(`#61dafb`,`#61dafb`)}
`,Mp=R.span`
    margin: 0 10px;
    color: #ffd35c;
    text-shadow: 0 0 6px rgba(255, 211, 92, 0.9);
`,Np=R.span`
    ${Ap(`#c9a2ff`,`#a56bff`)}
    animation: ${({theme:e})=>e.dark?L`${gp} 5s linear infinite`:`none`};
`,Pp=R.p`
    width: 150px;
    margin: 20px 16px 24px 16px;
    padding: 14px 12px 16px 12px;
    background-color: #ffe95c;
    background-image: linear-gradient(rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0));
    /* Lying flat, it only lifts a little at the bottom edge. */
    box-shadow: ${pc(.15,2,3,.3)};
    border-radius: 1px 1px 3px 10px / 1px 1px 3px 4px;
    color: #3b3200;
    font-family: "Comic Sans MS", "Marker Felt", "Bradley Hand", cursive;
    font-size: 14px;
    line-height: 1.3;
    transform: rotate(-3deg);
    ${fc(.45)}
`,Fp=R.div`
    background-color: ${({theme:e})=>e.dark?pp:fp};
    background-image: linear-gradient(rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.28));
    transition: background-color 0.4s;
`,Ip=R.div`
    ${mp}
    box-sizing: border-box;
    position: relative;
    min-height: 150px;
    padding: 4px 0 ${({theme:e})=>e.standing?46:54}px 0;
    transition: max-width 0.5s, padding 0.5s;

    /* The near part of the top. A layer of its own, so that its slanted
       sides do not cut off what is dragged over the edge of the desk. */
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: ${({theme:e})=>e.standing?12:20}px;
        z-index: 0;
        clip-path: polygon(${dp}px 0, calc(100% - ${dp}px) 0, 100% 100%, 0 100%);
        background-color: ${({theme:e})=>hc(e.desk.top)};
        /* Lighter towards you. */
        background-image: linear-gradient(rgba(0, 0, 0, 0.04), rgba(255, 255, 255, 0.1));
        transition: background-color 0.4s, bottom 0.5s;
    }

    /* The front edge of the top. */
    &::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 0;
        height: ${({theme:e})=>e.standing?12:20}px;
        border-radius: 0 0 6px 6px;
        background-color: ${({theme:e})=>hc(e.desk.edge)};
        box-shadow: 0 24px 30px rgba(0, 0, 0, 0.55);
        transition: background-color 0.4s, height 0.5s;
    }
`,Lp=R.div`
    position: relative;
    height: ${({theme:e})=>e.standing?320:170}px;
    background-color: ${({theme:e})=>e.dark?`#0f1216`:`#8fa6aa`};
    transition: height 0.6s, background-color 0.4s;
`,Rp=R.div`
    ${mp}
    position: relative;
    height: 100%;
    transition: max-width 0.5s;

    /* Standing desk: the crossbar between the legs. */
    ${({theme:e})=>e.standing&&L`
        &::before {
            content: '';
            position: absolute;
            top: 12px;
            left: ${cp};
            right: ${cp};
            height: 12px;
            background-image: linear-gradient(#8b8e95, #4a4d55);
        }
    `}
`,zp=R.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 34px;
    background-color: ${({theme:e})=>e.dark?`#0b0908`:`#2e2622`};
    border-top: 8px solid ${({theme:e})=>e.dark?`#2a2824`:`#e6e0d4`};
    transition: background-color 0.4s, border-color 0.4s;
`,Bp=R.div`
    position: absolute;
    top: 0;
    bottom: 26px;
    z-index: 1;
    ${({$side:e})=>e}: ${cp};
    box-shadow: ${pc(.5,6,8,.4)};
    ${fc(.35)}

    ${({theme:e})=>e.standing?L`
        width: 30px;
        background-color: #b9bcc4;
        background-image: linear-gradient(90deg, #7d8087, #e2e4e8 45%, #8b8e95);

        /* The inner, narrower part of the telescopic leg */
        &::before {
            content: '';
            position: absolute;
            top: 45%;
            bottom: 0;
            left: -4px;
            right: -4px;
            background-image: linear-gradient(90deg, #5d6067, #c4c7ce 45%, #6b6e75);
        }

        /* Foot */
        &::after {
            content: '';
            position: absolute;
            bottom: -4px;
            left: 50%;
            width: 150px;
            height: 14px;
            margin-left: -75px;
            border-radius: 7px 7px 2px 2px;
            background-image: linear-gradient(#5d6067, #2c2e33);
            box-shadow: 0 4px 5px rgba(0, 0, 0, 0.5);
        }
    `:L`
        width: 36px;
        background-color: ${e.desk.side};
        background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.2), transparent 40%, rgba(0, 0, 0, 0.15));
    `}
`,Vp=R.div`
    position: absolute;
    top: 0;
    bottom: 40px;
    right: ${cp};
    z-index: 1;
    box-sizing: border-box;
    width: 210px;
    margin-right: 36px;
    padding: 6px 8px 0 8px;
    background-color: ${({theme:e})=>e.desk.side};
    box-shadow: 0 6px 8px rgba(0, 0, 0, 0.35);
    ${fc(.35)}
`,Hp=R.div`
    position: relative;
    height: 30px;
    margin-bottom: 6px;
    border-radius: 3px;
    background-color: ${({theme:e})=>e.desk.top};
    box-shadow: inset 0 0 0 1px ${({theme:e})=>e.desk.edge}, inset 0 2px 0 rgba(255, 255, 255, 0.15);

    /* Handle */
    &::after {
        content: '';
        position: absolute;
        top: 12px;
        left: 50%;
        width: 40px;
        height: 6px;
        margin-left: -20px;
        border-radius: 3px;
        background-image: linear-gradient(#f0d27a, #9c7a2e);
    }
`,Up=R.div`
    position: absolute;
    top: 0;
    right: 16%;
    z-index: 2;
    display: flex;
    align-items: center;
    padding: 5px 8px;
    border-radius: 0 0 6px 6px;
    background-color: #1d1d21;
    box-shadow: 0 3px 5px rgba(0, 0, 0, 0.4);
    color: #c5cad6;
    font-size: 9px;
`,Wp=R.span`
    width: 16px;
    height: 16px;
    margin-right: 4px;
    border-radius: 4px;
    background-color: #3a3a41;
    line-height: 16px;
    text-align: center;
`,Gp=R.span`
    padding: 2px 5px;
    border-radius: 3px;
    background-color: #0b0b0d;
    color: #3dff7a;
    font-family: Menlo, Consolas, monospace;
`,Kp=20;function qp(e){let t=e.querySelector(`[data-wall-decor]`),n=e.querySelector(`[data-lift]`),r=Array.from(e.querySelectorAll(`.react-draggable`));if(!t||!n||r.length===0)return 0;let i=jc(e),a=-parseFloat(getComputedStyle(n).marginTop)||0,o=(Math.min(...r.map(e=>e.getBoundingClientRect().top))-t.getBoundingClientRect().bottom)/i+a;return Math.max(0,Math.round(o-Kp))}var Jp=18;function Yp(e,t){let n=e.querySelector(`[data-node="lamp"]`);if(!n)return 0;let r=jc(e),i=e.getBoundingClientRect(),a=n.getBoundingClientRect(),o=(a.left+a.width/2-(i.left+i.width/2))/r;return Math.round(Math.max(-1,Math.min(1,o/(t/2)))*10)/10}var Xp=120;function Zp(e,t){let n=jc(e),r=Array.from(e.querySelectorAll(`[data-monitor-id]`)).map(e=>{let t=e.getBoundingClientRect();return{id:Number(e.dataset.monitorId),x:Math.round(t.left/n+e.clientLeft),y:Math.round(t.top/n+e.clientTop)}});if(r.length===0||r.length!==t.length)return null;let i=Math.min(...r.map(e=>e.x)),a=Math.min(...r.map(e=>e.y)),o={},s=!1;return r.forEach(e=>{let n={x:e.x-i,y:e.y-a},r=t.find(t=>t.id===e.id);o[e.id]=n,s=s||!r||r.x!==n.x||r.y!==n.y}),s?o:null}function Qp(){let e=B(e=>e.barrelRolls),t=B(bn),n=B(e=>e.desk),r=B(e=>e.deskColor),i=B(e=>e.deskSize),a=B(e=>e.items),o=B(e=>e.monitors),s=B(e=>e.partyMode),c=B(e=>e.inspector.connections!==`off`);B(e=>e.offsets);let l=dc(),u=(0,b.useRef)(null),d=(0,b.useRef)(0),f=(0,b.useRef)({monitors:o,rolling:!1,deskWidth:0}),[p,m]=(0,b.useState)(0),[h,g]=(0,b.useState)(0),_=(0,b.useRef)(!1),[v,y]=(0,b.useState)(!1),[ee,te]=(0,b.useState)(e),x=n===qt,ne=(0,b.useMemo)(()=>Wt(o),[o]);ee!==e&&(te(e),y(!0));let S=(0,b.useMemo)(()=>({dark:t,party:s,standing:x,desk:Qt(r),deskWidth:$t(i)}),[t,s,x,r,i]),re=(0,b.useCallback)(()=>{cancelAnimationFrame(d.current),d.current=requestAnimationFrame(()=>{if(!u.current||f.current.rolling)return;let e=Zp(u.current,f.current.monitors);e&&l(vr(e)),m(Yp(u.current,f.current.deskWidth)),_.current||g(qp(u.current))})},[l]);(0,b.useEffect)(()=>{f.current={monitors:o,rolling:v,deskWidth:S.deskWidth},re()}),(0,b.useEffect)(()=>{let e=()=>{_.current=!0},t=()=>{_.current=!1,re()};return window.addEventListener(`resize`,re),window.addEventListener(`pointerdown`,e),window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),()=>{window.removeEventListener(`resize`,re),window.removeEventListener(`pointerdown`,e),window.removeEventListener(`pointerup`,t),window.removeEventListener(`pointercancel`,t),cancelAnimationFrame(d.current)}},[re]);let C=S.deskWidth+Xp,ie=(0,b.useRef)(null),[ae,oe]=(0,b.useState)({scale:1,width:0,height:0});(0,b.useLayoutEffect)(()=>{let e=()=>{if(!ie.current||!u.current)return;let e={width:ie.current.clientWidth,height:document.documentElement.clientHeight-parseFloat(getComputedStyle(ie.current).paddingTop)},t=Math.min(1,e.width/C,e.height/u.current.offsetHeight),n=Math.ceil(e.width/t),r=Math.floor(u.current.offsetHeight*t);oe(e=>e.scale===t&&e.width===n&&e.height===r?e:{scale:t,width:n,height:r})};e();let t=new ResizeObserver(e);return ie.current&&u.current&&(t.observe(ie.current),t.observe(u.current)),window.addEventListener(`resize`,e),()=>{t.disconnect(),window.removeEventListener(`resize`,e)}},[C]);let se=ae.scale<1,ce=a.lamp&&!t,le={"--shadow-x":`${ce?-p*Jp:0}px`,"--shadow-strength":t?.3:ce?1:.75};return(0,V.jsxs)(Zs,{theme:S,children:[(0,V.jsx)(_p,{}),(0,V.jsx)(Ac.Provider,{value:ae.scale,children:(0,V.jsx)(vp,{ref:ie,"data-desk-scale":ae.scale,style:se?{height:ae.height}:void 0,children:(0,V.jsx)(yp,{style:se?{width:ae.width,transform:`scale(${ae.scale})`}:void 0,children:(0,V.jsxs)(bp,{ref:u,$rolling:v,"data-desk-root":!0,"data-desk":n,"data-desk-color":r,"data-desk-size":i,"data-dark":t,"data-party":s,"data-rolling":v,"data-lamp-side":p,style:le,onAnimationEnd:e=>{e.target===e.currentTarget&&y(!1)},children:[(0,V.jsxs)(xp,{children:[(0,V.jsx)(Sp,{"data-wall-decor":!0,children:(0,V.jsxs)(Ep,{children:[(0,V.jsxs)(kp,{children:[(0,V.jsx)(jp,{children:`React`}),(0,V.jsx)(Mp,{children:`·`}),(0,V.jsx)(Np,{children:`Redux`})]}),c&&(0,V.jsxs)(Dp,{"data-node":`store`,children:[`STORE`,(0,V.jsx)(Op,{$color:vc(`action`),children:`action`}),(0,V.jsx)(Op,{$color:vc(`state`),children:`new state`})]})]})}),(0,V.jsxs)(Cp,{$back:!0,"data-lift":h,style:{marginTop:-h},children:[a.plant&&(0,V.jsx)(gu,{itemId:`plant`,children:(0,V.jsx)(nl,{})}),a.lamp&&(0,V.jsx)(gu,{itemId:`lamp`,children:(0,V.jsx)(Lu,{})}),a.speakerLeft&&(0,V.jsx)(gu,{itemId:`speakerLeft`,children:(0,V.jsx)(qf,{side:`left`})}),ne.map((e,t)=>(0,V.jsx)(gu,{itemId:sn(e.id),children:(0,V.jsxs)(wp,{children:[t===0&&a.camera&&(0,V.jsx)(kc,{}),(0,V.jsx)(Tf,{id:e.id})]})},e.id)),ne.length===0&&a.camera&&(0,V.jsx)(gu,{itemId:`camera`,children:(0,V.jsx)(Tp,{children:(0,V.jsx)(kc,{})})}),a.laptop&&(0,V.jsx)(gu,{itemId:`laptop`,children:(0,V.jsx)(lf,{})}),a.speakerRight&&(0,V.jsx)(gu,{itemId:`speakerRight`,children:(0,V.jsx)(qf,{side:`right`})}),a.tower&&(0,V.jsx)(gu,{itemId:`tower`,children:(0,V.jsx)(op,{})}),a.frame&&(0,V.jsx)(gu,{itemId:`frame`,children:(0,V.jsx)(pl,{})})]})]}),(0,V.jsx)(Fp,{children:(0,V.jsx)(Ip,{children:(0,V.jsxs)(Cp,{children:[(0,V.jsx)(gu,{itemId:on,children:(0,V.jsx)(Pp,{"data-note-first-steps":!0,children:`Turn on the tower and the monitor, then drag the mouse!`})}),a.books&&(0,V.jsx)(gu,{itemId:`books`,children:(0,V.jsx)(ll,{})}),a.mug&&(0,V.jsx)(gu,{itemId:`mug`,onShake:()=>l(Dr()),children:(0,V.jsx)(Q,{})}),a.keyboard&&(0,V.jsx)(gu,{itemId:`keyboard`,children:(0,V.jsx)(ju,{})}),a.mouse&&(0,V.jsx)(gu,{itemId:`mouse`,children:(0,V.jsx)(Mf,{})}),a.cactus&&(0,V.jsx)(gu,{itemId:`cactus`,children:(0,V.jsx)(ol,{})})]})})}),(0,V.jsxs)(Lp,{children:[(0,V.jsxs)(Rp,{children:[(0,V.jsx)(Bp,{$side:`left`}),(0,V.jsx)(Bp,{$side:`right`}),x?(0,V.jsxs)(Up,{children:[(0,V.jsx)(Wp,{children:`▲`}),(0,V.jsx)(Wp,{children:`▼`}),(0,V.jsx)(Gp,{children:`118 cm`})]}):(0,V.jsxs)(Vp,{children:[(0,V.jsx)(Hp,{}),(0,V.jsx)(Hp,{}),(0,V.jsx)(Hp,{})]})]}),(0,V.jsx)(zp,{})]}),(0,V.jsx)(Yc,{desk:u})]})})})})]})}var $p=2,em=`
    * { animation: none !important; transition: none !important; }
    [data-picture="hide"] { display: none !important; }
    [data-picture="show"] { opacity: 1 !important; }
    [data-picture="fill"] { width: 100% !important; }
`;function tm(){let e=``;for(let t of Array.from(document.styleSheets)){let n;try{n=t.cssRules}catch{continue}for(let t of Array.from(n))e+=`${t.cssText}\n`}return e+em}async function nm(e){if(e.startsWith(`data:`))return e;let t=await(await fetch(e)).blob();return new Promise((e,n)=>{let r=new FileReader;r.onload=()=>e(String(r.result)),r.onerror=n,r.readAsDataURL(t)})}function rm(e,t){let n=e.querySelectorAll(`video`),r=t.querySelectorAll(`video`);n.forEach((e,t)=>{let n=document.createElement(`div`);if(n.style.cssText=`width:100%;height:100%;background:#000 center / cover no-repeat;transform:scaleX(-1)`,e.videoWidth){let t=document.createElement(`canvas`);t.width=e.videoWidth,t.height=e.videoHeight,t.getContext(`2d`)?.drawImage(e,0,0),n.style.backgroundImage=`url(${t.toDataURL(`image/jpeg`,.85)})`}r[t].replaceWith(n)})}function im(e,t){let n=e.querySelectorAll(`img`),r=t.querySelectorAll(`img`);return Promise.all(Array.from(n).map(async(e,t)=>{r[t].setAttribute(`src`,await nm(e.src))}))}async function am(e){let t=e.offsetWidth,n=e.offsetHeight,r=e.cloneNode(!0);rm(e,r),await im(e,r);let i=document.createElement(`div`),a=document.createElement(`style`);return a.textContent=tm(),i.style.width=`${t}px`,i.append(a,r),{svg:`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${n}"><foreignObject x="0" y="0" width="100%" height="100%">${new XMLSerializer().serializeToString(i)}</foreignObject></svg>`,width:t,height:n}}function om({svg:e,width:t,height:n}){return new Promise((r,i)=>{let a=new Image;a.onload=()=>{try{let e=Math.min($p,window.devicePixelRatio||1),o=document.createElement(`canvas`);o.width=t*e,o.height=n*e;let s=o.getContext(`2d`);if(!s)throw Error(`no canvas`);s.scale(e,e),s.drawImage(a,0,0),o.toBlob(e=>e?r(e):i(Error(`empty picture`)),`image/png`)}catch(e){i(e)}},a.onerror=()=>i(Error(`the picture could not be rendered`)),a.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`})}function sm(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}async function cm(e,t=`my-desk`){let n=await am(e);try{return sm(await om(n),`${t}.png`),`png`}catch{return sm(new Blob([n.svg],{type:`image/svg+xml`}),`${t}.svg`),`svg`}}var lm=[{type:Kt,label:`Normal`},{type:qt,label:`Standing`}],um=R.div`
    position: fixed;
    top: 14px;
    right: 14px;
    z-index: 1001;
    width: 300px;
    max-width: calc(100vw - 28px);
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
    font-size: 13px;
    color: #e8eaf0;

    button {
        font: inherit;
        cursor: pointer;
    }
`,dm=R.div`
    display: flex;
    justify-content: flex-end;

    /* A phone has no room for the words: the buttons get smaller there. */
    @media (max-width: 420px) {
        font-size: 12px;

        button {
            margin-left: 5px;
            padding: 8px 10px;
        }
    }
`,fm=R.button`
    margin-left: 8px;
    padding: 8px 14px;
    border: 0;
    border-radius: 18px;
    background-color: ${({$primary:e})=>e?`#ffd35c`:`#1d2129`};
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.4), inset 0 0 0 2px ${({$primary:e})=>e?`#e0b334`:`#2d323d`};
    color: ${({$primary:e})=>e?`#3b2f00`:`#ffffff`};
    font-weight: bold;

    &:hover {
        background-color: ${({$primary:e})=>e?`#ffe08a`:`#2a303b`};
    }
`,pm=R.div`
    box-sizing: border-box;
    max-height: calc(100vh - 80px);
    margin-top: 8px;
    padding: 4px 14px 14px 14px;
    overflow-y: auto;
    border-radius: 14px;
    background-color: rgba(29, 33, 41, 0.96);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45), inset 0 0 0 2px #2d323d;
`,mm=R.h2`
    margin: 14px 0 8px 0;
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #8d94a3;
`,hm=R.div`
    display: flex;
`,gm=R.button`
    flex: 1;
    padding: 7px 0;
    border: 0;
    background-color: ${({$current:e})=>e?`#4d8dff`:`#2d323d`};
    color: ${({$current:e})=>e?`#ffffff`:`#c5cad6`};
    font-weight: ${({$current:e})=>e?`bold`:`normal`};

    &:first-child {
        border-radius: 8px 0 0 8px;
    }

    &:last-child {
        border-radius: 0 8px 8px 0;
    }
`,_m=R.div`
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
`,vm=R.button`
    width: 34px;
    height: 34px;
    padding: 0;
    border: 3px solid ${({$current:e})=>e?`#4d8dff`:`#454b59`};
    border-radius: 50%;
    background-color: ${({$color:e})=>e};
    box-shadow: ${({$current:e})=>e?`0 0 0 2px rgba(77, 141, 255, 0.4)`:`none`};
`,ym=R.div`
    margin-bottom: 8px;
    padding: 8px 10px 10px 10px;
    border-radius: 10px;
    background-color: #262b35;
`,bm=R.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
    font-weight: bold;
`,xm=R.button`
    margin-left: 6px;
    padding: 3px 9px;
    border: 0;
    border-radius: 9px;
    background-color: ${({$on:e})=>e?`#3fc1a8`:`#454b59`};
    color: #ffffff;
    font-weight: normal;

    &:hover {
        background-color: ${({$danger:e,$on:t})=>e?`#e5484d`:t?`#5fd6bf`:`#586070`};
    }
`,Sm=R.div`
    margin-top: 6px;
`,Cm=R.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 30px;
`,wm=R(Cm).attrs({as:`label`})`
    padding-left: ${({$nested:e})=>e?`14px`:0};
    opacity: ${({$disabled:e})=>e?.4:1};
    cursor: ${({$disabled:e})=>e?`default`:`pointer`};
`,Tm=R.select`
    width: 150px;
    padding: 4px 6px;
    border: 1px solid #454b59;
    border-radius: 6px;
    background-color: #2d323d;
    color: #e8eaf0;
    font: inherit;
`,Em=R.input`
    position: absolute;
    opacity: 0;
`,Dm=R.span`
    position: relative;
    width: 34px;
    height: 18px;
    border-radius: 9px;
    background-color: #454b59;
    transition: background-color 0.15s;

    &::after {
        content: '';
        position: absolute;
        top: 2px;
        left: 2px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background-color: #ffffff;
        transition: transform 0.15s;
    }

    ${Em}:checked + & {
        background-color: #3fc1a8;
    }

    ${Em}:checked + &::after {
        transform: translateX(16px);
    }

    ${Em}:focus-visible + & {
        box-shadow: 0 0 0 2px #4d8dff;
    }
`,Om=R.span`
    display: flex;
    align-items: center;
`,km=R.button`
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background-color: #454b59;
    color: #ffffff;
    font-weight: bold;
    line-height: 22px;

    &:disabled {
        opacity: 0.35;
        cursor: default;
    }
`,Am=R.span`
    width: 26px;
    text-align: center;
    font-weight: bold;
`,jm=R.button`
    display: block;
    width: 100%;
    margin-top: 8px;
    padding: 8px 0;
    border: 0;
    border-radius: 8px;
    background-color: ${({$quiet:e})=>e?`#2d323d`:`#ffd35c`};
    color: ${({$quiet:e})=>e?`#c5cad6`:`#3b2f00`};
    font-weight: ${({$quiet:e})=>e?`normal`:`bold`};

    &:hover {
        background-color: ${({$quiet:e})=>e?`#3a404d`:`#ffe08a`};
    }
`,Mm=R.p`
    margin: 0 0 6px 0;
    line-height: 1.4;
    color: #c5cad6;
`,Nm=R.p`
    margin: 10px 0 0 0;
    color: #c5cad6;
`,Pm=R.input`
    box-sizing: border-box;
    width: 100%;
    margin-top: 6px;
    padding: 6px;
    border: 1px solid #454b59;
    border-radius: 6px;
    background-color: #12151b;
    color: #e8eaf0;
    font-size: 11px;
`;function Fm(){let e=B(e=>e.desk),t=B(e=>e.items),n=B(e=>e.deskColor),r=B(e=>e.deskSize),i=B(e=>e.keyboard),a=B(e=>e.inspector),o=Wt(B(e=>e.monitors)),s=dc(),c=he(),[l,u]=(0,b.useState)(null),[d,f]=(0,b.useState)(``),[p,m]=(0,b.useState)(``),h=e=>{u(l===e?null:e),f(``),m(``)},g=()=>{let e=o[o.length-1];e&&s(pr(e.id))},_=e=>{let n=e.needs!==void 0&&!t[e.needs];return(0,V.jsxs)(wm,{$nested:e.needs!==void 0,$disabled:n,children:[(0,V.jsx)(`span`,{children:e.label}),(0,V.jsx)(Em,{type:`checkbox`,checked:t[e.key],disabled:n,onChange:()=>s(Nr(e.key))}),(0,V.jsx)(Dm,{})]},e.key)};return(0,V.jsxs)(um,{"data-desk-menu":!0,children:[(0,V.jsxs)(dm,{children:[(0,V.jsx)(fm,{type:`button`,$primary:!0,"aria-expanded":l===`share`,"data-share-toggle":!0,onClick:()=>h(`share`),children:l===`share`?`× Close`:`↗ Share`}),(0,V.jsx)(fm,{type:`button`,"aria-expanded":l===`redux`,"data-redux-toggle":!0,onClick:()=>h(`redux`),children:l===`redux`?`× Close`:`⚛ Redux`}),(0,V.jsx)(fm,{type:`button`,"aria-expanded":l===`setup`,"data-setup-toggle":!0,onClick:()=>h(`setup`),children:l===`setup`?`× Close`:`🛒 Desk shop`})]}),l===`share`&&(0,V.jsxs)(pm,{"data-share-panel":!0,children:[(0,V.jsx)(mm,{children:`Share this desk`}),(0,V.jsx)(jm,{type:`button`,onClick:async()=>{let e=document.querySelector(`[data-desk-root]`);if(e){m(``),f(`Taking the picture...`);try{let t=await cm(e);f(t===`png`?`Picture saved as my-desk.png.`:`This browser could not make a PNG, so the picture was saved as my-desk.svg.`)}catch{f(`Sorry, the picture could not be made.`)}}},children:`Download picture`}),(0,V.jsx)(jm,{type:`button`,onClick:async()=>{let e=Pi(c.getState(),window.location);m(e);try{await navigator.clipboard.writeText(e),f(`Link copied to the clipboard.`)}catch{f(`Copy this link:`)}},children:`Copy link to this desk`}),d&&(0,V.jsx)(Nm,{"data-menu-message":!0,children:d}),p&&(0,V.jsx)(Pm,{type:`text`,readOnly:!0,value:p,"data-share-link":!0,onFocus:e=>e.target.select()})]}),l===`redux`&&(0,V.jsxs)(pm,{"data-redux-panel":!0,children:[(0,V.jsx)(mm,{children:`See Redux at work`}),(0,V.jsx)(Mm,{children:`Every device is connected to the store, by cable or wirelessly. An action travels to the store (purple), and the new state travels to each device that reads what changed (blue).`}),(0,V.jsx)(Cm,{children:(0,V.jsx)(`span`,{children:`Connections`})}),(0,V.jsx)(hm,{children:an.map(e=>(0,V.jsx)(gm,{type:`button`,$current:a.connections===e.id,onClick:()=>s(zr(e.id)),children:e.label},e.id))}),(0,V.jsxs)(wm,{$nested:!1,$disabled:!1,children:[(0,V.jsx)(`span`,{children:`Action log`}),(0,V.jsx)(Em,{type:`checkbox`,checked:a.log,onChange:()=>s(Br())}),(0,V.jsx)(Dm,{})]})]}),l===`setup`&&(0,V.jsxs)(pm,{children:[(0,V.jsx)(mm,{children:`Desk`}),(0,V.jsx)(hm,{children:lm.map(t=>(0,V.jsx)(gm,{type:`button`,$current:e===t.type,onClick:()=>s(Ar(t.type)),children:t.label},t.type))}),(0,V.jsx)(Sm,{children:(0,V.jsx)(hm,{"data-desk-sizes":!0,children:Xt.map(e=>(0,V.jsx)(gm,{type:`button`,$current:r===e.id,onClick:()=>s(jr({size:e.id})),children:e.label},e.id))})}),(0,V.jsx)(_m,{children:Yt.map(e=>(0,V.jsx)(vm,{type:`button`,$color:e.top,$current:n===e.id,title:`${e.label} desk`,"aria-label":`${e.label} desk`,"aria-pressed":n===e.id,"data-desk-swatch":e.id,onClick:()=>s(jr({color:e.id}))},e.id))}),(0,V.jsx)(mm,{children:`Screens`}),o.map((e,t)=>(0,V.jsxs)(ym,{"data-screen-card":e.id,children:[(0,V.jsxs)(bm,{children:[(0,V.jsxs)(`span`,{children:[`Screen `,t+1]}),(0,V.jsxs)(`span`,{children:[(0,V.jsx)(xm,{type:`button`,$on:e.rotated,"aria-pressed":e.rotated,title:`Turn this screen upright, or back`,onClick:()=>s(gr(e.id)),children:`↻ Rotate`}),(0,V.jsx)(xm,{type:`button`,$danger:!0,title:`Remove this screen`,onClick:()=>s(pr(e.id)),children:`×`})]})]}),(0,V.jsx)(hm,{children:Bt.map(t=>(0,V.jsx)(gm,{type:`button`,$current:e.size===t,title:`${t} screen`,onClick:()=>s(mr(e.id,t)),children:Ht[t].label},t))}),(0,V.jsx)(Sm,{children:(0,V.jsx)(hm,{children:Vt.map(t=>(0,V.jsx)(gm,{type:`button`,$current:e.mount===t.id,onClick:()=>s(hr(e.id,t.id)),children:t.label},t.id))})})]},e.id)),(0,V.jsxs)(Cm,{children:[(0,V.jsx)(`span`,{children:`How many`}),(0,V.jsxs)(Om,{children:[(0,V.jsx)(km,{type:`button`,title:`Remove a screen`,disabled:o.length===0,onClick:g,children:`−`}),(0,V.jsx)(Am,{"data-screen-count":!0,children:o.length}),(0,V.jsx)(km,{type:`button`,title:`Add a screen`,disabled:o.length>=3,onClick:()=>s(fr()),children:`+`})]})]}),(0,V.jsx)(mm,{children:`Devices`}),en.filter(e=>!e.decor).map(_),(0,V.jsx)(mm,{children:`Decoration`}),en.filter(e=>e.decor).map(_),(0,V.jsx)(jm,{type:`button`,$quiet:!0,onClick:()=>s(Fr()),children:`Put everything back in place`}),(0,V.jsx)(jm,{type:`button`,$quiet:!0,onClick:()=>{window.confirm(`Start over? This clears your desk, your note and your best scores.`)&&s(Rr())},children:`Start over with a fresh desk`}),(0,V.jsx)(mm,{children:`Keyboard`}),(0,V.jsxs)(Cm,{children:[(0,V.jsx)(`label`,{htmlFor:`desk-menu-keyboard-type`,children:`Type`}),(0,V.jsx)(Tm,{id:`desk-menu-keyboard-type`,value:i.type,onChange:e=>s(Mr({type:e.target.value})),children:cn.map(e=>(0,V.jsx)(`option`,{value:e.id,children:e.label},e.id))})]}),(0,V.jsxs)(Cm,{children:[(0,V.jsx)(`label`,{htmlFor:`desk-menu-keyboard-language`,children:`Language`}),(0,V.jsx)(Tm,{id:`desk-menu-keyboard-language`,value:i.language,onChange:e=>s(Mr({language:e.target.value})),children:un.map(e=>(0,V.jsx)(`option`,{value:e.id,children:e.label},e.id))})]})]})]})}var Im=R.div`
    position: fixed;
    left: 14px;
    bottom: 14px;
    z-index: 1001;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    width: 400px;
    max-width: calc(100vw - 28px);
    max-height: 46vh;
    border-radius: 14px;
    background-color: rgba(20, 23, 29, 0.96);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45), inset 0 0 0 2px #2d323d;
    color: #e8eaf0;
    font-family: Menlo, Consolas, monospace;
    font-size: 11px;
`,Lm=R.div`
    display: flex;
    align-items: center;
    padding: 10px 12px 8px 14px;
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
    font-size: 13px;
    font-weight: bold;
`,Rm=R.span`
    flex: 1;
`,zm=R.button`
    margin-left: 6px;
    padding: 3px 9px;
    border: 0;
    border-radius: 9px;
    background-color: #2d323d;
    color: #c5cad6;
    font: inherit;
    font-weight: normal;
    cursor: pointer;

    &:hover {
        background-color: #3a404d;
        color: #ffffff;
    }
`,Bm=R.p`
    margin: 0;
    padding: 0 14px 8px 14px;
    color: #8d94a3;
    font-family: -apple-system, "Segoe UI", Helvetica, Arial, sans-serif;
`,Vm=R.ol`
    flex: 1;
    min-height: 0;
    margin: 0;
    padding: 0 8px 8px 8px;
    overflow-y: auto;
    list-style: none;
`,Hm=R.li`
    padding: 6px 8px;
    border-top: 1px solid #2d323d;
    line-height: 1.5;
    word-break: break-word;
`,Um=R.span`
    color: #b98cff;
    font-weight: bold;
`,Wm=R.span`
    margin-left: 6px;
    padding: 0 5px;
    border-radius: 7px;
    background-color: #2d323d;
    color: #ffd35c;
`,Gm=R.span`
    margin-left: 8px;
    color: #9aa3b5;
`,Km=R.span`
    color: #61dafb;
`,qm=R.span`
    color: #8d94a3;
`,Jm=R.p`
    margin: 0;
    padding: 4px 14px 14px 14px;
    color: #8d94a3;
`;function Ym(){let e=B(e=>e.inspector.log),t=(0,b.useSyncExternalStore)(ui,di),n=dc();return e?(0,V.jsxs)(Im,{"data-action-log":!0,children:[(0,V.jsxs)(Lm,{children:[(0,V.jsx)(Rm,{children:`Redux action log`}),(0,V.jsx)(zm,{type:`button`,onClick:li,children:`Clear`}),(0,V.jsx)(zm,{type:`button`,"aria-label":`Close the action log`,onClick:()=>n(Br()),children:`×`})]}),(0,V.jsxs)(Bm,{children:[`dispatched by → store → `,(0,V.jsx)(Km,{children:`components that re-render`})]}),t.length===0&&(0,V.jsx)(Jm,{children:`Nothing yet. Press a key, move the mouse or flip a switch.`}),(0,V.jsx)(Vm,{children:t.slice().reverse().map(e=>(0,V.jsxs)(Hm,{"data-log-entry":e.type,children:[(0,V.jsxs)(`div`,{children:[(0,V.jsx)(Um,{children:e.type}),e.count>1&&(0,V.jsxs)(Wm,{children:[`×`,e.count]}),e.payload&&(0,V.jsx)(Gm,{children:e.payload})]}),(0,V.jsxs)(`div`,{children:[Xr(e.source),` `,(0,V.jsx)(qm,{children:`→ store →`}),` `,e.receivers.length>0?(0,V.jsx)(Km,{children:e.receivers.map(Xr).join(`, `)}):(0,V.jsx)(qm,{children:`no device re-renders`})]}),(0,V.jsx)(qm,{children:e.changed.length>0?`state changed: ${e.changed.join(`, `)}`:`state unchanged`})]},e.id))})]}):null}var Xm=R.a`
    position: absolute;
    top: 34px;
    left: -52px;
    z-index: 1000;
    width: 210px;
    padding: 6px 0;
    transform: rotate(-45deg);
    background-color: #007200;
    border-top: 1px dashed rgba(255, 255, 255, 0.6);
    border-bottom: 1px dashed rgba(255, 255, 255, 0.6);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
    color: #ffffff;
    font-size: 13px;
    font-weight: bold;
    text-align: center;
    text-decoration: none;

    &:hover {
        background-color: #008f00;
    }

    /* Smaller on a phone, where the buttons in the other corner need the room. */
    @media (max-width: 700px) {
        top: 20px;
        left: -66px;
        font-size: 10px;
        padding: 3px 0;
    }
`;function Zm(){return(0,V.jsx)(Xm,{href:`https://github.com/mbfassnacht/my-desk-in-react-redux`,children:`Fork me on GitHub`})}(0,y.createRoot)(document.getElementById(`root`)).render((0,V.jsx)(b.StrictMode,{children:(0,V.jsxs)(de,{store:ia,children:[(0,V.jsx)(Zm,{}),(0,V.jsx)(Fm,{}),(0,V.jsx)(Ym,{}),(0,V.jsx)(Qp,{})]})}));