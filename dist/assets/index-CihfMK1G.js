(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))d(f);new MutationObserver(f=>{for(const m of f)if(m.type==="childList")for(const y of m.addedNodes)y.tagName==="LINK"&&y.rel==="modulepreload"&&d(y)}).observe(document,{childList:!0,subtree:!0});function a(f){const m={};return f.integrity&&(m.integrity=f.integrity),f.referrerPolicy&&(m.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?m.credentials="include":f.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function d(f){if(f.ep)return;f.ep=!0;const m=a(f);fetch(f.href,m)}})();function um(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Yi={exports:{}},Fo={},Hi={exports:{}},pe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mc;function cm(){if(Mc)return pe;Mc=1;var i=Symbol.for("react.element"),u=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),m=Symbol.for("react.provider"),y=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),b=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),k=Symbol.iterator;function z(x){return x===null||typeof x!="object"?null:(x=k&&x[k]||x["@@iterator"],typeof x=="function"?x:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},I=Object.assign,g={};function F(x,D,ie){this.props=x,this.context=D,this.refs=g,this.updater=ie||B}F.prototype.isReactComponent={},F.prototype.setState=function(x,D){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,D,"setState")},F.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function N(){}N.prototype=F.prototype;function ge(x,D,ie){this.props=x,this.context=D,this.refs=g,this.updater=ie||B}var xe=ge.prototype=new N;xe.constructor=ge,I(xe,F.prototype),xe.isPureReactComponent=!0;var oe=Array.isArray,Ye=Object.prototype.hasOwnProperty,Xe={current:null},H={key:!0,ref:!0,__self:!0,__source:!0};function q(x,D,ie){var de,we={},ke=null,he=null;if(D!=null)for(de in D.ref!==void 0&&(he=D.ref),D.key!==void 0&&(ke=""+D.key),D)Ye.call(D,de)&&!H.hasOwnProperty(de)&&(we[de]=D[de]);var ze=arguments.length-2;if(ze===1)we.children=ie;else if(1<ze){for(var ve=Array(ze),ft=0;ft<ze;ft++)ve[ft]=arguments[ft+2];we.children=ve}if(x&&x.defaultProps)for(de in ze=x.defaultProps,ze)we[de]===void 0&&(we[de]=ze[de]);return{$$typeof:i,type:x,key:ke,ref:he,props:we,_owner:Xe.current}}function Ie(x,D){return{$$typeof:i,type:x.type,key:D,ref:x.ref,props:x.props,_owner:x._owner}}function lt(x){return typeof x=="object"&&x!==null&&x.$$typeof===i}function $t(x){var D={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(ie){return D[ie]})}var st=/\/+/g;function Ge(x,D){return typeof x=="object"&&x!==null&&x.key!=null?$t(""+x.key):D.toString(36)}function dt(x,D,ie,de,we){var ke=typeof x;(ke==="undefined"||ke==="boolean")&&(x=null);var he=!1;if(x===null)he=!0;else switch(ke){case"string":case"number":he=!0;break;case"object":switch(x.$$typeof){case i:case u:he=!0}}if(he)return he=x,we=we(he),x=de===""?"."+Ge(he,0):de,oe(we)?(ie="",x!=null&&(ie=x.replace(st,"$&/")+"/"),dt(we,D,ie,"",function(ft){return ft})):we!=null&&(lt(we)&&(we=Ie(we,ie+(!we.key||he&&he.key===we.key?"":(""+we.key).replace(st,"$&/")+"/")+x)),D.push(we)),1;if(he=0,de=de===""?".":de+":",oe(x))for(var ze=0;ze<x.length;ze++){ke=x[ze];var ve=de+Ge(ke,ze);he+=dt(ke,D,ie,ve,we)}else if(ve=z(x),typeof ve=="function")for(x=ve.call(x),ze=0;!(ke=x.next()).done;)ke=ke.value,ve=de+Ge(ke,ze++),he+=dt(ke,D,ie,ve,we);else if(ke==="object")throw D=String(x),Error("Objects are not valid as a React child (found: "+(D==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":D)+"). If you meant to render a collection of children, use an array instead.");return he}function it(x,D,ie){if(x==null)return x;var de=[],we=0;return dt(x,de,"","",function(ke){return D.call(ie,ke,we++)}),de}function fe(x){if(x._status===-1){var D=x._result;D=D(),D.then(function(ie){(x._status===0||x._status===-1)&&(x._status=1,x._result=ie)},function(ie){(x._status===0||x._status===-1)&&(x._status=2,x._result=ie)}),x._status===-1&&(x._status=0,x._result=D)}if(x._status===1)return x._result.default;throw x._result}var Le={current:null},Y={transition:null},Z={ReactCurrentDispatcher:Le,ReactCurrentBatchConfig:Y,ReactCurrentOwner:Xe};function W(){throw Error("act(...) is not supported in production builds of React.")}return pe.Children={map:it,forEach:function(x,D,ie){it(x,function(){D.apply(this,arguments)},ie)},count:function(x){var D=0;return it(x,function(){D++}),D},toArray:function(x){return it(x,function(D){return D})||[]},only:function(x){if(!lt(x))throw Error("React.Children.only expected to receive a single React element child.");return x}},pe.Component=F,pe.Fragment=a,pe.Profiler=f,pe.PureComponent=ge,pe.StrictMode=d,pe.Suspense=L,pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,pe.act=W,pe.cloneElement=function(x,D,ie){if(x==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+x+".");var de=I({},x.props),we=x.key,ke=x.ref,he=x._owner;if(D!=null){if(D.ref!==void 0&&(ke=D.ref,he=Xe.current),D.key!==void 0&&(we=""+D.key),x.type&&x.type.defaultProps)var ze=x.type.defaultProps;for(ve in D)Ye.call(D,ve)&&!H.hasOwnProperty(ve)&&(de[ve]=D[ve]===void 0&&ze!==void 0?ze[ve]:D[ve])}var ve=arguments.length-2;if(ve===1)de.children=ie;else if(1<ve){ze=Array(ve);for(var ft=0;ft<ve;ft++)ze[ft]=arguments[ft+2];de.children=ze}return{$$typeof:i,type:x.type,key:we,ref:ke,props:de,_owner:he}},pe.createContext=function(x){return x={$$typeof:y,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},x.Provider={$$typeof:m,_context:x},x.Consumer=x},pe.createElement=q,pe.createFactory=function(x){var D=q.bind(null,x);return D.type=x,D},pe.createRef=function(){return{current:null}},pe.forwardRef=function(x){return{$$typeof:h,render:x}},pe.isValidElement=lt,pe.lazy=function(x){return{$$typeof:C,_payload:{_status:-1,_result:x},_init:fe}},pe.memo=function(x,D){return{$$typeof:b,type:x,compare:D===void 0?null:D}},pe.startTransition=function(x){var D=Y.transition;Y.transition={};try{x()}finally{Y.transition=D}},pe.unstable_act=W,pe.useCallback=function(x,D){return Le.current.useCallback(x,D)},pe.useContext=function(x){return Le.current.useContext(x)},pe.useDebugValue=function(){},pe.useDeferredValue=function(x){return Le.current.useDeferredValue(x)},pe.useEffect=function(x,D){return Le.current.useEffect(x,D)},pe.useId=function(){return Le.current.useId()},pe.useImperativeHandle=function(x,D,ie){return Le.current.useImperativeHandle(x,D,ie)},pe.useInsertionEffect=function(x,D){return Le.current.useInsertionEffect(x,D)},pe.useLayoutEffect=function(x,D){return Le.current.useLayoutEffect(x,D)},pe.useMemo=function(x,D){return Le.current.useMemo(x,D)},pe.useReducer=function(x,D,ie){return Le.current.useReducer(x,D,ie)},pe.useRef=function(x){return Le.current.useRef(x)},pe.useState=function(x){return Le.current.useState(x)},pe.useSyncExternalStore=function(x,D,ie){return Le.current.useSyncExternalStore(x,D,ie)},pe.useTransition=function(){return Le.current.useTransition()},pe.version="18.3.1",pe}var Tc;function ra(){return Tc||(Tc=1,Hi.exports=cm()),Hi.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zc;function dm(){if(zc)return Fo;zc=1;var i=ra(),u=Symbol.for("react.element"),a=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,f=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function y(h,L,b){var C,k={},z=null,B=null;b!==void 0&&(z=""+b),L.key!==void 0&&(z=""+L.key),L.ref!==void 0&&(B=L.ref);for(C in L)d.call(L,C)&&!m.hasOwnProperty(C)&&(k[C]=L[C]);if(h&&h.defaultProps)for(C in L=h.defaultProps,L)k[C]===void 0&&(k[C]=L[C]);return{$$typeof:u,type:h,key:z,ref:B,props:k,_owner:f.current}}return Fo.Fragment=a,Fo.jsx=y,Fo.jsxs=y,Fo}var Pc;function fm(){return Pc||(Pc=1,Yi.exports=dm()),Yi.exports}var l=fm(),M=ra();const os=um(M);var ls={},Ui={exports:{}},Et={},Wi={exports:{}},Qi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ic;function mm(){return Ic||(Ic=1,(function(i){function u(Y,Z){var W=Y.length;Y.push(Z);e:for(;0<W;){var x=W-1>>>1,D=Y[x];if(0<f(D,Z))Y[x]=Z,Y[W]=D,W=x;else break e}}function a(Y){return Y.length===0?null:Y[0]}function d(Y){if(Y.length===0)return null;var Z=Y[0],W=Y.pop();if(W!==Z){Y[0]=W;e:for(var x=0,D=Y.length,ie=D>>>1;x<ie;){var de=2*(x+1)-1,we=Y[de],ke=de+1,he=Y[ke];if(0>f(we,W))ke<D&&0>f(he,we)?(Y[x]=he,Y[ke]=W,x=ke):(Y[x]=we,Y[de]=W,x=de);else if(ke<D&&0>f(he,W))Y[x]=he,Y[ke]=W,x=ke;else break e}}return Z}function f(Y,Z){var W=Y.sortIndex-Z.sortIndex;return W!==0?W:Y.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var m=performance;i.unstable_now=function(){return m.now()}}else{var y=Date,h=y.now();i.unstable_now=function(){return y.now()-h}}var L=[],b=[],C=1,k=null,z=3,B=!1,I=!1,g=!1,F=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,ge=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function xe(Y){for(var Z=a(b);Z!==null;){if(Z.callback===null)d(b);else if(Z.startTime<=Y)d(b),Z.sortIndex=Z.expirationTime,u(L,Z);else break;Z=a(b)}}function oe(Y){if(g=!1,xe(Y),!I)if(a(L)!==null)I=!0,fe(Ye);else{var Z=a(b);Z!==null&&Le(oe,Z.startTime-Y)}}function Ye(Y,Z){I=!1,g&&(g=!1,N(q),q=-1),B=!0;var W=z;try{for(xe(Z),k=a(L);k!==null&&(!(k.expirationTime>Z)||Y&&!$t());){var x=k.callback;if(typeof x=="function"){k.callback=null,z=k.priorityLevel;var D=x(k.expirationTime<=Z);Z=i.unstable_now(),typeof D=="function"?k.callback=D:k===a(L)&&d(L),xe(Z)}else d(L);k=a(L)}if(k!==null)var ie=!0;else{var de=a(b);de!==null&&Le(oe,de.startTime-Z),ie=!1}return ie}finally{k=null,z=W,B=!1}}var Xe=!1,H=null,q=-1,Ie=5,lt=-1;function $t(){return!(i.unstable_now()-lt<Ie)}function st(){if(H!==null){var Y=i.unstable_now();lt=Y;var Z=!0;try{Z=H(!0,Y)}finally{Z?Ge():(Xe=!1,H=null)}}else Xe=!1}var Ge;if(typeof ge=="function")Ge=function(){ge(st)};else if(typeof MessageChannel<"u"){var dt=new MessageChannel,it=dt.port2;dt.port1.onmessage=st,Ge=function(){it.postMessage(null)}}else Ge=function(){F(st,0)};function fe(Y){H=Y,Xe||(Xe=!0,Ge())}function Le(Y,Z){q=F(function(){Y(i.unstable_now())},Z)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(Y){Y.callback=null},i.unstable_continueExecution=function(){I||B||(I=!0,fe(Ye))},i.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ie=0<Y?Math.floor(1e3/Y):5},i.unstable_getCurrentPriorityLevel=function(){return z},i.unstable_getFirstCallbackNode=function(){return a(L)},i.unstable_next=function(Y){switch(z){case 1:case 2:case 3:var Z=3;break;default:Z=z}var W=z;z=Z;try{return Y()}finally{z=W}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(Y,Z){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var W=z;z=Y;try{return Z()}finally{z=W}},i.unstable_scheduleCallback=function(Y,Z,W){var x=i.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?x+W:x):W=x,Y){case 1:var D=-1;break;case 2:D=250;break;case 5:D=1073741823;break;case 4:D=1e4;break;default:D=5e3}return D=W+D,Y={id:C++,callback:Z,priorityLevel:Y,startTime:W,expirationTime:D,sortIndex:-1},W>x?(Y.sortIndex=W,u(b,Y),a(L)===null&&Y===a(b)&&(g?(N(q),q=-1):g=!0,Le(oe,W-x))):(Y.sortIndex=D,u(L,Y),I||B||(I=!0,fe(Ye))),Y},i.unstable_shouldYield=$t,i.unstable_wrapCallback=function(Y){var Z=z;return function(){var W=z;z=Z;try{return Y.apply(this,arguments)}finally{z=W}}}})(Qi)),Qi}var Dc;function pm(){return Dc||(Dc=1,Wi.exports=mm()),Wi.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oc;function hm(){if(Oc)return Et;Oc=1;var i=ra(),u=pm();function a(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,f={};function m(e,t){y(e,t),y(e+"Capture",t)}function y(e,t){for(f[e]=t,e=0;e<t.length;e++)d.add(t[e])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),L=Object.prototype.hasOwnProperty,b=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,C={},k={};function z(e){return L.call(k,e)?!0:L.call(C,e)?!1:b.test(e)?k[e]=!0:(C[e]=!0,!1)}function B(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function I(e,t,n,r){if(t===null||typeof t>"u"||B(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function g(e,t,n,r,o,s,c){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=s,this.removeEmptyString=c}var F={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){F[e]=new g(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];F[t]=new g(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){F[e]=new g(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){F[e]=new g(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){F[e]=new g(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){F[e]=new g(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){F[e]=new g(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){F[e]=new g(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){F[e]=new g(e,5,!1,e.toLowerCase(),null,!1,!1)});var N=/[\-:]([a-z])/g;function ge(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(N,ge);F[t]=new g(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(N,ge);F[t]=new g(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(N,ge);F[t]=new g(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){F[e]=new g(e,1,!1,e.toLowerCase(),null,!1,!1)}),F.xlinkHref=new g("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){F[e]=new g(e,1,!1,e.toLowerCase(),null,!0,!0)});function xe(e,t,n,r){var o=F.hasOwnProperty(t)?F[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(I(t,n,o,r)&&(n=null),r||o===null?z(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var oe=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ye=Symbol.for("react.element"),Xe=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),q=Symbol.for("react.strict_mode"),Ie=Symbol.for("react.profiler"),lt=Symbol.for("react.provider"),$t=Symbol.for("react.context"),st=Symbol.for("react.forward_ref"),Ge=Symbol.for("react.suspense"),dt=Symbol.for("react.suspense_list"),it=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),Le=Symbol.for("react.offscreen"),Y=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,x;function D(e){if(x===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);x=t&&t[1]||""}return`
`+x+e}var ie=!1;function de(e,t){if(!e||ie)return"";ie=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(T){var r=T}Reflect.construct(e,[],t)}else{try{t.call()}catch(T){r=T}e.call(t.prototype)}else{try{throw Error()}catch(T){r=T}e()}}catch(T){if(T&&r&&typeof T.stack=="string"){for(var o=T.stack.split(`
`),s=r.stack.split(`
`),c=o.length-1,p=s.length-1;1<=c&&0<=p&&o[c]!==s[p];)p--;for(;1<=c&&0<=p;c--,p--)if(o[c]!==s[p]){if(c!==1||p!==1)do if(c--,p--,0>p||o[c]!==s[p]){var _=`
`+o[c].replace(" at new "," at ");return e.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",e.displayName)),_}while(1<=c&&0<=p);break}}}finally{ie=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?D(e):""}function we(e){switch(e.tag){case 5:return D(e.type);case 16:return D("Lazy");case 13:return D("Suspense");case 19:return D("SuspenseList");case 0:case 2:case 15:return e=de(e.type,!1),e;case 11:return e=de(e.type.render,!1),e;case 1:return e=de(e.type,!0),e;default:return""}}function ke(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case H:return"Fragment";case Xe:return"Portal";case Ie:return"Profiler";case q:return"StrictMode";case Ge:return"Suspense";case dt:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case $t:return(e.displayName||"Context")+".Consumer";case lt:return(e._context.displayName||"Context")+".Provider";case st:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case it:return t=e.displayName||null,t!==null?t:ke(e.type)||"Memo";case fe:t=e._payload,e=e._init;try{return ke(e(t))}catch{}}return null}function he(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ke(t);case 8:return t===q?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ze(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ve(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ft(e){var t=ve(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,s=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(c){r=""+c,s.call(this,c)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(c){r=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function un(e){e._valueTracker||(e._valueTracker=ft(e))}function Kr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ve(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function fr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function mr(e,t){var n=t.checked;return W({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Xo(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ze(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function qr(e,t){t=t.checked,t!=null&&xe(e,"checked",t,!1)}function Zt(e,t){qr(e,t);var n=ze(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ue(e,t.type,n):t.hasOwnProperty("defaultValue")&&ue(e,t.type,ze(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Vo(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ue(e,t,n){(t!=="number"||fr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Wt=Array.isArray;function Pe(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ze(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function pr(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(a(91));return W({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Jr(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(a(92));if(Wt(n)){if(1<n.length)throw Error(a(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ze(n)}}function Gr(e,t){var n=ze(t.value),r=ze(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function De(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Zr(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function en(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Zr(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Vn,cn=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Vn=Vn||document.createElement("div"),Vn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Vn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function bn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Kn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ds=["Webkit","ms","Moz","O"];Object.keys(Kn).forEach(function(e){ds.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Kn[t]=Kn[e]})});function hr(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Kn.hasOwnProperty(e)&&Kn[e]?(""+t).trim():t+"px"}function eo(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=hr(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var _r=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yr(e,t){if(t){if(_r[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(a(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(a(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(a(61))}if(t.style!=null&&typeof t.style!="object")throw Error(a(62))}}function gr(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var qn=null;function Sn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var to=null,Qt=null,mt=null;function no(e){if(e=jo(e)){if(typeof to!="function")throw Error(a(280));var t=e.stateNode;t&&(t=xl(t),to(e.stateNode,e.type,t))}}function dn(e){Qt?mt?mt.push(e):mt=[e]:Qt=e}function Tt(){if(Qt){var e=Qt,t=mt;if(mt=Qt=null,no(e),t)for(e=0;e<t.length;e++)no(t[e])}}function Cn(e,t){return e(t)}function jn(){}var Nn=!1;function ro(e,t,n){if(Nn)return e(t,n);Nn=!0;try{return Cn(e,t,n)}finally{Nn=!1,(Qt!==null||mt!==null)&&(jn(),Tt())}}function tn(e,t){var n=e.stateNode;if(n===null)return null;var r=xl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(a(231,t,typeof n));return n}var Jn=!1;if(h)try{var Gn={};Object.defineProperty(Gn,"passive",{get:function(){Jn=!0}}),window.addEventListener("test",Gn,Gn),window.removeEventListener("test",Gn,Gn)}catch{Jn=!1}function Ko(e,t,n,r,o,s,c,p,_){var T=Array.prototype.slice.call(arguments,3);try{t.apply(n,T)}catch($){this.onError($)}}var En=!1,nn=null,wt=!1,xr=null,qo={onError:function(e){En=!0,nn=e}};function vr(e,t,n,r,o,s,c,p,_){En=!1,nn=null,Ko.apply(qo,arguments)}function fs(e,t,n,r,o,s,c,p,_){if(vr.apply(this,arguments),En){if(En){var T=nn;En=!1,nn=null}else throw Error(a(198));wt||(wt=!0,xr=T)}}function fn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Jo(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function oo(e){if(fn(e)!==e)throw Error(a(188))}function Go(e){var t=e.alternate;if(!t){if(t=fn(e),t===null)throw Error(a(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return oo(o),e;if(s===r)return oo(o),t;s=s.sibling}throw Error(a(188))}if(n.return!==r.return)n=o,r=s;else{for(var c=!1,p=o.child;p;){if(p===n){c=!0,n=o,r=s;break}if(p===r){c=!0,r=o,n=s;break}p=p.sibling}if(!c){for(p=s.child;p;){if(p===n){c=!0,n=s,r=o;break}if(p===r){c=!0,r=s,n=o;break}p=p.sibling}if(!c)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}function Zo(e){return e=Go(e),e!==null?el(e):null}function el(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=el(e);if(t!==null)return t;e=e.sibling}return null}var wr=u.unstable_scheduleCallback,tl=u.unstable_cancelCallback,ms=u.unstable_shouldYield,kr=u.unstable_requestPaint,$e=u.unstable_now,nl=u.unstable_getCurrentPriorityLevel,br=u.unstable_ImmediatePriority,lo=u.unstable_UserBlockingPriority,w=u.unstable_NormalPriority,P=u.unstable_LowPriority,J=u.unstable_IdlePriority,ee=null,G=null;function se(e){if(G&&typeof G.onCommitFiberRoot=="function")try{G.onCommitFiberRoot(ee,e,void 0,(e.current.flags&128)===128)}catch{}}var _e=Math.clz32?Math.clz32:Ce,je=Math.log,Ue=Math.LN2;function Ce(e){return e>>>=0,e===0?32:31-(je(e)/Ue|0)|0}var me=64,be=4194304;function qe(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Me(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,s=e.pingedLanes,c=n&268435455;if(c!==0){var p=c&~o;p!==0?r=qe(p):(s&=c,s!==0&&(r=qe(s)))}else c=n&~o,c!==0?r=qe(c):s!==0&&(r=qe(s));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,s=t&-t,o>=s||o===16&&(s&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-_e(t),o=1<<n,r|=e[n],t&=~o;return r}function Oe(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Rt(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,s=e.pendingLanes;0<s;){var c=31-_e(s),p=1<<c,_=o[c];_===-1?((p&n)===0||(p&r)!==0)&&(o[c]=Oe(p,t)):_<=t&&(e.expiredLanes|=p),s&=~p}}function pt(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Sr(){var e=me;return me<<=1,(me&4194240)===0&&(me=64),e}function rn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function kt(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-_e(t),e[t]=n}function Ne(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-_e(n),s=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~s}}function ye(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-_e(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var ce=0;function Ve(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var mn,zt,so,rl,io,ao=!1,ol=[],Ln=null,Mn=null,Tn=null,uo=new Map,co=new Map,zn=[],Md="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ma(e,t){switch(e){case"focusin":case"focusout":Ln=null;break;case"dragenter":case"dragleave":Mn=null;break;case"mouseover":case"mouseout":Tn=null;break;case"pointerover":case"pointerout":uo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":co.delete(t.pointerId)}}function fo(e,t,n,r,o,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[o]},t!==null&&(t=jo(t),t!==null&&zt(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function Td(e,t,n,r,o){switch(t){case"focusin":return Ln=fo(Ln,e,t,n,r,o),!0;case"dragenter":return Mn=fo(Mn,e,t,n,r,o),!0;case"mouseover":return Tn=fo(Tn,e,t,n,r,o),!0;case"pointerover":var s=o.pointerId;return uo.set(s,fo(uo.get(s)||null,e,t,n,r,o)),!0;case"gotpointercapture":return s=o.pointerId,co.set(s,fo(co.get(s)||null,e,t,n,r,o)),!0}return!1}function pa(e){var t=Zn(e.target);if(t!==null){var n=fn(t);if(n!==null){if(t=n.tag,t===13){if(t=Jo(n),t!==null){e.blockedOn=t,io(e.priority,function(){so(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ll(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=hs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);qn=r,n.target.dispatchEvent(r),qn=null}else return t=jo(n),t!==null&&zt(t),e.blockedOn=n,!1;t.shift()}return!0}function ha(e,t,n){ll(e)&&n.delete(t)}function zd(){ao=!1,Ln!==null&&ll(Ln)&&(Ln=null),Mn!==null&&ll(Mn)&&(Mn=null),Tn!==null&&ll(Tn)&&(Tn=null),uo.forEach(ha),co.forEach(ha)}function mo(e,t){e.blockedOn===t&&(e.blockedOn=null,ao||(ao=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,zd)))}function po(e){function t(o){return mo(o,e)}if(0<ol.length){mo(ol[0],e);for(var n=1;n<ol.length;n++){var r=ol[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Ln!==null&&mo(Ln,e),Mn!==null&&mo(Mn,e),Tn!==null&&mo(Tn,e),uo.forEach(t),co.forEach(t),n=0;n<zn.length;n++)r=zn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<zn.length&&(n=zn[0],n.blockedOn===null);)pa(n),n.blockedOn===null&&zn.shift()}var Cr=oe.ReactCurrentBatchConfig,sl=!0;function Pd(e,t,n,r){var o=ce,s=Cr.transition;Cr.transition=null;try{ce=1,ps(e,t,n,r)}finally{ce=o,Cr.transition=s}}function Id(e,t,n,r){var o=ce,s=Cr.transition;Cr.transition=null;try{ce=4,ps(e,t,n,r)}finally{ce=o,Cr.transition=s}}function ps(e,t,n,r){if(sl){var o=hs(e,t,n,r);if(o===null)zs(e,t,r,il,n),ma(e,r);else if(Td(o,e,t,n,r))r.stopPropagation();else if(ma(e,r),t&4&&-1<Md.indexOf(e)){for(;o!==null;){var s=jo(o);if(s!==null&&mn(s),s=hs(e,t,n,r),s===null&&zs(e,t,r,il,n),s===o)break;o=s}o!==null&&r.stopPropagation()}else zs(e,t,r,null,n)}}var il=null;function hs(e,t,n,r){if(il=null,e=Sn(r),e=Zn(e),e!==null)if(t=fn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Jo(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return il=e,null}function _a(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(nl()){case br:return 1;case lo:return 4;case w:case P:return 16;case J:return 536870912;default:return 16}default:return 16}}var Pn=null,_s=null,al=null;function ya(){if(al)return al;var e,t=_s,n=t.length,r,o="value"in Pn?Pn.value:Pn.textContent,s=o.length;for(e=0;e<n&&t[e]===o[e];e++);var c=n-e;for(r=1;r<=c&&t[n-r]===o[s-r];r++);return al=o.slice(e,1<r?1-r:void 0)}function ul(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function cl(){return!0}function ga(){return!1}function Pt(e){function t(n,r,o,s,c){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=s,this.target=c,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(n=e[p],this[p]=n?n(s):s[p]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?cl:ga,this.isPropagationStopped=ga,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),t}var jr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ys=Pt(jr),ho=W({},jr,{view:0,detail:0}),Dd=Pt(ho),gs,xs,_o,dl=W({},ho,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ws,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==_o&&(_o&&e.type==="mousemove"?(gs=e.screenX-_o.screenX,xs=e.screenY-_o.screenY):xs=gs=0,_o=e),gs)},movementY:function(e){return"movementY"in e?e.movementY:xs}}),xa=Pt(dl),Od=W({},dl,{dataTransfer:0}),$d=Pt(Od),Rd=W({},ho,{relatedTarget:0}),vs=Pt(Rd),Bd=W({},jr,{animationName:0,elapsedTime:0,pseudoElement:0}),Ad=Pt(Bd),Fd=W({},jr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yd=Pt(Fd),Hd=W({},jr,{data:0}),va=Pt(Hd),Ud={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Qd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Qd[e])?!!t[e]:!1}function ws(){return Xd}var Vd=W({},ho,{key:function(e){if(e.key){var t=Ud[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ul(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Wd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ws,charCode:function(e){return e.type==="keypress"?ul(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ul(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Kd=Pt(Vd),qd=W({},dl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wa=Pt(qd),Jd=W({},ho,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ws}),Gd=Pt(Jd),Zd=W({},jr,{propertyName:0,elapsedTime:0,pseudoElement:0}),ef=Pt(Zd),tf=W({},dl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),nf=Pt(tf),rf=[9,13,27,32],ks=h&&"CompositionEvent"in window,yo=null;h&&"documentMode"in document&&(yo=document.documentMode);var of=h&&"TextEvent"in window&&!yo,ka=h&&(!ks||yo&&8<yo&&11>=yo),ba=" ",Sa=!1;function Ca(e,t){switch(e){case"keyup":return rf.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ja(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Nr=!1;function lf(e,t){switch(e){case"compositionend":return ja(t);case"keypress":return t.which!==32?null:(Sa=!0,ba);case"textInput":return e=t.data,e===ba&&Sa?null:e;default:return null}}function sf(e,t){if(Nr)return e==="compositionend"||!ks&&Ca(e,t)?(e=ya(),al=_s=Pn=null,Nr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ka&&t.locale!=="ko"?null:t.data;default:return null}}var af={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Na(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!af[e.type]:t==="textarea"}function Ea(e,t,n,r){dn(r),t=_l(t,"onChange"),0<t.length&&(n=new ys("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var go=null,xo=null;function uf(e){Qa(e,0)}function fl(e){var t=zr(e);if(Kr(t))return e}function cf(e,t){if(e==="change")return t}var La=!1;if(h){var bs;if(h){var Ss="oninput"in document;if(!Ss){var Ma=document.createElement("div");Ma.setAttribute("oninput","return;"),Ss=typeof Ma.oninput=="function"}bs=Ss}else bs=!1;La=bs&&(!document.documentMode||9<document.documentMode)}function Ta(){go&&(go.detachEvent("onpropertychange",za),xo=go=null)}function za(e){if(e.propertyName==="value"&&fl(xo)){var t=[];Ea(t,xo,e,Sn(e)),ro(uf,t)}}function df(e,t,n){e==="focusin"?(Ta(),go=t,xo=n,go.attachEvent("onpropertychange",za)):e==="focusout"&&Ta()}function ff(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return fl(xo)}function mf(e,t){if(e==="click")return fl(t)}function pf(e,t){if(e==="input"||e==="change")return fl(t)}function hf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xt=typeof Object.is=="function"?Object.is:hf;function vo(e,t){if(Xt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!L.call(t,o)||!Xt(e[o],t[o]))return!1}return!0}function Pa(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ia(e,t){var n=Pa(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Pa(n)}}function Da(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Da(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Oa(){for(var e=window,t=fr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=fr(e.document)}return t}function Cs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function _f(e){var t=Oa(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Da(n.ownerDocument.documentElement,n)){if(r!==null&&Cs(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,s=Math.min(r.start,o);r=r.end===void 0?s:Math.min(r.end,o),!e.extend&&s>r&&(o=r,r=s,s=o),o=Ia(n,s);var c=Ia(n,r);o&&c&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==c.node||e.focusOffset!==c.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),s>r?(e.addRange(t),e.extend(c.node,c.offset)):(t.setEnd(c.node,c.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var yf=h&&"documentMode"in document&&11>=document.documentMode,Er=null,js=null,wo=null,Ns=!1;function $a(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ns||Er==null||Er!==fr(r)||(r=Er,"selectionStart"in r&&Cs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),wo&&vo(wo,r)||(wo=r,r=_l(js,"onSelect"),0<r.length&&(t=new ys("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Er)))}function ml(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Lr={animationend:ml("Animation","AnimationEnd"),animationiteration:ml("Animation","AnimationIteration"),animationstart:ml("Animation","AnimationStart"),transitionend:ml("Transition","TransitionEnd")},Es={},Ra={};h&&(Ra=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function pl(e){if(Es[e])return Es[e];if(!Lr[e])return e;var t=Lr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ra)return Es[e]=t[n];return e}var Ba=pl("animationend"),Aa=pl("animationiteration"),Fa=pl("animationstart"),Ya=pl("transitionend"),Ha=new Map,Ua="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function In(e,t){Ha.set(e,t),m(t,[e])}for(var Ls=0;Ls<Ua.length;Ls++){var Ms=Ua[Ls],gf=Ms.toLowerCase(),xf=Ms[0].toUpperCase()+Ms.slice(1);In(gf,"on"+xf)}In(Ba,"onAnimationEnd"),In(Aa,"onAnimationIteration"),In(Fa,"onAnimationStart"),In("dblclick","onDoubleClick"),In("focusin","onFocus"),In("focusout","onBlur"),In(Ya,"onTransitionEnd"),y("onMouseEnter",["mouseout","mouseover"]),y("onMouseLeave",["mouseout","mouseover"]),y("onPointerEnter",["pointerout","pointerover"]),y("onPointerLeave",["pointerout","pointerover"]),m("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),m("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),m("onBeforeInput",["compositionend","keypress","textInput","paste"]),m("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vf=new Set("cancel close invalid load scroll toggle".split(" ").concat(ko));function Wa(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,fs(r,t,void 0,e),e.currentTarget=null}function Qa(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var s=void 0;if(t)for(var c=r.length-1;0<=c;c--){var p=r[c],_=p.instance,T=p.currentTarget;if(p=p.listener,_!==s&&o.isPropagationStopped())break e;Wa(o,p,T),s=_}else for(c=0;c<r.length;c++){if(p=r[c],_=p.instance,T=p.currentTarget,p=p.listener,_!==s&&o.isPropagationStopped())break e;Wa(o,p,T),s=_}}}if(wt)throw e=xr,wt=!1,xr=null,e}function Be(e,t){var n=t[Rs];n===void 0&&(n=t[Rs]=new Set);var r=e+"__bubble";n.has(r)||(Xa(t,e,2,!1),n.add(r))}function Ts(e,t,n){var r=0;t&&(r|=4),Xa(n,e,r,t)}var hl="_reactListening"+Math.random().toString(36).slice(2);function bo(e){if(!e[hl]){e[hl]=!0,d.forEach(function(n){n!=="selectionchange"&&(vf.has(n)||Ts(n,!1,e),Ts(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[hl]||(t[hl]=!0,Ts("selectionchange",!1,t))}}function Xa(e,t,n,r){switch(_a(t)){case 1:var o=Pd;break;case 4:o=Id;break;default:o=ps}n=o.bind(null,t,n,e),o=void 0,!Jn||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function zs(e,t,n,r,o){var s=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var c=r.tag;if(c===3||c===4){var p=r.stateNode.containerInfo;if(p===o||p.nodeType===8&&p.parentNode===o)break;if(c===4)for(c=r.return;c!==null;){var _=c.tag;if((_===3||_===4)&&(_=c.stateNode.containerInfo,_===o||_.nodeType===8&&_.parentNode===o))return;c=c.return}for(;p!==null;){if(c=Zn(p),c===null)return;if(_=c.tag,_===5||_===6){r=s=c;continue e}p=p.parentNode}}r=r.return}ro(function(){var T=s,$=Sn(n),R=[];e:{var O=Ha.get(e);if(O!==void 0){var U=ys,X=e;switch(e){case"keypress":if(ul(n)===0)break e;case"keydown":case"keyup":U=Kd;break;case"focusin":X="focus",U=vs;break;case"focusout":X="blur",U=vs;break;case"beforeblur":case"afterblur":U=vs;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":U=xa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":U=$d;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":U=Gd;break;case Ba:case Aa:case Fa:U=Ad;break;case Ya:U=ef;break;case"scroll":U=Dd;break;case"wheel":U=nf;break;case"copy":case"cut":case"paste":U=Yd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":U=wa}var V=(t&4)!==0,Je=!V&&e==="scroll",S=V?O!==null?O+"Capture":null:O;V=[];for(var v=T,j;v!==null;){j=v;var A=j.stateNode;if(j.tag===5&&A!==null&&(j=A,S!==null&&(A=tn(v,S),A!=null&&V.push(So(v,A,j)))),Je)break;v=v.return}0<V.length&&(O=new U(O,X,null,n,$),R.push({event:O,listeners:V}))}}if((t&7)===0){e:{if(O=e==="mouseover"||e==="pointerover",U=e==="mouseout"||e==="pointerout",O&&n!==qn&&(X=n.relatedTarget||n.fromElement)&&(Zn(X)||X[pn]))break e;if((U||O)&&(O=$.window===$?$:(O=$.ownerDocument)?O.defaultView||O.parentWindow:window,U?(X=n.relatedTarget||n.toElement,U=T,X=X?Zn(X):null,X!==null&&(Je=fn(X),X!==Je||X.tag!==5&&X.tag!==6)&&(X=null)):(U=null,X=T),U!==X)){if(V=xa,A="onMouseLeave",S="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(V=wa,A="onPointerLeave",S="onPointerEnter",v="pointer"),Je=U==null?O:zr(U),j=X==null?O:zr(X),O=new V(A,v+"leave",U,n,$),O.target=Je,O.relatedTarget=j,A=null,Zn($)===T&&(V=new V(S,v+"enter",X,n,$),V.target=j,V.relatedTarget=Je,A=V),Je=A,U&&X)t:{for(V=U,S=X,v=0,j=V;j;j=Mr(j))v++;for(j=0,A=S;A;A=Mr(A))j++;for(;0<v-j;)V=Mr(V),v--;for(;0<j-v;)S=Mr(S),j--;for(;v--;){if(V===S||S!==null&&V===S.alternate)break t;V=Mr(V),S=Mr(S)}V=null}else V=null;U!==null&&Va(R,O,U,V,!1),X!==null&&Je!==null&&Va(R,Je,X,V,!0)}}e:{if(O=T?zr(T):window,U=O.nodeName&&O.nodeName.toLowerCase(),U==="select"||U==="input"&&O.type==="file")var K=cf;else if(Na(O))if(La)K=pf;else{K=ff;var ne=df}else(U=O.nodeName)&&U.toLowerCase()==="input"&&(O.type==="checkbox"||O.type==="radio")&&(K=mf);if(K&&(K=K(e,T))){Ea(R,K,n,$);break e}ne&&ne(e,O,T),e==="focusout"&&(ne=O._wrapperState)&&ne.controlled&&O.type==="number"&&ue(O,"number",O.value)}switch(ne=T?zr(T):window,e){case"focusin":(Na(ne)||ne.contentEditable==="true")&&(Er=ne,js=T,wo=null);break;case"focusout":wo=js=Er=null;break;case"mousedown":Ns=!0;break;case"contextmenu":case"mouseup":case"dragend":Ns=!1,$a(R,n,$);break;case"selectionchange":if(yf)break;case"keydown":case"keyup":$a(R,n,$)}var re;if(ks)e:{switch(e){case"compositionstart":var le="onCompositionStart";break e;case"compositionend":le="onCompositionEnd";break e;case"compositionupdate":le="onCompositionUpdate";break e}le=void 0}else Nr?Ca(e,n)&&(le="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(le="onCompositionStart");le&&(ka&&n.locale!=="ko"&&(Nr||le!=="onCompositionStart"?le==="onCompositionEnd"&&Nr&&(re=ya()):(Pn=$,_s="value"in Pn?Pn.value:Pn.textContent,Nr=!0)),ne=_l(T,le),0<ne.length&&(le=new va(le,e,null,n,$),R.push({event:le,listeners:ne}),re?le.data=re:(re=ja(n),re!==null&&(le.data=re)))),(re=of?lf(e,n):sf(e,n))&&(T=_l(T,"onBeforeInput"),0<T.length&&($=new va("onBeforeInput","beforeinput",null,n,$),R.push({event:$,listeners:T}),$.data=re))}Qa(R,t)})}function So(e,t,n){return{instance:e,listener:t,currentTarget:n}}function _l(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,s=o.stateNode;o.tag===5&&s!==null&&(o=s,s=tn(e,n),s!=null&&r.unshift(So(e,s,o)),s=tn(e,t),s!=null&&r.push(So(e,s,o))),e=e.return}return r}function Mr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Va(e,t,n,r,o){for(var s=t._reactName,c=[];n!==null&&n!==r;){var p=n,_=p.alternate,T=p.stateNode;if(_!==null&&_===r)break;p.tag===5&&T!==null&&(p=T,o?(_=tn(n,s),_!=null&&c.unshift(So(n,_,p))):o||(_=tn(n,s),_!=null&&c.push(So(n,_,p)))),n=n.return}c.length!==0&&e.push({event:t,listeners:c})}var wf=/\r\n?/g,kf=/\u0000|\uFFFD/g;function Ka(e){return(typeof e=="string"?e:""+e).replace(wf,`
`).replace(kf,"")}function yl(e,t,n){if(t=Ka(t),Ka(e)!==t&&n)throw Error(a(425))}function gl(){}var Ps=null,Is=null;function Ds(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Os=typeof setTimeout=="function"?setTimeout:void 0,bf=typeof clearTimeout=="function"?clearTimeout:void 0,qa=typeof Promise=="function"?Promise:void 0,Sf=typeof queueMicrotask=="function"?queueMicrotask:typeof qa<"u"?function(e){return qa.resolve(null).then(e).catch(Cf)}:Os;function Cf(e){setTimeout(function(){throw e})}function $s(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),po(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);po(t)}function Dn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ja(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Tr=Math.random().toString(36).slice(2),on="__reactFiber$"+Tr,Co="__reactProps$"+Tr,pn="__reactContainer$"+Tr,Rs="__reactEvents$"+Tr,jf="__reactListeners$"+Tr,Nf="__reactHandles$"+Tr;function Zn(e){var t=e[on];if(t)return t;for(var n=e.parentNode;n;){if(t=n[pn]||n[on]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ja(e);e!==null;){if(n=e[on])return n;e=Ja(e)}return t}e=n,n=e.parentNode}return null}function jo(e){return e=e[on]||e[pn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function zr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(a(33))}function xl(e){return e[Co]||null}var Bs=[],Pr=-1;function On(e){return{current:e}}function Ae(e){0>Pr||(e.current=Bs[Pr],Bs[Pr]=null,Pr--)}function Re(e,t){Pr++,Bs[Pr]=e.current,e.current=t}var $n={},ht=On($n),bt=On(!1),er=$n;function Ir(e,t){var n=e.type.contextTypes;if(!n)return $n;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},s;for(s in n)o[s]=t[s];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function St(e){return e=e.childContextTypes,e!=null}function vl(){Ae(bt),Ae(ht)}function Ga(e,t,n){if(ht.current!==$n)throw Error(a(168));Re(ht,t),Re(bt,n)}function Za(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(a(108,he(e)||"Unknown",o));return W({},n,r)}function wl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$n,er=ht.current,Re(ht,e),Re(bt,bt.current),!0}function eu(e,t,n){var r=e.stateNode;if(!r)throw Error(a(169));n?(e=Za(e,t,er),r.__reactInternalMemoizedMergedChildContext=e,Ae(bt),Ae(ht),Re(ht,e)):Ae(bt),Re(bt,n)}var hn=null,kl=!1,As=!1;function tu(e){hn===null?hn=[e]:hn.push(e)}function Ef(e){kl=!0,tu(e)}function Rn(){if(!As&&hn!==null){As=!0;var e=0,t=ce;try{var n=hn;for(ce=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}hn=null,kl=!1}catch(o){throw hn!==null&&(hn=hn.slice(e+1)),wr(br,Rn),o}finally{ce=t,As=!1}}return null}var Dr=[],Or=0,bl=null,Sl=0,Bt=[],At=0,tr=null,_n=1,yn="";function nr(e,t){Dr[Or++]=Sl,Dr[Or++]=bl,bl=e,Sl=t}function nu(e,t,n){Bt[At++]=_n,Bt[At++]=yn,Bt[At++]=tr,tr=e;var r=_n;e=yn;var o=32-_e(r)-1;r&=~(1<<o),n+=1;var s=32-_e(t)+o;if(30<s){var c=o-o%5;s=(r&(1<<c)-1).toString(32),r>>=c,o-=c,_n=1<<32-_e(t)+o|n<<o|r,yn=s+e}else _n=1<<s|n<<o|r,yn=e}function Fs(e){e.return!==null&&(nr(e,1),nu(e,1,0))}function Ys(e){for(;e===bl;)bl=Dr[--Or],Dr[Or]=null,Sl=Dr[--Or],Dr[Or]=null;for(;e===tr;)tr=Bt[--At],Bt[At]=null,yn=Bt[--At],Bt[At]=null,_n=Bt[--At],Bt[At]=null}var It=null,Dt=null,He=!1,Vt=null;function ru(e,t){var n=Ut(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function ou(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,It=e,Dt=Dn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,It=e,Dt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=tr!==null?{id:_n,overflow:yn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ut(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,It=e,Dt=null,!0):!1;default:return!1}}function Hs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Us(e){if(He){var t=Dt;if(t){var n=t;if(!ou(e,t)){if(Hs(e))throw Error(a(418));t=Dn(n.nextSibling);var r=It;t&&ou(e,t)?ru(r,n):(e.flags=e.flags&-4097|2,He=!1,It=e)}}else{if(Hs(e))throw Error(a(418));e.flags=e.flags&-4097|2,He=!1,It=e}}}function lu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;It=e}function Cl(e){if(e!==It)return!1;if(!He)return lu(e),He=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ds(e.type,e.memoizedProps)),t&&(t=Dt)){if(Hs(e))throw su(),Error(a(418));for(;t;)ru(e,t),t=Dn(t.nextSibling)}if(lu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Dt=Dn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Dt=null}}else Dt=It?Dn(e.stateNode.nextSibling):null;return!0}function su(){for(var e=Dt;e;)e=Dn(e.nextSibling)}function $r(){Dt=It=null,He=!1}function Ws(e){Vt===null?Vt=[e]:Vt.push(e)}var Lf=oe.ReactCurrentBatchConfig;function No(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(a(309));var r=n.stateNode}if(!r)throw Error(a(147,e));var o=r,s=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===s?t.ref:(t=function(c){var p=o.refs;c===null?delete p[s]:p[s]=c},t._stringRef=s,t)}if(typeof e!="string")throw Error(a(284));if(!n._owner)throw Error(a(290,e))}return e}function jl(e,t){throw e=Object.prototype.toString.call(t),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function iu(e){var t=e._init;return t(e._payload)}function au(e){function t(S,v){if(e){var j=S.deletions;j===null?(S.deletions=[v],S.flags|=16):j.push(v)}}function n(S,v){if(!e)return null;for(;v!==null;)t(S,v),v=v.sibling;return null}function r(S,v){for(S=new Map;v!==null;)v.key!==null?S.set(v.key,v):S.set(v.index,v),v=v.sibling;return S}function o(S,v){return S=Qn(S,v),S.index=0,S.sibling=null,S}function s(S,v,j){return S.index=j,e?(j=S.alternate,j!==null?(j=j.index,j<v?(S.flags|=2,v):j):(S.flags|=2,v)):(S.flags|=1048576,v)}function c(S){return e&&S.alternate===null&&(S.flags|=2),S}function p(S,v,j,A){return v===null||v.tag!==6?(v=Oi(j,S.mode,A),v.return=S,v):(v=o(v,j),v.return=S,v)}function _(S,v,j,A){var K=j.type;return K===H?$(S,v,j.props.children,A,j.key):v!==null&&(v.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===fe&&iu(K)===v.type)?(A=o(v,j.props),A.ref=No(S,v,j),A.return=S,A):(A=ql(j.type,j.key,j.props,null,S.mode,A),A.ref=No(S,v,j),A.return=S,A)}function T(S,v,j,A){return v===null||v.tag!==4||v.stateNode.containerInfo!==j.containerInfo||v.stateNode.implementation!==j.implementation?(v=$i(j,S.mode,A),v.return=S,v):(v=o(v,j.children||[]),v.return=S,v)}function $(S,v,j,A,K){return v===null||v.tag!==7?(v=cr(j,S.mode,A,K),v.return=S,v):(v=o(v,j),v.return=S,v)}function R(S,v,j){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Oi(""+v,S.mode,j),v.return=S,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ye:return j=ql(v.type,v.key,v.props,null,S.mode,j),j.ref=No(S,null,v),j.return=S,j;case Xe:return v=$i(v,S.mode,j),v.return=S,v;case fe:var A=v._init;return R(S,A(v._payload),j)}if(Wt(v)||Z(v))return v=cr(v,S.mode,j,null),v.return=S,v;jl(S,v)}return null}function O(S,v,j,A){var K=v!==null?v.key:null;if(typeof j=="string"&&j!==""||typeof j=="number")return K!==null?null:p(S,v,""+j,A);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Ye:return j.key===K?_(S,v,j,A):null;case Xe:return j.key===K?T(S,v,j,A):null;case fe:return K=j._init,O(S,v,K(j._payload),A)}if(Wt(j)||Z(j))return K!==null?null:$(S,v,j,A,null);jl(S,j)}return null}function U(S,v,j,A,K){if(typeof A=="string"&&A!==""||typeof A=="number")return S=S.get(j)||null,p(v,S,""+A,K);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case Ye:return S=S.get(A.key===null?j:A.key)||null,_(v,S,A,K);case Xe:return S=S.get(A.key===null?j:A.key)||null,T(v,S,A,K);case fe:var ne=A._init;return U(S,v,j,ne(A._payload),K)}if(Wt(A)||Z(A))return S=S.get(j)||null,$(v,S,A,K,null);jl(v,A)}return null}function X(S,v,j,A){for(var K=null,ne=null,re=v,le=v=0,ot=null;re!==null&&le<j.length;le++){re.index>le?(ot=re,re=null):ot=re.sibling;var Te=O(S,re,j[le],A);if(Te===null){re===null&&(re=ot);break}e&&re&&Te.alternate===null&&t(S,re),v=s(Te,v,le),ne===null?K=Te:ne.sibling=Te,ne=Te,re=ot}if(le===j.length)return n(S,re),He&&nr(S,le),K;if(re===null){for(;le<j.length;le++)re=R(S,j[le],A),re!==null&&(v=s(re,v,le),ne===null?K=re:ne.sibling=re,ne=re);return He&&nr(S,le),K}for(re=r(S,re);le<j.length;le++)ot=U(re,S,le,j[le],A),ot!==null&&(e&&ot.alternate!==null&&re.delete(ot.key===null?le:ot.key),v=s(ot,v,le),ne===null?K=ot:ne.sibling=ot,ne=ot);return e&&re.forEach(function(Xn){return t(S,Xn)}),He&&nr(S,le),K}function V(S,v,j,A){var K=Z(j);if(typeof K!="function")throw Error(a(150));if(j=K.call(j),j==null)throw Error(a(151));for(var ne=K=null,re=v,le=v=0,ot=null,Te=j.next();re!==null&&!Te.done;le++,Te=j.next()){re.index>le?(ot=re,re=null):ot=re.sibling;var Xn=O(S,re,Te.value,A);if(Xn===null){re===null&&(re=ot);break}e&&re&&Xn.alternate===null&&t(S,re),v=s(Xn,v,le),ne===null?K=Xn:ne.sibling=Xn,ne=Xn,re=ot}if(Te.done)return n(S,re),He&&nr(S,le),K;if(re===null){for(;!Te.done;le++,Te=j.next())Te=R(S,Te.value,A),Te!==null&&(v=s(Te,v,le),ne===null?K=Te:ne.sibling=Te,ne=Te);return He&&nr(S,le),K}for(re=r(S,re);!Te.done;le++,Te=j.next())Te=U(re,S,le,Te.value,A),Te!==null&&(e&&Te.alternate!==null&&re.delete(Te.key===null?le:Te.key),v=s(Te,v,le),ne===null?K=Te:ne.sibling=Te,ne=Te);return e&&re.forEach(function(am){return t(S,am)}),He&&nr(S,le),K}function Je(S,v,j,A){if(typeof j=="object"&&j!==null&&j.type===H&&j.key===null&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case Ye:e:{for(var K=j.key,ne=v;ne!==null;){if(ne.key===K){if(K=j.type,K===H){if(ne.tag===7){n(S,ne.sibling),v=o(ne,j.props.children),v.return=S,S=v;break e}}else if(ne.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===fe&&iu(K)===ne.type){n(S,ne.sibling),v=o(ne,j.props),v.ref=No(S,ne,j),v.return=S,S=v;break e}n(S,ne);break}else t(S,ne);ne=ne.sibling}j.type===H?(v=cr(j.props.children,S.mode,A,j.key),v.return=S,S=v):(A=ql(j.type,j.key,j.props,null,S.mode,A),A.ref=No(S,v,j),A.return=S,S=A)}return c(S);case Xe:e:{for(ne=j.key;v!==null;){if(v.key===ne)if(v.tag===4&&v.stateNode.containerInfo===j.containerInfo&&v.stateNode.implementation===j.implementation){n(S,v.sibling),v=o(v,j.children||[]),v.return=S,S=v;break e}else{n(S,v);break}else t(S,v);v=v.sibling}v=$i(j,S.mode,A),v.return=S,S=v}return c(S);case fe:return ne=j._init,Je(S,v,ne(j._payload),A)}if(Wt(j))return X(S,v,j,A);if(Z(j))return V(S,v,j,A);jl(S,j)}return typeof j=="string"&&j!==""||typeof j=="number"?(j=""+j,v!==null&&v.tag===6?(n(S,v.sibling),v=o(v,j),v.return=S,S=v):(n(S,v),v=Oi(j,S.mode,A),v.return=S,S=v),c(S)):n(S,v)}return Je}var Rr=au(!0),uu=au(!1),Nl=On(null),El=null,Br=null,Qs=null;function Xs(){Qs=Br=El=null}function Vs(e){var t=Nl.current;Ae(Nl),e._currentValue=t}function Ks(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ar(e,t){El=e,Qs=Br=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ct=!0),e.firstContext=null)}function Ft(e){var t=e._currentValue;if(Qs!==e)if(e={context:e,memoizedValue:t,next:null},Br===null){if(El===null)throw Error(a(308));Br=e,El.dependencies={lanes:0,firstContext:e}}else Br=Br.next=e;return t}var rr=null;function qs(e){rr===null?rr=[e]:rr.push(e)}function cu(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,qs(t)):(n.next=o.next,o.next=n),t.interleaved=n,gn(e,r)}function gn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Bn=!1;function Js(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function du(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function xn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function An(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ee&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,gn(e,n)}return o=r.interleaved,o===null?(t.next=t,qs(r)):(t.next=o.next,o.next=t),r.interleaved=t,gn(e,n)}function Ll(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ye(e,n)}}function fu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var c={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?o=s=c:s=s.next=c,n=n.next}while(n!==null);s===null?o=s=t:s=s.next=t}else o=s=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:s,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ml(e,t,n,r){var o=e.updateQueue;Bn=!1;var s=o.firstBaseUpdate,c=o.lastBaseUpdate,p=o.shared.pending;if(p!==null){o.shared.pending=null;var _=p,T=_.next;_.next=null,c===null?s=T:c.next=T,c=_;var $=e.alternate;$!==null&&($=$.updateQueue,p=$.lastBaseUpdate,p!==c&&(p===null?$.firstBaseUpdate=T:p.next=T,$.lastBaseUpdate=_))}if(s!==null){var R=o.baseState;c=0,$=T=_=null,p=s;do{var O=p.lane,U=p.eventTime;if((r&O)===O){$!==null&&($=$.next={eventTime:U,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var X=e,V=p;switch(O=t,U=n,V.tag){case 1:if(X=V.payload,typeof X=="function"){R=X.call(U,R,O);break e}R=X;break e;case 3:X.flags=X.flags&-65537|128;case 0:if(X=V.payload,O=typeof X=="function"?X.call(U,R,O):X,O==null)break e;R=W({},R,O);break e;case 2:Bn=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,O=o.effects,O===null?o.effects=[p]:O.push(p))}else U={eventTime:U,lane:O,tag:p.tag,payload:p.payload,callback:p.callback,next:null},$===null?(T=$=U,_=R):$=$.next=U,c|=O;if(p=p.next,p===null){if(p=o.shared.pending,p===null)break;O=p,p=O.next,O.next=null,o.lastBaseUpdate=O,o.shared.pending=null}}while(!0);if($===null&&(_=R),o.baseState=_,o.firstBaseUpdate=T,o.lastBaseUpdate=$,t=o.shared.interleaved,t!==null){o=t;do c|=o.lane,o=o.next;while(o!==t)}else s===null&&(o.shared.lanes=0);sr|=c,e.lanes=c,e.memoizedState=R}}function mu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(a(191,o));o.call(r)}}}var Eo={},ln=On(Eo),Lo=On(Eo),Mo=On(Eo);function or(e){if(e===Eo)throw Error(a(174));return e}function Gs(e,t){switch(Re(Mo,t),Re(Lo,e),Re(ln,Eo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:en(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=en(t,e)}Ae(ln),Re(ln,t)}function Fr(){Ae(ln),Ae(Lo),Ae(Mo)}function pu(e){or(Mo.current);var t=or(ln.current),n=en(t,e.type);t!==n&&(Re(Lo,e),Re(ln,n))}function Zs(e){Lo.current===e&&(Ae(ln),Ae(Lo))}var We=On(0);function Tl(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ei=[];function ti(){for(var e=0;e<ei.length;e++)ei[e]._workInProgressVersionPrimary=null;ei.length=0}var zl=oe.ReactCurrentDispatcher,ni=oe.ReactCurrentBatchConfig,lr=0,Qe=null,et=null,nt=null,Pl=!1,To=!1,zo=0,Mf=0;function _t(){throw Error(a(321))}function ri(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xt(e[n],t[n]))return!1;return!0}function oi(e,t,n,r,o,s){if(lr=s,Qe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zl.current=e===null||e.memoizedState===null?If:Df,e=n(r,o),To){s=0;do{if(To=!1,zo=0,25<=s)throw Error(a(301));s+=1,nt=et=null,t.updateQueue=null,zl.current=Of,e=n(r,o)}while(To)}if(zl.current=Ol,t=et!==null&&et.next!==null,lr=0,nt=et=Qe=null,Pl=!1,t)throw Error(a(300));return e}function li(){var e=zo!==0;return zo=0,e}function sn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nt===null?Qe.memoizedState=nt=e:nt=nt.next=e,nt}function Yt(){if(et===null){var e=Qe.alternate;e=e!==null?e.memoizedState:null}else e=et.next;var t=nt===null?Qe.memoizedState:nt.next;if(t!==null)nt=t,et=e;else{if(e===null)throw Error(a(310));et=e,e={memoizedState:et.memoizedState,baseState:et.baseState,baseQueue:et.baseQueue,queue:et.queue,next:null},nt===null?Qe.memoizedState=nt=e:nt=nt.next=e}return nt}function Po(e,t){return typeof t=="function"?t(e):t}function si(e){var t=Yt(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=et,o=r.baseQueue,s=n.pending;if(s!==null){if(o!==null){var c=o.next;o.next=s.next,s.next=c}r.baseQueue=o=s,n.pending=null}if(o!==null){s=o.next,r=r.baseState;var p=c=null,_=null,T=s;do{var $=T.lane;if((lr&$)===$)_!==null&&(_=_.next={lane:0,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null}),r=T.hasEagerState?T.eagerState:e(r,T.action);else{var R={lane:$,action:T.action,hasEagerState:T.hasEagerState,eagerState:T.eagerState,next:null};_===null?(p=_=R,c=r):_=_.next=R,Qe.lanes|=$,sr|=$}T=T.next}while(T!==null&&T!==s);_===null?c=r:_.next=p,Xt(r,t.memoizedState)||(Ct=!0),t.memoizedState=r,t.baseState=c,t.baseQueue=_,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do s=o.lane,Qe.lanes|=s,sr|=s,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ii(e){var t=Yt(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,s=t.memoizedState;if(o!==null){n.pending=null;var c=o=o.next;do s=e(s,c.action),c=c.next;while(c!==o);Xt(s,t.memoizedState)||(Ct=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,r]}function hu(){}function _u(e,t){var n=Qe,r=Yt(),o=t(),s=!Xt(r.memoizedState,o);if(s&&(r.memoizedState=o,Ct=!0),r=r.queue,ai(xu.bind(null,n,r,e),[e]),r.getSnapshot!==t||s||nt!==null&&nt.memoizedState.tag&1){if(n.flags|=2048,Io(9,gu.bind(null,n,r,o,t),void 0,null),rt===null)throw Error(a(349));(lr&30)!==0||yu(n,t,o)}return o}function yu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Qe.updateQueue,t===null?(t={lastEffect:null,stores:null},Qe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function gu(e,t,n,r){t.value=n,t.getSnapshot=r,vu(t)&&wu(e)}function xu(e,t,n){return n(function(){vu(t)&&wu(e)})}function vu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xt(e,n)}catch{return!0}}function wu(e){var t=gn(e,1);t!==null&&Gt(t,e,1,-1)}function ku(e){var t=sn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Po,lastRenderedState:e},t.queue=e,e=e.dispatch=Pf.bind(null,Qe,e),[t.memoizedState,e]}function Io(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Qe.updateQueue,t===null?(t={lastEffect:null,stores:null},Qe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function bu(){return Yt().memoizedState}function Il(e,t,n,r){var o=sn();Qe.flags|=e,o.memoizedState=Io(1|t,n,void 0,r===void 0?null:r)}function Dl(e,t,n,r){var o=Yt();r=r===void 0?null:r;var s=void 0;if(et!==null){var c=et.memoizedState;if(s=c.destroy,r!==null&&ri(r,c.deps)){o.memoizedState=Io(t,n,s,r);return}}Qe.flags|=e,o.memoizedState=Io(1|t,n,s,r)}function Su(e,t){return Il(8390656,8,e,t)}function ai(e,t){return Dl(2048,8,e,t)}function Cu(e,t){return Dl(4,2,e,t)}function ju(e,t){return Dl(4,4,e,t)}function Nu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Eu(e,t,n){return n=n!=null?n.concat([e]):null,Dl(4,4,Nu.bind(null,t,e),n)}function ui(){}function Lu(e,t){var n=Yt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ri(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Mu(e,t){var n=Yt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ri(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Tu(e,t,n){return(lr&21)===0?(e.baseState&&(e.baseState=!1,Ct=!0),e.memoizedState=n):(Xt(n,t)||(n=Sr(),Qe.lanes|=n,sr|=n,e.baseState=!0),t)}function Tf(e,t){var n=ce;ce=n!==0&&4>n?n:4,e(!0);var r=ni.transition;ni.transition={};try{e(!1),t()}finally{ce=n,ni.transition=r}}function zu(){return Yt().memoizedState}function zf(e,t,n){var r=Un(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Pu(e))Iu(t,n);else if(n=cu(e,t,n,r),n!==null){var o=vt();Gt(n,e,r,o),Du(n,t,r)}}function Pf(e,t,n){var r=Un(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Pu(e))Iu(t,o);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var c=t.lastRenderedState,p=s(c,n);if(o.hasEagerState=!0,o.eagerState=p,Xt(p,c)){var _=t.interleaved;_===null?(o.next=o,qs(t)):(o.next=_.next,_.next=o),t.interleaved=o;return}}catch{}finally{}n=cu(e,t,o,r),n!==null&&(o=vt(),Gt(n,e,r,o),Du(n,t,r))}}function Pu(e){var t=e.alternate;return e===Qe||t!==null&&t===Qe}function Iu(e,t){To=Pl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Du(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ye(e,n)}}var Ol={readContext:Ft,useCallback:_t,useContext:_t,useEffect:_t,useImperativeHandle:_t,useInsertionEffect:_t,useLayoutEffect:_t,useMemo:_t,useReducer:_t,useRef:_t,useState:_t,useDebugValue:_t,useDeferredValue:_t,useTransition:_t,useMutableSource:_t,useSyncExternalStore:_t,useId:_t,unstable_isNewReconciler:!1},If={readContext:Ft,useCallback:function(e,t){return sn().memoizedState=[e,t===void 0?null:t],e},useContext:Ft,useEffect:Su,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Il(4194308,4,Nu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Il(4194308,4,e,t)},useInsertionEffect:function(e,t){return Il(4,2,e,t)},useMemo:function(e,t){var n=sn();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=sn();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=zf.bind(null,Qe,e),[r.memoizedState,e]},useRef:function(e){var t=sn();return e={current:e},t.memoizedState=e},useState:ku,useDebugValue:ui,useDeferredValue:function(e){return sn().memoizedState=e},useTransition:function(){var e=ku(!1),t=e[0];return e=Tf.bind(null,e[1]),sn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Qe,o=sn();if(He){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),rt===null)throw Error(a(349));(lr&30)!==0||yu(r,t,n)}o.memoizedState=n;var s={value:n,getSnapshot:t};return o.queue=s,Su(xu.bind(null,r,s,e),[e]),r.flags|=2048,Io(9,gu.bind(null,r,s,n,t),void 0,null),n},useId:function(){var e=sn(),t=rt.identifierPrefix;if(He){var n=yn,r=_n;n=(r&~(1<<32-_e(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=zo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Mf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Df={readContext:Ft,useCallback:Lu,useContext:Ft,useEffect:ai,useImperativeHandle:Eu,useInsertionEffect:Cu,useLayoutEffect:ju,useMemo:Mu,useReducer:si,useRef:bu,useState:function(){return si(Po)},useDebugValue:ui,useDeferredValue:function(e){var t=Yt();return Tu(t,et.memoizedState,e)},useTransition:function(){var e=si(Po)[0],t=Yt().memoizedState;return[e,t]},useMutableSource:hu,useSyncExternalStore:_u,useId:zu,unstable_isNewReconciler:!1},Of={readContext:Ft,useCallback:Lu,useContext:Ft,useEffect:ai,useImperativeHandle:Eu,useInsertionEffect:Cu,useLayoutEffect:ju,useMemo:Mu,useReducer:ii,useRef:bu,useState:function(){return ii(Po)},useDebugValue:ui,useDeferredValue:function(e){var t=Yt();return et===null?t.memoizedState=e:Tu(t,et.memoizedState,e)},useTransition:function(){var e=ii(Po)[0],t=Yt().memoizedState;return[e,t]},useMutableSource:hu,useSyncExternalStore:_u,useId:zu,unstable_isNewReconciler:!1};function Kt(e,t){if(e&&e.defaultProps){t=W({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ci(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:W({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var $l={isMounted:function(e){return(e=e._reactInternals)?fn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=vt(),o=Un(e),s=xn(r,o);s.payload=t,n!=null&&(s.callback=n),t=An(e,s,o),t!==null&&(Gt(t,e,o,r),Ll(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=vt(),o=Un(e),s=xn(r,o);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=An(e,s,o),t!==null&&(Gt(t,e,o,r),Ll(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=vt(),r=Un(e),o=xn(n,r);o.tag=2,t!=null&&(o.callback=t),t=An(e,o,r),t!==null&&(Gt(t,e,r,n),Ll(t,e,r))}};function Ou(e,t,n,r,o,s,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,s,c):t.prototype&&t.prototype.isPureReactComponent?!vo(n,r)||!vo(o,s):!0}function $u(e,t,n){var r=!1,o=$n,s=t.contextType;return typeof s=="object"&&s!==null?s=Ft(s):(o=St(t)?er:ht.current,r=t.contextTypes,s=(r=r!=null)?Ir(e,o):$n),t=new t(n,s),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=$l,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=s),t}function Ru(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&$l.enqueueReplaceState(t,t.state,null)}function di(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Js(e);var s=t.contextType;typeof s=="object"&&s!==null?o.context=Ft(s):(s=St(t)?er:ht.current,o.context=Ir(e,s)),o.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(ci(e,t,s,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&$l.enqueueReplaceState(o,o.state,null),Ml(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Yr(e,t){try{var n="",r=t;do n+=we(r),r=r.return;while(r);var o=n}catch(s){o=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:t,stack:o,digest:null}}function fi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function mi(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var $f=typeof WeakMap=="function"?WeakMap:Map;function Bu(e,t,n){n=xn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ul||(Ul=!0,Ei=r),mi(e,t)},n}function Au(e,t,n){n=xn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){mi(e,t)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){mi(e,t),typeof r!="function"&&(Yn===null?Yn=new Set([this]):Yn.add(this));var c=t.stack;this.componentDidCatch(t.value,{componentStack:c!==null?c:""})}),n}function Fu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new $f;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Jf.bind(null,e,t,n),t.then(e,e))}function Yu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Hu(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=xn(-1,1),t.tag=2,An(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Rf=oe.ReactCurrentOwner,Ct=!1;function xt(e,t,n,r){t.child=e===null?uu(t,null,n,r):Rr(t,e.child,n,r)}function Uu(e,t,n,r,o){n=n.render;var s=t.ref;return Ar(t,o),r=oi(e,t,n,r,s,o),n=li(),e!==null&&!Ct?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(He&&n&&Fs(t),t.flags|=1,xt(e,t,r,o),t.child)}function Wu(e,t,n,r,o){if(e===null){var s=n.type;return typeof s=="function"&&!Di(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=s,Qu(e,t,s,r,o)):(e=ql(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,(e.lanes&o)===0){var c=s.memoizedProps;if(n=n.compare,n=n!==null?n:vo,n(c,r)&&e.ref===t.ref)return vn(e,t,o)}return t.flags|=1,e=Qn(s,r),e.ref=t.ref,e.return=t,t.child=e}function Qu(e,t,n,r,o){if(e!==null){var s=e.memoizedProps;if(vo(s,r)&&e.ref===t.ref)if(Ct=!1,t.pendingProps=r=s,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Ct=!0);else return t.lanes=e.lanes,vn(e,t,o)}return pi(e,t,n,r,o)}function Xu(e,t,n){var r=t.pendingProps,o=r.children,s=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Re(Ur,Ot),Ot|=n;else{if((n&1073741824)===0)return e=s!==null?s.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Re(Ur,Ot),Ot|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,Re(Ur,Ot),Ot|=r}else s!==null?(r=s.baseLanes|n,t.memoizedState=null):r=n,Re(Ur,Ot),Ot|=r;return xt(e,t,o,n),t.child}function Vu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function pi(e,t,n,r,o){var s=St(n)?er:ht.current;return s=Ir(t,s),Ar(t,o),n=oi(e,t,n,r,s,o),r=li(),e!==null&&!Ct?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(He&&r&&Fs(t),t.flags|=1,xt(e,t,n,o),t.child)}function Ku(e,t,n,r,o){if(St(n)){var s=!0;wl(t)}else s=!1;if(Ar(t,o),t.stateNode===null)Bl(e,t),$u(t,n,r),di(t,n,r,o),r=!0;else if(e===null){var c=t.stateNode,p=t.memoizedProps;c.props=p;var _=c.context,T=n.contextType;typeof T=="object"&&T!==null?T=Ft(T):(T=St(n)?er:ht.current,T=Ir(t,T));var $=n.getDerivedStateFromProps,R=typeof $=="function"||typeof c.getSnapshotBeforeUpdate=="function";R||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==r||_!==T)&&Ru(t,c,r,T),Bn=!1;var O=t.memoizedState;c.state=O,Ml(t,r,c,o),_=t.memoizedState,p!==r||O!==_||bt.current||Bn?(typeof $=="function"&&(ci(t,n,$,r),_=t.memoizedState),(p=Bn||Ou(t,n,p,r,O,_,T))?(R||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(t.flags|=4194308)):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=_),c.props=r,c.state=_,c.context=T,r=p):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{c=t.stateNode,du(e,t),p=t.memoizedProps,T=t.type===t.elementType?p:Kt(t.type,p),c.props=T,R=t.pendingProps,O=c.context,_=n.contextType,typeof _=="object"&&_!==null?_=Ft(_):(_=St(n)?er:ht.current,_=Ir(t,_));var U=n.getDerivedStateFromProps;($=typeof U=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==R||O!==_)&&Ru(t,c,r,_),Bn=!1,O=t.memoizedState,c.state=O,Ml(t,r,c,o);var X=t.memoizedState;p!==R||O!==X||bt.current||Bn?(typeof U=="function"&&(ci(t,n,U,r),X=t.memoizedState),(T=Bn||Ou(t,n,T,r,O,X,_)||!1)?($||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,X,_),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,X,_)),typeof c.componentDidUpdate=="function"&&(t.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&O===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&O===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=X),c.props=r,c.state=X,c.context=_,r=T):(typeof c.componentDidUpdate!="function"||p===e.memoizedProps&&O===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&O===e.memoizedState||(t.flags|=1024),r=!1)}return hi(e,t,n,r,s,o)}function hi(e,t,n,r,o,s){Vu(e,t);var c=(t.flags&128)!==0;if(!r&&!c)return o&&eu(t,n,!1),vn(e,t,s);r=t.stateNode,Rf.current=t;var p=c&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&c?(t.child=Rr(t,e.child,null,s),t.child=Rr(t,null,p,s)):xt(e,t,p,s),t.memoizedState=r.state,o&&eu(t,n,!0),t.child}function qu(e){var t=e.stateNode;t.pendingContext?Ga(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ga(e,t.context,!1),Gs(e,t.containerInfo)}function Ju(e,t,n,r,o){return $r(),Ws(o),t.flags|=256,xt(e,t,n,r),t.child}var _i={dehydrated:null,treeContext:null,retryLane:0};function yi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Gu(e,t,n){var r=t.pendingProps,o=We.current,s=!1,c=(t.flags&128)!==0,p;if((p=c)||(p=e!==null&&e.memoizedState===null?!1:(o&2)!==0),p?(s=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Re(We,o&1),e===null)return Us(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(c=r.children,e=r.fallback,s?(r=t.mode,s=t.child,c={mode:"hidden",children:c},(r&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=c):s=Jl(c,r,0,null),e=cr(e,r,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=yi(n),t.memoizedState=_i,e):gi(t,c));if(o=e.memoizedState,o!==null&&(p=o.dehydrated,p!==null))return Bf(e,t,c,r,p,o,n);if(s){s=r.fallback,c=t.mode,o=e.child,p=o.sibling;var _={mode:"hidden",children:r.children};return(c&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=_,t.deletions=null):(r=Qn(o,_),r.subtreeFlags=o.subtreeFlags&14680064),p!==null?s=Qn(p,s):(s=cr(s,c,n,null),s.flags|=2),s.return=t,r.return=t,r.sibling=s,t.child=r,r=s,s=t.child,c=e.child.memoizedState,c=c===null?yi(n):{baseLanes:c.baseLanes|n,cachePool:null,transitions:c.transitions},s.memoizedState=c,s.childLanes=e.childLanes&~n,t.memoizedState=_i,r}return s=e.child,e=s.sibling,r=Qn(s,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function gi(e,t){return t=Jl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Rl(e,t,n,r){return r!==null&&Ws(r),Rr(t,e.child,null,n),e=gi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Bf(e,t,n,r,o,s,c){if(n)return t.flags&256?(t.flags&=-257,r=fi(Error(a(422))),Rl(e,t,c,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(s=r.fallback,o=t.mode,r=Jl({mode:"visible",children:r.children},o,0,null),s=cr(s,o,c,null),s.flags|=2,r.return=t,s.return=t,r.sibling=s,t.child=r,(t.mode&1)!==0&&Rr(t,e.child,null,c),t.child.memoizedState=yi(c),t.memoizedState=_i,s);if((t.mode&1)===0)return Rl(e,t,c,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var p=r.dgst;return r=p,s=Error(a(419)),r=fi(s,r,void 0),Rl(e,t,c,r)}if(p=(c&e.childLanes)!==0,Ct||p){if(r=rt,r!==null){switch(c&-c){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|c))!==0?0:o,o!==0&&o!==s.retryLane&&(s.retryLane=o,gn(e,o),Gt(r,e,o,-1))}return Ii(),r=fi(Error(a(421))),Rl(e,t,c,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Gf.bind(null,e),o._reactRetry=t,null):(e=s.treeContext,Dt=Dn(o.nextSibling),It=t,He=!0,Vt=null,e!==null&&(Bt[At++]=_n,Bt[At++]=yn,Bt[At++]=tr,_n=e.id,yn=e.overflow,tr=t),t=gi(t,r.children),t.flags|=4096,t)}function Zu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ks(e.return,t,n)}function xi(e,t,n,r,o){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=o)}function ec(e,t,n){var r=t.pendingProps,o=r.revealOrder,s=r.tail;if(xt(e,t,r.children,n),r=We.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Zu(e,n,t);else if(e.tag===19)Zu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Re(We,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Tl(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),xi(t,!1,o,n,s);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Tl(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}xi(t,!0,n,null,s);break;case"together":xi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Bl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function vn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=Qn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Qn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Af(e,t,n){switch(t.tag){case 3:qu(t),$r();break;case 5:pu(t);break;case 1:St(t.type)&&wl(t);break;case 4:Gs(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Re(Nl,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Re(We,We.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Gu(e,t,n):(Re(We,We.current&1),e=vn(e,t,n),e!==null?e.sibling:null);Re(We,We.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return ec(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Re(We,We.current),r)break;return null;case 22:case 23:return t.lanes=0,Xu(e,t,n)}return vn(e,t,n)}var tc,vi,nc,rc;tc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},vi=function(){},nc=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,or(ln.current);var s=null;switch(n){case"input":o=mr(e,o),r=mr(e,r),s=[];break;case"select":o=W({},o,{value:void 0}),r=W({},r,{value:void 0}),s=[];break;case"textarea":o=pr(e,o),r=pr(e,r),s=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=gl)}yr(n,r);var c;n=null;for(T in o)if(!r.hasOwnProperty(T)&&o.hasOwnProperty(T)&&o[T]!=null)if(T==="style"){var p=o[T];for(c in p)p.hasOwnProperty(c)&&(n||(n={}),n[c]="")}else T!=="dangerouslySetInnerHTML"&&T!=="children"&&T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&T!=="autoFocus"&&(f.hasOwnProperty(T)?s||(s=[]):(s=s||[]).push(T,null));for(T in r){var _=r[T];if(p=o!=null?o[T]:void 0,r.hasOwnProperty(T)&&_!==p&&(_!=null||p!=null))if(T==="style")if(p){for(c in p)!p.hasOwnProperty(c)||_&&_.hasOwnProperty(c)||(n||(n={}),n[c]="");for(c in _)_.hasOwnProperty(c)&&p[c]!==_[c]&&(n||(n={}),n[c]=_[c])}else n||(s||(s=[]),s.push(T,n)),n=_;else T==="dangerouslySetInnerHTML"?(_=_?_.__html:void 0,p=p?p.__html:void 0,_!=null&&p!==_&&(s=s||[]).push(T,_)):T==="children"?typeof _!="string"&&typeof _!="number"||(s=s||[]).push(T,""+_):T!=="suppressContentEditableWarning"&&T!=="suppressHydrationWarning"&&(f.hasOwnProperty(T)?(_!=null&&T==="onScroll"&&Be("scroll",e),s||p===_||(s=[])):(s=s||[]).push(T,_))}n&&(s=s||[]).push("style",n);var T=s;(t.updateQueue=T)&&(t.flags|=4)}},rc=function(e,t,n,r){n!==r&&(t.flags|=4)};function Do(e,t){if(!He)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function yt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Ff(e,t,n){var r=t.pendingProps;switch(Ys(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yt(t),null;case 1:return St(t.type)&&vl(),yt(t),null;case 3:return r=t.stateNode,Fr(),Ae(bt),Ae(ht),ti(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Cl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Vt!==null&&(Ti(Vt),Vt=null))),vi(e,t),yt(t),null;case 5:Zs(t);var o=or(Mo.current);if(n=t.type,e!==null&&t.stateNode!=null)nc(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(a(166));return yt(t),null}if(e=or(ln.current),Cl(t)){r=t.stateNode,n=t.type;var s=t.memoizedProps;switch(r[on]=t,r[Co]=s,e=(t.mode&1)!==0,n){case"dialog":Be("cancel",r),Be("close",r);break;case"iframe":case"object":case"embed":Be("load",r);break;case"video":case"audio":for(o=0;o<ko.length;o++)Be(ko[o],r);break;case"source":Be("error",r);break;case"img":case"image":case"link":Be("error",r),Be("load",r);break;case"details":Be("toggle",r);break;case"input":Xo(r,s),Be("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},Be("invalid",r);break;case"textarea":Jr(r,s),Be("invalid",r)}yr(n,s),o=null;for(var c in s)if(s.hasOwnProperty(c)){var p=s[c];c==="children"?typeof p=="string"?r.textContent!==p&&(s.suppressHydrationWarning!==!0&&yl(r.textContent,p,e),o=["children",p]):typeof p=="number"&&r.textContent!==""+p&&(s.suppressHydrationWarning!==!0&&yl(r.textContent,p,e),o=["children",""+p]):f.hasOwnProperty(c)&&p!=null&&c==="onScroll"&&Be("scroll",r)}switch(n){case"input":un(r),Vo(r,s,!0);break;case"textarea":un(r),De(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=gl)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{c=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Zr(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=c.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=c.createElement(n,{is:r.is}):(e=c.createElement(n),n==="select"&&(c=e,r.multiple?c.multiple=!0:r.size&&(c.size=r.size))):e=c.createElementNS(e,n),e[on]=t,e[Co]=r,tc(e,t,!1,!1),t.stateNode=e;e:{switch(c=gr(n,r),n){case"dialog":Be("cancel",e),Be("close",e),o=r;break;case"iframe":case"object":case"embed":Be("load",e),o=r;break;case"video":case"audio":for(o=0;o<ko.length;o++)Be(ko[o],e);o=r;break;case"source":Be("error",e),o=r;break;case"img":case"image":case"link":Be("error",e),Be("load",e),o=r;break;case"details":Be("toggle",e),o=r;break;case"input":Xo(e,r),o=mr(e,r),Be("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=W({},r,{value:void 0}),Be("invalid",e);break;case"textarea":Jr(e,r),o=pr(e,r),Be("invalid",e);break;default:o=r}yr(n,o),p=o;for(s in p)if(p.hasOwnProperty(s)){var _=p[s];s==="style"?eo(e,_):s==="dangerouslySetInnerHTML"?(_=_?_.__html:void 0,_!=null&&cn(e,_)):s==="children"?typeof _=="string"?(n!=="textarea"||_!=="")&&bn(e,_):typeof _=="number"&&bn(e,""+_):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(f.hasOwnProperty(s)?_!=null&&s==="onScroll"&&Be("scroll",e):_!=null&&xe(e,s,_,c))}switch(n){case"input":un(e),Vo(e,r,!1);break;case"textarea":un(e),De(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ze(r.value));break;case"select":e.multiple=!!r.multiple,s=r.value,s!=null?Pe(e,!!r.multiple,s,!1):r.defaultValue!=null&&Pe(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=gl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return yt(t),null;case 6:if(e&&t.stateNode!=null)rc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(a(166));if(n=or(Mo.current),or(ln.current),Cl(t)){if(r=t.stateNode,n=t.memoizedProps,r[on]=t,(s=r.nodeValue!==n)&&(e=It,e!==null))switch(e.tag){case 3:yl(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&yl(r.nodeValue,n,(e.mode&1)!==0)}s&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[on]=t,t.stateNode=r}return yt(t),null;case 13:if(Ae(We),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(He&&Dt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)su(),$r(),t.flags|=98560,s=!1;else if(s=Cl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!s)throw Error(a(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(a(317));s[on]=t}else $r(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;yt(t),s=!1}else Vt!==null&&(Ti(Vt),Vt=null),s=!0;if(!s)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(We.current&1)!==0?tt===0&&(tt=3):Ii())),t.updateQueue!==null&&(t.flags|=4),yt(t),null);case 4:return Fr(),vi(e,t),e===null&&bo(t.stateNode.containerInfo),yt(t),null;case 10:return Vs(t.type._context),yt(t),null;case 17:return St(t.type)&&vl(),yt(t),null;case 19:if(Ae(We),s=t.memoizedState,s===null)return yt(t),null;if(r=(t.flags&128)!==0,c=s.rendering,c===null)if(r)Do(s,!1);else{if(tt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(c=Tl(e),c!==null){for(t.flags|=128,Do(s,!1),r=c.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)s=n,e=r,s.flags&=14680066,c=s.alternate,c===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=c.childLanes,s.lanes=c.lanes,s.child=c.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=c.memoizedProps,s.memoizedState=c.memoizedState,s.updateQueue=c.updateQueue,s.type=c.type,e=c.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Re(We,We.current&1|2),t.child}e=e.sibling}s.tail!==null&&$e()>Wr&&(t.flags|=128,r=!0,Do(s,!1),t.lanes=4194304)}else{if(!r)if(e=Tl(c),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Do(s,!0),s.tail===null&&s.tailMode==="hidden"&&!c.alternate&&!He)return yt(t),null}else 2*$e()-s.renderingStartTime>Wr&&n!==1073741824&&(t.flags|=128,r=!0,Do(s,!1),t.lanes=4194304);s.isBackwards?(c.sibling=t.child,t.child=c):(n=s.last,n!==null?n.sibling=c:t.child=c,s.last=c)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=$e(),t.sibling=null,n=We.current,Re(We,r?n&1|2:n&1),t):(yt(t),null);case 22:case 23:return Pi(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Ot&1073741824)!==0&&(yt(t),t.subtreeFlags&6&&(t.flags|=8192)):yt(t),null;case 24:return null;case 25:return null}throw Error(a(156,t.tag))}function Yf(e,t){switch(Ys(t),t.tag){case 1:return St(t.type)&&vl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Fr(),Ae(bt),Ae(ht),ti(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Zs(t),null;case 13:if(Ae(We),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));$r()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ae(We),null;case 4:return Fr(),null;case 10:return Vs(t.type._context),null;case 22:case 23:return Pi(),null;case 24:return null;default:return null}}var Al=!1,gt=!1,Hf=typeof WeakSet=="function"?WeakSet:Set,Q=null;function Hr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ke(e,t,r)}else n.current=null}function wi(e,t,n){try{n()}catch(r){Ke(e,t,r)}}var oc=!1;function Uf(e,t){if(Ps=sl,e=Oa(),Cs(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var c=0,p=-1,_=-1,T=0,$=0,R=e,O=null;t:for(;;){for(var U;R!==n||o!==0&&R.nodeType!==3||(p=c+o),R!==s||r!==0&&R.nodeType!==3||(_=c+r),R.nodeType===3&&(c+=R.nodeValue.length),(U=R.firstChild)!==null;)O=R,R=U;for(;;){if(R===e)break t;if(O===n&&++T===o&&(p=c),O===s&&++$===r&&(_=c),(U=R.nextSibling)!==null)break;R=O,O=R.parentNode}R=U}n=p===-1||_===-1?null:{start:p,end:_}}else n=null}n=n||{start:0,end:0}}else n=null;for(Is={focusedElem:e,selectionRange:n},sl=!1,Q=t;Q!==null;)if(t=Q,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Q=e;else for(;Q!==null;){t=Q;try{var X=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(X!==null){var V=X.memoizedProps,Je=X.memoizedState,S=t.stateNode,v=S.getSnapshotBeforeUpdate(t.elementType===t.type?V:Kt(t.type,V),Je);S.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var j=t.stateNode.containerInfo;j.nodeType===1?j.textContent="":j.nodeType===9&&j.documentElement&&j.removeChild(j.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(a(163))}}catch(A){Ke(t,t.return,A)}if(e=t.sibling,e!==null){e.return=t.return,Q=e;break}Q=t.return}return X=oc,oc=!1,X}function Oo(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var s=o.destroy;o.destroy=void 0,s!==void 0&&wi(t,n,s)}o=o.next}while(o!==r)}}function Fl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ki(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function lc(e){var t=e.alternate;t!==null&&(e.alternate=null,lc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[on],delete t[Co],delete t[Rs],delete t[jf],delete t[Nf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function sc(e){return e.tag===5||e.tag===3||e.tag===4}function ic(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||sc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=gl));else if(r!==4&&(e=e.child,e!==null))for(bi(e,t,n),e=e.sibling;e!==null;)bi(e,t,n),e=e.sibling}function Si(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Si(e,t,n),e=e.sibling;e!==null;)Si(e,t,n),e=e.sibling}var at=null,qt=!1;function Fn(e,t,n){for(n=n.child;n!==null;)ac(e,t,n),n=n.sibling}function ac(e,t,n){if(G&&typeof G.onCommitFiberUnmount=="function")try{G.onCommitFiberUnmount(ee,n)}catch{}switch(n.tag){case 5:gt||Hr(n,t);case 6:var r=at,o=qt;at=null,Fn(e,t,n),at=r,qt=o,at!==null&&(qt?(e=at,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):at.removeChild(n.stateNode));break;case 18:at!==null&&(qt?(e=at,n=n.stateNode,e.nodeType===8?$s(e.parentNode,n):e.nodeType===1&&$s(e,n),po(e)):$s(at,n.stateNode));break;case 4:r=at,o=qt,at=n.stateNode.containerInfo,qt=!0,Fn(e,t,n),at=r,qt=o;break;case 0:case 11:case 14:case 15:if(!gt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var s=o,c=s.destroy;s=s.tag,c!==void 0&&((s&2)!==0||(s&4)!==0)&&wi(n,t,c),o=o.next}while(o!==r)}Fn(e,t,n);break;case 1:if(!gt&&(Hr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(p){Ke(n,t,p)}Fn(e,t,n);break;case 21:Fn(e,t,n);break;case 22:n.mode&1?(gt=(r=gt)||n.memoizedState!==null,Fn(e,t,n),gt=r):Fn(e,t,n);break;default:Fn(e,t,n)}}function uc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Hf),t.forEach(function(r){var o=Zf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Jt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var s=e,c=t,p=c;e:for(;p!==null;){switch(p.tag){case 5:at=p.stateNode,qt=!1;break e;case 3:at=p.stateNode.containerInfo,qt=!0;break e;case 4:at=p.stateNode.containerInfo,qt=!0;break e}p=p.return}if(at===null)throw Error(a(160));ac(s,c,o),at=null,qt=!1;var _=o.alternate;_!==null&&(_.return=null),o.return=null}catch(T){Ke(o,t,T)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)cc(t,e),t=t.sibling}function cc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Jt(t,e),an(e),r&4){try{Oo(3,e,e.return),Fl(3,e)}catch(V){Ke(e,e.return,V)}try{Oo(5,e,e.return)}catch(V){Ke(e,e.return,V)}}break;case 1:Jt(t,e),an(e),r&512&&n!==null&&Hr(n,n.return);break;case 5:if(Jt(t,e),an(e),r&512&&n!==null&&Hr(n,n.return),e.flags&32){var o=e.stateNode;try{bn(o,"")}catch(V){Ke(e,e.return,V)}}if(r&4&&(o=e.stateNode,o!=null)){var s=e.memoizedProps,c=n!==null?n.memoizedProps:s,p=e.type,_=e.updateQueue;if(e.updateQueue=null,_!==null)try{p==="input"&&s.type==="radio"&&s.name!=null&&qr(o,s),gr(p,c);var T=gr(p,s);for(c=0;c<_.length;c+=2){var $=_[c],R=_[c+1];$==="style"?eo(o,R):$==="dangerouslySetInnerHTML"?cn(o,R):$==="children"?bn(o,R):xe(o,$,R,T)}switch(p){case"input":Zt(o,s);break;case"textarea":Gr(o,s);break;case"select":var O=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!s.multiple;var U=s.value;U!=null?Pe(o,!!s.multiple,U,!1):O!==!!s.multiple&&(s.defaultValue!=null?Pe(o,!!s.multiple,s.defaultValue,!0):Pe(o,!!s.multiple,s.multiple?[]:"",!1))}o[Co]=s}catch(V){Ke(e,e.return,V)}}break;case 6:if(Jt(t,e),an(e),r&4){if(e.stateNode===null)throw Error(a(162));o=e.stateNode,s=e.memoizedProps;try{o.nodeValue=s}catch(V){Ke(e,e.return,V)}}break;case 3:if(Jt(t,e),an(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{po(t.containerInfo)}catch(V){Ke(e,e.return,V)}break;case 4:Jt(t,e),an(e);break;case 13:Jt(t,e),an(e),o=e.child,o.flags&8192&&(s=o.memoizedState!==null,o.stateNode.isHidden=s,!s||o.alternate!==null&&o.alternate.memoizedState!==null||(Ni=$e())),r&4&&uc(e);break;case 22:if($=n!==null&&n.memoizedState!==null,e.mode&1?(gt=(T=gt)||$,Jt(t,e),gt=T):Jt(t,e),an(e),r&8192){if(T=e.memoizedState!==null,(e.stateNode.isHidden=T)&&!$&&(e.mode&1)!==0)for(Q=e,$=e.child;$!==null;){for(R=Q=$;Q!==null;){switch(O=Q,U=O.child,O.tag){case 0:case 11:case 14:case 15:Oo(4,O,O.return);break;case 1:Hr(O,O.return);var X=O.stateNode;if(typeof X.componentWillUnmount=="function"){r=O,n=O.return;try{t=r,X.props=t.memoizedProps,X.state=t.memoizedState,X.componentWillUnmount()}catch(V){Ke(r,n,V)}}break;case 5:Hr(O,O.return);break;case 22:if(O.memoizedState!==null){mc(R);continue}}U!==null?(U.return=O,Q=U):mc(R)}$=$.sibling}e:for($=null,R=e;;){if(R.tag===5){if($===null){$=R;try{o=R.stateNode,T?(s=o.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(p=R.stateNode,_=R.memoizedProps.style,c=_!=null&&_.hasOwnProperty("display")?_.display:null,p.style.display=hr("display",c))}catch(V){Ke(e,e.return,V)}}}else if(R.tag===6){if($===null)try{R.stateNode.nodeValue=T?"":R.memoizedProps}catch(V){Ke(e,e.return,V)}}else if((R.tag!==22&&R.tag!==23||R.memoizedState===null||R===e)&&R.child!==null){R.child.return=R,R=R.child;continue}if(R===e)break e;for(;R.sibling===null;){if(R.return===null||R.return===e)break e;$===R&&($=null),R=R.return}$===R&&($=null),R.sibling.return=R.return,R=R.sibling}}break;case 19:Jt(t,e),an(e),r&4&&uc(e);break;case 21:break;default:Jt(t,e),an(e)}}function an(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(sc(n)){var r=n;break e}n=n.return}throw Error(a(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(bn(o,""),r.flags&=-33);var s=ic(e);Si(e,s,o);break;case 3:case 4:var c=r.stateNode.containerInfo,p=ic(e);bi(e,p,c);break;default:throw Error(a(161))}}catch(_){Ke(e,e.return,_)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wf(e,t,n){Q=e,dc(e)}function dc(e,t,n){for(var r=(e.mode&1)!==0;Q!==null;){var o=Q,s=o.child;if(o.tag===22&&r){var c=o.memoizedState!==null||Al;if(!c){var p=o.alternate,_=p!==null&&p.memoizedState!==null||gt;p=Al;var T=gt;if(Al=c,(gt=_)&&!T)for(Q=o;Q!==null;)c=Q,_=c.child,c.tag===22&&c.memoizedState!==null?pc(o):_!==null?(_.return=c,Q=_):pc(o);for(;s!==null;)Q=s,dc(s),s=s.sibling;Q=o,Al=p,gt=T}fc(e)}else(o.subtreeFlags&8772)!==0&&s!==null?(s.return=o,Q=s):fc(e)}}function fc(e){for(;Q!==null;){var t=Q;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:gt||Fl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!gt)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Kt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=t.updateQueue;s!==null&&mu(t,s,r);break;case 3:var c=t.updateQueue;if(c!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}mu(t,c,n)}break;case 5:var p=t.stateNode;if(n===null&&t.flags&4){n=p;var _=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":_.autoFocus&&n.focus();break;case"img":_.src&&(n.src=_.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var T=t.alternate;if(T!==null){var $=T.memoizedState;if($!==null){var R=$.dehydrated;R!==null&&po(R)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(a(163))}gt||t.flags&512&&ki(t)}catch(O){Ke(t,t.return,O)}}if(t===e){Q=null;break}if(n=t.sibling,n!==null){n.return=t.return,Q=n;break}Q=t.return}}function mc(e){for(;Q!==null;){var t=Q;if(t===e){Q=null;break}var n=t.sibling;if(n!==null){n.return=t.return,Q=n;break}Q=t.return}}function pc(e){for(;Q!==null;){var t=Q;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Fl(4,t)}catch(_){Ke(t,n,_)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(_){Ke(t,o,_)}}var s=t.return;try{ki(t)}catch(_){Ke(t,s,_)}break;case 5:var c=t.return;try{ki(t)}catch(_){Ke(t,c,_)}}}catch(_){Ke(t,t.return,_)}if(t===e){Q=null;break}var p=t.sibling;if(p!==null){p.return=t.return,Q=p;break}Q=t.return}}var Qf=Math.ceil,Yl=oe.ReactCurrentDispatcher,Ci=oe.ReactCurrentOwner,Ht=oe.ReactCurrentBatchConfig,Ee=0,rt=null,Ze=null,ut=0,Ot=0,Ur=On(0),tt=0,$o=null,sr=0,Hl=0,ji=0,Ro=null,jt=null,Ni=0,Wr=1/0,wn=null,Ul=!1,Ei=null,Yn=null,Wl=!1,Hn=null,Ql=0,Bo=0,Li=null,Xl=-1,Vl=0;function vt(){return(Ee&6)!==0?$e():Xl!==-1?Xl:Xl=$e()}function Un(e){return(e.mode&1)===0?1:(Ee&2)!==0&&ut!==0?ut&-ut:Lf.transition!==null?(Vl===0&&(Vl=Sr()),Vl):(e=ce,e!==0||(e=window.event,e=e===void 0?16:_a(e.type)),e)}function Gt(e,t,n,r){if(50<Bo)throw Bo=0,Li=null,Error(a(185));kt(e,n,r),((Ee&2)===0||e!==rt)&&(e===rt&&((Ee&2)===0&&(Hl|=n),tt===4&&Wn(e,ut)),Nt(e,r),n===1&&Ee===0&&(t.mode&1)===0&&(Wr=$e()+500,kl&&Rn()))}function Nt(e,t){var n=e.callbackNode;Rt(e,t);var r=Me(e,e===rt?ut:0);if(r===0)n!==null&&tl(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&tl(n),t===1)e.tag===0?Ef(_c.bind(null,e)):tu(_c.bind(null,e)),Sf(function(){(Ee&6)===0&&Rn()}),n=null;else{switch(Ve(r)){case 1:n=br;break;case 4:n=lo;break;case 16:n=w;break;case 536870912:n=J;break;default:n=w}n=Sc(n,hc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function hc(e,t){if(Xl=-1,Vl=0,(Ee&6)!==0)throw Error(a(327));var n=e.callbackNode;if(Qr()&&e.callbackNode!==n)return null;var r=Me(e,e===rt?ut:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Kl(e,r);else{t=r;var o=Ee;Ee|=2;var s=gc();(rt!==e||ut!==t)&&(wn=null,Wr=$e()+500,ar(e,t));do try{Kf();break}catch(p){yc(e,p)}while(!0);Xs(),Yl.current=s,Ee=o,Ze!==null?t=0:(rt=null,ut=0,t=tt)}if(t!==0){if(t===2&&(o=pt(e),o!==0&&(r=o,t=Mi(e,o))),t===1)throw n=$o,ar(e,0),Wn(e,r),Nt(e,$e()),n;if(t===6)Wn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Xf(o)&&(t=Kl(e,r),t===2&&(s=pt(e),s!==0&&(r=s,t=Mi(e,s))),t===1))throw n=$o,ar(e,0),Wn(e,r),Nt(e,$e()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(a(345));case 2:ur(e,jt,wn);break;case 3:if(Wn(e,r),(r&130023424)===r&&(t=Ni+500-$e(),10<t)){if(Me(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){vt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Os(ur.bind(null,e,jt,wn),t);break}ur(e,jt,wn);break;case 4:if(Wn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var c=31-_e(r);s=1<<c,c=t[c],c>o&&(o=c),r&=~s}if(r=o,r=$e()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Qf(r/1960))-r,10<r){e.timeoutHandle=Os(ur.bind(null,e,jt,wn),r);break}ur(e,jt,wn);break;case 5:ur(e,jt,wn);break;default:throw Error(a(329))}}}return Nt(e,$e()),e.callbackNode===n?hc.bind(null,e):null}function Mi(e,t){var n=Ro;return e.current.memoizedState.isDehydrated&&(ar(e,t).flags|=256),e=Kl(e,t),e!==2&&(t=jt,jt=n,t!==null&&Ti(t)),e}function Ti(e){jt===null?jt=e:jt.push.apply(jt,e)}function Xf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],s=o.getSnapshot;o=o.value;try{if(!Xt(s(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Wn(e,t){for(t&=~ji,t&=~Hl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-_e(t),r=1<<n;e[n]=-1,t&=~r}}function _c(e){if((Ee&6)!==0)throw Error(a(327));Qr();var t=Me(e,0);if((t&1)===0)return Nt(e,$e()),null;var n=Kl(e,t);if(e.tag!==0&&n===2){var r=pt(e);r!==0&&(t=r,n=Mi(e,r))}if(n===1)throw n=$o,ar(e,0),Wn(e,t),Nt(e,$e()),n;if(n===6)throw Error(a(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,ur(e,jt,wn),Nt(e,$e()),null}function zi(e,t){var n=Ee;Ee|=1;try{return e(t)}finally{Ee=n,Ee===0&&(Wr=$e()+500,kl&&Rn())}}function ir(e){Hn!==null&&Hn.tag===0&&(Ee&6)===0&&Qr();var t=Ee;Ee|=1;var n=Ht.transition,r=ce;try{if(Ht.transition=null,ce=1,e)return e()}finally{ce=r,Ht.transition=n,Ee=t,(Ee&6)===0&&Rn()}}function Pi(){Ot=Ur.current,Ae(Ur)}function ar(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,bf(n)),Ze!==null)for(n=Ze.return;n!==null;){var r=n;switch(Ys(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&vl();break;case 3:Fr(),Ae(bt),Ae(ht),ti();break;case 5:Zs(r);break;case 4:Fr();break;case 13:Ae(We);break;case 19:Ae(We);break;case 10:Vs(r.type._context);break;case 22:case 23:Pi()}n=n.return}if(rt=e,Ze=e=Qn(e.current,null),ut=Ot=t,tt=0,$o=null,ji=Hl=sr=0,jt=Ro=null,rr!==null){for(t=0;t<rr.length;t++)if(n=rr[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,s=n.pending;if(s!==null){var c=s.next;s.next=o,r.next=c}n.pending=r}rr=null}return e}function yc(e,t){do{var n=Ze;try{if(Xs(),zl.current=Ol,Pl){for(var r=Qe.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Pl=!1}if(lr=0,nt=et=Qe=null,To=!1,zo=0,Ci.current=null,n===null||n.return===null){tt=1,$o=t,Ze=null;break}e:{var s=e,c=n.return,p=n,_=t;if(t=ut,p.flags|=32768,_!==null&&typeof _=="object"&&typeof _.then=="function"){var T=_,$=p,R=$.tag;if(($.mode&1)===0&&(R===0||R===11||R===15)){var O=$.alternate;O?($.updateQueue=O.updateQueue,$.memoizedState=O.memoizedState,$.lanes=O.lanes):($.updateQueue=null,$.memoizedState=null)}var U=Yu(c);if(U!==null){U.flags&=-257,Hu(U,c,p,s,t),U.mode&1&&Fu(s,T,t),t=U,_=T;var X=t.updateQueue;if(X===null){var V=new Set;V.add(_),t.updateQueue=V}else X.add(_);break e}else{if((t&1)===0){Fu(s,T,t),Ii();break e}_=Error(a(426))}}else if(He&&p.mode&1){var Je=Yu(c);if(Je!==null){(Je.flags&65536)===0&&(Je.flags|=256),Hu(Je,c,p,s,t),Ws(Yr(_,p));break e}}s=_=Yr(_,p),tt!==4&&(tt=2),Ro===null?Ro=[s]:Ro.push(s),s=c;do{switch(s.tag){case 3:s.flags|=65536,t&=-t,s.lanes|=t;var S=Bu(s,_,t);fu(s,S);break e;case 1:p=_;var v=s.type,j=s.stateNode;if((s.flags&128)===0&&(typeof v.getDerivedStateFromError=="function"||j!==null&&typeof j.componentDidCatch=="function"&&(Yn===null||!Yn.has(j)))){s.flags|=65536,t&=-t,s.lanes|=t;var A=Au(s,p,t);fu(s,A);break e}}s=s.return}while(s!==null)}vc(n)}catch(K){t=K,Ze===n&&n!==null&&(Ze=n=n.return);continue}break}while(!0)}function gc(){var e=Yl.current;return Yl.current=Ol,e===null?Ol:e}function Ii(){(tt===0||tt===3||tt===2)&&(tt=4),rt===null||(sr&268435455)===0&&(Hl&268435455)===0||Wn(rt,ut)}function Kl(e,t){var n=Ee;Ee|=2;var r=gc();(rt!==e||ut!==t)&&(wn=null,ar(e,t));do try{Vf();break}catch(o){yc(e,o)}while(!0);if(Xs(),Ee=n,Yl.current=r,Ze!==null)throw Error(a(261));return rt=null,ut=0,tt}function Vf(){for(;Ze!==null;)xc(Ze)}function Kf(){for(;Ze!==null&&!ms();)xc(Ze)}function xc(e){var t=bc(e.alternate,e,Ot);e.memoizedProps=e.pendingProps,t===null?vc(e):Ze=t,Ci.current=null}function vc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Ff(n,t,Ot),n!==null){Ze=n;return}}else{if(n=Yf(n,t),n!==null){n.flags&=32767,Ze=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{tt=6,Ze=null;return}}if(t=t.sibling,t!==null){Ze=t;return}Ze=t=e}while(t!==null);tt===0&&(tt=5)}function ur(e,t,n){var r=ce,o=Ht.transition;try{Ht.transition=null,ce=1,qf(e,t,n,r)}finally{Ht.transition=o,ce=r}return null}function qf(e,t,n,r){do Qr();while(Hn!==null);if((Ee&6)!==0)throw Error(a(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(a(177));e.callbackNode=null,e.callbackPriority=0;var s=n.lanes|n.childLanes;if(Ne(e,s),e===rt&&(Ze=rt=null,ut=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Wl||(Wl=!0,Sc(w,function(){return Qr(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Ht.transition,Ht.transition=null;var c=ce;ce=1;var p=Ee;Ee|=4,Ci.current=null,Uf(e,n),cc(n,e),_f(Is),sl=!!Ps,Is=Ps=null,e.current=n,Wf(n),kr(),Ee=p,ce=c,Ht.transition=s}else e.current=n;if(Wl&&(Wl=!1,Hn=e,Ql=o),s=e.pendingLanes,s===0&&(Yn=null),se(n.stateNode),Nt(e,$e()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Ul)throw Ul=!1,e=Ei,Ei=null,e;return(Ql&1)!==0&&e.tag!==0&&Qr(),s=e.pendingLanes,(s&1)!==0?e===Li?Bo++:(Bo=0,Li=e):Bo=0,Rn(),null}function Qr(){if(Hn!==null){var e=Ve(Ql),t=Ht.transition,n=ce;try{if(Ht.transition=null,ce=16>e?16:e,Hn===null)var r=!1;else{if(e=Hn,Hn=null,Ql=0,(Ee&6)!==0)throw Error(a(331));var o=Ee;for(Ee|=4,Q=e.current;Q!==null;){var s=Q,c=s.child;if((Q.flags&16)!==0){var p=s.deletions;if(p!==null){for(var _=0;_<p.length;_++){var T=p[_];for(Q=T;Q!==null;){var $=Q;switch($.tag){case 0:case 11:case 15:Oo(8,$,s)}var R=$.child;if(R!==null)R.return=$,Q=R;else for(;Q!==null;){$=Q;var O=$.sibling,U=$.return;if(lc($),$===T){Q=null;break}if(O!==null){O.return=U,Q=O;break}Q=U}}}var X=s.alternate;if(X!==null){var V=X.child;if(V!==null){X.child=null;do{var Je=V.sibling;V.sibling=null,V=Je}while(V!==null)}}Q=s}}if((s.subtreeFlags&2064)!==0&&c!==null)c.return=s,Q=c;else e:for(;Q!==null;){if(s=Q,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:Oo(9,s,s.return)}var S=s.sibling;if(S!==null){S.return=s.return,Q=S;break e}Q=s.return}}var v=e.current;for(Q=v;Q!==null;){c=Q;var j=c.child;if((c.subtreeFlags&2064)!==0&&j!==null)j.return=c,Q=j;else e:for(c=v;Q!==null;){if(p=Q,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:Fl(9,p)}}catch(K){Ke(p,p.return,K)}if(p===c){Q=null;break e}var A=p.sibling;if(A!==null){A.return=p.return,Q=A;break e}Q=p.return}}if(Ee=o,Rn(),G&&typeof G.onPostCommitFiberRoot=="function")try{G.onPostCommitFiberRoot(ee,e)}catch{}r=!0}return r}finally{ce=n,Ht.transition=t}}return!1}function wc(e,t,n){t=Yr(n,t),t=Bu(e,t,1),e=An(e,t,1),t=vt(),e!==null&&(kt(e,1,t),Nt(e,t))}function Ke(e,t,n){if(e.tag===3)wc(e,e,n);else for(;t!==null;){if(t.tag===3){wc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Yn===null||!Yn.has(r))){e=Yr(n,e),e=Au(t,e,1),t=An(t,e,1),e=vt(),t!==null&&(kt(t,1,e),Nt(t,e));break}}t=t.return}}function Jf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=vt(),e.pingedLanes|=e.suspendedLanes&n,rt===e&&(ut&n)===n&&(tt===4||tt===3&&(ut&130023424)===ut&&500>$e()-Ni?ar(e,0):ji|=n),Nt(e,t)}function kc(e,t){t===0&&((e.mode&1)===0?t=1:(t=be,be<<=1,(be&130023424)===0&&(be=4194304)));var n=vt();e=gn(e,t),e!==null&&(kt(e,t,n),Nt(e,n))}function Gf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),kc(e,n)}function Zf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(a(314))}r!==null&&r.delete(t),kc(e,n)}var bc;bc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||bt.current)Ct=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ct=!1,Af(e,t,n);Ct=(e.flags&131072)!==0}else Ct=!1,He&&(t.flags&1048576)!==0&&nu(t,Sl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Bl(e,t),e=t.pendingProps;var o=Ir(t,ht.current);Ar(t,n),o=oi(null,t,r,e,o,n);var s=li();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,St(r)?(s=!0,wl(t)):s=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Js(t),o.updater=$l,t.stateNode=o,o._reactInternals=t,di(t,r,e,n),t=hi(null,t,r,!0,s,n)):(t.tag=0,He&&s&&Fs(t),xt(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Bl(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=tm(r),e=Kt(r,e),o){case 0:t=pi(null,t,r,e,n);break e;case 1:t=Ku(null,t,r,e,n);break e;case 11:t=Uu(null,t,r,e,n);break e;case 14:t=Wu(null,t,r,Kt(r.type,e),n);break e}throw Error(a(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),pi(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),Ku(e,t,r,o,n);case 3:e:{if(qu(t),e===null)throw Error(a(387));r=t.pendingProps,s=t.memoizedState,o=s.element,du(e,t),Ml(t,r,null,n);var c=t.memoizedState;if(r=c.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:c.cache,pendingSuspenseBoundaries:c.pendingSuspenseBoundaries,transitions:c.transitions},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){o=Yr(Error(a(423)),t),t=Ju(e,t,r,n,o);break e}else if(r!==o){o=Yr(Error(a(424)),t),t=Ju(e,t,r,n,o);break e}else for(Dt=Dn(t.stateNode.containerInfo.firstChild),It=t,He=!0,Vt=null,n=uu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if($r(),r===o){t=vn(e,t,n);break e}xt(e,t,r,n)}t=t.child}return t;case 5:return pu(t),e===null&&Us(t),r=t.type,o=t.pendingProps,s=e!==null?e.memoizedProps:null,c=o.children,Ds(r,o)?c=null:s!==null&&Ds(r,s)&&(t.flags|=32),Vu(e,t),xt(e,t,c,n),t.child;case 6:return e===null&&Us(t),null;case 13:return Gu(e,t,n);case 4:return Gs(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Rr(t,null,r,n):xt(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),Uu(e,t,r,o,n);case 7:return xt(e,t,t.pendingProps,n),t.child;case 8:return xt(e,t,t.pendingProps.children,n),t.child;case 12:return xt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,s=t.memoizedProps,c=o.value,Re(Nl,r._currentValue),r._currentValue=c,s!==null)if(Xt(s.value,c)){if(s.children===o.children&&!bt.current){t=vn(e,t,n);break e}}else for(s=t.child,s!==null&&(s.return=t);s!==null;){var p=s.dependencies;if(p!==null){c=s.child;for(var _=p.firstContext;_!==null;){if(_.context===r){if(s.tag===1){_=xn(-1,n&-n),_.tag=2;var T=s.updateQueue;if(T!==null){T=T.shared;var $=T.pending;$===null?_.next=_:(_.next=$.next,$.next=_),T.pending=_}}s.lanes|=n,_=s.alternate,_!==null&&(_.lanes|=n),Ks(s.return,n,t),p.lanes|=n;break}_=_.next}}else if(s.tag===10)c=s.type===t.type?null:s.child;else if(s.tag===18){if(c=s.return,c===null)throw Error(a(341));c.lanes|=n,p=c.alternate,p!==null&&(p.lanes|=n),Ks(c,n,t),c=s.sibling}else c=s.child;if(c!==null)c.return=s;else for(c=s;c!==null;){if(c===t){c=null;break}if(s=c.sibling,s!==null){s.return=c.return,c=s;break}c=c.return}s=c}xt(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Ar(t,n),o=Ft(o),r=r(o),t.flags|=1,xt(e,t,r,n),t.child;case 14:return r=t.type,o=Kt(r,t.pendingProps),o=Kt(r.type,o),Wu(e,t,r,o,n);case 15:return Qu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),Bl(e,t),t.tag=1,St(r)?(e=!0,wl(t)):e=!1,Ar(t,n),$u(t,r,o),di(t,r,o,n),hi(null,t,r,!0,e,n);case 19:return ec(e,t,n);case 22:return Xu(e,t,n)}throw Error(a(156,t.tag))};function Sc(e,t){return wr(e,t)}function em(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ut(e,t,n,r){return new em(e,t,n,r)}function Di(e){return e=e.prototype,!(!e||!e.isReactComponent)}function tm(e){if(typeof e=="function")return Di(e)?1:0;if(e!=null){if(e=e.$$typeof,e===st)return 11;if(e===it)return 14}return 2}function Qn(e,t){var n=e.alternate;return n===null?(n=Ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ql(e,t,n,r,o,s){var c=2;if(r=e,typeof e=="function")Di(e)&&(c=1);else if(typeof e=="string")c=5;else e:switch(e){case H:return cr(n.children,o,s,t);case q:c=8,o|=8;break;case Ie:return e=Ut(12,n,t,o|2),e.elementType=Ie,e.lanes=s,e;case Ge:return e=Ut(13,n,t,o),e.elementType=Ge,e.lanes=s,e;case dt:return e=Ut(19,n,t,o),e.elementType=dt,e.lanes=s,e;case Le:return Jl(n,o,s,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case lt:c=10;break e;case $t:c=9;break e;case st:c=11;break e;case it:c=14;break e;case fe:c=16,r=null;break e}throw Error(a(130,e==null?e:typeof e,""))}return t=Ut(c,n,t,o),t.elementType=e,t.type=r,t.lanes=s,t}function cr(e,t,n,r){return e=Ut(7,e,r,t),e.lanes=n,e}function Jl(e,t,n,r){return e=Ut(22,e,r,t),e.elementType=Le,e.lanes=n,e.stateNode={isHidden:!1},e}function Oi(e,t,n){return e=Ut(6,e,null,t),e.lanes=n,e}function $i(e,t,n){return t=Ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function nm(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rn(0),this.expirationTimes=rn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rn(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ri(e,t,n,r,o,s,c,p,_){return e=new nm(e,t,n,p,_),t===1?(t=1,s===!0&&(t|=8)):t=0,s=Ut(3,null,null,t),e.current=s,s.stateNode=e,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Js(s),e}function rm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Xe,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Cc(e){if(!e)return $n;e=e._reactInternals;e:{if(fn(e)!==e||e.tag!==1)throw Error(a(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(St(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(a(171))}if(e.tag===1){var n=e.type;if(St(n))return Za(e,n,t)}return t}function jc(e,t,n,r,o,s,c,p,_){return e=Ri(n,r,!0,e,o,s,c,p,_),e.context=Cc(null),n=e.current,r=vt(),o=Un(n),s=xn(r,o),s.callback=t??null,An(n,s,o),e.current.lanes=o,kt(e,o,r),Nt(e,r),e}function Gl(e,t,n,r){var o=t.current,s=vt(),c=Un(o);return n=Cc(n),t.context===null?t.context=n:t.pendingContext=n,t=xn(s,c),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=An(o,t,c),e!==null&&(Gt(e,o,c,s),Ll(e,o,c)),c}function Zl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Nc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Bi(e,t){Nc(e,t),(e=e.alternate)&&Nc(e,t)}function om(){return null}var Ec=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ai(e){this._internalRoot=e}es.prototype.render=Ai.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));Gl(e,t,null,null)},es.prototype.unmount=Ai.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ir(function(){Gl(null,e,null,null)}),t[pn]=null}};function es(e){this._internalRoot=e}es.prototype.unstable_scheduleHydration=function(e){if(e){var t=rl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<zn.length&&t!==0&&t<zn[n].priority;n++);zn.splice(n,0,e),n===0&&pa(e)}};function Fi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ts(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Lc(){}function lm(e,t,n,r,o){if(o){if(typeof r=="function"){var s=r;r=function(){var T=Zl(c);s.call(T)}}var c=jc(t,r,e,0,null,!1,!1,"",Lc);return e._reactRootContainer=c,e[pn]=c.current,bo(e.nodeType===8?e.parentNode:e),ir(),c}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var p=r;r=function(){var T=Zl(_);p.call(T)}}var _=Ri(e,0,!1,null,null,!1,!1,"",Lc);return e._reactRootContainer=_,e[pn]=_.current,bo(e.nodeType===8?e.parentNode:e),ir(function(){Gl(t,_,n,r)}),_}function ns(e,t,n,r,o){var s=n._reactRootContainer;if(s){var c=s;if(typeof o=="function"){var p=o;o=function(){var _=Zl(c);p.call(_)}}Gl(t,c,e,o)}else c=lm(n,t,e,o,r);return Zl(c)}mn=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=qe(t.pendingLanes);n!==0&&(ye(t,n|1),Nt(t,$e()),(Ee&6)===0&&(Wr=$e()+500,Rn()))}break;case 13:ir(function(){var r=gn(e,1);if(r!==null){var o=vt();Gt(r,e,1,o)}}),Bi(e,1)}},zt=function(e){if(e.tag===13){var t=gn(e,134217728);if(t!==null){var n=vt();Gt(t,e,134217728,n)}Bi(e,134217728)}},so=function(e){if(e.tag===13){var t=Un(e),n=gn(e,t);if(n!==null){var r=vt();Gt(n,e,t,r)}Bi(e,t)}},rl=function(){return ce},io=function(e,t){var n=ce;try{return ce=e,t()}finally{ce=n}},to=function(e,t,n){switch(t){case"input":if(Zt(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=xl(r);if(!o)throw Error(a(90));Kr(r),Zt(r,o)}}}break;case"textarea":Gr(e,n);break;case"select":t=n.value,t!=null&&Pe(e,!!n.multiple,t,!1)}},Cn=zi,jn=ir;var sm={usingClientEntryPoint:!1,Events:[jo,zr,xl,dn,Tt,zi]},Ao={findFiberByHostInstance:Zn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},im={bundleType:Ao.bundleType,version:Ao.version,rendererPackageName:Ao.rendererPackageName,rendererConfig:Ao.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Zo(e),e===null?null:e.stateNode},findFiberByHostInstance:Ao.findFiberByHostInstance||om,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rs=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rs.isDisabled&&rs.supportsFiber)try{ee=rs.inject(im),G=rs}catch{}}return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sm,Et.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Fi(t))throw Error(a(200));return rm(e,t,null,n)},Et.createRoot=function(e,t){if(!Fi(e))throw Error(a(299));var n=!1,r="",o=Ec;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Ri(e,1,!1,null,null,n,!1,r,o),e[pn]=t.current,bo(e.nodeType===8?e.parentNode:e),new Ai(t)},Et.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=Zo(t),e=e===null?null:e.stateNode,e},Et.flushSync=function(e){return ir(e)},Et.hydrate=function(e,t,n){if(!ts(t))throw Error(a(200));return ns(null,e,t,!0,n)},Et.hydrateRoot=function(e,t,n){if(!Fi(e))throw Error(a(405));var r=n!=null&&n.hydratedSources||null,o=!1,s="",c=Ec;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),t=jc(t,null,e,1,n??null,o,!1,s,c),e[pn]=t.current,bo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new es(t)},Et.render=function(e,t,n){if(!ts(t))throw Error(a(200));return ns(null,e,t,!1,n)},Et.unmountComponentAtNode=function(e){if(!ts(e))throw Error(a(40));return e._reactRootContainer?(ir(function(){ns(null,null,e,!1,function(){e._reactRootContainer=null,e[pn]=null})}),!0):!1},Et.unstable_batchedUpdates=zi,Et.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ts(n))throw Error(a(200));if(e==null||e._reactInternals===void 0)throw Error(a(38));return ns(e,t,n,!1,r)},Et.version="18.3.1-next-f1338f8080-20240426",Et}var $c;function id(){if($c)return Ui.exports;$c=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(u){console.error(u)}}return i(),Ui.exports=hm(),Ui.exports}var Rc;function _m(){if(Rc)return ls;Rc=1;var i=id();return ls.createRoot=i.createRoot,ls.hydrateRoot=i.hydrateRoot,ls}var ym=_m();const gm="modulepreload",xm=function(i){return"/"+i},Bc={},vm=function(u,a,d){let f=Promise.resolve();if(a&&a.length>0){let y=function(b){return Promise.all(b.map(C=>Promise.resolve(C).then(k=>({status:"fulfilled",value:k}),k=>({status:"rejected",reason:k}))))};document.getElementsByTagName("link");const h=document.querySelector("meta[property=csp-nonce]"),L=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));f=y(a.map(b=>{if(b=xm(b),b in Bc)return;Bc[b]=!0;const C=b.endsWith(".css"),k=C?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${b}"]${k}`))return;const z=document.createElement("link");if(z.rel=C?"stylesheet":gm,C||(z.as="script"),z.crossOrigin="",z.href=b,L&&z.setAttribute("nonce",L),document.head.appendChild(z),C)return new Promise((B,I)=>{z.addEventListener("load",B),z.addEventListener("error",()=>I(new Error(`Unable to preload CSS for ${b}`)))})}))}function m(y){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=y,window.dispatchEvent(h),!h.defaultPrevented)throw y}return f.then(y=>{for(const h of y||[])h.status==="rejected"&&m(h.reason);return u().catch(m)})},Ac=i=>{let u;const a=new Set,d=(b,C)=>{const k=typeof b=="function"?b(u):b;if(!Object.is(k,u)){const z=u;u=C??(typeof k!="object"||k===null)?k:Object.assign({},u,k),a.forEach(B=>B(u,z))}},f=()=>u,h={setState:d,getState:f,getInitialState:()=>L,subscribe:b=>(a.add(b),()=>a.delete(b))},L=u=i(d,f,h);return h},wm=(i=>i?Ac(i):Ac),km=i=>i;function bm(i,u=km){const a=os.useSyncExternalStore(i.subscribe,os.useCallback(()=>u(i.getState()),[i,u]),os.useCallback(()=>u(i.getInitialState()),[i,u]));return os.useDebugValue(a),a}const Fc=i=>{const u=wm(i),a=d=>bm(u,d);return Object.assign(a,u),a},Vr=(i=>i?Fc(i):Fc),kn=Vr(i=>({gameState:"menu",selectedHouseType:null,showTutorial:!0,onboardingStep:null,hasCompletedOnboarding:!1,setGameState:u=>i({gameState:u}),selectHouseType:u=>i({selectedHouseType:u}),startDesign:u=>i(a=>({gameState:"playing",selectedHouseType:u,onboardingStep:a.hasCompletedOnboarding?null:"draw-walls"})),pauseGame:()=>i({gameState:"paused"}),resumeGame:()=>i({gameState:"playing"}),returnToMenu:()=>i({gameState:"menu",selectedHouseType:null}),setShowTutorial:u=>i({showTutorial:u}),setOnboardingStep:u=>i({onboardingStep:u}),completeOnboarding:()=>i({onboardingStep:null,hasCompletedOnboarding:!0}),startOnboarding:()=>i({onboardingStep:"draw-walls"})})),Se={primary:"#2D5A3D",success:"#4A7C59",danger:"#B54A32",background:"#F5F1EB",gridMinor:"#D4CFC6",gridMajor:"#B8B0A4",rooms:["#E8E0F0","#B2D8D8","#E8DCC8","#C8E6C9","#FFCCBC","#BBDEFB","#F5F5DC","#E0E0E0"]},v0="#6B7B6B",w0="#EDE8E0",k0="#C9C2B8",Zi=[{type:"shipping-container",name:"Shipping Container",description:"8ft x 20ft compact living space",gridWidth:20,gridHeight:8},{type:"cabin",name:"Tiny Cabin",description:"16ft x 12ft cozy cabin design",gridWidth:16,gridHeight:12},{type:"school-bus",name:"School Bus",description:"35ft x 8ft converted bus layout",gridWidth:35,gridHeight:8,blockedAreas:[{x:0,y:0,width:4,height:8,label:"Driver Area"},{x:6,y:0,width:3,height:2,label:"Wheel Well"},{x:6,y:6,width:3,height:2,label:"Wheel Well"},{x:28,y:0,width:3,height:2,label:"Wheel Well"},{x:28,y:6,width:3,height:2,label:"Wheel Well"}]}],oa=i=>Zi.find(u=>u.type===i)||Zi[0],Yc=i=>{const u=oa(i),a=new Set;if(u.blockedAreas)for(const d of u.blockedAreas)for(let f=d.x;f<d.x+d.width;f++)for(let m=d.y;m<d.y+d.height;m++)a.add(`${f},${m}`);return a},la=(i,u)=>`${i},${u}`,ad=(i,u,a)=>a.has(la(i,u)),te=(i,u,a,d)=>{ad(i,u,d)||a.set(la(i,u),{type:"wall"})},Lt=(i,u,a,d,f,m)=>{const y=[],h=new Set,L=[[i,u]];for(;L.length>0;){const[b,C]=L.shift(),k=la(b,C);if(h.has(k)||b<0||b>=a||C<0||C>=d||ad(b,C,m))continue;const z=f.get(k);(z==null?void 0:z.type)!=="wall"&&(h.add(k),y.push(k),L.push([b+1,C],[b-1,C],[b,C+1],[b,C-1]))}return y},Mt=i=>{const u=new Set(i);let a=0;for(const d of i){const[f,m]=d.split(",").map(Number);u.has(`${f+1},${m}`)||a++,u.has(`${f-1},${m}`)||a++,u.has(`${f},${m+1}`)||a++,u.has(`${f},${m-1}`)||a++}return a},Sm={id:"studio",name:"Studio Layout",description:"Open living space with compact bathroom",generate:(i,u,a)=>{const d=new Map,f=[],m=Math.max(3,Math.floor(i*.22)),y=Math.max(3,Math.floor(u*.35)),h=0,L=u-y;for(let N=L;N<u;N++)te(h,N,d,a);for(let N=L;N<u;N++)N!==L+Math.floor(y/2)&&te(h+m,N,d,a);for(let N=h;N<=h+m;N++)te(N,u-1,d,a);for(let N=h;N<=h+m;N++)te(N,L,d,a);for(let N=0;N<L;N++)te(0,N,d,a);for(let N=0;N<u;N++)te(i-1,N,d,a);for(let N=0;N<i;N++)te(N,0,d,a);for(let N=h+m+1;N<i;N++)te(N,u-1,d,a);const b=L+Math.floor(y/2);f.push({id:`door_bathroom_${Date.now()}`,x:h+m,y:b,orientation:"vertical"});const C=Lt(h+1,L+1,i,u,d,a),k=Se.rooms[0],z=`room_bathroom_${Date.now()}`;C.forEach(N=>{d.set(N,{type:"floor",roomId:z,color:k})});const B=Lt(Math.floor(i/2),Math.floor(u/2),i,u,d,a),I=Se.rooms[1],g=`room_living_${Date.now()+1}`;B.forEach(N=>{d.set(N,{type:"floor",roomId:g,color:I})});const F=[{id:z,cells:C,color:k,label:"Bathroom",area:C.length,perimeter:Mt(C)},{id:g,cells:B,color:I,label:"Living Area",area:B.length,perimeter:Mt(B)}];return{cells:d,rooms:F,doors:f}}},Cm={id:"one-bedroom",name:"One Bedroom",description:"Separate bedroom, bathroom, and living space",generate:(i,u,a)=>{const d=new Map,f=[];if(i>u){const y=Math.floor(i*.4),h=Math.max(3,Math.floor(i*.2));for(let N=0;N<u;N++)te(0,N,d,a);for(let N=0;N<u;N++)N!==Math.floor(u/2)&&te(y,N,d,a);for(let N=0;N<=y;N++)te(N,0,d,a);for(let N=0;N<=y;N++)te(N,u-1,d,a);const L=i-h-1,b=Math.floor(u*.5),C=u-b;for(let N=C;N<u;N++)N!==C+Math.floor(b/2)&&te(L,N,d,a);for(let N=L;N<i;N++)te(N,C,d,a);for(let N=L;N<i;N++)te(N,u-1,d,a);for(let N=C;N<u;N++)te(i-1,N,d,a);for(let N=y+1;N<i;N++)te(N,0,d,a);for(let N=L+1;N<i;N++)te(N,u-1,d,a);for(let N=0;N<C;N++)te(i-1,N,d,a);f.push({id:`door_bedroom_${Date.now()}`,x:y,y:Math.floor(u/2),orientation:"vertical"}),f.push({id:`door_bathroom_${Date.now()}`,x:L,y:C+Math.floor(b/2),orientation:"vertical"});const k=Lt(Math.floor(y/2),Math.floor(u/2),i,u,d,a),z=Lt(L+1,C+1,i,u,d,a),B=Lt(y+Math.floor((L-y)/2),Math.floor(u/2),i,u,d,a),I=`room_bedroom_${Date.now()}`,g=`room_bathroom_${Date.now()+1}`,F=`room_living_${Date.now()+2}`;return k.forEach(N=>d.set(N,{type:"floor",roomId:I,color:Se.rooms[0]})),z.forEach(N=>d.set(N,{type:"floor",roomId:g,color:Se.rooms[1]})),B.forEach(N=>d.set(N,{type:"floor",roomId:F,color:Se.rooms[2]})),{cells:d,rooms:[{id:I,cells:k,color:Se.rooms[0],label:"Bedroom",area:k.length,perimeter:Mt(k)},{id:g,cells:z,color:Se.rooms[1],label:"Bathroom",area:z.length,perimeter:Mt(z)},{id:F,cells:B,color:Se.rooms[2],label:"Living Area",area:B.length,perimeter:Mt(B)}],doors:f}}else{const y=Math.floor(u*.4),h=Math.max(3,Math.floor(u*.25));for(let I=0;I<i;I++)te(I,u-1,d,a);for(let I=0;I<i;I++)I!==Math.floor(i/2)&&te(I,u-y-1,d,a);for(let I=u-y-1;I<u;I++)te(0,I,d,a);for(let I=u-y-1;I<u;I++)te(i-1,I,d,a);for(let I=0;I<i;I++)te(I,0,d,a);for(let I=0;I<i;I++)I!==Math.floor(i/2)&&te(I,h,d,a);for(let I=0;I<=h;I++)te(0,I,d,a);for(let I=0;I<=h;I++)te(i-1,I,d,a);for(let I=h+1;I<u-y-1;I++)te(0,I,d,a);for(let I=h+1;I<u-y-1;I++)te(i-1,I,d,a);f.push({id:`door_bedroom_${Date.now()}`,x:Math.floor(i/2),y:u-y-1,orientation:"horizontal"}),f.push({id:`door_bathroom_${Date.now()}`,x:Math.floor(i/2),y:h,orientation:"horizontal"});const L=Lt(Math.floor(i/2),u-Math.floor(y/2),i,u,d,a),b=Lt(Math.floor(i/2),Math.floor(h/2),i,u,d,a),C=Lt(Math.floor(i/2),h+Math.floor((u-y-h)/2),i,u,d,a),k=`room_bedroom_${Date.now()}`,z=`room_bathroom_${Date.now()+1}`,B=`room_living_${Date.now()+2}`;return L.forEach(I=>d.set(I,{type:"floor",roomId:k,color:Se.rooms[0]})),b.forEach(I=>d.set(I,{type:"floor",roomId:z,color:Se.rooms[1]})),C.forEach(I=>d.set(I,{type:"floor",roomId:B,color:Se.rooms[2]})),{cells:d,rooms:[{id:k,cells:L,color:Se.rooms[0],label:"Bedroom",area:L.length,perimeter:Mt(L)},{id:z,cells:b,color:Se.rooms[1],label:"Bathroom",area:b.length,perimeter:Mt(b)},{id:B,cells:C,color:Se.rooms[2],label:"Living Area",area:C.length,perimeter:Mt(C)}],doors:f}}}},jm={id:"two-room",name:"Two Room Split",description:"Two main rooms with central bathroom",generate:(i,u,a)=>{const d=new Map,f=[];if(i>u){const y=Math.max(3,Math.floor(i*.25)),h=Math.floor((i-y)/2);for(let g=0;g<u;g++)te(0,g,d,a);for(let g=0;g<u;g++)g!==Math.floor(u/2)&&te(h-1,g,d,a);for(let g=0;g<h;g++)te(g,0,d,a);for(let g=0;g<h;g++)te(g,u-1,d,a);for(let g=0;g<u;g++)g!==Math.floor(u/2)&&te(h-1,g,d,a);for(let g=0;g<u;g++)g!==Math.floor(u/2)&&te(h+y,g,d,a);for(let g=h;g<=h+y;g++)te(g,0,d,a);for(let g=h;g<=h+y;g++)te(g,u-1,d,a);for(let g=0;g<u;g++)g!==Math.floor(u/2)&&te(h+y,g,d,a);for(let g=0;g<u;g++)te(i-1,g,d,a);for(let g=h+y;g<i;g++)te(g,0,d,a);for(let g=h+y;g<i;g++)te(g,u-1,d,a);const L=Math.floor(u/2);f.push({id:`door_left_${Date.now()}`,x:h-1,y:L,orientation:"vertical"}),f.push({id:`door_right_${Date.now()}`,x:h+y,y:L,orientation:"vertical"});const b=Lt(Math.floor(h/2),Math.floor(u/2),i,u,d,a),C=Lt(h+Math.floor(y/2),Math.floor(u/2),i,u,d,a),k=Lt(h+y+Math.floor((i-h-y)/2),Math.floor(u/2),i,u,d,a),z=`room_left_${Date.now()}`,B=`room_bathroom_${Date.now()+1}`,I=`room_right_${Date.now()+2}`;return b.forEach(g=>d.set(g,{type:"floor",roomId:z,color:Se.rooms[0]})),C.forEach(g=>d.set(g,{type:"floor",roomId:B,color:Se.rooms[1]})),k.forEach(g=>d.set(g,{type:"floor",roomId:I,color:Se.rooms[2]})),{cells:d,rooms:[{id:z,cells:b,color:Se.rooms[0],label:"Room 1",area:b.length,perimeter:Mt(b)},{id:B,cells:C,color:Se.rooms[1],label:"Bathroom",area:C.length,perimeter:Mt(C)},{id:I,cells:k,color:Se.rooms[2],label:"Room 2",area:k.length,perimeter:Mt(k)}],doors:f}}else{const y=Math.max(3,Math.floor(u*.25)),h=Math.floor((u-y)/2);for(let g=0;g<i;g++)te(g,u-1,d,a);for(let g=0;g<i;g++)g!==Math.floor(i/2)&&te(g,h+y,d,a);for(let g=h+y;g<u;g++)te(0,g,d,a);for(let g=h+y;g<u;g++)te(i-1,g,d,a);for(let g=0;g<i;g++)g!==Math.floor(i/2)&&te(g,h,d,a);for(let g=0;g<i;g++)g!==Math.floor(i/2)&&te(g,h+y,d,a);for(let g=h;g<=h+y;g++)te(0,g,d,a);for(let g=h;g<=h+y;g++)te(i-1,g,d,a);for(let g=0;g<i;g++)te(g,0,d,a);for(let g=0;g<i;g++)g!==Math.floor(i/2)&&te(g,h,d,a);for(let g=0;g<h;g++)te(0,g,d,a);for(let g=0;g<h;g++)te(i-1,g,d,a);const L=Math.floor(i/2);f.push({id:`door_back_${Date.now()}`,x:L,y:h+y,orientation:"horizontal"}),f.push({id:`door_front_${Date.now()}`,x:L,y:h,orientation:"horizontal"});const b=Lt(Math.floor(i/2),h+y+Math.floor((u-h-y)/2),i,u,d,a),C=Lt(Math.floor(i/2),h+Math.floor(y/2),i,u,d,a),k=Lt(Math.floor(i/2),Math.floor(h/2),i,u,d,a),z=`room_back_${Date.now()}`,B=`room_bathroom_${Date.now()+1}`,I=`room_front_${Date.now()+2}`;return b.forEach(g=>d.set(g,{type:"floor",roomId:z,color:Se.rooms[0]})),C.forEach(g=>d.set(g,{type:"floor",roomId:B,color:Se.rooms[1]})),k.forEach(g=>d.set(g,{type:"floor",roomId:I,color:Se.rooms[2]})),{cells:d,rooms:[{id:z,cells:b,color:Se.rooms[0],label:"Room 1",area:b.length,perimeter:Mt(b)},{id:B,cells:C,color:Se.rooms[1],label:"Bathroom",area:C.length,perimeter:Mt(C)},{id:I,cells:k,color:Se.rooms[2],label:"Room 2",area:k.length,perimeter:Mt(k)}],doors:f}}}},ea=[Sm,Cm,jm],Yo=(i,u)=>`${i},${u}`,ct=Vr((i,u)=>({houseType:"shipping-container",gridWidth:20,gridHeight:8,cells:new Map,rooms:[],furniture:[],doors:[],windows:[],selectedCells:new Set,hoveredCell:null,initializeGrid:a=>{const d=oa(a),f=Yc(a),m=new Map;f.forEach(y=>{m.set(y,{type:"blocked"})}),i({houseType:a,gridWidth:d.gridWidth,gridHeight:d.gridHeight,cells:m,rooms:[],furniture:[],doors:[],windows:[],selectedCells:new Set})},setCell:(a,d,f,m)=>{const y=Yo(a,d);i(h=>{const L=h.cells.get(y);if((L==null?void 0:L.type)==="blocked")return h;const b=new Map(h.cells);return b.set(y,{type:f,roomId:m}),{cells:b}})},setCells:a=>{i(d=>{const f=new Map(d.cells);for(const{x:m,y,type:h}of a){const L=Yo(m,y);f.set(L,{type:h})}return{cells:f}})},clearCell:(a,d)=>{const f=Yo(a,d);i(m=>{const y=m.cells.get(f);if((y==null?void 0:y.type)==="blocked")return m;const h=new Map(m.cells);return h.delete(f),{cells:h}})},fillRoom:(a,d,f)=>{const m=u(),y=Yo(a,d),h=m.cells.get(y);if((h==null?void 0:h.type)==="wall"||(h==null?void 0:h.type)==="blocked")return;const L=Se.rooms[f%Se.rooms.length],b=`room_${Date.now()}`,C=new Set,k=[],z=[[a,d]];for(;z.length>0;){const[g,F]=z.shift(),N=Yo(g,F);if(C.has(N)||g<0||g>=m.gridWidth||F<0||F>=m.gridHeight)continue;const ge=m.cells.get(N);(ge==null?void 0:ge.type)==="wall"||(ge==null?void 0:ge.type)==="blocked"||(C.add(N),k.push(N),z.push([g+1,F],[g-1,F],[g,F+1],[g,F-1]))}const B=new Map(m.cells);for(const g of k)B.set(g,{type:"floor",roomId:b,color:L});const I={id:b,cells:k,color:L,area:k.length,perimeter:Nm(k,m.gridWidth,m.gridHeight)};i({cells:B,rooms:[...m.rooms,I]})},addFurniture:a=>i(d=>({furniture:[...d.furniture,a]})),removeFurniture:a=>i(d=>({furniture:d.furniture.filter(f=>f.id!==a)})),updateFurniture:(a,d)=>i(f=>({furniture:f.furniture.map(m=>m.id===a?{...m,...d}:m)})),addDoor:a=>i(d=>({doors:[...d.doors,a]})),removeDoor:a=>i(d=>({doors:d.doors.filter(f=>f.id!==a)})),addWindow:a=>i(d=>({windows:[...d.windows,a]})),removeWindow:a=>i(d=>({windows:d.windows.filter(f=>f.id!==a)})),setHoveredCell:a=>i({hoveredCell:a}),selectCell:a=>i(d=>{const f=new Set(d.selectedCells);return f.add(a),{selectedCells:f}}),deselectCell:a=>i(d=>{const f=new Set(d.selectedCells);return f.delete(a),{selectedCells:f}}),clearSelection:()=>i({selectedCells:new Set}),getSnapshot:()=>{const a=u();return{houseType:a.houseType,gridWidth:a.gridWidth,gridHeight:a.gridHeight,cells:new Map(a.cells),rooms:[...a.rooms],furniture:[...a.furniture],doors:[...a.doors],windows:[...a.windows],selectedCells:new Set(a.selectedCells),hoveredCell:a.hoveredCell}},restoreSnapshot:a=>i({houseType:a.houseType,gridWidth:a.gridWidth,gridHeight:a.gridHeight,cells:new Map(a.cells),rooms:[...a.rooms],furniture:[...a.furniture],doors:[...a.doors],windows:[...a.windows],selectedCells:new Set(a.selectedCells),hoveredCell:a.hoveredCell}),clearDesign:()=>{i({cells:new Map,rooms:[],furniture:[],doors:[],windows:[],selectedCells:new Set})},applyFloorplanTemplate:a=>{const d=u(),f=ea.find(b=>b.id===a);if(!f){console.error(`Template ${a} not found`);return}const m=new Set(Yc(d.houseType)),{cells:y,rooms:h,doors:L}=f.generate(d.gridWidth,d.gridHeight,m);m.forEach(b=>{y.set(b,{type:"blocked"})}),i({cells:y,rooms:h,doors:L,windows:[],furniture:[],selectedCells:new Set})}}));function Nm(i,u,a){const d=new Set(i);let f=0;for(const m of i){const[y,h]=m.split(",").map(Number);d.has(`${y+1},${h}`)||f++,d.has(`${y-1},${h}`)||f++,d.has(`${y},${h+1}`)||f++,d.has(`${y},${h-1}`)||f++}return f}const sa=Vr((i,u)=>({past:[],future:[],maxHistory:30,pushState:()=>{const d=ct.getState().getSnapshot(),f=Xi(d);i(m=>{const y=[...m.past,f];return y.length>m.maxHistory&&y.shift(),{past:y,future:[]}})},undo:()=>{const a=u();if(a.past.length===0)return;const d=ct.getState(),f=d.getSnapshot(),m=Xi(f),y=a.past[a.past.length-1],h=Hc(y);d.restoreSnapshot(h),i({past:a.past.slice(0,-1),future:[m,...a.future]})},redo:()=>{const a=u();if(a.future.length===0)return;const d=ct.getState(),f=d.getSnapshot(),m=Xi(f),y=a.future[0],h=Hc(y);d.restoreSnapshot(h),i({past:[...a.past,m],future:a.future.slice(1)})},canUndo:()=>u().past.length>0,canRedo:()=>u().future.length>0,clearHistory:()=>i({past:[],future:[]})}));function Xi(i){return JSON.stringify({...i,cells:Array.from(i.cells.entries()),selectedCells:Array.from(i.selectedCells)})}function Hc(i){const u=JSON.parse(i);return{...u,cells:new Map(u.cells),selectedCells:new Set(u.selectedCells)}}const dr=Vr(i=>({currentTool:"wall",selectedFurnitureType:null,roomColorIndex:0,setTool:u=>i({currentTool:u,selectedFurnitureType:null}),setSelectedFurniture:u=>i({selectedFurnitureType:u,currentTool:u?"furniture":"select"}),nextRoomColor:()=>i(u=>({roomColorIndex:(u.roomColorIndex+1)%8})),setRoomColorIndex:u=>i({roomColorIndex:u})})),Em={v:"select",s:"select",w:"wall",e:"erase",f:"fill",d:"door",i:"window",g:"furniture",t:"label"};function Lm(){const{undo:i,redo:u}=sa(),{setTool:a}=dr(),{gameState:d,pauseGame:f,resumeGame:m}=kn();M.useEffect(()=>{const y=h=>{if(!(h.target instanceof HTMLInputElement||h.target instanceof HTMLTextAreaElement)){if((h.ctrlKey||h.metaKey)&&h.key==="z"&&!h.shiftKey){h.preventDefault(),i();return}if((h.ctrlKey||h.metaKey)&&(h.key==="y"||h.key==="z"&&h.shiftKey)){h.preventDefault(),u();return}if(h.key==="Escape"){d==="playing"?f():d==="paused"&&m();return}if(d==="playing"){const L=Em[h.key.toLowerCase()];L&&a(L)}}};return window.addEventListener("keydown",y,{passive:!0}),()=>window.removeEventListener("keydown",y)},[i,u,a,d,f,m])}const Uo={1:500,2:750,3:1e3,4:1500,5:2e3},Uc=1,us=Vr(i=>({budgetCap:Uo[Uc],currentLevel:Uc,budgetEnabled:!0,setBudgetCap:u=>i({budgetCap:u}),setLevel:u=>i({currentLevel:u,budgetCap:Uo[u]??null}),toggleBudgetEnabled:()=>i(u=>({budgetEnabled:!u.budgetEnabled,budgetCap:u.budgetEnabled?null:Uo[u.currentLevel]})),setBudgetEnabled:u=>i(a=>({budgetEnabled:u,budgetCap:u?Uo[a.currentLevel]:null}))})),ss="tiny-homes-autosave",ia="tiny-homes-saved-designs",ta="tiny-homes-last-save-time";function ud(i){return{houseType:i.houseType,gridWidth:i.gridWidth,gridHeight:i.gridHeight,cells:Array.from(i.cells.entries()),rooms:i.rooms,furniture:i.furniture,doors:i.doors,windows:i.windows,selectedCells:Array.from(i.selectedCells),hoveredCell:i.hoveredCell}}function cd(i){return{houseType:i.houseType,gridWidth:i.gridWidth,gridHeight:i.gridHeight,cells:new Map(i.cells),rooms:i.rooms,furniture:i.furniture,doors:i.doors,windows:i.windows,selectedCells:new Set(i.selectedCells),hoveredCell:i.hoveredCell}}function Vi(){try{let i=0;for(const a in localStorage)localStorage.hasOwnProperty(a)&&(i+=localStorage[a].length+a.length);const u=5*1024*1024;return{used:i,total:u,percentage:i/u*100}}catch{return{used:0,total:0,percentage:0}}}function Mm(i){try{const u=JSON.stringify(i);return localStorage.setItem(ss,u),localStorage.setItem(ta,Date.now().toString()),!0}catch(u){if(console.error("Failed to auto-save:",u),u instanceof DOMException&&u.name==="QuotaExceededError")try{const a=Xr();if(a.length>0){const d=a.sort((m,y)=>m.timestamp-y.timestamp);dd(d[0].id);const f=JSON.stringify(i);return localStorage.setItem(ss,f),localStorage.setItem(ta,Date.now().toString()),!0}}catch{}return!1}}function Tm(){try{const i=localStorage.getItem(ss);return i?JSON.parse(i):null}catch(i){return console.error("Failed to load auto-save:",i),null}}function zm(i){try{const u=Xr(),a=u.findIndex(d=>d.id===i.id);return a>=0?u[a]=i:u.push(i),localStorage.setItem(ia,JSON.stringify(u)),!0}catch(u){return console.error("Failed to save design:",u),!1}}function Xr(){try{const i=localStorage.getItem(ia);return i?JSON.parse(i):[]}catch(i){return console.error("Failed to load saved designs:",i),[]}}function dd(i){try{const a=Xr().filter(d=>d.id!==i);return localStorage.setItem(ia,JSON.stringify(a)),!0}catch(u){return console.error("Failed to delete design:",u),!1}}function Pm(){try{localStorage.removeItem(ss),localStorage.removeItem(ta)}catch(i){console.error("Failed to clear auto-save:",i)}}const Im=3e4;function Dm(i={}){const{enabled:u=!0,onSave:a,onRestore:d}=i,f=ct(),m=kn(),y=us(),h=dr(),L=M.useRef(null),b=M.useRef(!1),C=M.useRef(""),k=M.useCallback(()=>{if(!u)return;const F=f.getSnapshot(),N=ud(F),ge={id:"autosave",name:"Auto-save",timestamp:Date.now(),designState:N,gameState:{selectedHouseType:m.selectedHouseType,hasCompletedOnboarding:m.hasCompletedOnboarding},budgetState:{currentLevel:y.currentLevel,budgetEnabled:y.budgetEnabled},toolState:{currentTool:h.currentTool,roomColorIndex:h.roomColorIndex}},xe=JSON.stringify(ge);if(xe===C.current)return;const oe=Mm(ge);oe&&(b.current=!1,C.current=xe),a==null||a(oe)},[u,f,m.selectedHouseType,m.hasCompletedOnboarding,y.currentLevel,y.budgetEnabled,h.currentTool,h.roomColorIndex,a]),z=M.useCallback(()=>{const F=Tm();if(!F)return!1;try{const N=cd(F.designState);return f.restoreSnapshot(N),F.gameState.selectedHouseType&&m.selectHouseType(F.gameState.selectedHouseType),y.setLevel(F.budgetState.currentLevel),y.setBudgetEnabled(F.budgetState.budgetEnabled),h.setTool(F.toolState.currentTool),h.setRoomColorIndex(F.toolState.roomColorIndex),C.current=JSON.stringify(F),b.current=!1,d==null||d(F),!0}catch(N){return console.error("Failed to restore auto-save:",N),!1}},[f,m,y,h,d]),B=M.useCallback(()=>{b.current=!0},[]),I=M.useCallback(()=>b.current,[]),g=M.useCallback(()=>{Pm(),b.current=!1,C.current=""},[]);return M.useEffect(()=>{if(u)return L.current=window.setInterval(()=>{k()},Im),()=>{L.current&&clearInterval(L.current)}},[u,k]),M.useEffect(()=>{if(!u)return;const F=()=>{document.hidden&&k()};return document.addEventListener("visibilitychange",F),()=>{document.removeEventListener("visibilitychange",F)}},[u,k]),M.useEffect(()=>{if(!u)return;const F=N=>{b.current&&(N.preventDefault(),N.returnValue="You have unsaved changes. Are you sure you want to leave?",k())};return window.addEventListener("beforeunload",F),()=>{window.removeEventListener("beforeunload",F)}},[u,k]),M.useEffect(()=>{B()},[f.cells,f.furniture,f.rooms,f.doors,f.windows,B]),{performAutoSave:k,restoreAutoSave:z,hasUnsavedChanges:I,clearSave:g}}function Om(){return l.jsx("div",{className:"w-full h-full flex items-center justify-center bg-background",children:l.jsxs("div",{className:"flex flex-col items-center gap-4 animate-pulse",children:[l.jsx("span",{className:"text-lg font-display text-text/80",children:"Loading Scene..."}),l.jsxs("div",{className:"flex gap-2",children:[l.jsx("div",{className:"w-3 h-3 rounded-full animate-bounce",style:{backgroundColor:Se.primary,animationDelay:"0ms"}}),l.jsx("div",{className:"w-3 h-3 rounded-full animate-bounce",style:{backgroundColor:Se.primary,animationDelay:"150ms"}}),l.jsx("div",{className:"w-3 h-3 rounded-full animate-bounce",style:{backgroundColor:Se.primary,animationDelay:"300ms"}})]})]})})}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),fd=(...i)=>i.filter((u,a,d)=>!!u&&u.trim()!==""&&d.indexOf(u)===a).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rm={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=M.forwardRef(({color:i="currentColor",size:u=24,strokeWidth:a=2,absoluteStrokeWidth:d,className:f="",children:m,iconNode:y,...h},L)=>M.createElement("svg",{ref:L,...Rm,width:u,height:u,stroke:i,strokeWidth:d?Number(a)*24/Number(u):a,className:fd("lucide",f),...h},[...y.map(([b,C])=>M.createElement(b,C)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ae=(i,u)=>{const a=M.forwardRef(({className:d,...f},m)=>M.createElement(Bm,{ref:m,iconNode:u,className:fd(`lucide-${$m(i)}`,d),...f}));return a.displayName=`${i}`,a};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=ae("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const md=ae("Armchair",[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",key:"irtipd"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"1qyhux"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wc=ae("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=ae("Bath",[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ym=ae("Bed",[["path",{d:"M2 4v16",key:"vw9hq8"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10",key:"1dgv2r"}],["path",{d:"M2 17h20",key:"18nfp3"}],["path",{d:"M6 8v9",key:"1yriud"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const na=ae("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=ae("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=ae("ChefHat",[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Um=ae("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wm=ae("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qm=ae("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=ae("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=ae("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aa=ae("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Km=ae("Container",[["path",{d:"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",key:"1t2lqe"}],["path",{d:"M10 21.9V14L2.1 9.1",key:"o7czzq"}],["path",{d:"m10 14 11.9-6.9",key:"zm5e20"}],["path",{d:"M14 19.8v-8.1",key:"159ecu"}],["path",{d:"M18 17.5V9.4",key:"11uown"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=ae("DoorOpen",[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14",key:"hrm0s9"}],["path",{d:"M2 20h3",key:"1gaodv"}],["path",{d:"M13 20h9",key:"s90cdi"}],["path",{d:"M10 12v.01",key:"vx6srw"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",key:"199qr4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=ae("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _d=ae("Eraser",[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",key:"182aya"}],["path",{d:"M22 21H7",key:"t4ddhn"}],["path",{d:"m5 11 9 9",key:"1mo9qw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=ae("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cs=ae("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=ae("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qc=ae("LayoutTemplate",[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1",key:"f1a2em"}],["rect",{width:"9",height:"7",x:"3",y:"14",rx:"1",key:"jqznyg"}],["rect",{width:"5",height:"7",x:"16",y:"14",rx:"1",key:"q5h2i8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zm=ae("Leaf",[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yd=ae("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ep=ae("MousePointer",[["path",{d:"M12.586 12.586 19 19",key:"ea5xo7"}],["path",{d:"M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z",key:"277e5u"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ua=ae("Move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is=ae("PaintBucket",[["path",{d:"m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z",key:"irua1i"}],["path",{d:"m5 2 5 5",key:"1lls2c"}],["path",{d:"M2 13h15",key:"1hkzvu"}],["path",{d:"M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z",key:"xk76lq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=ae("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=ae("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=ae("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=ae("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gd=ae("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=ae("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ca=ae("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xd=ae("Sofa",[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=ae("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const da=ae("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=ae("Truck",[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=ae("Type",[["polyline",{points:"4 7 4 4 20 4 20 7",key:"1nosan"}],["line",{x1:"9",x2:"15",y1:"20",y2:"20",key:"swin9y"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20",key:"1tx1rr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=ae("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=ae("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dp=ae("Warehouse",[["path",{d:"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z",key:"gksnxg"}],["path",{d:"M6 18h12",key:"9pbo8z"}],["path",{d:"M6 14h12",key:"4cwo0f"}],["rect",{width:"12",height:"12",x:"6",y:"10",key:"apd30q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qo=ae("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fa=ae("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);function fp({onSelectTemplate:i,onStartFromScratch:u}){return l.jsx("div",{className:"fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fade-in",children:l.jsxs("div",{className:"max-w-5xl w-full",children:[l.jsxs("div",{className:"text-center mb-12",children:[l.jsx("div",{className:"w-16 h-16 bg-primary text-background rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl",children:l.jsx(Qc,{size:32})}),l.jsx("h2",{className:"font-display text-5xl font-bold text-primary mb-4",children:"Choose Your Layout"}),l.jsx("p",{className:"text-text-muted text-lg max-w-2xl mx-auto",children:"Start with a pre-designed floorplan or create your own from scratch"})]}),l.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",children:[ea.map((a,d)=>l.jsxs("button",{onClick:()=>i(a.id),className:`group relative flex flex-col bg-surface hover:bg-white rounded-[2rem] p-6
                transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
                border border-transparent hover:border-accent/20 text-left h-full`,style:{animationDelay:`${d*100}ms`},children:[l.jsx("div",{className:`w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4
                group-hover:bg-accent group-hover:text-white transition-all duration-300`,children:l.jsx(Qc,{size:20})}),l.jsxs("div",{className:"flex-1",children:[l.jsx("h3",{className:"font-display text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors",children:a.name}),l.jsx("div",{className:"h-px w-8 bg-accent/30 mb-3 group-hover:w-full transition-all duration-500"}),l.jsx("p",{className:"text-text-muted text-sm leading-relaxed",children:a.description})]}),l.jsx("div",{className:`absolute top-6 right-6 w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-300`,children:l.jsx("span",{className:"text-accent text-sm",children:"→"})})]},a.id)),l.jsxs("button",{onClick:u,className:`group relative flex flex-col bg-gradient-to-br from-accent/10 to-accent/5
              hover:from-accent hover:to-accent/90 rounded-[2rem] p-6
              transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
              border-2 border-accent/30 hover:border-accent text-left h-full`,style:{animationDelay:`${ea.length*100}ms`},children:[l.jsx("div",{className:`w-12 h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-4
              group-hover:bg-white/20 group-hover:text-white transition-all duration-300`,children:l.jsx(np,{size:20})}),l.jsxs("div",{className:"flex-1",children:[l.jsx("h3",{className:"font-display text-2xl font-bold text-accent mb-2 group-hover:text-white transition-colors",children:"Start Fresh"}),l.jsx("div",{className:"h-px w-8 bg-accent/50 mb-3 group-hover:w-full group-hover:bg-white/50 transition-all duration-500"}),l.jsx("p",{className:"text-accent/80 text-sm leading-relaxed group-hover:text-white/90 transition-colors",children:"Design your own floorplan from an empty canvas"})]}),l.jsx("div",{className:`absolute top-6 right-6 w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center
              opacity-0 group-hover:opacity-100 group-hover:border-white/50 transition-all duration-300`,children:l.jsx("span",{className:"text-accent group-hover:text-white text-sm",children:"→"})})]})]}),l.jsx("div",{className:"text-center",children:l.jsx("p",{className:"text-xs text-text-muted/60 uppercase tracking-wider font-bold",children:"All templates can be customized after selection"})})]})})}const mp={"shipping-container":l.jsx(Km,{strokeWidth:1,className:"w-full h-full"}),cabin:l.jsx(dp,{strokeWidth:1,className:"w-full h-full"}),"school-bus":l.jsx(ip,{strokeWidth:1,className:"w-full h-full"})};function pp(){const{startDesign:i}=kn(),{initializeGrid:u,applyFloorplanTemplate:a}=ct(),{clearHistory:d}=sa(),[f,m]=M.useState(null),y=b=>{m(b)},h=b=>{f&&(u(f),a(b),d(),i(f))},L=()=>{f&&(u(f),d(),i(f))};return l.jsxs(l.Fragment,{children:[f&&l.jsx(fp,{onSelectTemplate:h,onStartFromScratch:L}),l.jsxs("div",{className:"fixed inset-0 bg-background overflow-hidden flex flex-col lg:flex-row",children:[l.jsx("div",{className:"absolute inset-0 bg-texture-dots pointer-events-none z-0"}),l.jsx("div",{className:"relative z-10 w-full lg:w-1/3 min-w-[400px] flex flex-col justify-center p-12 lg:p-16",children:l.jsxs("div",{className:"space-y-6 animate-fade-in",children:[l.jsx("div",{className:"w-16 h-16 bg-primary text-background rounded-2xl flex items-center justify-center mb-8 shadow-xl rotate-3",children:l.jsx(cs,{size:32})}),l.jsxs("h1",{className:"font-display text-6xl lg:text-7xl font-bold leading-[0.9] text-primary tracking-tight",children:["Tiny",l.jsx("br",{}),"House",l.jsx("br",{}),l.jsx("span",{className:"text-accent italic font-light",children:"Architect"})]}),l.jsx("p",{className:"text-text-muted text-lg max-w-sm font-light leading-relaxed border-l-2 border-accent/30 pl-6",children:"Design sustainable living spaces. solve geometry puzzles. Build your future, one square foot at a time."}),l.jsxs("div",{className:"pt-8 flex gap-4 text-xs font-bold tracking-widest uppercase text-primary text-text-muted",children:[l.jsx("span",{children:"Design"})," • ",l.jsx("span",{children:"Calculate"})," • ",l.jsx("span",{children:"Build"})]})]})}),l.jsxs("div",{className:"relative z-10 flex-1 flex flex-col justify-center p-6 lg:p-16 h-full overflow-y-auto custom-scrollbar",children:[l.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-6xl mx-auto items-stretch",children:Zi.map((b,C)=>l.jsxs("button",{onClick:()=>y(b.type),className:`group relative flex flex-col bg-surface hover:bg-white rounded-[2rem] p-8 
                transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl border border-transparent hover:border-accent/20 text-left w-full`,style:{animationDelay:`${C*150}ms`},children:[l.jsx("div",{className:`absolute top-8 right-8 w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500`,children:l.jsx("span",{className:"text-primary text-xl",children:"→"})}),l.jsx("div",{className:"w-20 h-20 text-primary mb-8 opacity-80 group-hover:scale-110 group-hover:text-accent transition-all duration-500 ease-out",children:mp[b.type]}),l.jsxs("div",{className:"mt-auto",children:[l.jsx("h2",{className:"font-display text-3xl font-bold text-primary mb-3 group-hover:text-primary transition-colors",children:b.name}),l.jsx("div",{className:"h-px w-12 bg-accent/30 mb-4 group-hover:w-full transition-all duration-500"}),l.jsx("p",{className:"font-sans text-text-muted text-sm mb-4",children:b.description}),l.jsxs("div",{className:"inline-flex items-center px-3 py-1 bg-white rounded-full text-xs font-bold text-primary tracking-wide shadow-sm",children:[b.gridWidth," × ",b.gridHeight," FT"]})]})]},b.type))}),l.jsxs("div",{className:`fixed bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0 
          bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/50
          flex items-center gap-6 text-xs font-bold text-primary/60 uppercase tracking-wider animate-slide-up`,children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(yd,{size:14})," ",l.jsx("span",{children:"Paint"})]}),l.jsx("div",{className:"w-px h-3 bg-primary/10"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(ua,{size:14})," ",l.jsx("span",{children:"Pan"})]}),l.jsx("div",{className:"w-px h-3 bg-primary/10"}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(fa,{size:14})," ",l.jsx("span",{children:"Zoom"})]}),l.jsxs("div",{className:"hidden sm:flex items-center gap-2",children:[l.jsx("div",{className:"w-px h-3 bg-primary/10"}),l.jsx(gd,{size:14})," ",l.jsx("span",{children:"Rotate"})]})]})]}),l.jsx("div",{className:"fixed top-0 right-0 w-[50vw] h-full bg-surface/50 -skew-x-12 translate-x-32 -z-0"})]})]})}const vd=[{type:"bed-single",name:"Twin Bed",width:3,height:6,modelHeight:1.2,color:"#8B7355",category:"bedroom",modelPath:"/assets/furniture/OBJ/BedTwin.obj"},{type:"bed-double",name:"Double Bed",width:5,height:6,modelHeight:1.2,color:"#8B7355",category:"bedroom",modelPath:"/assets/furniture/OBJ/BedDouble.obj"},{type:"sofa",name:"Sofa",width:6,height:3,modelHeight:1,color:"#6B8E23",category:"living",modelPath:"/assets/furniture/OBJ/Sofa.obj"},{type:"sofa-2",name:"Sofa 2-Seat",width:4,height:3,modelHeight:1,color:"#4A3728",category:"living",modelPath:"/assets/furniture/OBJ/Sofa2.obj"},{type:"sofa-3",name:"L-Shape Sofa",width:6,height:4,modelHeight:1,color:"#3D3D3D",category:"living",modelPath:"/assets/furniture/OBJ/Sofa3.obj"},{type:"chair",name:"Chair",width:2,height:2,modelHeight:1,color:"#A0522D",category:"living",modelPath:"/assets/furniture/OBJ/Chair.obj"},{type:"sofa-chair",name:"Armchair",width:3,height:3,modelHeight:1,color:"#8B4513",category:"living",modelPath:"/assets/furniture/OBJ/Sofa_individual.obj"},{type:"table",name:"Coffee Table",width:3,height:2,modelHeight:.5,color:"#DEB887",category:"living",modelPath:"/assets/furniture/OBJ/Table.obj"},{type:"table-2",name:"Dining Table",width:4,height:3,modelHeight:.8,color:"#8B7355",category:"living",modelPath:"/assets/furniture/OBJ/Table2.obj"},{type:"desk",name:"Desk",width:4,height:2,modelHeight:.8,color:"#D2691E",category:"living",modelPath:"/assets/furniture/OBJ/Desk.obj"},{type:"office-chair",name:"Office Chair",width:2,height:2,modelHeight:1.2,color:"#4169E1",category:"living",modelPath:"/assets/furniture/OBJ/OfficeChair.obj"},{type:"stool",name:"Stool",width:1,height:1,modelHeight:.6,color:"#CD853F",category:"living",modelPath:"/assets/furniture/OBJ/Stool.obj"},{type:"nightstand",name:"Nightstand",width:2,height:2,modelHeight:.6,color:"#8B7355",category:"bedroom",modelPath:"/assets/furniture/OBJ/NightStand.obj"},{type:"bookcase",name:"Bookcase",width:3,height:1,modelHeight:2,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/Bookcase.obj"},{type:"bookcase-books",name:"Bookcase with Books",width:3,height:1,modelHeight:2,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/Bookcase_Books.obj"},{type:"closet",name:"Tall Closet",width:3,height:2,modelHeight:2.2,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/Closet.obj"},{type:"closet-short",name:"Short Closet",width:3,height:2,modelHeight:1.5,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/ShortCloset.obj"},{type:"door-1",name:"Door",width:1,height:1,modelHeight:2.2,color:"#8B4513",category:"doors",modelPath:"/assets/furniture/OBJ/Door1.obj"},{type:"door-2",name:"Glass Door",width:1,height:1,modelHeight:2.2,color:"#5D4037",category:"doors",modelPath:"/assets/furniture/OBJ/Door2.obj"},{type:"door-3",name:"Panel Door",width:1,height:1,modelHeight:2.2,color:"#6D4C41",category:"doors",modelPath:"/assets/furniture/OBJ/Door3.obj"},{type:"toilet",name:"Toilet",width:2,height:2,modelHeight:.6,color:"#F5F5F5",category:"bathroom",modelPath:""},{type:"sink",name:"Sink",width:2,height:1,modelHeight:.85,color:"#E0E0E0",category:"bathroom",modelPath:""},{type:"shower",name:"Shower",width:3,height:3,modelHeight:2,color:"#ADD8E6",category:"bathroom",modelPath:""},{type:"stove",name:"Stove",width:2,height:2,modelHeight:.9,color:"#2F2F2F",category:"kitchen",modelPath:""},{type:"fridge",name:"Fridge",width:2,height:3,modelHeight:1.8,color:"#C0C0C0",category:"kitchen",modelPath:""},{type:"counter",name:"Counter",width:4,height:2,modelHeight:.9,color:"#8B8682",category:"kitchen",modelPath:""}],hp=[{id:"bedroom",name:"Bedroom",icon:"bed"},{id:"living",name:"Living",icon:"sofa"},{id:"storage",name:"Storage",icon:"archive"},{id:"doors",name:"Doors",icon:"door-open"},{id:"bathroom",name:"Bathroom",icon:"bath"},{id:"kitchen",name:"Kitchen",icon:"utensils"}],b0=i=>vd.find(u=>u.type===i),_p={bedroom:l.jsx(Ym,{size:18}),living:l.jsx(xd,{size:18}),storage:l.jsx(Am,{size:18}),doors:l.jsx(hd,{size:18}),bathroom:l.jsx(Fm,{size:18}),kitchen:l.jsx(Hm,{size:18})};function yp({isOpen:i,onClose:u}){const[a,d]=M.useState("bedroom"),{setSelectedFurniture:f}=dr(),{addFurniture:m,gridWidth:y,gridHeight:h}=ct();if(!i)return null;const L=vd.filter(C=>C.category===a),b=C=>{const k={id:`furniture_${Date.now()}`,type:C.type,x:Math.floor(y/2-C.width/2),y:Math.floor(h/2-C.height/2),width:C.width,height:C.height,rotation:0};m(k),f(C.type)};return l.jsxs("div",{className:"absolute right-20 top-1/2 -translate-y-1/2 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-fade-in",children:[l.jsxs("div",{className:"flex items-center justify-between px-4 py-3 bg-primary text-white",children:[l.jsx("h3",{className:"font-semibold",children:"Furniture & Items"}),l.jsx("button",{onClick:u,className:"p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer",children:l.jsx(Qo,{size:18})})]}),l.jsx("div",{className:"flex flex-wrap gap-1 p-2 bg-gray-50 border-b border-gray-100",children:hp.map(C=>l.jsxs("button",{onClick:()=>d(C.id),className:`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
              transition-all cursor-pointer
              ${a===C.id?"bg-primary text-white":"bg-white text-gray-600 hover:bg-gray-100"}
            `,children:[_p[C.id],C.name]},C.id))}),l.jsxs("div",{className:"p-3 max-h-80 overflow-y-auto custom-scrollbar",children:[l.jsx("div",{className:"grid grid-cols-2 gap-2",children:L.map(C=>l.jsxs("button",{onClick:()=>b(C),className:`group p-3 rounded-xl border-2 border-gray-100 hover:border-primary
                bg-white hover:bg-primary/5 transition-all cursor-pointer text-left`,children:[l.jsx("div",{className:`w-full aspect-square rounded-lg mb-2 flex items-center justify-center
                  group-hover:scale-105 transition-transform`,style:{backgroundColor:C.color+"20"},children:l.jsx("div",{className:"w-3/4 h-3/4 rounded",style:{backgroundColor:C.color}})}),l.jsx("div",{className:"text-sm font-medium text-gray-800 truncate",children:C.name}),l.jsxs("div",{className:"text-xs text-gray-400",children:[C.width," x ",C.height," ft"]})]},C.type))}),L.length===0&&l.jsx("div",{className:"text-center py-8 text-gray-400",children:"No items in this category"})]}),l.jsx("div",{className:"px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500",children:"Click an item to add it to your design"})]})}const Xc=["Lavender","Teal","Sand","Sage","Coral","Sky","Cream","Stone"];function gp({isOpen:i,onClose:u}){const{roomColorIndex:a,setRoomColorIndex:d}=dr();return i?l.jsxs("div",{className:"absolute right-20 top-1/2 -translate-y-1/2 w-56 bg-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-fade-in",children:[l.jsxs("div",{className:"flex items-center justify-between px-4 py-3 bg-primary text-white",children:[l.jsx("h3",{className:"font-semibold",children:"Room Colors"}),l.jsx("button",{onClick:u,className:"p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer",children:l.jsx(Qo,{size:18})})]}),l.jsxs("div",{className:"p-4",children:[l.jsx("div",{className:"grid grid-cols-4 gap-2",children:Se.rooms.map((f,m)=>l.jsx("button",{onClick:()=>d(m),className:`
                relative w-12 h-12 rounded-xl transition-all cursor-pointer
                hover:scale-110 hover:shadow-lg
                ${a===m?"ring-2 ring-primary ring-offset-2":""}
              `,style:{backgroundColor:f},title:Xc[m],children:a===m&&l.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:l.jsx(pd,{size:20,className:"text-gray-700"})})},m))}),l.jsxs("div",{className:"mt-4 p-3 bg-gray-50 rounded-xl flex items-center gap-3",children:[l.jsx("div",{className:"w-10 h-10 rounded-lg shadow-inner",style:{backgroundColor:Se.rooms[a]}}),l.jsxs("div",{children:[l.jsx("div",{className:"text-sm font-medium text-gray-800",children:Xc[a]}),l.jsx("div",{className:"text-xs text-gray-400",children:Se.rooms[a]})]})]})]}),l.jsx("div",{className:"px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500",children:"Select a color, then click inside walls to fill"})]}):null}function xp({icon:i,label:u,isActive:a,isHighlighted:d,onClick:f,showIndicator:m}){return l.jsxs("button",{onClick:f,className:`
        relative group w-14 h-14 flex flex-col items-center justify-center
        transition-all duration-300 ease-out cursor-pointer
        ${a?"bg-accent/10 text-accent ring-1 ring-accent/20 z-10":"bg-transparent text-primary/60 hover:bg-primary/5 hover:text-primary"}
        ${d&&!a?"animate-pulse ring-2 ring-accent/50 z-20":""}
      `,"aria-label":u,"aria-pressed":a,children:[l.jsx("div",{className:`transition-transform duration-300 ${a?"-translate-y-1":"group-hover:-translate-y-0.5"}`,children:i}),l.jsx("span",{className:`
        text-[10px] mt-0.5 font-display tracking-wider scale-90 transition-all duration-300
        ${a?"font-bold opacity-100":"font-medium opacity-60 group-hover:opacity-90"}
      `,children:u}),a&&l.jsx("div",{className:"absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent animate-in fade-in zoom-in duration-300"}),m]})}function vp(){const{currentTool:i,setTool:u,roomColorIndex:a}=dr(),{undo:d,redo:f,canUndo:m,canRedo:y}=sa(),{pauseGame:h,onboardingStep:L}=kn(),C=(N=>{switch(N){case"draw-walls":return"wall";case"select-fill":return"fill";default:return null}})(L),[k,z]=M.useState(!1),[B,I]=M.useState(!1),g=N=>{N==="furniture"?(z(!k),I(!1)):N==="fill"?(I(!B),z(!1)):(z(!1),I(!1)),u(N)},F=[{tool:"select",icon:l.jsx(yd,{size:20,className:"stroke-[1.5]"}),label:"Select"},{tool:"wall",icon:l.jsx(da,{size:20,className:"stroke-[1.5]"}),label:"Wall"},{tool:"erase",icon:l.jsx(_d,{size:20,className:"stroke-[1.5]"}),label:"Erase"},{tool:"fill",icon:l.jsx(is,{size:20,className:"stroke-[1.5]"}),label:"Fill",indicator:l.jsx("div",{className:"absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full border border-white/40 shadow-sm ring-1 ring-black/5",style:{backgroundColor:Se.rooms[a]}})},{tool:"door",icon:l.jsx(hd,{size:20,className:"stroke-[1.5]"}),label:"Door"},{tool:"window",icon:l.jsx(Gm,{size:20,className:"stroke-[1.5]"}),label:"Wind"},{tool:"furniture",icon:l.jsx(md,{size:20,className:"stroke-[1.5]"}),label:"Item",indicator:k?l.jsx("div",{className:"absolute right-2 top-2 w-1.5 h-1.5 bg-accent rounded-full animate-pulse"}):null},{tool:"label",icon:l.jsx(ap,{size:20,className:"stroke-[1.5]"}),label:"Text"}];return l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10 select-none",children:[l.jsx("div",{className:"bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-primary/5 flex flex-col divide-y divide-primary/5",children:F.map(({tool:N,icon:ge,label:xe,indicator:oe})=>l.jsx(xp,{tool:N,icon:ge,label:xe,isActive:i===N,isHighlighted:C===N,onClick:()=>g(N),showIndicator:oe},N))}),l.jsxs("div",{className:"bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-primary/5 flex flex-col divide-y divide-primary/5",children:[l.jsx("button",{onClick:d,disabled:!m(),className:`
              w-14 h-12 flex items-center justify-center transition-colors
              ${m()?"text-primary/70 hover:bg-primary/5 hover:text-primary":"text-primary/20 cursor-not-allowed"}
            `,"aria-label":"Undo",children:l.jsx(up,{size:18,className:"stroke-[1.5]"})}),l.jsx("button",{onClick:f,disabled:!y(),className:`
              w-14 h-12 flex items-center justify-center transition-colors
              ${y()?"text-primary/70 hover:bg-primary/5 hover:text-primary":"text-primary/20 cursor-not-allowed"}
            `,"aria-label":"Redo",children:l.jsx(op,{size:18,className:"stroke-[1.5]"})}),l.jsx("button",{className:"w-14 h-12 text-primary/70 hover:bg-primary/5 hover:text-primary transition-colors flex items-center justify-center","aria-label":"Save design",children:l.jsx(ca,{size:18,className:"stroke-[1.5]"})}),l.jsx("button",{onClick:h,className:"w-14 h-12 text-primary/70 hover:bg-primary/5 hover:text-primary transition-colors flex items-center justify-center","aria-label":"Pause",children:l.jsx(tp,{size:18,className:"stroke-[1.5]"})})]})]}),l.jsx(yp,{isOpen:k,onClose:()=>z(!1)}),l.jsx(gp,{isOpen:B,onClose:()=>I(!1)})]})}function wp(){return l.jsx("div",{className:"absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 shadow-2xl z-10 select-none",children:l.jsxs("div",{className:"flex items-center gap-4 text-xs text-white/60 font-mono",children:[l.jsxs("div",{className:"flex items-center gap-1.5",children:[l.jsx(ep,{size:12,className:"text-blue-400"}),l.jsx("span",{children:"Click to paint"})]}),l.jsxs("div",{className:"flex items-center gap-1.5",children:[l.jsx(ua,{size:12,className:"text-blue-400"}),l.jsx("span",{children:"Drag to view"})]}),l.jsxs("div",{className:"flex items-center gap-1.5",children:[l.jsx(fa,{size:12,className:"text-blue-400"}),l.jsx("span",{children:"Scroll"})]}),l.jsxs("div",{className:"flex items-center gap-1.5",children:[l.jsx(gd,{size:12,className:"text-blue-400"}),l.jsx("span",{children:"2x Click rotate"})]})]})})}function kp(){const{houseType:i,cells:u,rooms:a}=ct(),d=oa(i),f=Array.from(u.values()).filter(y=>y.type==="wall").length,m=a.reduce((y,h)=>y+h.area,0);return l.jsxs("div",{className:"absolute top-6 left-6 right-24 flex items-center justify-between z-10 select-none pointer-events-none",children:[l.jsxs("div",{className:"pointer-events-auto bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] px-8 py-3 shadow-xl ring-1 ring-primary/5 flex items-center gap-8 text-primary animate-fade-in",children:[l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("div",{className:"w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary",children:l.jsx(cs,{size:16,className:"stroke-[2]"})}),l.jsx("span",{className:"font-display font-bold tracking-tight text-lg text-primary",children:d.name})]}),l.jsx("div",{className:"h-8 w-px bg-primary/10"}),l.jsxs("div",{className:"flex items-center gap-6",children:[l.jsxs("div",{className:"flex flex-col",children:[l.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5",children:"Dimensions"}),l.jsxs("span",{className:"font-sans text-sm font-medium text-primary",children:[l.jsxs("span",{className:"text-accent font-bold",children:[d.gridWidth,"'"]})," ","×"," ",l.jsxs("span",{className:"text-accent font-bold",children:[d.gridHeight,"'"]})]})]}),l.jsx("div",{className:"w-px h-6 bg-primary/5"}),l.jsxs("div",{className:"flex flex-col",children:[l.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5",children:"Walls"}),l.jsx("span",{className:"font-sans text-sm font-bold text-primary",children:f})]}),l.jsx("div",{className:"w-px h-6 bg-primary/5"}),l.jsxs("div",{className:"flex flex-col",children:[l.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5",children:"Total Area"}),l.jsxs("span",{className:"font-sans text-sm font-medium text-primary",children:[l.jsx("span",{className:"text-accent font-bold",children:m})," ",l.jsx("span",{className:"text-[10px] text-text-muted",children:"FT²"})]})]})]})]}),l.jsxs("div",{className:"pointer-events-auto bg-surface/90 backdrop-blur-sm border border-white/50 rounded-full px-4 py-2 shadow-sm flex items-center gap-2",children:[l.jsxs("div",{className:"relative flex items-center justify-center w-2 h-2",children:[l.jsx("div",{className:"absolute w-full h-full bg-emerald-500 rounded-full animate-ping opacity-75"}),l.jsx("div",{className:"relative w-1.5 h-1.5 bg-emerald-500 rounded-full"})]}),l.jsx("span",{className:"text-[10px] font-bold text-primary/40 uppercase tracking-widest font-display",children:"Auto-saved"})]})]})}function bp(){const{gameState:i,resumeGame:u,returnToMenu:a,setShowTutorial:d}=kn();return i!=="paused"?null:l.jsx("div",{className:"fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50",children:l.jsxs("div",{className:"bg-white rounded-2xl p-8 shadow-2xl max-w-sm w-full mx-4 animate-fade-in",children:[l.jsx("h2",{className:"text-2xl font-bold text-text-primary text-center mb-6",children:"Paused"}),l.jsxs("div",{className:"flex flex-col gap-3",children:[l.jsxs("button",{onClick:u,className:`flex items-center justify-center gap-3 w-full py-4 bg-primary text-white
              rounded-xl font-semibold hover:bg-primary/90 transition-colors cursor-pointer`,children:[l.jsx(rp,{size:24}),"Resume"]}),l.jsxs("button",{className:`flex items-center justify-center gap-3 w-full py-4 bg-success text-white
              rounded-xl font-semibold hover:bg-success/90 transition-colors cursor-pointer`,children:[l.jsx(ca,{size:24}),"Save Design"]}),l.jsxs("button",{onClick:()=>{d(!0),u()},className:`flex items-center justify-center gap-3 w-full py-4 bg-white text-text-primary
              border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors cursor-pointer`,children:[l.jsx(aa,{size:24}),"Tutorial"]}),l.jsxs("button",{onClick:a,className:`flex items-center justify-center gap-3 w-full py-4 bg-white text-danger
              border-2 border-danger rounded-xl font-semibold hover:bg-danger/10 transition-colors cursor-pointer`,children:[l.jsx(cs,{size:24}),"Exit to Menu"]})]})]})})}const wd=2,kd=5,Sp={"bed-single":150,"bed-double":300,nightstand:50,sofa:400,"sofa-2":500,"sofa-3":600,"sofa-chair":250,chair:75,"office-chair":150,stool:40,table:200,"table-2":350,desk:250,bookcase:120,"bookcase-books":150,closet:400,"closet-short":250,"door-1":100,"door-2":150,"door-3":200,toilet:200,sink:150,shower:500,stove:600,fridge:800,counter:300};function bd(){const i=ct(d=>d.rooms),u=ct(d=>d.furniture),a=us(d=>d.budgetCap);return M.useMemo(()=>{const d=i.reduce((k,z)=>k+z.area,0),f=i.reduce((k,z)=>k+z.perimeter,0),m=u.reduce((k,z)=>k+Sp[z.type],0),y=d*wd,h=f*kd,L=y+h+m,b=a!==null&&L>a,C=a!==null?a-L:null;return{flooringCost:y,wallCost:h,furnitureCost:m,totalCost:L,budgetCap:a,isOverBudget:b,remainingBudget:C}},[i,u,a])}const Sd="THDS_",Cd="local",jd=i=>`${Sd}design_${Cd}_${i}`,Nd=()=>`${Sd}designs_${Cd}`;function Cp(i,u,a,d,f,m,y,h){const L=Date.now(),b={id:i,name:u,houseType:a,cells:Object.fromEntries(d),rooms:f,furniture:m,doors:y,windows:h,questions:[],createdAt:L,updatedAt:L},C=jp(i);C&&(b.createdAt=C.createdAt,b.questions=C.questions),localStorage.setItem(jd(i),JSON.stringify(b));const k=Np();return k.includes(i)||(k.push(i),localStorage.setItem(Nd(),JSON.stringify(k))),b}function jp(i){const u=localStorage.getItem(jd(i));if(!u)return null;try{return JSON.parse(u)}catch{return null}}function Np(){const i=localStorage.getItem(Nd());if(!i)return[];try{return JSON.parse(i)}catch{return[]}}function Ep(i){const u={...i,exportedAt:new Date().toISOString(),version:"1.0"};return JSON.stringify(u,null,2)}function Lp(i){const u=Ep(i),a=new Blob([u],{type:"application/json"}),d=URL.createObjectURL(a),f=document.createElement("a");f.href=d,f.download=`${i.name.replace(/\s+/g,"_")}_${i.id}.json`,document.body.appendChild(f),f.click(),document.body.removeChild(f),URL.revokeObjectURL(d)}function Mp({onOpenQuestionCreator:i,onOpenMathChallenge:u,onOpenSaveLoad:a}){const{rooms:d,houseType:f,cells:m,furniture:y,doors:h,windows:L}=ct(),{isOverBudget:b,budgetCap:C}=bd(),k=d.length>0,z=k&&!b,B=()=>{const I=`design_${Date.now()}`,g=Cp(I,"My Tiny House",f,m,d,y,h,L);Lp(g)};return l.jsxs("div",{className:"absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 select-none",children:[l.jsxs("div",{className:"relative group",children:[l.jsxs("button",{onClick:u,disabled:!z,className:`
            relative flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 text-sm font-display font-bold uppercase tracking-wider
            transition-all duration-200 overflow-hidden shadow-lg
            ${z?"bg-accent text-white border-accent/80 hover:bg-accent/90 hover:border-accent hover:shadow-xl hover:scale-[1.02]":b?"bg-red-500/10 text-red-500/70 border-red-500/30 cursor-not-allowed":"bg-primary/10 text-primary/30 border-primary/10 cursor-not-allowed"}
          `,children:[b&&k?l.jsx(Xm,{size:16,className:"animate-pulse"}):l.jsx(Jm,{size:16}),"Challenge"]}),b&&k&&C&&l.jsxs("div",{className:"absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-red-500 text-white text-xs font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none",children:[l.jsx("div",{className:"absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-red-500 rotate-45"}),"Over budget! Stay under $",C.toLocaleString()]})]}),l.jsxs("div",{className:"flex bg-surface/95 backdrop-blur-md border border-white/50 rounded-xl overflow-hidden divide-x divide-primary/10 shadow-lg",children:[l.jsx("button",{onClick:i,disabled:!k,title:"Create Question",className:`
              p-2.5 transition-colors
              ${k?"text-primary/70 hover:text-primary hover:bg-primary/5":"text-primary/20 cursor-not-allowed"}
            `,children:l.jsx(na,{size:18})}),a&&l.jsx("button",{onClick:a,title:"Save / Load Design",className:"p-2.5 text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors",children:l.jsx(ca,{size:18})}),l.jsxs("button",{className:"flex items-center gap-2 px-4 py-2.5 text-xs font-display font-semibold uppercase tracking-wide text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors",children:[l.jsx(cp,{size:16}),l.jsx("span",{className:"hidden sm:inline",children:"Partner"})]}),l.jsx("button",{onClick:B,className:"p-2.5 text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors",title:"Export Design",children:l.jsx(qm,{size:18})})]})]})}function Tp({isOpen:i,onClose:u}){const{rooms:a}=ct(),[d,f]=M.useState(null),[m,y]=M.useState("area"),[h,L]=M.useState(!1);if(!i)return null;const b=()=>{if(!d)return;const C={id:`q_${Date.now()}`,type:m,roomId:d.id,prompt:m==="area"?`What is the area of this ${d.label||"room"}?`:`What is the perimeter of this ${d.label||"room"}?`,answer:m==="area"?d.area:d.perimeter,unit:m==="area"?"ft²":"ft",createdAt:Date.now()};console.log("Question created:",C),L(!0)};return l.jsx("div",{className:"fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full animate-fade-in",children:[l.jsxs("div",{className:"flex items-center justify-between px-6 py-4 border-b border-gray-100",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(na,{className:"text-primary",size:24}),l.jsx("h2",{className:"text-xl font-bold text-text-primary",children:"Create Question"})]}),l.jsx("button",{onClick:u,className:"p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer",children:l.jsx(Qo,{size:20,className:"text-gray-500"})})]}),l.jsxs("div",{className:"p-6 space-y-6",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select a Room"}),a.length===0?l.jsxs("div",{className:"p-4 bg-warning/10 rounded-lg text-warning text-sm flex items-center gap-2",children:[l.jsx(aa,{size:16}),"Use the Fill tool to create rooms first"]}):l.jsx("div",{className:"grid grid-cols-2 gap-2",children:a.map(C=>l.jsxs("button",{onClick:()=>f(C),className:`
                      p-3 rounded-lg border-2 text-left transition-all cursor-pointer
                      ${(d==null?void 0:d.id)===C.id?"border-primary bg-primary/5":"border-gray-200 hover:border-gray-300"}
                    `,children:[l.jsx("div",{className:"w-6 h-6 rounded mb-1",style:{backgroundColor:C.color}}),l.jsx("div",{className:"text-sm font-medium text-gray-800",children:C.label||`Room ${a.indexOf(C)+1}`}),l.jsxs("div",{className:"text-xs text-gray-500",children:[C.area," ft² • ",C.perimeter," ft perimeter"]})]},C.id))})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Question Type"}),l.jsxs("div",{className:"flex gap-3",children:[l.jsxs("button",{onClick:()=>y("area"),className:`
                  flex-1 p-4 rounded-xl border-2 transition-all cursor-pointer
                  ${m==="area"?"border-primary bg-primary/5":"border-gray-200 hover:border-gray-300"}
                `,children:[l.jsx(na,{size:24,className:m==="area"?"text-primary":"text-gray-400"}),l.jsx("div",{className:"mt-2 font-medium text-gray-800",children:"Area"}),l.jsx("div",{className:"text-xs text-gray-500",children:"Square feet (ft²)"})]}),l.jsxs("button",{onClick:()=>y("perimeter"),className:`
                  flex-1 p-4 rounded-xl border-2 transition-all cursor-pointer
                  ${m==="perimeter"?"border-primary bg-primary/5":"border-gray-200 hover:border-gray-300"}
                `,children:[l.jsx(lp,{size:24,className:m==="perimeter"?"text-primary":"text-gray-400"}),l.jsx("div",{className:"mt-2 font-medium text-gray-800",children:"Perimeter"}),l.jsx("div",{className:"text-xs text-gray-500",children:"Linear feet (ft)"})]})]})]}),d&&l.jsxs("div",{className:"p-4 bg-gray-50 rounded-xl",children:[l.jsx("div",{className:"text-sm font-medium text-gray-700 mb-2",children:"Question Preview"}),l.jsx("div",{className:"text-gray-800",children:m==="area"?`What is the area of this ${d.label||"room"}?`:`What is the perimeter of this ${d.label||"room"}?`}),h&&l.jsxs("div",{className:"mt-2 p-2 bg-success/10 rounded-lg text-success font-medium",children:["Answer: ",m==="area"?d.area:d.perimeter," ",m==="area"?"ft²":"ft"]})]})]}),l.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 flex gap-3",children:[l.jsx("button",{onClick:u,className:`flex-1 py-3 rounded-xl border-2 border-gray-200 font-medium text-gray-700
              hover:bg-gray-50 transition-colors cursor-pointer`,children:"Cancel"}),l.jsxs("button",{onClick:b,disabled:!d,className:`
              flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2
              transition-colors cursor-pointer
              ${d?"bg-primary text-white hover:bg-primary/90":"bg-gray-200 text-gray-400 cursor-not-allowed"}
            `,children:[l.jsx(pd,{size:20}),"Create Question"]})]})]})})}const zp=(i,u)=>{const a=i.label||`Room ${u+1}`;return{id:`area_${i.id}_${Date.now()}`,type:"area",roomId:i.id,roomLabel:a,roomColor:i.color,prompt:`Calculate the area of the ${a.toLowerCase()}. The room contains ${i.cells.length} square feet cells.`,hint:"Area is calculated by counting the total number of square feet. Each cell is 1 ft × 1 ft = 1 ft².",correctAnswer:i.area,unit:"ft²",userAnswer:null,isCorrect:null,showHint:!1}},Pp=(i,u)=>{const a=i.label||`Room ${u+1}`;return{id:`perimeter_${i.id}_${Date.now()}`,type:"perimeter",roomId:i.id,roomLabel:a,roomColor:i.color,prompt:`Calculate the perimeter of the ${a.toLowerCase()}. Count the outer edges of the room.`,hint:"Perimeter is the total length around the outside of the room. Count each exposed edge (1 ft each) on the boundary of the room.",correctAnswer:i.perimeter,unit:"ft",userAnswer:null,isCorrect:null,showHint:!1}},Ip=Vr((i,u)=>({currentChallenge:null,challengeHistory:[],startChallenge:a=>{if(a.length===0)return;const d=a.length>1?Math.floor(Math.random()*a.length):0,f=a[d],m=[zp(f,d),Pp(f,d)],y={id:`challenge_${Date.now()}`,questions:m,currentQuestionIndex:0,isComplete:!1,score:0,totalQuestions:m.length,startedAt:Date.now(),completedAt:null};i({currentChallenge:y})},submitAnswer:(a,d)=>{const{currentChallenge:f}=u();if(!f)return;const m=f.questions[a];if(!m)return;const y=d===m.correctAnswer,h=[...f.questions];h[a]={...m,userAnswer:d,isCorrect:y};const L=h.filter(b=>b.isCorrect===!0).length;i({currentChallenge:{...f,questions:h,score:L}})},toggleHint:a=>{const{currentChallenge:d}=u();if(!d)return;const f=[...d.questions],m=f[a];m&&(f[a]={...m,showHint:!m.showHint},i({currentChallenge:{...d,questions:f}}))},nextQuestion:()=>{const{currentChallenge:a}=u();if(!a)return;const d=Math.min(a.currentQuestionIndex+1,a.questions.length-1);i({currentChallenge:{...a,currentQuestionIndex:d}})},previousQuestion:()=>{const{currentChallenge:a}=u();if(!a)return;const d=Math.max(a.currentQuestionIndex-1,0);i({currentChallenge:{...a,currentQuestionIndex:d}})},completeChallenge:()=>{const{currentChallenge:a,challengeHistory:d}=u();if(!a)return;const f={...a,isComplete:!0,completedAt:Date.now()};i({currentChallenge:f,challengeHistory:[...d,f]})},resetChallenge:()=>{i({currentChallenge:null})}}));function Dp({isOpen:i,onClose:u}){const{rooms:a}=ct(),{currentChallenge:d,startChallenge:f}=Ip(),m=M.useRef(!1);return M.useEffect(()=>{i||(m.current=!1)},[i]),M.useEffect(()=>{i&&!d&&a.length>0&&!m.current&&(f(a),m.current=!0)},[i,d,a,f]),M.useEffect(()=>{if(i&&a.length>0&&!d){const y=setTimeout(()=>u(),100);return()=>clearTimeout(y)}},[i,d,a.length,u]),i&&a.length===0?l.jsx("div",{className:"fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fade-in",children:[l.jsx("div",{className:"w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4",children:l.jsx(aa,{size:32,className:"text-amber-600"})}),l.jsx("h2",{className:"text-xl font-bold text-gray-800 mb-2",children:"No Rooms Yet"}),l.jsx("p",{className:"text-gray-600 mb-6",children:"Use the Fill tool to create rooms in your tiny house design before starting a math challenge."}),l.jsx("button",{onClick:u,className:`w-full py-3 rounded-xl bg-primary text-white font-medium
              hover:bg-primary/90 transition-colors cursor-pointer`,children:"Back to Design"})]})}):null}const Ki=[{title:"Welcome to Tiny House Design!",description:"Design your own tiny house floor plan and learn about area and perimeter along the way.",icon:null,image:null},{title:"Draw Walls",description:"Select the Wall tool and click or drag on the grid to draw walls. Walls are the foundation of your rooms.",icon:l.jsx(da,{size:48,className:"text-primary"})},{title:"Erase Mistakes",description:"Made a mistake? Use the Eraser tool to remove walls or other elements from your design.",icon:l.jsx(_d,{size:48,className:"text-primary"})},{title:"Fill Rooms",description:"Use the Fill tool to color enclosed areas. Each room will automatically calculate its area and perimeter!",icon:l.jsx(is,{size:48,className:"text-primary"})},{title:"Add Furniture",description:"Select the Items tool to open the furniture library. Click on furniture to add it to your design.",icon:l.jsx(md,{size:48,className:"text-primary"})},{title:"Navigate Your Design",description:"Use two fingers to rotate the view, pinch to zoom, and scroll to move around your design.",icon:l.jsxs("div",{className:"flex gap-4",children:[l.jsx(ua,{size:32,className:"text-primary"}),l.jsx(fa,{size:32,className:"text-primary"})]})},{title:"You're Ready!",description:"Start designing your tiny house. When you create rooms, you can generate math questions about area and perimeter.",icon:null}];function Op(){const{showTutorial:i,setShowTutorial:u,startOnboarding:a,hasCompletedOnboarding:d}=kn(),{rooms:f}=ct(),[m,y]=M.useState(0);if(!i||f.length>0||d)return null;const h=Ki[m],L=m===0,b=m===Ki.length-1,C=()=>{b?(u(!1),y(0),a()):y(m+1)},k=()=>{L||y(m-1)},z=()=>{u(!1),y(0),a()};return l.jsx("div",{className:"fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4",children:l.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-lg w-full animate-fade-in overflow-hidden",children:[l.jsx("button",{onClick:z,className:"absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer",children:l.jsx(Qo,{size:20,className:"text-gray-400"})}),l.jsxs("div",{className:"p-8 text-center",children:[h.icon&&l.jsx("div",{className:"mb-6 flex justify-center",children:l.jsx("div",{className:"w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center",children:h.icon})}),l.jsx("div",{className:"flex justify-center gap-1.5 mb-6",children:Ki.map((B,I)=>l.jsx("div",{className:`w-2 h-2 rounded-full transition-colors ${I===m?"bg-primary":"bg-gray-200"}`},I))}),l.jsx("h2",{className:"text-2xl font-bold text-text-primary mb-3",children:h.title}),l.jsx("p",{className:"text-gray-600 leading-relaxed",children:h.description})]}),l.jsxs("div",{className:"px-8 py-4 bg-gray-50 flex items-center justify-between",children:[l.jsx("button",{onClick:z,className:"text-gray-500 hover:text-gray-700 font-medium cursor-pointer",children:"Skip Tutorial"}),l.jsxs("div",{className:"flex gap-3",children:[!L&&l.jsxs("button",{onClick:k,className:`px-4 py-2 rounded-lg border-2 border-gray-200 font-medium text-gray-700
                  hover:bg-gray-100 transition-colors flex items-center gap-1 cursor-pointer`,children:[l.jsx(Wm,{size:18}),"Back"]}),l.jsxs("button",{onClick:C,className:`px-6 py-2 rounded-lg bg-primary text-white font-medium
                hover:bg-primary/90 transition-colors flex items-center gap-1 cursor-pointer`,children:[b?"Get Started":"Next",!b&&l.jsx(Qm,{size:18})]})]})]})]})})}const $p={"draw-walls":{title:"Draw Walls",description:"Click and drag on the grid to create your enclosure. Form a complete shape with at least 4 walls.",icon:l.jsx(da,{size:32,strokeWidth:1.5}),hint:"Start with a simple rectangle"},"select-fill":{title:"Select Fill Tool",description:"Select the paint bucket tool from the toolbar to begin defining your interior spaces.",icon:l.jsx(is,{size:32,strokeWidth:1.5}),hint:"Locate the paint bucket icon"},"fill-room":{title:"Define Room",description:"Click inside your enclosed walls to establish a room. We'll automatically calculate area and perimeter.",icon:l.jsx(is,{size:32,strokeWidth:1.5}),hint:"Click inside the walls"},complete:{title:"Room Created",description:"Excellent work. Your space is now defined. Continue building to expand your architectural vision.",icon:l.jsx(sp,{size:32,strokeWidth:1.5}),hint:""}};function Rp(){const{onboardingStep:i,setOnboardingStep:u,completeOnboarding:a,showTutorial:d}=kn(),{cells:f,rooms:m}=ct(),{currentTool:y}=dr(),[h,L]=M.useState(0),[b,C]=M.useState(!1);if(M.useEffect(()=>{let g=0;f.forEach(F=>{F.type==="wall"&&g++}),L(g)},[f]),M.useEffect(()=>{if(i==="draw-walls"&&h>=4){const g=setTimeout(()=>{u("select-fill")},500);return()=>clearTimeout(g)}},[i,h,u]),M.useEffect(()=>{i==="select-fill"&&y==="fill"&&u("fill-room")},[i,y,u]),M.useEffect(()=>{i==="fill-room"&&m.length>0&&(u("complete"),C(!0))},[i,m.length,u]),M.useEffect(()=>{if(i==="complete"){const g=setTimeout(()=>{a()},4e3);return()=>clearTimeout(g)}},[i,a]),!i||d)return null;const k=$p[i],z=i==="draw-walls"?1:i==="select-fill"?2:i==="fill-room"?3:4,B=()=>{a()},I=()=>{a()};return l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-slide-up w-full max-w-lg px-4",children:l.jsxs("div",{className:"bg-surface/95 backdrop-blur-md rounded-[2rem] shadow-2xl p-8 relative border border-white/50 ring-1 ring-primary/5",children:[i!=="complete"&&l.jsx("button",{onClick:B,className:"absolute top-6 right-6 p-2 rounded-full hover:bg-primary/5 transition-colors cursor-pointer group",title:"Skip tutorial",children:l.jsx(Qo,{size:18,className:"text-primary/40 group-hover:text-primary transition-colors",strokeWidth:1.5})}),l.jsxs("div",{className:"flex items-start gap-6",children:[l.jsx("div",{className:`
              w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-500
              ${i==="complete"?"bg-accent/10 text-accent":"bg-primary/5 text-primary"}
            `,children:k.icon}),l.jsxs("div",{className:"flex-1 min-w-0 pt-1",children:[l.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[i!=="complete"&&l.jsxs("span",{className:"text-[10px] font-bold tracking-widest uppercase text-accent bg-accent/10 px-2 py-1 rounded-full",children:["Step ",z,"/3"]}),l.jsx("h3",{className:"font-display text-2xl font-bold text-primary",children:k.title})]}),l.jsx("p",{className:"font-sans text-text-muted leading-relaxed text-base",children:k.description}),k.hint&&l.jsxs("div",{className:"mt-4 flex items-center gap-2 text-primary/80 font-medium text-sm bg-white/50 px-3 py-1.5 rounded-lg inline-flex border border-primary/5",children:[l.jsx(Wc,{size:14}),k.hint]})]})]}),i!=="complete"&&l.jsx("div",{className:"mt-8 flex gap-2",children:["draw-walls","select-fill","fill-room"].map((g,F)=>{const N=z>F+1,ge=z===F+1;return l.jsx("div",{className:`
                      h-1 flex-1 rounded-full transition-all duration-500
                      ${N?"bg-accent":ge?"bg-primary":"bg-primary/10"}
                    `},g)})}),i==="complete"&&l.jsxs("button",{onClick:I,className:`mt-6 w-full py-4 bg-primary text-white rounded-xl font-medium tracking-wide
                hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 
                flex items-center justify-center gap-2 cursor-pointer group`,children:[l.jsx(Vm,{size:20,className:"group-hover:scale-110 transition-transform"}),"Start Designing"]})]})}),i==="select-fill"&&l.jsx("div",{className:"absolute right-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none",children:l.jsx("div",{className:"animate-pulse-soft flex items-center gap-3",children:l.jsxs("div",{className:"bg-primary text-white px-4 py-2.5 rounded-xl shadow-xl text-sm font-bold tracking-wide flex items-center gap-2 font-display",children:[l.jsx("span",{className:"font-sans",children:"Select Tool"}),l.jsx(Wc,{size:16})]})})}),b&&l.jsx("div",{className:"fixed inset-0 pointer-events-none z-30",children:[...Array(25)].map((g,F)=>l.jsx("div",{className:"absolute animate-confetti",style:{left:`${Math.random()*100}%`,top:"-20px",animationDelay:`${Math.random()*.5}s`,animationDuration:`${1.5+Math.random()}s`},children:l.jsx("div",{className:"w-2.5 h-2.5 rounded-sm shadow-sm",style:{backgroundColor:["#2c4a3b","#d27d56","#e8dcc8","#b2d8d8","#ecc94b"][F%5],transform:`rotate(${Math.random()*360}deg)`}})},F))})]})}const Vc={1:"Starter",2:"Easy",3:"Medium",4:"Hard",5:"Expert"},Ed=M.memo(function({value:u,prefix:a="$"}){const[d,f]=M.useState(u),m=M.useRef(u),y=M.useRef();return M.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){f(u);return}const L=m.current,b=u,C=300,k=performance.now(),z=B=>{const I=B-k,g=Math.min(I/C,1),F=1-Math.pow(1-g,3),N=L+(b-L)*F;f(Math.round(N)),g<1&&(y.current=requestAnimationFrame(z))};return y.current=requestAnimationFrame(z),m.current=u,()=>{y.current&&cancelAnimationFrame(y.current)}},[u]),l.jsxs("span",{className:"tabular-nums",children:[a,d.toLocaleString()]})});function Bp({size:i=14,color:u}){return l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:u,strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[l.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}),l.jsx("path",{d:"M3 9h18"}),l.jsx("path",{d:"M3 15h18"}),l.jsx("path",{d:"M9 3v18"}),l.jsx("path",{d:"M15 3v18"})]})}function qi({icon:i,label:u,quantity:a,rate:d,cost:f,color:m}){const y=Math.min(f/1e3*100,100);return l.jsxs("div",{className:"group relative",children:[l.jsx("div",{className:"absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200",style:{backgroundColor:`${m}08`}}),l.jsxs("div",{className:"relative flex items-center gap-3 py-2 px-2 -mx-2 rounded-xl transition-colors duration-200 cursor-default",children:[l.jsx("div",{className:"w-8 h-8 rounded-[10px] flex items-center justify-center transition-transform duration-200 group-hover:scale-105",style:{backgroundColor:`${m}15`},children:l.jsx(i,{size:14,color:m})}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[l.jsx("span",{className:"text-xs font-semibold text-primary truncate",children:u}),l.jsx("span",{className:"text-[10px] text-text-muted font-medium tabular-nums",children:d?`${a} × $${d}`:`${a} items`})]}),l.jsx("div",{className:"mt-1.5 h-1 bg-primary/5 rounded-full overflow-hidden",children:l.jsx("div",{className:"h-full rounded-full transition-all duration-500 ease-out",style:{width:`${y}%`,backgroundColor:m,opacity:.6}})})]}),l.jsx("div",{className:"text-sm font-bold tabular-nums transition-colors duration-200",style:{color:m},children:l.jsx(Ed,{value:f})})]})]})}function Ap(){const{flooringCost:i,wallCost:u,furnitureCost:a,totalCost:d,budgetCap:f,isOverBudget:m}=bd(),y=ct(oe=>oe.rooms),h=ct(oe=>oe.furniture),{currentLevel:L,setLevel:b,budgetEnabled:C,toggleBudgetEnabled:k}=us(),[z,B]=M.useState(!1),I=y.reduce((oe,Ye)=>oe+Ye.area,0),g=y.reduce((oe,Ye)=>oe+Ye.perimeter,0),F=h.length,N=f?d/f*100:0,ge=()=>f?m?"border-red-400/70 shadow-red-500/10":N>85?"border-amber-400/70 shadow-amber-500/10":"border-emerald-400/70 shadow-emerald-500/10":"border-white/50",xe=oe=>{b(oe),B(!1)};return l.jsx("div",{className:"absolute top-24 left-6 z-10 select-none pointer-events-none animate-fade-in",children:l.jsxs("div",{className:`
          pointer-events-auto
          bg-surface/95 backdrop-blur-md
          border-2 ${ge()}
          rounded-[1.5rem]
          px-5 py-4
          shadow-xl ring-1 ring-primary/5
          transition-all duration-300
          w-64
          ${m?"animate-pulse-subtle":""}
        `,children:[l.jsxs("div",{className:"flex items-center justify-between mb-3",children:[l.jsxs("div",{className:"flex items-center gap-2.5",children:[l.jsxs("div",{className:"relative",children:[l.jsx("div",{className:"w-8 h-8 rounded-[10px] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center",children:l.jsx(Zm,{size:15,className:"text-primary stroke-[2.5]"})}),l.jsx("div",{className:`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border-2 border-surface transition-colors ${C?m?"bg-red-500":"bg-emerald-500":"bg-gray-400"}`})]}),l.jsxs("div",{children:[l.jsx("span",{className:"font-display font-bold tracking-tight text-base text-primary block leading-tight",children:"Budget"}),l.jsx("span",{className:"text-[10px] text-text-muted font-medium uppercase tracking-wide",children:"Materials"})]})]}),l.jsxs("div",{className:"relative",children:[l.jsxs("button",{onClick:()=>B(!z),className:`
                flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide
                transition-all duration-200 cursor-pointer
                ${C?"bg-primary/10 text-primary hover:bg-primary/20":"bg-gray-200 text-gray-500 hover:bg-gray-300"}
              `,children:[C?Vc[L]:"Off",l.jsx(Um,{size:12,className:`transition-transform ${z?"rotate-180":""}`})]}),z&&l.jsxs("div",{className:"absolute top-full right-0 mt-1 bg-surface border border-white/50 rounded-xl shadow-xl overflow-hidden z-20 min-w-[120px]",children:[l.jsx("button",{onClick:()=>{k(),B(!1)},className:`
                    w-full px-3 py-2 text-left text-[10px] font-bold uppercase tracking-wide
                    transition-colors cursor-pointer border-b border-primary/10
                    ${C?"text-text-muted hover:bg-primary/5":"bg-primary/10 text-primary"}
                  `,children:C?"Turn Off":"Turn On"}),C&&Object.entries(Uo).map(([oe,Ye])=>l.jsxs("button",{onClick:()=>xe(Number(oe)),className:`
                      w-full px-3 py-2 text-left text-[10px] transition-colors cursor-pointer
                      flex items-center justify-between
                      ${L===Number(oe)?"bg-primary/10 text-primary font-bold":"text-text-muted hover:bg-primary/5"}
                    `,children:[l.jsx("span",{className:"uppercase tracking-wide",children:Vc[Number(oe)]}),l.jsxs("span",{className:"text-[9px] opacity-70",children:["$",Ye]})]},oe))]})]})]}),l.jsxs("div",{className:"space-y-1",children:[l.jsx(qi,{icon:cs,label:"Flooring",quantity:I,rate:wd,cost:i,color:"#2D5A3D"}),l.jsx(qi,{icon:Bp,label:"Walls",quantity:g,rate:kd,cost:u,color:"#8B5A2B"}),l.jsx(qi,{icon:xd,label:"Furniture",quantity:F,cost:a,color:"#C67B4E"})]}),l.jsxs("div",{className:"relative my-4",children:[l.jsx("div",{className:"h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"}),l.jsx("div",{className:"absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary/10 border border-primary/20"})]}),l.jsxs("div",{className:"flex items-center justify-between",children:[l.jsxs("div",{className:"flex flex-col",children:[l.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase",children:"Total"}),f&&l.jsxs("span",{className:"text-[10px] text-text-muted",children:["of $",f.toLocaleString()," budget"]})]}),l.jsx("div",{className:`
            text-xl font-display font-bold tracking-tight
            transition-colors duration-300
            ${m?"text-red-500":"text-accent"}
          `,children:l.jsx(Ed,{value:d})})]}),f&&l.jsxs("div",{className:"mt-3",children:[l.jsx("div",{className:"h-2 bg-primary/5 rounded-full overflow-hidden",children:l.jsx("div",{className:`
                  h-full rounded-full transition-all duration-500 ease-out
                  ${m?"bg-gradient-to-r from-red-400 to-red-500":N>85?"bg-gradient-to-r from-amber-400 to-amber-500":"bg-gradient-to-r from-emerald-400 to-emerald-500"}
                `,style:{width:`${Math.min(N,100)}%`}})}),l.jsxs("div",{className:"flex justify-between mt-1",children:[l.jsxs("span",{className:"text-[9px] text-text-muted",children:[N.toFixed(0),"% used"]}),m&&l.jsxs("span",{className:"text-[9px] text-red-500 font-semibold",children:["Over by $",(d-f).toLocaleString()]})]})]})]})})}function Fp({isOpen:i,onClose:u,onSave:a,onLoad:d}){const[f,m]=M.useState([]),[y,h]=M.useState(""),[L,b]=M.useState("save"),[C,k]=M.useState({used:0,total:0,percentage:0}),[z,B]=M.useState(null),I=ct(),g=kn(),F=us(),N=dr();M.useEffect(()=>{i&&(m(Xr()),k(Vi()))},[i]);const ge=()=>{if(!y.trim()){B({type:"error",message:"Please enter a design name"});return}const q=I.getSnapshot(),Ie=ud(q),lt={id:`design_${Date.now()}`,name:y.trim(),timestamp:Date.now(),designState:Ie,gameState:{selectedHouseType:g.selectedHouseType,hasCompletedOnboarding:g.hasCompletedOnboarding},budgetState:{currentLevel:F.currentLevel,budgetEnabled:F.budgetEnabled},toolState:{currentTool:N.currentTool,roomColorIndex:N.roomColorIndex}};zm(lt)?(B({type:"success",message:`Saved "${y}"`}),h(""),m(Xr()),k(Vi()),a==null||a(y),setTimeout(()=>B(null),2e3)):B({type:"error",message:"Failed to save. Storage may be full."})},xe=q=>{try{const Ie=cd(q.designState);I.restoreSnapshot(Ie),q.gameState.selectedHouseType&&g.selectHouseType(q.gameState.selectedHouseType),F.setLevel(q.budgetState.currentLevel),F.setBudgetEnabled(q.budgetState.budgetEnabled),N.setTool(q.toolState.currentTool),N.setRoomColorIndex(q.toolState.roomColorIndex),B({type:"success",message:`Loaded "${q.name}"`}),d==null||d(q.name),setTimeout(()=>{u(),B(null)},1e3)}catch(Ie){console.error("Failed to load design:",Ie),B({type:"error",message:"Failed to load design"})}},oe=(q,Ie)=>{confirm(`Delete design "${Ie}"?`)&&dd(q)&&(m(Xr()),k(Vi()),B({type:"success",message:`Deleted "${Ie}"`}),setTimeout(()=>B(null),2e3))},Ye=()=>{confirm("Clear the entire design? This cannot be undone.")&&(I.clearDesign(),B({type:"success",message:"Design cleared"}),setTimeout(()=>{u(),B(null)},1e3))},Xe=q=>new Date(q).toLocaleString("en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),H=q=>q<1024?`${q} B`:q<1024*1024?`${(q/1024).toFixed(1)} KB`:`${(q/(1024*1024)).toFixed(1)} MB`;return i?l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm",children:l.jsxs("div",{className:"bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col",children:[l.jsxs("div",{className:"p-6 border-b border-white/20",children:[l.jsxs("div",{className:"flex items-center justify-between mb-4",children:[l.jsx("h2",{className:"text-3xl font-display font-bold text-primary",children:"Save & Load"}),l.jsx("button",{onClick:u,className:"text-gray-600 hover:text-primary transition-colors text-2xl leading-none","aria-label":"Close",children:"×"})]}),l.jsxs("div",{className:"flex gap-2",children:[l.jsx("button",{onClick:()=>b("save"),className:`px-6 py-2 rounded-xl font-sans font-medium transition-all ${L==="save"?"bg-primary text-white shadow-md":"bg-white/50 text-gray-600 hover:bg-white/70"}`,children:"Save Design"}),l.jsx("button",{onClick:()=>b("load"),className:`px-6 py-2 rounded-xl font-sans font-medium transition-all ${L==="load"?"bg-primary text-white shadow-md":"bg-white/50 text-gray-600 hover:bg-white/70"}`,children:"Load Design"})]})]}),l.jsxs("div",{className:"flex-1 overflow-y-auto p-6",children:[z&&l.jsx("div",{className:`mb-4 p-4 rounded-xl font-sans ${z.type==="success"?"bg-green-100 text-green-800 border border-green-300":"bg-red-100 text-red-800 border border-red-300"}`,children:z.message}),L==="save"?l.jsxs("div",{className:"space-y-6",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block text-sm font-sans font-medium text-gray-700 mb-2",children:"Design Name"}),l.jsx("input",{type:"text",value:y,onChange:q=>h(q.target.value),onKeyDown:q=>{q.key==="Enter"&&ge()},placeholder:"My Tiny Home Design",className:"w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 font-sans"})]}),l.jsx("button",{onClick:ge,className:"w-full px-6 py-3 bg-primary text-white rounded-xl font-sans font-medium hover:bg-primary/90 transition-colors shadow-md",children:"💾 Save Current Design"}),l.jsxs("div",{className:"border-t border-gray-300 pt-4",children:[l.jsx("button",{onClick:Ye,className:"w-full px-6 py-3 bg-red-500 text-white rounded-xl font-sans font-medium hover:bg-red-600 transition-colors shadow-md",children:"🗑️ Clear Entire Design"}),l.jsx("p",{className:"text-xs text-gray-500 mt-2 text-center font-sans",children:"This will remove all walls, rooms, and furniture"})]}),l.jsxs("div",{className:"bg-white/50 p-4 rounded-xl",children:[l.jsxs("div",{className:"flex justify-between text-sm font-sans text-gray-600 mb-2",children:[l.jsx("span",{children:"Storage Usage"}),l.jsxs("span",{children:[H(C.used)," / ",H(C.total)]})]}),l.jsx("div",{className:"w-full h-2 bg-gray-200 rounded-full overflow-hidden",children:l.jsx("div",{className:`h-full transition-all ${C.percentage>80?"bg-red-500":C.percentage>60?"bg-amber-500":"bg-green-500"}`,style:{width:`${Math.min(C.percentage,100)}%`}})})]})]}):l.jsx("div",{className:"space-y-4",children:f.length===0?l.jsxs("div",{className:"text-center py-12 text-gray-500 font-sans",children:[l.jsx("p",{className:"text-lg",children:"No saved designs yet"}),l.jsx("p",{className:"text-sm mt-2",children:"Save your first design to see it here"})]}):f.sort((q,Ie)=>Ie.timestamp-q.timestamp).map(q=>l.jsx("div",{className:"bg-white/70 p-4 rounded-xl border border-gray-200 hover:border-primary/50 transition-colors",children:l.jsxs("div",{className:"flex items-start justify-between",children:[l.jsxs("div",{className:"flex-1",children:[l.jsx("h3",{className:"font-sans font-bold text-lg text-primary",children:q.name}),l.jsx("p",{className:"text-sm text-gray-500 font-sans mt-1",children:Xe(q.timestamp)}),l.jsxs("div",{className:"flex gap-3 text-xs text-gray-600 font-sans mt-2",children:[l.jsxs("span",{children:["🏠 ",q.designState.houseType]}),l.jsxs("span",{children:["🪑 ",q.designState.furniture.length," items"]}),l.jsxs("span",{children:["🎨 ",q.designState.rooms.length," rooms"]})]})]}),l.jsxs("div",{className:"flex gap-2",children:[l.jsx("button",{onClick:()=>xe(q),className:"px-4 py-2 bg-primary text-white rounded-lg font-sans text-sm hover:bg-primary/90 transition-colors",children:"Load"}),l.jsx("button",{onClick:()=>oe(q.id,q.name),className:"px-3 py-2 bg-red-500 text-white rounded-lg font-sans text-sm hover:bg-red-600 transition-colors","aria-label":"Delete",children:"🗑️"})]})]})},q.id))})]})]})}):null}var Yp=id(),Hp=`@keyframes styles-module__popupEnter___AuQDN {
  from {
    opacity: 0;
    transform: translateX(-50%) scale(0.95) translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) scale(1) translateY(0);
  }
}
@keyframes styles-module__popupExit___JJKQX {
  from {
    opacity: 1;
    transform: translateX(-50%) scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: translateX(-50%) scale(0.95) translateY(4px);
  }
}
@keyframes styles-module__shake___jdbWe {
  0%, 100% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(0);
  }
  20% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(-3px);
  }
  40% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(3px);
  }
  60% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(-2px);
  }
  80% {
    transform: translateX(-50%) scale(1) translateY(0) translateX(2px);
  }
}
.styles-module__popup___IhzrD {
  position: fixed;
  transform: translateX(-50%);
  width: 280px;
  padding: 0.75rem 1rem 14px;
  background: #1a1a1a;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
  cursor: default;
  z-index: 100001;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  will-change: transform, opacity;
  opacity: 0;
}
.styles-module__popup___IhzrD.styles-module__enter___L7U7N {
  animation: styles-module__popupEnter___AuQDN 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
.styles-module__popup___IhzrD.styles-module__entered___COX-w {
  opacity: 1;
  transform: translateX(-50%) scale(1) translateY(0);
}
.styles-module__popup___IhzrD.styles-module__exit___5eGjE {
  animation: styles-module__popupExit___JJKQX 0.15s ease-in forwards;
}
.styles-module__popup___IhzrD.styles-module__entered___COX-w.styles-module__shake___jdbWe {
  animation: styles-module__shake___jdbWe 0.25s ease-out;
}

.styles-module__header___wWsSi {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.styles-module__element___fTV2z {
  font-size: 0.75rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.65);
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.styles-module__headerToggle___WpW0b {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  flex: 1;
  min-width: 0;
  text-align: left;
}
.styles-module__headerToggle___WpW0b .styles-module__element___fTV2z {
  flex: 1;
}

.styles-module__chevron___ZZJlR {
  color: rgba(255, 255, 255, 0.5);
  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  flex-shrink: 0;
}
.styles-module__chevron___ZZJlR.styles-module__expanded___2Hxgv {
  transform: rotate(90deg);
}

.styles-module__stylesWrapper___pnHgy {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.styles-module__stylesWrapper___pnHgy.styles-module__expanded___2Hxgv {
  grid-template-rows: 1fr;
}

.styles-module__stylesInner___YYZe2 {
  overflow: hidden;
}

.styles-module__stylesBlock___VfQKn {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.375rem;
  padding: 0.5rem 0.625rem;
  margin-bottom: 0.5rem;
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.6875rem;
  line-height: 1.5;
}

.styles-module__styleLine___1YQiD {
  color: rgba(255, 255, 255, 0.85);
  word-break: break-word;
}

.styles-module__styleProperty___84L1i {
  color: #c792ea;
}

.styles-module__styleValue___q51-h {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__timestamp___Dtpsv {
  font-size: 0.625rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.35);
  font-variant-numeric: tabular-nums;
  margin-left: 0.5rem;
  flex-shrink: 0;
}

.styles-module__quote___mcMmQ {
  font-size: 0.6875rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 0.5rem;
  padding: 0.4rem 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 0.25rem;
  line-height: 1.45;
}

.styles-module__textarea___jrSae {
  width: 100%;
  padding: 0.5rem 0.625rem;
  font-size: 0.8125rem;
  font-family: inherit;
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  resize: none;
  outline: none;
  transition: border-color 0.15s ease;
}
.styles-module__textarea___jrSae:focus {
  border-color: #3c82f7;
}
.styles-module__textarea___jrSae.styles-module__green___99l3h:focus {
  border-color: #34C759;
}
.styles-module__textarea___jrSae::placeholder {
  color: rgba(255, 255, 255, 0.35);
}
.styles-module__textarea___jrSae::-webkit-scrollbar {
  width: 6px;
}
.styles-module__textarea___jrSae::-webkit-scrollbar-track {
  background: transparent;
}
.styles-module__textarea___jrSae::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.styles-module__actions___D6x3f {
  display: flex;
  justify-content: flex-end;
  gap: 0.375rem;
  margin-top: 0.5rem;
}

.styles-module__cancel___hRjnL,
.styles-module__submit___K-mIR {
  padding: 0.4rem 0.875rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 1rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
}

.styles-module__cancel___hRjnL {
  background: transparent;
  color: rgba(255, 255, 255, 0.5);
}
.styles-module__cancel___hRjnL:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}

.styles-module__submit___K-mIR {
  color: white;
}
.styles-module__submit___K-mIR:hover:not(:disabled) {
  filter: brightness(0.9);
}
.styles-module__submit___K-mIR:disabled {
  cursor: not-allowed;
}

.styles-module__light___6AaSQ.styles-module__popup___IhzrD {
  background: #fff;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);
}
.styles-module__light___6AaSQ .styles-module__element___fTV2z {
  color: rgba(0, 0, 0, 0.6);
}
.styles-module__light___6AaSQ .styles-module__timestamp___Dtpsv {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__chevron___ZZJlR {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__stylesBlock___VfQKn {
  background: rgba(0, 0, 0, 0.03);
}
.styles-module__light___6AaSQ .styles-module__styleLine___1YQiD {
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__styleProperty___84L1i {
  color: #7c3aed;
}
.styles-module__light___6AaSQ .styles-module__styleValue___q51-h {
  color: rgba(0, 0, 0, 0.75);
}
.styles-module__light___6AaSQ .styles-module__quote___mcMmQ {
  color: rgba(0, 0, 0, 0.55);
  background: rgba(0, 0, 0, 0.04);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae {
  background: rgba(0, 0, 0, 0.03);
  color: #1a1a1a;
  border-color: rgba(0, 0, 0, 0.12);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae::placeholder {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___6AaSQ .styles-module__textarea___jrSae::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.15);
}
.styles-module__light___6AaSQ .styles-module__cancel___hRjnL {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___6AaSQ .styles-module__cancel___hRjnL:hover {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.75);
}`,Up={popup:"styles-module__popup___IhzrD",enter:"styles-module__enter___L7U7N",entered:"styles-module__entered___COX-w",exit:"styles-module__exit___5eGjE",shake:"styles-module__shake___jdbWe",header:"styles-module__header___wWsSi",element:"styles-module__element___fTV2z",headerToggle:"styles-module__headerToggle___WpW0b",chevron:"styles-module__chevron___ZZJlR",expanded:"styles-module__expanded___2Hxgv",stylesWrapper:"styles-module__stylesWrapper___pnHgy",stylesInner:"styles-module__stylesInner___YYZe2",stylesBlock:"styles-module__stylesBlock___VfQKn",styleLine:"styles-module__styleLine___1YQiD",styleProperty:"styles-module__styleProperty___84L1i",styleValue:"styles-module__styleValue___q51-h",timestamp:"styles-module__timestamp___Dtpsv",quote:"styles-module__quote___mcMmQ",textarea:"styles-module__textarea___jrSae",actions:"styles-module__actions___D6x3f",cancel:"styles-module__cancel___hRjnL",submit:"styles-module__submit___K-mIR",light:"styles-module__light___6AaSQ"};if(typeof document<"u"){let i=document.getElementById("feedback-tool-styles-annotation-popup-css-styles");i||(i=document.createElement("style"),i.id="feedback-tool-styles-annotation-popup-css-styles",i.textContent=Hp,document.head.appendChild(i))}var Fe=Up,Kc=M.forwardRef(function({element:u,timestamp:a,selectedText:d,placeholder:f="What should change?",initialValue:m="",submitLabel:y="Add",onSubmit:h,onCancel:L,style:b,accentColor:C="#3c82f7",isExiting:k=!1,lightMode:z=!1,computedStyles:B},I){const[g,F]=M.useState(m),[N,ge]=M.useState(!1),[xe,oe]=M.useState("initial"),[Ye,Xe]=M.useState(!1),[H,q]=M.useState(!1),Ie=M.useRef(null),lt=M.useRef(null);M.useEffect(()=>{k&&xe!=="exit"&&oe("exit")},[k,xe]),M.useEffect(()=>{requestAnimationFrame(()=>{oe("enter")});const fe=setTimeout(()=>{oe("entered")},200),Le=setTimeout(()=>{const Y=Ie.current;Y&&(Y.focus(),Y.selectionStart=Y.selectionEnd=Y.value.length,Y.scrollTop=Y.scrollHeight)},50);return()=>{clearTimeout(fe),clearTimeout(Le)}},[]);const $t=M.useCallback(()=>{ge(!0),setTimeout(()=>{var fe;ge(!1),(fe=Ie.current)==null||fe.focus()},250)},[]);M.useImperativeHandle(I,()=>({shake:$t}),[$t]);const st=M.useCallback(()=>{oe("exit"),setTimeout(()=>{L()},150)},[L]),Ge=M.useCallback(()=>{g.trim()&&h(g.trim())},[g,h]),dt=M.useCallback(fe=>{fe.key==="Enter"&&!fe.shiftKey&&(fe.preventDefault(),Ge()),fe.key==="Escape"&&st()},[Ge,st]),it=[Fe.popup,z?Fe.light:"",xe==="enter"?Fe.enter:"",xe==="entered"?Fe.entered:"",xe==="exit"?Fe.exit:"",N?Fe.shake:""].filter(Boolean).join(" ");return l.jsxs("div",{ref:lt,className:it,"data-annotation-popup":!0,style:b,onClick:fe=>fe.stopPropagation(),children:[l.jsxs("div",{className:Fe.header,children:[B&&Object.keys(B).length>0?l.jsxs("button",{className:Fe.headerToggle,onClick:()=>{const fe=H;q(!H),fe&&setTimeout(()=>{var Le;return(Le=Ie.current)==null?void 0:Le.focus()},0)},type:"button",children:[l.jsx("svg",{className:`${Fe.chevron} ${H?Fe.expanded:""}`,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:l.jsx("path",{d:"M5.5 10.25L9 7.25L5.75 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),l.jsx("span",{className:Fe.element,children:u})]}):l.jsx("span",{className:Fe.element,children:u}),a&&l.jsx("span",{className:Fe.timestamp,children:a})]}),B&&Object.keys(B).length>0&&l.jsx("div",{className:`${Fe.stylesWrapper} ${H?Fe.expanded:""}`,children:l.jsx("div",{className:Fe.stylesInner,children:l.jsx("div",{className:Fe.stylesBlock,children:Object.entries(B).map(([fe,Le])=>l.jsxs("div",{className:Fe.styleLine,children:[l.jsx("span",{className:Fe.styleProperty,children:fe.replace(/([A-Z])/g,"-$1").toLowerCase()}),": ",l.jsx("span",{className:Fe.styleValue,children:Le}),";"]},fe))})})}),d&&l.jsxs("div",{className:Fe.quote,children:["“",d.slice(0,80),d.length>80?"...":"","”"]}),l.jsx("textarea",{ref:Ie,className:Fe.textarea,style:{borderColor:Ye?C:void 0},placeholder:f,value:g,onChange:fe=>F(fe.target.value),onFocus:()=>Xe(!0),onBlur:()=>Xe(!1),rows:2,onKeyDown:dt}),l.jsxs("div",{className:Fe.actions,children:[l.jsx("button",{className:Fe.cancel,onClick:st,children:"Cancel"}),l.jsx("button",{className:Fe.submit,style:{backgroundColor:C,opacity:g.trim()?1:.4},onClick:Ge,disabled:!g.trim(),children:y})]})]})}),qc=({size:i=16})=>l.jsx("svg",{width:i,height:i,viewBox:"0 0 16 16",fill:"none",children:l.jsx("path",{d:"M4 4l8 8M12 4l-8 8",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})}),Wp=({size:i=16})=>l.jsx("svg",{width:i,height:i,viewBox:"0 0 16 16",fill:"none",children:l.jsx("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})}),Qp=({size:i=24,style:u={}})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",style:u,children:[l.jsxs("g",{clipPath:"url(#clip0_list_sparkle)",children:[l.jsx("path",{d:"M11.5 12L5.5 12",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),l.jsx("path",{d:"M18.5 6.75L5.5 6.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),l.jsx("path",{d:"M9.25 17.25L5.5 17.25",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),l.jsx("path",{d:"M16 12.75L16.5179 13.9677C16.8078 14.6494 17.3506 15.1922 18.0323 15.4821L19.25 16L18.0323 16.5179C17.3506 16.8078 16.8078 17.3506 16.5179 18.0323L16 19.25L15.4821 18.0323C15.1922 17.3506 14.6494 16.8078 13.9677 16.5179L12.75 16L13.9677 15.4821C14.6494 15.1922 15.1922 14.6494 15.4821 13.9677L16 12.75Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})]}),l.jsx("defs",{children:l.jsx("clipPath",{id:"clip0_list_sparkle",children:l.jsx("rect",{width:"24",height:"24",fill:"white"})})})]}),Jc=({size:i=20})=>l.jsx("svg",{width:i,height:i,viewBox:"0 0 20 20",fill:"none",children:l.jsx("path",{d:"M10 3.33301C13.6816 3.33318 16.6658 6.31838 16.666 10C16.6658 13.6816 13.6816 16.6658 10 16.666C6.31836 16.6658 3.33318 13.6816 3.33301 10C3.33321 6.31838 6.31838 3.33319 10 3.33301ZM10 4.58301C7.00873 4.58319 4.58321 7.00874 4.58301 10C4.58318 12.9913 7.00872 15.4158 10 15.416C12.9913 15.4158 15.4158 12.9913 15.416 10C15.4158 7.00874 12.9912 4.58318 10 4.58301ZM10.0059 12.3955C10.3509 12.3955 10.6307 12.6755 10.6309 13.0205C10.6309 13.3657 10.351 13.6455 10.0059 13.6455H10C9.65482 13.6455 9.375 13.3657 9.375 13.0205C9.3752 12.6755 9.65494 12.3955 10 12.3955H10.0059ZM8.7168 6.6875C9.21305 6.39589 9.79695 6.28941 10.3643 6.38672C10.9314 6.48413 11.4458 6.77949 11.8164 7.21973C12.1868 7.65987 12.3903 8.21677 12.3896 8.79199L12.3818 8.96191C12.3064 9.79544 11.6881 10.3569 11.2354 10.667C11.0017 10.827 10.7702 10.9462 10.5898 11.0312C10.5068 11.2788 10.2755 11.4589 10 11.459C9.65518 11.4588 9.37535 11.1788 9.375 10.834V10.6045C9.375 10.3374 9.54513 10.0992 9.79785 10.0127C9.79944 10.0121 9.80223 10.011 9.80566 10.0098C9.81443 10.0066 9.82943 10.0017 9.84863 9.99414C9.88759 9.97889 9.94594 9.95512 10.0166 9.92285C10.1601 9.85732 10.3469 9.76066 10.5293 9.63574C10.9282 9.36253 11.1394 9.07213 11.1396 8.79199V8.79102C11.1401 8.51071 11.0408 8.23891 10.8604 8.02441C10.6798 7.80996 10.4286 7.66661 10.1523 7.61914C9.87611 7.57183 9.59223 7.62367 9.35059 7.76562C9.10896 7.90763 8.92515 8.1302 8.83203 8.39453C8.71753 8.71983 8.36054 8.89136 8.03516 8.77734C7.70969 8.66285 7.53811 8.30597 7.65234 7.98047C7.84336 7.43747 8.22055 6.97917 8.7168 6.6875Z",fill:"currentColor"})}),Gc=({size:i=14})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 14 14",fill:"none",children:[l.jsx("style",{children:`
      @keyframes checkDraw {
        0% {
          stroke-dashoffset: 12;
        }
        100% {
          stroke-dashoffset: 0;
        }
      }
      @keyframes checkBounce {
        0% {
          transform: scale(0.5);
          opacity: 0;
        }
        50% {
          transform: scale(1.12);
          opacity: 1;
        }
        75% {
          transform: scale(0.95);
        }
        100% {
          transform: scale(1);
        }
      }
      .check-path-animated {
        stroke-dasharray: 12;
        stroke-dashoffset: 0;
        transform-origin: center;
        animation: checkDraw 0.18s ease-out, checkBounce 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
    `}),l.jsx("path",{className:"check-path-animated",d:"M3.9375 7L6.125 9.1875L10.5 4.8125",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),Xp=({size:i=24,copied:u=!1})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:[l.jsx("style",{children:`
      .copy-icon, .check-icon {
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
    `}),l.jsxs("g",{className:"copy-icon",style:{opacity:u?0:1,transform:u?"scale(0.8)":"scale(1)",transformOrigin:"center"},children:[l.jsx("path",{d:"M4.75 11.25C4.75 10.4216 5.42157 9.75 6.25 9.75H12.75C13.5784 9.75 14.25 10.4216 14.25 11.25V17.75C14.25 18.5784 13.5784 19.25 12.75 19.25H6.25C5.42157 19.25 4.75 18.5784 4.75 17.75V11.25Z",stroke:"currentColor",strokeWidth:"1.5"}),l.jsx("path",{d:"M17.25 14.25H17.75C18.5784 14.25 19.25 13.5784 19.25 12.75V6.25C19.25 5.42157 18.5784 4.75 17.75 4.75H11.25C10.4216 4.75 9.75 5.42157 9.75 6.25V6.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),l.jsxs("g",{className:"check-icon",style:{opacity:u?1:0,transform:u?"scale(1)":"scale(0.8)",transformOrigin:"center"},children:[l.jsx("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),l.jsx("path",{d:"M15 10L11 14.25L9.25 12.25",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),Vp=({size:i=24,isOpen:u=!0})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:[l.jsx("style",{children:`
      .eye-open, .eye-closed {
        transition: opacity 0.2s ease;
      }
    `}),l.jsxs("g",{className:"eye-open",style:{opacity:u?1:0},children:[l.jsx("path",{d:"M3.91752 12.7539C3.65127 12.2996 3.65037 11.7515 3.9149 11.2962C4.9042 9.59346 7.72688 5.49994 12 5.49994C16.2731 5.49994 19.0958 9.59346 20.0851 11.2962C20.3496 11.7515 20.3487 12.2996 20.0825 12.7539C19.0908 14.4459 16.2694 18.4999 12 18.4999C7.73064 18.4999 4.90918 14.4459 3.91752 12.7539Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),l.jsx("path",{d:"M12 14.8261C13.5608 14.8261 14.8261 13.5608 14.8261 12C14.8261 10.4392 13.5608 9.17392 12 9.17392C10.4392 9.17392 9.17391 10.4392 9.17391 12C9.17391 13.5608 10.4392 14.8261 12 14.8261Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),l.jsxs("g",{className:"eye-closed",style:{opacity:u?0:1},children:[l.jsx("path",{d:"M18.6025 9.28503C18.9174 8.9701 19.4364 8.99481 19.7015 9.35271C20.1484 9.95606 20.4943 10.507 20.7342 10.9199C21.134 11.6086 21.1329 12.4454 20.7303 13.1328C20.2144 14.013 19.2151 15.5225 17.7723 16.8193C16.3293 18.1162 14.3852 19.2497 12.0008 19.25C11.4192 19.25 10.8638 19.1823 10.3355 19.0613C9.77966 18.934 9.63498 18.2525 10.0382 17.8493C10.2412 17.6463 10.5374 17.573 10.8188 17.6302C11.1993 17.7076 11.5935 17.75 12.0008 17.75C13.8848 17.7497 15.4867 16.8568 16.7693 15.7041C18.0522 14.5511 18.9606 13.1867 19.4363 12.375C19.5656 12.1543 19.5659 11.8943 19.4373 11.6729C19.2235 11.3049 18.921 10.8242 18.5364 10.3003C18.3085 9.98991 18.3302 9.5573 18.6025 9.28503ZM12.0008 4.75C12.5814 4.75006 13.1358 4.81803 13.6632 4.93953C14.2182 5.06741 14.362 5.74812 13.9593 6.15091C13.7558 6.35435 13.4589 6.42748 13.1771 6.36984C12.7983 6.29239 12.4061 6.25006 12.0008 6.25C10.1167 6.25 8.51415 7.15145 7.23028 8.31543C5.94678 9.47919 5.03918 10.8555 4.56426 11.6729C4.43551 11.8945 4.43582 12.1542 4.56524 12.375C4.77587 12.7343 5.07189 13.2012 5.44718 13.7105C5.67623 14.0213 5.65493 14.4552 5.38193 14.7282C5.0671 15.0431 4.54833 15.0189 4.28292 14.6614C3.84652 14.0736 3.50813 13.5369 3.27129 13.1328C2.86831 12.4451 2.86717 11.6088 3.26739 10.9199C3.78185 10.0345 4.77959 8.51239 6.22247 7.2041C7.66547 5.89584 9.61202 4.75 12.0008 4.75Z",fill:"currentColor"}),l.jsx("path",{d:"M5 19L19 5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})]}),Kp=({size:i=24,isPaused:u=!1})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:[l.jsx("style",{children:`
      .pause-bar, .play-triangle {
        transition: opacity 0.15s ease;
      }
    `}),l.jsx("path",{className:"pause-bar",d:"M8 6L8 18",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",style:{opacity:u?0:1}}),l.jsx("path",{className:"pause-bar",d:"M16 18L16 6",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",style:{opacity:u?0:1}}),l.jsx("path",{className:"play-triangle",d:"M17.75 10.701C18.75 11.2783 18.75 12.7217 17.75 13.299L8.75 18.4952C7.75 19.0725 6.5 18.3509 6.5 17.1962L6.5 6.80384C6.5 5.64914 7.75 4.92746 8.75 5.50481L17.75 10.701Z",stroke:"currentColor",strokeWidth:"1.5",style:{opacity:u?1:0}})]}),qp=({size:i=16})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:[l.jsx("path",{d:"M10.6504 5.81117C10.9939 4.39628 13.0061 4.39628 13.3496 5.81117C13.5715 6.72517 14.6187 7.15891 15.4219 6.66952C16.6652 5.91193 18.0881 7.33479 17.3305 8.57815C16.8411 9.38134 17.2748 10.4285 18.1888 10.6504C19.6037 10.9939 19.6037 13.0061 18.1888 13.3496C17.2748 13.5715 16.8411 14.6187 17.3305 15.4219C18.0881 16.6652 16.6652 18.0881 15.4219 17.3305C14.6187 16.8411 13.5715 17.2748 13.3496 18.1888C13.0061 19.6037 10.9939 19.6037 10.6504 18.1888C10.4285 17.2748 9.38135 16.8411 8.57815 17.3305C7.33479 18.0881 5.91193 16.6652 6.66952 15.4219C7.15891 14.6187 6.72517 13.5715 5.81117 13.3496C4.39628 13.0061 4.39628 10.9939 5.81117 10.6504C6.72517 10.4285 7.15891 9.38134 6.66952 8.57815C5.91193 7.33479 7.33479 5.91192 8.57815 6.66952C9.38135 7.15891 10.4285 6.72517 10.6504 5.81117Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),l.jsx("circle",{cx:"12",cy:"12",r:"2.5",stroke:"currentColor",strokeWidth:"1.5"})]}),Jp=({size:i=16})=>l.jsx("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:l.jsx("path",{d:"M13.5 4C14.7426 4 15.75 5.00736 15.75 6.25V7H18.5C18.9142 7 19.25 7.33579 19.25 7.75C19.25 8.16421 18.9142 8.5 18.5 8.5H17.9678L17.6328 16.2217C17.61 16.7475 17.5912 17.1861 17.5469 17.543C17.5015 17.9087 17.4225 18.2506 17.2461 18.5723C16.9747 19.0671 16.5579 19.4671 16.0518 19.7168C15.7227 19.8791 15.3772 19.9422 15.0098 19.9717C14.6514 20.0004 14.2126 20 13.6865 20H10.3135C9.78735 20 9.34856 20.0004 8.99023 19.9717C8.62278 19.9422 8.27729 19.8791 7.94824 19.7168C7.44205 19.4671 7.02532 19.0671 6.75391 18.5723C6.57751 18.2506 6.49853 17.9087 6.45312 17.543C6.40883 17.1861 6.39005 16.7475 6.36719 16.2217L6.03223 8.5H5.5C5.08579 8.5 4.75 8.16421 4.75 7.75C4.75 7.33579 5.08579 7 5.5 7H8.25V6.25C8.25 5.00736 9.25736 4 10.5 4H13.5ZM7.86621 16.1562C7.89013 16.7063 7.90624 17.0751 7.94141 17.3584C7.97545 17.6326 8.02151 17.7644 8.06934 17.8516C8.19271 18.0763 8.38239 18.2577 8.6123 18.3711C8.70153 18.4151 8.83504 18.4545 9.11035 18.4766C9.39482 18.4994 9.76335 18.5 10.3135 18.5H13.6865C14.2367 18.5 14.6052 18.4994 14.8896 18.4766C15.165 18.4545 15.2985 18.4151 15.3877 18.3711C15.6176 18.2577 15.8073 18.0763 15.9307 17.8516C15.9785 17.7644 16.0245 17.6326 16.0586 17.3584C16.0938 17.0751 16.1099 16.7063 16.1338 16.1562L16.4668 8.5H7.5332L7.86621 16.1562ZM9.97656 10.75C10.3906 10.7371 10.7371 11.0626 10.75 11.4766L10.875 15.4766C10.8879 15.8906 10.5624 16.2371 10.1484 16.25C9.73443 16.2629 9.38794 15.9374 9.375 15.5234L9.25 11.5234C9.23706 11.1094 9.56255 10.7629 9.97656 10.75ZM14.0244 10.75C14.4384 10.7635 14.7635 11.1105 14.75 11.5244L14.6201 15.5244C14.6066 15.9384 14.2596 16.2634 13.8457 16.25C13.4317 16.2365 13.1067 15.8896 13.1201 15.4756L13.251 11.4756C13.2645 11.0617 13.6105 10.7366 14.0244 10.75ZM10.5 5.5C10.0858 5.5 9.75 5.83579 9.75 6.25V7H14.25V6.25C14.25 5.83579 13.9142 5.5 13.5 5.5H10.5Z",fill:"currentColor"})}),Zc=({size:i=16})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:[l.jsxs("g",{clipPath:"url(#clip0_2_53)",children:[l.jsx("path",{d:"M16.25 16.25L7.75 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),l.jsx("path",{d:"M7.75 16.25L16.25 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),l.jsx("defs",{children:l.jsx("clipPath",{id:"clip0_2_53",children:l.jsx("rect",{width:"24",height:"24",fill:"white"})})})]}),Gp=({size:i=24})=>l.jsx("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:l.jsx("path",{d:"M16.7198 6.21973C17.0127 5.92683 17.4874 5.92683 17.7803 6.21973C18.0732 6.51262 18.0732 6.9874 17.7803 7.28027L13.0606 12L17.7803 16.7197C18.0732 17.0126 18.0732 17.4874 17.7803 17.7803C17.4875 18.0731 17.0127 18.0731 16.7198 17.7803L12.0001 13.0605L7.28033 17.7803C6.98746 18.0731 6.51268 18.0731 6.21979 17.7803C5.92689 17.4874 5.92689 17.0126 6.21979 16.7197L10.9395 12L6.21979 7.28027C5.92689 6.98738 5.92689 6.51262 6.21979 6.21973C6.51268 5.92683 6.98744 5.92683 7.28033 6.21973L12.0001 10.9395L16.7198 6.21973Z",fill:"currentColor"})}),Zp=({size:i=16})=>l.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:[l.jsx("circle",{cx:"12",cy:"12",r:"4",stroke:"currentColor",strokeWidth:"1.5"}),l.jsx("path",{d:"M12 5V3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),l.jsx("path",{d:"M12 21V19",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),l.jsx("path",{d:"M16.95 7.05L18.36 5.64",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),l.jsx("path",{d:"M5.64 18.36L7.05 16.95",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),l.jsx("path",{d:"M19 12H21",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),l.jsx("path",{d:"M3 12H5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),l.jsx("path",{d:"M16.95 16.95L18.36 18.36",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),l.jsx("path",{d:"M5.64 5.64L7.05 7.05",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),e0=({size:i=16})=>l.jsx("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",children:l.jsx("path",{d:"M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})});function t0(i,u=4){const a=[];let d=i,f=0;for(;d&&f<u;){const m=d.tagName.toLowerCase();if(m==="html"||m==="body")break;let y=m;if(d.id)y=`#${d.id}`;else if(d.className&&typeof d.className=="string"){const h=d.className.split(/\s+/).find(L=>L.length>2&&!L.match(/^[a-z]{1,2}$/)&&!L.match(/[A-Z0-9]{5,}/));h&&(y=`.${h.split("_")[0]}`)}a.unshift(y),d=d.parentElement,f++}return a.join(" > ")}function Wo(i){var d,f,m,y,h,L,b,C;const u=t0(i);if(i.dataset.element)return{name:i.dataset.element,path:u};const a=i.tagName.toLowerCase();if(["path","circle","rect","line","g"].includes(a)){const k=i.closest("svg");if(k){const z=k.parentElement;if(z)return{name:`graphic in ${Wo(z).name}`,path:u}}return{name:"graphic element",path:u}}if(a==="svg"){const k=i.parentElement;if((k==null?void 0:k.tagName.toLowerCase())==="button"){const z=(d=k.textContent)==null?void 0:d.trim();return{name:z?`icon in "${z}" button`:"button icon",path:u}}return{name:"icon",path:u}}if(a==="button"){const k=(f=i.textContent)==null?void 0:f.trim(),z=i.getAttribute("aria-label");return z?{name:`button [${z}]`,path:u}:{name:k?`button "${k.slice(0,25)}"`:"button",path:u}}if(a==="a"){const k=(m=i.textContent)==null?void 0:m.trim(),z=i.getAttribute("href");return k?{name:`link "${k.slice(0,25)}"`,path:u}:z?{name:`link to ${z.slice(0,30)}`,path:u}:{name:"link",path:u}}if(a==="input"){const k=i.getAttribute("type")||"text",z=i.getAttribute("placeholder"),B=i.getAttribute("name");return z?{name:`input "${z}"`,path:u}:B?{name:`input [${B}]`,path:u}:{name:`${k} input`,path:u}}if(["h1","h2","h3","h4","h5","h6"].includes(a)){const k=(y=i.textContent)==null?void 0:y.trim();return{name:k?`${a} "${k.slice(0,35)}"`:a,path:u}}if(a==="p"){const k=(h=i.textContent)==null?void 0:h.trim();return k?{name:`paragraph: "${k.slice(0,40)}${k.length>40?"...":""}"`,path:u}:{name:"paragraph",path:u}}if(a==="span"||a==="label"){const k=(L=i.textContent)==null?void 0:L.trim();return k&&k.length<40?{name:`"${k}"`,path:u}:{name:a,path:u}}if(a==="li"){const k=(b=i.textContent)==null?void 0:b.trim();return k&&k.length<40?{name:`list item: "${k.slice(0,35)}"`,path:u}:{name:"list item",path:u}}if(a==="blockquote")return{name:"blockquote",path:u};if(a==="code"){const k=(C=i.textContent)==null?void 0:C.trim();return k&&k.length<30?{name:`code: \`${k}\``,path:u}:{name:"code",path:u}}if(a==="pre")return{name:"code block",path:u};if(a==="img"){const k=i.getAttribute("alt");return{name:k?`image "${k.slice(0,30)}"`:"image",path:u}}if(a==="video")return{name:"video",path:u};if(["div","section","article","nav","header","footer","aside","main"].includes(a)){const k=i.className,z=i.getAttribute("role"),B=i.getAttribute("aria-label");if(B)return{name:`${a} [${B}]`,path:u};if(z)return{name:`${z}`,path:u};if(typeof k=="string"&&k){const I=k.split(/[\s_-]+/).map(g=>g.replace(/[A-Z0-9]{5,}.*$/,"")).filter(g=>g.length>2&&!/^[a-z]{1,2}$/.test(g)).slice(0,2);if(I.length>0)return{name:I.join(" "),path:u}}return{name:a==="div"?"container":a,path:u}}return{name:a,path:u}}function Ji(i){var m,y,h;const u=[],a=(m=i.textContent)==null?void 0:m.trim();a&&a.length<100&&u.push(a);const d=i.previousElementSibling;if(d){const L=(y=d.textContent)==null?void 0:y.trim();L&&L.length<50&&u.unshift(`[before: "${L.slice(0,40)}"]`)}const f=i.nextElementSibling;if(f){const L=(h=f.textContent)==null?void 0:h.trim();L&&L.length<50&&u.push(`[after: "${L.slice(0,40)}"]`)}return u.join(" ")}function ed(i){const u=i.parentElement;if(!u)return"";const a=Array.from(u.children).filter(L=>L!==i&&L instanceof HTMLElement);if(a.length===0)return"";const d=a.slice(0,4).map(L=>{var z;const b=L.tagName.toLowerCase(),C=L.className;let k="";if(typeof C=="string"&&C){const B=C.split(/\s+/).map(I=>I.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(I=>I.length>2&&!/^[a-z]{1,2}$/.test(I));B&&(k=`.${B}`)}if(b==="button"||b==="a"){const B=(z=L.textContent)==null?void 0:z.trim().slice(0,15);if(B)return`${b}${k} "${B}"`}return`${b}${k}`});let m=u.tagName.toLowerCase();if(typeof u.className=="string"&&u.className){const L=u.className.split(/\s+/).map(b=>b.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(b=>b.length>2&&!/^[a-z]{1,2}$/.test(b));L&&(m=`.${L}`)}const y=u.children.length,h=y>d.length+1?` (${y} total in ${m})`:"";return d.join(", ")+h}function Gi(i){const u=i.className;return typeof u!="string"||!u?"":u.split(/\s+/).filter(d=>d.length>0).map(d=>{const f=d.match(/^([a-zA-Z][a-zA-Z0-9_-]*?)(?:_[a-zA-Z0-9]{5,})?$/);return f?f[1]:d}).filter((d,f,m)=>m.indexOf(d)===f).join(", ")}var Ld=new Set(["none","normal","auto","0px","rgba(0, 0, 0, 0)","transparent","static","visible"]),n0=new Set(["p","span","h1","h2","h3","h4","h5","h6","label","li","td","th","blockquote","figcaption","caption","legend","dt","dd","pre","code","em","strong","b","i","a","time","cite","q"]),r0=new Set(["input","textarea","select"]),o0=new Set(["img","video","canvas","svg"]),l0=new Set(["div","section","article","nav","header","footer","aside","main","ul","ol","form","fieldset"]);function td(i){if(typeof window>"u")return{};const u=window.getComputedStyle(i),a={},d=i.tagName.toLowerCase();let f;n0.has(d)?f=["color","fontSize","fontWeight","fontFamily","lineHeight"]:d==="button"||d==="a"&&i.getAttribute("role")==="button"?f=["backgroundColor","color","padding","borderRadius","fontSize"]:r0.has(d)?f=["backgroundColor","color","padding","borderRadius","fontSize"]:o0.has(d)?f=["width","height","objectFit","borderRadius"]:l0.has(d)?f=["display","padding","margin","gap","backgroundColor"]:f=["color","fontSize","margin","padding","backgroundColor"];for(const m of f){const y=m.replace(/([A-Z])/g,"-$1").toLowerCase(),h=u.getPropertyValue(y);h&&!Ld.has(h)&&(a[m]=h)}return a}var s0=["color","backgroundColor","borderColor","fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","textAlign","width","height","padding","margin","border","borderRadius","display","position","top","right","bottom","left","zIndex","flexDirection","justifyContent","alignItems","gap","opacity","visibility","overflow","boxShadow","transform"];function nd(i){if(typeof window>"u")return"";const u=window.getComputedStyle(i),a=[];for(const d of s0){const f=d.replace(/([A-Z])/g,"-$1").toLowerCase(),m=u.getPropertyValue(f);m&&!Ld.has(m)&&a.push(`${f}: ${m}`)}return a.join("; ")}function i0(i){if(!i)return;const u={},a=i.split(";").map(d=>d.trim()).filter(Boolean);for(const d of a){const f=d.indexOf(":");if(f>0){const m=d.slice(0,f).trim(),y=d.slice(f+1).trim();m&&y&&(u[m]=y)}}return Object.keys(u).length>0?u:void 0}function rd(i){const u=[],a=i.getAttribute("role"),d=i.getAttribute("aria-label"),f=i.getAttribute("aria-describedby"),m=i.getAttribute("tabindex"),y=i.getAttribute("aria-hidden");return a&&u.push(`role="${a}"`),d&&u.push(`aria-label="${d}"`),f&&u.push(`aria-describedby="${f}"`),m&&u.push(`tabindex=${m}`),y==="true"&&u.push("aria-hidden"),i.matches("a, button, input, select, textarea, [tabindex]")&&u.push("focusable"),u.join(", ")}function od(i){const u=[];let a=i;for(;a&&a.tagName.toLowerCase()!=="html";){const d=a.tagName.toLowerCase();let f=d;if(a.id)f=`${d}#${a.id}`;else if(a.className&&typeof a.className=="string"){const m=a.className.split(/\s+/).map(y=>y.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(y=>y.length>2);m&&(f=`${d}.${m}`)}u.unshift(f),a=a.parentElement}return u.join(" > ")}var a0="feedback-annotations-",u0=7;function as(i){return`${a0}${i}`}function c0(i){if(typeof window>"u")return[];try{const u=localStorage.getItem(as(i));if(!u)return[];const a=JSON.parse(u),d=Date.now()-u0*24*60*60*1e3;return a.filter(f=>!f.timestamp||f.timestamp>d)}catch{return[]}}function d0(i,u){if(!(typeof window>"u"))try{localStorage.setItem(as(i),JSON.stringify(u))}catch{}}var f0=`@keyframes styles-module__toolbarEnter___u8RRu {
  from {
    opacity: 0;
    transform: scale(0.5) rotate(90deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}
@keyframes styles-module__badgeEnter___mVQLj {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__scaleIn___c-r1K {
  from {
    opacity: 0;
    transform: scale(0.85);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__scaleOut___Wctwz {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.85);
  }
}
@keyframes styles-module__slideUp___kgD36 {
  from {
    opacity: 0;
    transform: scale(0.85) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
@keyframes styles-module__slideDown___zcdje {
  from {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
  to {
    opacity: 0;
    transform: scale(0.85) translateY(8px);
  }
}
@keyframes styles-module__markerIn___5FaAP {
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
}
@keyframes styles-module__markerOut___GU5jX {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }
}
@keyframes styles-module__fadeIn___b9qmf {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes styles-module__fadeOut___6Ut6- {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
@keyframes styles-module__tooltipIn___0N31w {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(2px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0) scale(1);
  }
}
@keyframes styles-module__hoverHighlightIn___6WYHY {
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes styles-module__hoverTooltipIn___FYGQx {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(4px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
@keyframes styles-module__settingsPanelIn___MGfO8 {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.95);
    filter: blur(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0px);
  }
}
@keyframes styles-module__settingsPanelOut___Zfymi {
  from {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0px);
  }
  to {
    opacity: 0;
    transform: translateY(20px) scale(0.95);
    filter: blur(5px);
  }
}
.styles-module__toolbar___wNsdK {
  position: fixed;
  bottom: 1.25rem;
  right: 1.25rem;
  width: 257px;
  z-index: 100000;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  pointer-events: none;
  transition: left 0s, top 0s, right 0s, bottom 0s;
}

.styles-module__toolbarContainer___dIhma {
  user-select: none;
  margin-left: auto;
  align-self: flex-end;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1a1a1a;
  color: #fff;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2), 0 4px 16px rgba(0, 0, 0, 0.1);
  pointer-events: auto;
  cursor: grab;
  transition: width 0.4s cubic-bezier(0.19, 1, 0.22, 1), transform 0.4s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__toolbarContainer___dIhma.styles-module__dragging___xrolZ {
  transition: width 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  cursor: grabbing;
}
.styles-module__toolbarContainer___dIhma.styles-module__entrance___sgHd8 {
  animation: styles-module__toolbarEnter___u8RRu 0.5s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn {
  width: 44px;
  height: 44px;
  border-radius: 22px;
  padding: 0;
  cursor: pointer;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn svg {
  margin-top: -1px;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {
  background: #2a2a2a;
}
.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:active {
  transform: scale(0.95);
}
.styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx {
  width: calc-size(auto, size);
  height: 44px;
  border-radius: 1.5rem;
  padding: 0.375rem;
}
@supports not (width: calc-size(auto, size)) {
  .styles-module__toolbarContainer___dIhma.styles-module__expanded___ofKPx {
    width: 257px;
  }
}

.styles-module__toggleContent___0yfyP {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.1s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__toggleContent___0yfyP.styles-module__visible___KHwEW {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}
.styles-module__toggleContent___0yfyP.styles-module__hidden___Ae8H4 {
  opacity: 0;
  pointer-events: none;
}

.styles-module__controlsContent___9GJWU {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  transition: filter 0.8s cubic-bezier(0.19, 1, 0.22, 1), opacity 0.8s cubic-bezier(0.19, 1, 0.22, 1), transform 0.6s cubic-bezier(0.19, 1, 0.22, 1);
}
.styles-module__controlsContent___9GJWU.styles-module__visible___KHwEW {
  opacity: 1;
  filter: blur(0px);
  transform: scale(1);
  visibility: visible;
  pointer-events: auto;
}
.styles-module__controlsContent___9GJWU.styles-module__hidden___Ae8H4 {
  opacity: 0;
  filter: blur(10px);
  transform: scale(0.4);
  pointer-events: none;
}

.styles-module__badge___2XsgF {
  position: absolute;
  top: -16px;
  right: -16px;
  user-select: none;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: #3c82f7;
  color: white;
  font-size: 0.625rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  opacity: 1;
  transition: transform 0.3s ease, opacity 0.2s ease;
  transform: scale(1);
}
.styles-module__badge___2XsgF.styles-module__fadeOut___6Ut6- {
  opacity: 0;
  transform: scale(0);
  pointer-events: none;
}
.styles-module__badge___2XsgF.styles-module__entrance___sgHd8 {
  animation: styles-module__badgeEnter___mVQLj 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) 0.4s both;
}

.styles-module__controlButton___8Q0jc {
  position: relative;
  cursor: pointer !important;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.85);
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease, opacity 0.2s ease;
}
.styles-module__controlButton___8Q0jc:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}
.styles-module__controlButton___8Q0jc:active:not(:disabled) {
  transform: scale(0.92);
}
.styles-module__controlButton___8Q0jc:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.styles-module__controlButton___8Q0jc[data-active=true] {
  color: #3c82f7;
  background: rgba(60, 130, 247, 0.25);
}
.styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled) {
  background: rgba(255, 59, 48, 0.25);
  color: #ff3b30;
}

.styles-module__buttonWrapper___rBcdv {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
.styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) scale(1);
  transition-delay: 0.85s;
}
.styles-module__buttonWrapper___rBcdv:has(.styles-module__controlButton___8Q0jc:disabled):hover .styles-module__buttonTooltip___Burd9 {
  opacity: 0;
  visibility: hidden;
}

.styles-module__buttonTooltip___Burd9 {
  position: absolute;
  bottom: calc(100% + 14px);
  left: 50%;
  transform: translateX(-50%) scale(0.95);
  padding: 6px 10px;
  background: #1a1a1a;
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
  font-weight: 500;
  border-radius: 8px;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  z-index: 100001;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  transition: opacity 0.135s ease, transform 0.135s ease, visibility 0.135s ease;
}
.styles-module__buttonTooltip___Burd9::after {
  content: "";
  position: absolute;
  top: calc(100% - 4px);
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 8px;
  height: 8px;
  background: #1a1a1a;
  border-radius: 0 0 2px 0;
}

.styles-module__shortcut___lEAQk {
  margin-left: 4px;
  opacity: 0.5;
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9 {
  bottom: auto;
  top: calc(100% + 14px);
  transform: translateX(-50%) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonTooltip___Burd9::after {
  top: -4px;
  bottom: auto;
  border-radius: 2px 0 0 0;
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapper___rBcdv:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-50%) scale(1);
}

.styles-module__tooltipsHidden___VtLJG .styles-module__buttonTooltip___Burd9 {
  opacity: 0 !important;
  visibility: hidden !important;
  transition: none !important;
}

.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {
  left: 50%;
  transform: translateX(-12px) scale(0.95);
}
.styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9::after {
  left: 16px;
}
.styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(1);
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignLeft___myzIp:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(-12px) scale(1);
}

.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {
  left: 50%;
  transform: translateX(calc(-100% + 12px)) scale(0.95);
}
.styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9::after {
  left: auto;
  right: 8px;
}
.styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(1);
}

.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(0.95);
}
.styles-module__tooltipBelow___m6ats .styles-module__buttonWrapperAlignRight___HCQFR:hover .styles-module__buttonTooltip___Burd9 {
  transform: translateX(calc(-100% + 12px)) scale(1);
}

.styles-module__divider___c--s1 {
  width: 1px;
  height: 12px;
  background: rgba(255, 255, 255, 0.15);
  margin: 0 0.125rem;
}

.styles-module__overlay___Q1O9y {
  position: fixed;
  inset: 0;
  z-index: 99997;
  pointer-events: none;
}
.styles-module__overlay___Q1O9y > * {
  pointer-events: auto;
}

.styles-module__hoverHighlight___ogakW {
  position: fixed;
  border: 2px solid rgba(60, 130, 247, 0.5);
  border-radius: 4px;
  pointer-events: none !important;
  background: rgba(60, 130, 247, 0.04);
  box-sizing: border-box;
  will-change: opacity;
  contain: layout style;
}
.styles-module__hoverHighlight___ogakW.styles-module__enter___WFIki {
  animation: styles-module__hoverHighlightIn___6WYHY 0.12s ease-out forwards;
}

.styles-module__multiSelectOutline___cSJ-m {
  position: fixed;
  border: 2px dashed rgba(52, 199, 89, 0.6);
  border-radius: 4px;
  pointer-events: none !important;
  background: rgba(52, 199, 89, 0.05);
  box-sizing: border-box;
  will-change: opacity;
}
.styles-module__multiSelectOutline___cSJ-m.styles-module__enter___WFIki {
  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;
}
.styles-module__multiSelectOutline___cSJ-m.styles-module__exit___fyOJ0 {
  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;
}

.styles-module__singleSelectOutline___QhX-O {
  position: fixed;
  border: 2px solid rgba(60, 130, 247, 0.6);
  border-radius: 4px;
  pointer-events: none !important;
  background: rgba(60, 130, 247, 0.05);
  box-sizing: border-box;
  will-change: opacity;
}
.styles-module__singleSelectOutline___QhX-O.styles-module__enter___WFIki {
  animation: styles-module__fadeIn___b9qmf 0.15s ease-out forwards;
}
.styles-module__singleSelectOutline___QhX-O.styles-module__exit___fyOJ0 {
  animation: styles-module__fadeOut___6Ut6- 0.15s ease-out forwards;
}

.styles-module__hoverTooltip___bvLk7 {
  position: fixed;
  font-size: 0.6875rem;
  font-weight: 500;
  color: #fff;
  background: rgba(0, 0, 0, 0.85);
  padding: 0.35rem 0.6rem;
  border-radius: 0.375rem;
  pointer-events: none !important;
  white-space: nowrap;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.styles-module__hoverTooltip___bvLk7.styles-module__enter___WFIki {
  animation: styles-module__hoverTooltipIn___FYGQx 0.1s ease-out forwards;
}

.styles-module__markersLayer___-25j1 {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  z-index: 99998;
  pointer-events: none;
}
.styles-module__markersLayer___-25j1 > * {
  pointer-events: auto;
}

.styles-module__fixedMarkersLayer___ffyX6 {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 99998;
  pointer-events: none;
}
.styles-module__fixedMarkersLayer___ffyX6 > * {
  pointer-events: auto;
}

.styles-module__marker___6sQrs {
  position: absolute;
  width: 22px;
  height: 22px;
  background: #3c82f7;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6875rem;
  font-weight: 600;
  transform: translate(-50%, -50%) scale(1);
  opacity: 1;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(0, 0, 0, 0.04);
  user-select: none;
  will-change: transform, opacity;
  contain: layout style;
  z-index: 1;
}
.styles-module__marker___6sQrs:hover {
  z-index: 2;
}
.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7) {
  transition: background-color 0.15s ease, transform 0.1s ease;
}
.styles-module__marker___6sQrs.styles-module__enter___WFIki {
  animation: styles-module__markerIn___5FaAP 0.25s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.styles-module__marker___6sQrs.styles-module__exit___fyOJ0 {
  animation: styles-module__markerOut___GU5jX 0.2s ease-out both;
  pointer-events: none;
}
.styles-module__marker___6sQrs.styles-module__clearing___FQ--7 {
  animation: styles-module__markerOut___GU5jX 0.15s ease-out both;
  pointer-events: none;
}
.styles-module__marker___6sQrs:not(.styles-module__enter___WFIki):not(.styles-module__exit___fyOJ0):not(.styles-module__clearing___FQ--7):hover {
  transform: translate(-50%, -50%) scale(1.1);
}
.styles-module__marker___6sQrs.styles-module__pending___2IHLC {
  position: fixed;
  background: #3c82f7;
}
.styles-module__marker___6sQrs.styles-module__fixed___dBMHC {
  position: fixed;
}
.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz {
  background: #34c759;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  font-size: 0.75rem;
}
.styles-module__marker___6sQrs.styles-module__multiSelect___YWiuz.styles-module__pending___2IHLC {
  background: #34c759;
}
.styles-module__marker___6sQrs.styles-module__hovered___ZgXIy {
  background: #ff3b30;
}

.styles-module__renumber___nCTxD {
  display: block;
  animation: styles-module__renumberRoll___Wgbq3 0.2s ease-out;
}

@keyframes styles-module__renumberRoll___Wgbq3 {
  0% {
    transform: translateX(-40%);
    opacity: 0;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}
.styles-module__markerTooltip___aLJID {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 100002;
  background: #1a1a1a;
  padding: 0.625rem 0.75rem;
  border-radius: 0.75rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
  min-width: 120px;
  max-width: 200px;
  pointer-events: none;
  cursor: default;
}
.styles-module__markerTooltip___aLJID.styles-module__enter___WFIki {
  animation: styles-module__tooltipIn___0N31w 0.1s ease-out forwards;
}

.styles-module__markerQuote___FHmrz {
  display: block;
  font-size: 0.6875rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 0.375rem;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.styles-module__markerNote___QkrrS {
  display: block;
  font-size: 0.75rem;
  font-weight: 450;
  line-height: 1.4;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-bottom: 2px;
}

.styles-module__markerHint___2iF-6 {
  display: block;
  font-size: 0.625rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.3);
  margin-top: 0.375rem;
  white-space: nowrap;
}

.styles-module__settingsPanel___OxX3Y {
  position: absolute;
  right: 5px;
  bottom: calc(100% + 0.5rem);
  z-index: 1;
  background: white;
  border-radius: 1rem;
  padding: 13px 1rem 16px;
  min-width: 205px;
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.04);
  transition: background 0.25s ease, box-shadow 0.25s ease;
}
.styles-module__settingsPanel___OxX3Y .styles-module__settingsHeader___pwDY9,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrand___0gJeM,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrandSlash___uTG18,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsVersion___TUcFq,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsSection___m-YM2,
.styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX,
.styles-module__settingsPanel___OxX3Y .styles-module__cycleButton___FMKfw,
.styles-module__settingsPanel___OxX3Y .styles-module__cycleDot___nPgLY,
.styles-module__settingsPanel___OxX3Y .styles-module__dropdownButton___16NPz,
.styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa,
.styles-module__settingsPanel___OxX3Y .styles-module__customCheckbox___U39ax,
.styles-module__settingsPanel___OxX3Y .styles-module__sliderLabel___U8sPr,
.styles-module__settingsPanel___OxX3Y .styles-module__slider___GLdxp,
.styles-module__settingsPanel___OxX3Y .styles-module__helpIcon___xQg56,
.styles-module__settingsPanel___OxX3Y .styles-module__themeToggle___2rUjA {
  transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
}
.styles-module__settingsPanel___OxX3Y.styles-module__enter___WFIki {
  opacity: 1;
  transform: translateY(0) scale(1);
  filter: blur(0px);
  transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease;
}
.styles-module__settingsPanel___OxX3Y.styles-module__exit___fyOJ0 {
  opacity: 0;
  transform: translateY(8px) scale(0.95);
  filter: blur(5px);
  pointer-events: none;
  transition: opacity 0.1s ease, transform 0.1s ease, filter 0.1s ease;
}
.styles-module__settingsPanel___OxX3Y.styles-module__dark___ILIQf {
  background: #1a1a1a;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.08);
}
.styles-module__settingsPanel___OxX3Y.styles-module__dark___ILIQf .styles-module__settingsLabel___8UjfX {
  color: rgba(255, 255, 255, 0.6);
}
.styles-module__settingsPanel___OxX3Y.styles-module__dark___ILIQf .styles-module__settingsOption___UNa12 {
  color: rgba(255, 255, 255, 0.85);
}
.styles-module__settingsPanel___OxX3Y.styles-module__dark___ILIQf .styles-module__settingsOption___UNa12:hover {
  background: rgba(255, 255, 255, 0.1);
}
.styles-module__settingsPanel___OxX3Y.styles-module__dark___ILIQf .styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}
.styles-module__settingsPanel___OxX3Y.styles-module__dark___ILIQf .styles-module__toggleLabel___Xm8Aa {
  color: rgba(255, 255, 255, 0.85);
}

.styles-module__settingsHeader___pwDY9 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
  margin-bottom: 0.5rem;
  padding-bottom: 9px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
}

.styles-module__settingsBrand___0gJeM {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: -0.0094em;
  color: #fff;
}

.styles-module__settingsBrandSlash___uTG18 {
  color: rgba(255, 255, 255, 0.5);
}

.styles-module__settingsVersion___TUcFq {
  font-size: 0.6875rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.4);
  margin-left: auto;
  letter-spacing: -0.0094em;
}

.styles-module__settingsSection___m-YM2 + .styles-module__settingsSection___m-YM2 {
  margin-top: 0.5rem;
  padding-top: calc(0.5rem + 2px);
  border-top: 1px solid rgba(255, 255, 255, 0.07);
}

.styles-module__settingsRow___3sdhc {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 24px;
}

.styles-module__dropdownContainer___BVnxe {
  position: relative;
}

.styles-module__dropdownButton___16NPz {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__dropdownButton___16NPz:hover {
  background: rgba(255, 255, 255, 0.08);
}
.styles-module__dropdownButton___16NPz svg {
  opacity: 0.6;
}

.styles-module__cycleButton___FMKfw {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0;
  border: none;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #fff;
  cursor: pointer;
  letter-spacing: -0.0094em;
}
.styles-module__cycleButton___FMKfw.styles-module__light___r6n4Y {
  color: rgba(0, 0, 0, 0.85);
}

@keyframes styles-module__cycleTextIn___Q6zJf {
  0% {
    opacity: 0;
    transform: translateY(-6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.styles-module__cycleButtonText___fD1LR {
  display: inline-block;
  animation: styles-module__cycleTextIn___Q6zJf 0.2s ease-out;
}

.styles-module__cycleDots___LWuoQ {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.styles-module__cycleDot___nPgLY {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0.667);
  transition: background-color 0.25s ease-out, transform 0.25s ease-out;
}
.styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {
  background: #fff;
  transform: scale(1);
}
.styles-module__cycleDot___nPgLY.styles-module__light___r6n4Y {
  background: rgba(0, 0, 0, 0.2);
}
.styles-module__cycleDot___nPgLY.styles-module__light___r6n4Y.styles-module__active___-zoN6 {
  background: rgba(0, 0, 0, 0.7);
}

.styles-module__dropdownMenu___k73ER {
  position: absolute;
  right: 0;
  top: calc(100% + 0.25rem);
  background: #1a1a1a;
  border-radius: 0.5rem;
  padding: 0.25rem;
  min-width: 120px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
  z-index: 10;
  animation: styles-module__scaleIn___c-r1K 0.15s ease-out;
}

.styles-module__dropdownItem___ylsLj {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0.5rem 0.625rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.85);
  cursor: pointer;
  text-align: left;
  transition: background-color 0.15s ease, color 0.15s ease;
  letter-spacing: -0.0094em;
}
.styles-module__dropdownItem___ylsLj:hover {
  background: rgba(255, 255, 255, 0.08);
}
.styles-module__dropdownItem___ylsLj.styles-module__selected___OwRqP {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-weight: 600;
}

.styles-module__settingsLabel___8UjfX {
  font-size: 0.8125rem;
  font-weight: 400;
  letter-spacing: -0.0094em;
  color: rgba(255, 255, 255, 0.5);
  display: flex;
  align-items: center;
  gap: 0.125rem;
}
.styles-module__settingsLabel___8UjfX.styles-module__light___r6n4Y {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__settingsLabelMarker___ewdtV {
  margin-bottom: 10px;
}

.styles-module__settingsOptions___LyrBA {
  display: flex;
  gap: 0.25rem;
}

.styles-module__settingsOption___UNa12 {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.375rem 0.5rem;
  border: none;
  border-radius: 0.375rem;
  background: transparent;
  font-size: 0.6875rem;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.7);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.styles-module__settingsOption___UNa12:hover {
  background: rgba(0, 0, 0, 0.05);
}
.styles-module__settingsOption___UNa12.styles-module__selected___OwRqP {
  background: rgba(60, 130, 247, 0.15);
  color: #3c82f7;
}

.styles-module__sliderContainer___ducXj {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.styles-module__slider___GLdxp {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
}
.styles-module__slider___GLdxp::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  background: white;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.styles-module__slider___GLdxp::-moz-range-thumb {
  width: 14px;
  height: 14px;
  background: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
}
.styles-module__slider___GLdxp:hover::-webkit-slider-thumb {
  transform: scale(1.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}
.styles-module__slider___GLdxp:hover::-moz-range-thumb {
  transform: scale(1.15);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.styles-module__sliderLabels___FhLDB {
  display: flex;
  justify-content: space-between;
}

.styles-module__sliderLabel___U8sPr {
  font-size: 0.625rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: color 0.15s ease;
}
.styles-module__sliderLabel___U8sPr:hover {
  color: rgba(255, 255, 255, 0.7);
}
.styles-module__sliderLabel___U8sPr.styles-module__active___-zoN6 {
  color: rgba(255, 255, 255, 0.9);
}

.styles-module__colorOptions___iHCNX {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.375rem;
  margin-bottom: 1px;
}

.styles-module__colorOption___IodiY {
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.25, 1, 0.5, 1);
}
.styles-module__colorOption___IodiY:hover {
  transform: scale(1.15);
}
.styles-module__colorOption___IodiY.styles-module__selected___OwRqP {
  transform: scale(0.83);
}

.styles-module__colorOptionRing___U2xpo {
  display: flex;
  width: 24px;
  height: 24px;
  border: 2px solid transparent;
  border-radius: 50%;
  transition: border-color 0.3s ease;
}
.styles-module__settingsToggle___fBrFn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}
.styles-module__settingsToggle___fBrFn + .styles-module__settingsToggle___fBrFn {
  margin-top: calc(0.5rem + 6px);
}
.styles-module__settingsToggle___fBrFn input[type=checkbox] {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.styles-module__customCheckbox___U39ax {
  position: relative;
  width: 14px;
  height: 14px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background 0.25s ease, border-color 0.25s ease;
}
.styles-module__customCheckbox___U39ax svg {
  color: #1a1a1a;
  opacity: 1;
  transition: opacity 0.15s ease;
}
input[type=checkbox]:checked + .styles-module__customCheckbox___U39ax {
  border-color: rgba(255, 255, 255, 0.3);
  background: rgb(255, 255, 255);
}
.styles-module__customCheckbox___U39ax.styles-module__light___r6n4Y {
  border: 1px solid rgba(0, 0, 0, 0.15);
  background: #fff;
}
.styles-module__customCheckbox___U39ax.styles-module__light___r6n4Y.styles-module__checked___mnZLo {
  border-color: #1a1a1a;
  background: #1a1a1a;
}
.styles-module__customCheckbox___U39ax.styles-module__light___r6n4Y.styles-module__checked___mnZLo svg {
  color: #fff;
}

.styles-module__toggleLabel___Xm8Aa {
  font-size: 0.8125rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: -0.0094em;
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
.styles-module__toggleLabel___Xm8Aa.styles-module__light___r6n4Y {
  color: rgba(0, 0, 0, 0.5);
}

.styles-module__helpIcon___xQg56 {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: help;
  margin-left: 0;
}
.styles-module__helpIcon___xQg56 svg {
  display: block;
  transform: translateY(1px);
  color: rgba(255, 255, 255, 0.2);
  transition: color 0.15s ease;
}
.styles-module__helpIcon___xQg56:hover svg {
  color: rgba(255, 255, 255, 0.4);
}
.styles-module__helpIcon___xQg56::after {
  content: attr(data-tooltip);
  position: absolute;
  right: calc(100% + 8px);
  top: 50%;
  transform: translateY(-50%);
  padding: 6px 10px;
  background: #383838;
  color: rgba(255, 255, 255, 0.7);
  font-size: 11px;
  font-weight: 400;
  line-height: 14px;
  border-radius: 10px;
  width: 152px;
  text-align: left;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s ease, visibility 0.15s ease;
  pointer-events: none;
  z-index: 100;
  box-shadow: 0px 1px 8px rgba(0, 0, 0, 0.28);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.styles-module__helpIcon___xQg56:hover::after {
  opacity: 1;
  visibility: visible;
  transition-delay: 0.5s;
}

.styles-module__dragSelection___kZLq2 {
  position: fixed;
  top: 0;
  left: 0;
  border: 2px solid rgba(52, 199, 89, 0.6);
  border-radius: 4px;
  background: rgba(52, 199, 89, 0.08);
  pointer-events: none;
  z-index: 99997;
  will-change: transform, width, height;
  contain: layout style;
}

.styles-module__dragCount___KM90j {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: #34c759;
  color: white;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  min-width: 1.5rem;
  text-align: center;
}

.styles-module__highlightsContainer___-0xzG {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 99996;
}

.styles-module__selectedElementHighlight___fyVlI {
  position: fixed;
  top: 0;
  left: 0;
  border: 2px solid rgba(52, 199, 89, 0.5);
  border-radius: 4px;
  background: rgba(52, 199, 89, 0.06);
  pointer-events: none;
  will-change: transform, width, height;
  contain: layout style;
}

.styles-module__light___r6n4Y.styles-module__toolbarContainer___dIhma {
  background: #fff;
  color: rgba(0, 0, 0, 0.85);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
.styles-module__light___r6n4Y.styles-module__toolbarContainer___dIhma.styles-module__collapsed___Rydsn:hover {
  background: #f5f5f5;
}
.styles-module__light___r6n4Y.styles-module__controlButton___8Q0jc {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___r6n4Y.styles-module__controlButton___8Q0jc:hover:not(:disabled) {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__light___r6n4Y.styles-module__controlButton___8Q0jc[data-active=true] {
  color: #3c82f7;
  background: rgba(60, 130, 247, 0.15);
}
.styles-module__light___r6n4Y.styles-module__controlButton___8Q0jc[data-danger]:hover:not(:disabled) {
  background: rgba(255, 59, 48, 0.15);
  color: #ff3b30;
}
.styles-module__light___r6n4Y.styles-module__buttonTooltip___Burd9 {
  background: #fff;
  color: rgba(0, 0, 0, 0.85);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
.styles-module__light___r6n4Y.styles-module__buttonTooltip___Burd9::after {
  background: #fff;
}
.styles-module__light___r6n4Y.styles-module__divider___c--s1 {
  background: rgba(0, 0, 0, 0.1);
}
.styles-module__light___r6n4Y.styles-module__markerTooltip___aLJID {
  background: #fff;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06);
}
.styles-module__light___r6n4Y.styles-module__markerTooltip___aLJID .styles-module__markerQuote___FHmrz {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___r6n4Y.styles-module__markerTooltip___aLJID .styles-module__markerNote___QkrrS {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__light___r6n4Y.styles-module__markerTooltip___aLJID .styles-module__markerHint___2iF-6 {
  color: rgba(0, 0, 0, 0.35);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.04);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__settingsHeader___pwDY9 {
  border-bottom-color: rgba(0, 0, 0, 0.08);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrand___0gJeM {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__settingsBrandSlash___uTG18 {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__settingsVersion___TUcFq {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__settingsSection___m-YM2 {
  border-top-color: rgba(0, 0, 0, 0.08);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__settingsLabel___8UjfX {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__cycleButton___FMKfw {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__cycleDot___nPgLY {
  background: rgba(0, 0, 0, 0.2);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__cycleDot___nPgLY.styles-module__active___-zoN6 {
  background: rgba(0, 0, 0, 0.7);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__dropdownButton___16NPz {
  color: rgba(0, 0, 0, 0.85);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__dropdownButton___16NPz:hover {
  background: rgba(0, 0, 0, 0.05);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__toggleLabel___Xm8Aa {
  color: rgba(0, 0, 0, 0.5);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__customCheckbox___U39ax {
  border: 1px solid rgba(0, 0, 0, 0.15);
  background: #fff;
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__customCheckbox___U39ax.styles-module__checked___mnZLo {
  border-color: #1a1a1a;
  background: #1a1a1a;
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__customCheckbox___U39ax.styles-module__checked___mnZLo svg {
  color: #fff;
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__sliderLabel___U8sPr {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__sliderLabel___U8sPr:hover {
  color: rgba(0, 0, 0, 0.7);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__sliderLabel___U8sPr.styles-module__active___-zoN6 {
  color: rgba(0, 0, 0, 0.9);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__slider___GLdxp {
  background: rgba(0, 0, 0, 0.1);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__slider___GLdxp::-webkit-slider-thumb {
  background: #1a1a1a;
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__slider___GLdxp::-moz-range-thumb {
  background: #1a1a1a;
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__helpIcon___xQg56 svg {
  color: rgba(0, 0, 0, 0.2);
}
.styles-module__light___r6n4Y.styles-module__settingsPanel___OxX3Y .styles-module__helpIcon___xQg56:hover svg {
  color: rgba(0, 0, 0, 0.4);
}

.styles-module__themeToggle___2rUjA {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  margin-left: 0.5rem;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.styles-module__themeToggle___2rUjA:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
}
.styles-module__light___r6n4Y .styles-module__themeToggle___2rUjA {
  color: rgba(0, 0, 0, 0.4);
}
.styles-module__light___r6n4Y .styles-module__themeToggle___2rUjA:hover {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.7);
}`,m0={toolbar:"styles-module__toolbar___wNsdK",toolbarContainer:"styles-module__toolbarContainer___dIhma",dragging:"styles-module__dragging___xrolZ",entrance:"styles-module__entrance___sgHd8",collapsed:"styles-module__collapsed___Rydsn",expanded:"styles-module__expanded___ofKPx",toggleContent:"styles-module__toggleContent___0yfyP",visible:"styles-module__visible___KHwEW",hidden:"styles-module__hidden___Ae8H4",controlsContent:"styles-module__controlsContent___9GJWU",badge:"styles-module__badge___2XsgF",fadeOut:"styles-module__fadeOut___6Ut6-",controlButton:"styles-module__controlButton___8Q0jc",buttonWrapper:"styles-module__buttonWrapper___rBcdv",buttonTooltip:"styles-module__buttonTooltip___Burd9",shortcut:"styles-module__shortcut___lEAQk",tooltipBelow:"styles-module__tooltipBelow___m6ats",tooltipsHidden:"styles-module__tooltipsHidden___VtLJG",buttonWrapperAlignLeft:"styles-module__buttonWrapperAlignLeft___myzIp",buttonWrapperAlignRight:"styles-module__buttonWrapperAlignRight___HCQFR",divider:"styles-module__divider___c--s1",overlay:"styles-module__overlay___Q1O9y",hoverHighlight:"styles-module__hoverHighlight___ogakW",enter:"styles-module__enter___WFIki",multiSelectOutline:"styles-module__multiSelectOutline___cSJ-m",exit:"styles-module__exit___fyOJ0",singleSelectOutline:"styles-module__singleSelectOutline___QhX-O",hoverTooltip:"styles-module__hoverTooltip___bvLk7",markersLayer:"styles-module__markersLayer___-25j1",fixedMarkersLayer:"styles-module__fixedMarkersLayer___ffyX6",marker:"styles-module__marker___6sQrs",clearing:"styles-module__clearing___FQ--7",pending:"styles-module__pending___2IHLC",fixed:"styles-module__fixed___dBMHC",multiSelect:"styles-module__multiSelect___YWiuz",hovered:"styles-module__hovered___ZgXIy",renumber:"styles-module__renumber___nCTxD",markerTooltip:"styles-module__markerTooltip___aLJID",markerQuote:"styles-module__markerQuote___FHmrz",markerNote:"styles-module__markerNote___QkrrS",settingsPanel:"styles-module__settingsPanel___OxX3Y",settingsHeader:"styles-module__settingsHeader___pwDY9",settingsBrand:"styles-module__settingsBrand___0gJeM",settingsBrandSlash:"styles-module__settingsBrandSlash___uTG18",settingsVersion:"styles-module__settingsVersion___TUcFq",settingsSection:"styles-module__settingsSection___m-YM2",settingsLabel:"styles-module__settingsLabel___8UjfX",cycleButton:"styles-module__cycleButton___FMKfw",cycleDot:"styles-module__cycleDot___nPgLY",toggleLabel:"styles-module__toggleLabel___Xm8Aa",customCheckbox:"styles-module__customCheckbox___U39ax",helpIcon:"styles-module__helpIcon___xQg56",themeToggle:"styles-module__themeToggle___2rUjA",dark:"styles-module__dark___ILIQf",selected:"styles-module__selected___OwRqP",settingsRow:"styles-module__settingsRow___3sdhc",light:"styles-module__light___r6n4Y",cycleButtonText:"styles-module__cycleButtonText___fD1LR",cycleDots:"styles-module__cycleDots___LWuoQ",active:"styles-module__active___-zoN6",settingsLabelMarker:"styles-module__settingsLabelMarker___ewdtV",colorOptions:"styles-module__colorOptions___iHCNX",colorOption:"styles-module__colorOption___IodiY",colorOptionRing:"styles-module__colorOptionRing___U2xpo",settingsToggle:"styles-module__settingsToggle___fBrFn",checked:"styles-module__checked___mnZLo",dragSelection:"styles-module__dragSelection___kZLq2",highlightsContainer:"styles-module__highlightsContainer___-0xzG",selectedElementHighlight:"styles-module__selectedElementHighlight___fyVlI"};if(typeof document<"u"){let i=document.getElementById("feedback-tool-styles-page-toolbar-css-styles");i||(i=document.createElement("style"),i.id="feedback-tool-styles-page-toolbar-css-styles",i.textContent=f0,document.head.appendChild(i))}var E=m0,ld=!1,sd={outputDetail:"standard",autoClearAfterCopy:!1,annotationColor:"#3c82f7",blockInteractions:!1},Ho=[{value:"compact",label:"Compact"},{value:"standard",label:"Standard"},{value:"detailed",label:"Detailed"},{value:"forensic",label:"Forensic"}],p0=[{value:"#AF52DE",label:"Purple"},{value:"#3c82f7",label:"Blue"},{value:"#5AC8FA",label:"Cyan"},{value:"#34C759",label:"Green"},{value:"#FFD60A",label:"Yellow"},{value:"#FF9500",label:"Orange"},{value:"#FF3B30",label:"Red"}];function h0(i){let u=i;for(;u&&u!==document.body;){const d=window.getComputedStyle(u).position;if(d==="fixed"||d==="sticky")return!0;u=u.parentElement}return!1}function _0(i,u,a="standard"){if(i.length===0)return"";const d=typeof window<"u"?`${window.innerWidth}×${window.innerHeight}`:"unknown";let f=`## Page Feedback: ${u}
`;return a==="forensic"?(f+=`
**Environment:**
`,f+=`- Viewport: ${d}
`,typeof window<"u"&&(f+=`- URL: ${window.location.href}
`,f+=`- User Agent: ${navigator.userAgent}
`,f+=`- Timestamp: ${new Date().toISOString()}
`,f+=`- Device Pixel Ratio: ${window.devicePixelRatio}
`),f+=`
---
`):a!=="compact"&&(f+=`**Viewport:** ${d}
`),f+=`
`,i.forEach((m,y)=>{a==="compact"?(f+=`${y+1}. **${m.element}**: ${m.comment}`,m.selectedText&&(f+=` (re: "${m.selectedText.slice(0,30)}${m.selectedText.length>30?"...":""}")`),f+=`
`):a==="forensic"?(f+=`### ${y+1}. ${m.element}
`,m.isMultiSelect&&m.fullPath&&(f+=`*Forensic data shown for first element of selection*
`),m.fullPath&&(f+=`**Full DOM Path:** ${m.fullPath}
`),m.cssClasses&&(f+=`**CSS Classes:** ${m.cssClasses}
`),m.boundingBox&&(f+=`**Position:** x:${Math.round(m.boundingBox.x)}, y:${Math.round(m.boundingBox.y)} (${Math.round(m.boundingBox.width)}×${Math.round(m.boundingBox.height)}px)
`),f+=`**Annotation at:** ${m.x.toFixed(1)}% from left, ${Math.round(m.y)}px from top
`,m.selectedText&&(f+=`**Selected text:** "${m.selectedText}"
`),m.nearbyText&&!m.selectedText&&(f+=`**Context:** ${m.nearbyText.slice(0,100)}
`),m.computedStyles&&(f+=`**Computed Styles:** ${m.computedStyles}
`),m.accessibility&&(f+=`**Accessibility:** ${m.accessibility}
`),m.nearbyElements&&(f+=`**Nearby Elements:** ${m.nearbyElements}
`),f+=`**Feedback:** ${m.comment}

`):(f+=`### ${y+1}. ${m.element}
`,f+=`**Location:** ${m.elementPath}
`,a==="detailed"&&(m.cssClasses&&(f+=`**Classes:** ${m.cssClasses}
`),m.boundingBox&&(f+=`**Position:** ${Math.round(m.boundingBox.x)}px, ${Math.round(m.boundingBox.y)}px (${Math.round(m.boundingBox.width)}×${Math.round(m.boundingBox.height)}px)
`)),m.selectedText&&(f+=`**Selected text:** "${m.selectedText}"
`),a==="detailed"&&m.nearbyText&&!m.selectedText&&(f+=`**Context:** ${m.nearbyText.slice(0,100)}
`),f+=`**Feedback:** ${m.comment}

`)}),f.trim()}function y0({demoAnnotations:i,demoDelay:u=1e3,enableDemoMode:a=!1,onAnnotationAdd:d,onAnnotationDelete:f,onAnnotationUpdate:m,onAnnotationsClear:y,onCopy:h,copyToClipboard:L=!0}={}){var lo;const[b,C]=M.useState(!1),[k,z]=M.useState([]),[B,I]=M.useState(!0),[g,F]=M.useState(!1),[N,ge]=M.useState(!1),[xe,oe]=M.useState(null),[Ye,Xe]=M.useState({x:0,y:0}),[H,q]=M.useState(null),[Ie,lt]=M.useState(!1),[$t,st]=M.useState(!1),[Ge,dt]=M.useState(!1),[it,fe]=M.useState(null),[Le,Y]=M.useState(null),[Z,W]=M.useState(null),[x,D]=M.useState(null),[ie,de]=M.useState(0),[we,ke]=M.useState(!1),[he,ze]=M.useState(!1),[ve,ft]=M.useState(!1),[un,Kr]=M.useState(!1),[fr,mr]=M.useState(!1),[Xo,qr]=M.useState(!1),Zt=()=>{qr(!0)},Vo=()=>{qr(!1)},[ue,Wt]=M.useState(sd),[Pe,pr]=M.useState(!0),[Jr,Gr]=M.useState(!1),[De,Zr]=M.useState(null),[en,Vn]=M.useState(!1),[cn,bn]=M.useState(null),[Kn,ds]=M.useState(0),hr=M.useRef(!1),[eo,_r]=M.useState(new Set),[yr,gr]=M.useState(new Set),[qn,Sn]=M.useState(!1),[to,Qt]=M.useState(!1),[mt,no]=M.useState(!1),dn=M.useRef(null),Tt=M.useRef(null),Cn=M.useRef(null),jn=M.useRef(null),Nn=M.useRef(!1),ro=M.useRef(0),tn=M.useRef(null),Jn=8,Gn=50,Ko=M.useRef(null),En=M.useRef(null),nn=M.useRef(null),wt=typeof window<"u"?window.location.pathname:"/";M.useEffect(()=>{if(un)mr(!0);else{const w=setTimeout(()=>mr(!1),0);return()=>clearTimeout(w)}},[un]);const xr=b&&B;M.useEffect(()=>{if(xr){ge(!1),F(!0),_r(new Set);const w=setTimeout(()=>{_r(P=>{const J=new Set(P);return k.forEach(ee=>J.add(ee.id)),J})},350);return()=>clearTimeout(w)}else if(g){ge(!0);const w=setTimeout(()=>{F(!1),ge(!1)},250);return()=>clearTimeout(w)}},[xr]),M.useEffect(()=>{ze(!0),de(window.scrollY);const w=c0(wt);z(w),ld||(Gr(!0),ld=!0,setTimeout(()=>Gr(!1),750));try{const P=localStorage.getItem("feedback-toolbar-settings");P&&Wt({...sd,...JSON.parse(P)})}catch{}try{const P=localStorage.getItem("feedback-toolbar-theme");P!==null&&pr(P==="dark")}catch{}},[wt]),M.useEffect(()=>{he&&localStorage.setItem("feedback-toolbar-settings",JSON.stringify(ue))},[ue,he]),M.useEffect(()=>{he&&localStorage.setItem("feedback-toolbar-theme",Pe?"dark":"light")},[Pe,he]),M.useEffect(()=>{if(!a||!he||!i||i.length===0||k.length>0)return;const w=[];return w.push(setTimeout(()=>{C(!0)},u-200)),i.forEach((P,J)=>{const ee=u+J*300;w.push(setTimeout(()=>{const G=document.querySelector(P.selector);if(!G)return;const se=G.getBoundingClientRect(),{name:_e,path:je}=Wo(G),Ue={id:`demo-${Date.now()}-${J}`,x:(se.left+se.width/2)/window.innerWidth*100,y:se.top+se.height/2+window.scrollY,comment:P.comment,element:_e,elementPath:je,timestamp:Date.now(),selectedText:P.selectedText,boundingBox:{x:se.left,y:se.top+window.scrollY,width:se.width,height:se.height},nearbyText:Ji(G),cssClasses:Gi(G)};z(Ce=>[...Ce,Ue])},ee))}),()=>{w.forEach(clearTimeout)}},[a,he,i,u]),M.useEffect(()=>{const w=()=>{de(window.scrollY),ke(!0),nn.current&&clearTimeout(nn.current),nn.current=setTimeout(()=>{ke(!1)},150)};return window.addEventListener("scroll",w,{passive:!0}),()=>{window.removeEventListener("scroll",w),nn.current&&clearTimeout(nn.current)}},[]),M.useEffect(()=>{he&&k.length>0?d0(wt,k):he&&k.length===0&&localStorage.removeItem(as(wt))},[k,wt,he]);const qo=M.useCallback(()=>{if(ve)return;const w=document.createElement("style");w.id="feedback-freeze-styles",w.textContent=`
      *:not([data-feedback-toolbar]):not([data-feedback-toolbar] *):not([data-annotation-popup]):not([data-annotation-popup] *):not([data-annotation-marker]):not([data-annotation-marker] *),
      *:not([data-feedback-toolbar]):not([data-feedback-toolbar] *):not([data-annotation-popup]):not([data-annotation-popup] *):not([data-annotation-marker]):not([data-annotation-marker] *)::before,
      *:not([data-feedback-toolbar]):not([data-feedback-toolbar] *):not([data-annotation-popup]):not([data-annotation-popup] *):not([data-annotation-marker]):not([data-annotation-marker] *)::after {
        animation-play-state: paused !important;
        transition: none !important;
      }
    `,document.head.appendChild(w),document.querySelectorAll("video").forEach(P=>{P.paused||(P.dataset.wasPaused="false",P.pause())}),ft(!0)},[ve]),vr=M.useCallback(()=>{if(!ve)return;const w=document.getElementById("feedback-freeze-styles");w&&w.remove(),document.querySelectorAll("video").forEach(P=>{P.dataset.wasPaused==="false"&&(P.play(),delete P.dataset.wasPaused)}),ft(!1)},[ve]),fs=M.useCallback(()=>{ve?vr():qo()},[ve,qo,vr]);M.useEffect(()=>{b||(q(null),D(null),oe(null),Kr(!1),ve&&vr())},[b,ve,vr]),M.useEffect(()=>{if(!b)return;const w=document.createElement("style");return w.id="feedback-cursor-styles",w.textContent=`
      body * {
        cursor: crosshair !important;
      }
      body p, body span, body h1, body h2, body h3, body h4, body h5, body h6,
      body li, body td, body th, body label, body blockquote, body figcaption,
      body caption, body legend, body dt, body dd, body pre, body code,
      body em, body strong, body b, body i, body u, body s, body a,
      body time, body address, body cite, body q, body abbr, body dfn,
      body mark, body small, body sub, body sup, body [contenteditable],
      body p *, body span *, body h1 *, body h2 *, body h3 *, body h4 *,
      body h5 *, body h6 *, body li *, body a *, body label *, body pre *,
      body code *, body blockquote *, body [contenteditable] * {
        cursor: text !important;
      }
      [data-feedback-toolbar], [data-feedback-toolbar] * {
        cursor: default !important;
      }
      [data-annotation-marker], [data-annotation-marker] * {
        cursor: pointer !important;
      }
    `,document.head.appendChild(w),()=>{const P=document.getElementById("feedback-cursor-styles");P&&P.remove()}},[b]),M.useEffect(()=>{if(!b||H)return;const w=P=>{if(P.target.closest("[data-feedback-toolbar]")){oe(null);return}const J=document.elementFromPoint(P.clientX,P.clientY);if(!J||J.closest("[data-feedback-toolbar]")){oe(null);return}const{name:ee,path:G}=Wo(J),se=J.getBoundingClientRect();oe({element:ee,elementPath:G,rect:se}),Xe({x:P.clientX,y:P.clientY})};return document.addEventListener("mousemove",w),()=>document.removeEventListener("mousemove",w)},[b,H]),M.useEffect(()=>{if(!b)return;const w=P=>{var Rt,pt;if(Nn.current){Nn.current=!1;return}const J=P.target;if(J.closest("[data-feedback-toolbar]")||J.closest("[data-annotation-popup]")||J.closest("[data-annotation-marker]"))return;const ee=J.closest("button, a, input, select, textarea, [role='button'], [onclick]");if(ue.blockInteractions&&ee&&(P.preventDefault(),P.stopPropagation()),H){if(ee&&!ue.blockInteractions)return;P.preventDefault(),(Rt=Ko.current)==null||Rt.shake();return}if(x){if(ee&&!ue.blockInteractions)return;P.preventDefault(),(pt=En.current)==null||pt.shake();return}P.preventDefault();const G=document.elementFromPoint(P.clientX,P.clientY);if(!G)return;const{name:se,path:_e}=Wo(G),je=G.getBoundingClientRect(),Ue=P.clientX/window.innerWidth*100,Ce=h0(G),me=Ce?P.clientY:P.clientY+window.scrollY,be=window.getSelection();let qe;be&&be.toString().trim().length>0&&(qe=be.toString().trim().slice(0,500));const Me=td(G),Oe=nd(G);q({x:Ue,y:me,clientY:P.clientY,element:se,elementPath:_e,selectedText:qe,boundingBox:{x:je.left,y:Ce?je.top:je.top+window.scrollY,width:je.width,height:je.height},nearbyText:Ji(G),cssClasses:Gi(G),isFixed:Ce,fullPath:od(G),accessibility:rd(G),computedStyles:Oe,computedStylesObj:Me,nearbyElements:ed(G)}),oe(null)};return document.addEventListener("click",w,!0),()=>document.removeEventListener("click",w,!0)},[b,H,x,ue.blockInteractions]),M.useEffect(()=>{if(!b||H)return;const w=P=>{const J=P.target;J.closest("[data-feedback-toolbar]")||J.closest("[data-annotation-marker]")||J.closest("[data-annotation-popup]")||new Set(["P","SPAN","H1","H2","H3","H4","H5","H6","LI","TD","TH","LABEL","BLOCKQUOTE","FIGCAPTION","CAPTION","LEGEND","DT","DD","PRE","CODE","EM","STRONG","B","I","U","S","A","TIME","ADDRESS","CITE","Q","ABBR","DFN","MARK","SMALL","SUB","SUP"]).has(J.tagName)||J.isContentEditable||(dn.current={x:P.clientX,y:P.clientY})};return document.addEventListener("mousedown",w),()=>document.removeEventListener("mousedown",w)},[b,H]),M.useEffect(()=>{if(!b||H)return;const w=P=>{if(!dn.current)return;const J=P.clientX-dn.current.x,ee=P.clientY-dn.current.y,G=J*J+ee*ee,se=Jn*Jn;if(!mt&&G>=se&&(Tt.current=dn.current,no(!0)),(mt||G>=se)&&Tt.current){if(Cn.current){const Ne=Math.min(Tt.current.x,P.clientX),ye=Math.min(Tt.current.y,P.clientY),ce=Math.abs(P.clientX-Tt.current.x),Ve=Math.abs(P.clientY-Tt.current.y);Cn.current.style.transform=`translate(${Ne}px, ${ye}px)`,Cn.current.style.width=`${ce}px`,Cn.current.style.height=`${Ve}px`}const _e=Date.now();if(_e-ro.current<Gn)return;ro.current=_e;const je=Tt.current.x,Ue=Tt.current.y,Ce=Math.min(je,P.clientX),me=Math.min(Ue,P.clientY),be=Math.max(je,P.clientX),qe=Math.max(Ue,P.clientY),Me=(Ce+be)/2,Oe=(me+qe)/2,Rt=new Set,pt=[[Ce,me],[be,me],[Ce,qe],[be,qe],[Me,Oe],[Me,me],[Me,qe],[Ce,Oe],[be,Oe]];for(const[Ne,ye]of pt){const ce=document.elementsFromPoint(Ne,ye);for(const Ve of ce)Ve instanceof HTMLElement&&Rt.add(Ve)}const Sr=document.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th, div, span, section, article, aside, nav");for(const Ne of Sr)if(Ne instanceof HTMLElement){const ye=Ne.getBoundingClientRect(),ce=ye.left+ye.width/2,Ve=ye.top+ye.height/2,mn=ce>=Ce&&ce<=be&&Ve>=me&&Ve<=qe,zt=Math.min(ye.right,be)-Math.max(ye.left,Ce),so=Math.min(ye.bottom,qe)-Math.max(ye.top,me),rl=zt>0&&so>0?zt*so:0,io=ye.width*ye.height,ao=io>0?rl/io:0;(mn||ao>.5)&&Rt.add(Ne)}const rn=[],kt=new Set(["BUTTON","A","INPUT","IMG","P","H1","H2","H3","H4","H5","H6","LI","LABEL","TD","TH","SECTION","ARTICLE","ASIDE","NAV"]);for(const Ne of Rt){if(Ne.closest("[data-feedback-toolbar]")||Ne.closest("[data-annotation-marker]"))continue;const ye=Ne.getBoundingClientRect();if(!(ye.width>window.innerWidth*.8&&ye.height>window.innerHeight*.5)&&!(ye.width<10||ye.height<10)&&ye.left<be&&ye.right>Ce&&ye.top<qe&&ye.bottom>me){const ce=Ne.tagName;let Ve=kt.has(ce);if(!Ve&&(ce==="DIV"||ce==="SPAN")){const mn=Ne.textContent&&Ne.textContent.trim().length>0,zt=Ne.onclick!==null||Ne.getAttribute("role")==="button"||Ne.getAttribute("role")==="link"||Ne.classList.contains("clickable")||Ne.hasAttribute("data-clickable");(mn||zt)&&!Ne.querySelector("p, h1, h2, h3, h4, h5, h6, button, a")&&(Ve=!0)}if(Ve){let mn=!1;for(const zt of rn)if(zt.left<=ye.left&&zt.right>=ye.right&&zt.top<=ye.top&&zt.bottom>=ye.bottom){mn=!0;break}mn||rn.push(ye)}}}if(jn.current){const Ne=jn.current;for(;Ne.children.length>rn.length;)Ne.removeChild(Ne.lastChild);rn.forEach((ye,ce)=>{let Ve=Ne.children[ce];Ve||(Ve=document.createElement("div"),Ve.className=E.selectedElementHighlight,Ne.appendChild(Ve)),Ve.style.transform=`translate(${ye.left}px, ${ye.top}px)`,Ve.style.width=`${ye.width}px`,Ve.style.height=`${ye.height}px`})}}};return document.addEventListener("mousemove",w,{passive:!0}),()=>document.removeEventListener("mousemove",w)},[b,H,mt,Jn]),M.useEffect(()=>{if(!b)return;const w=P=>{const J=mt,ee=Tt.current;if(mt&&ee){Nn.current=!0;const G=Math.min(ee.x,P.clientX),se=Math.min(ee.y,P.clientY),_e=Math.max(ee.x,P.clientX),je=Math.max(ee.y,P.clientY),Ue=[];document.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th").forEach(Me=>{if(!(Me instanceof HTMLElement)||Me.closest("[data-feedback-toolbar]")||Me.closest("[data-annotation-marker]"))return;const Oe=Me.getBoundingClientRect();Oe.width>window.innerWidth*.8&&Oe.height>window.innerHeight*.5||Oe.width<10||Oe.height<10||Oe.left<_e&&Oe.right>G&&Oe.top<je&&Oe.bottom>se&&Ue.push({element:Me,rect:Oe})});const me=Ue.filter(({element:Me})=>!Ue.some(({element:Oe})=>Oe!==Me&&Me.contains(Oe))),be=P.clientX/window.innerWidth*100,qe=P.clientY+window.scrollY;if(me.length>0){const Me=me.reduce((kt,{rect:Ne})=>({left:Math.min(kt.left,Ne.left),top:Math.min(kt.top,Ne.top),right:Math.max(kt.right,Ne.right),bottom:Math.max(kt.bottom,Ne.bottom)}),{left:1/0,top:1/0,right:-1/0,bottom:-1/0}),Oe=me.slice(0,5).map(({element:kt})=>Wo(kt).name).join(", "),Rt=me.length>5?` +${me.length-5} more`:"",pt=me[0].element,Sr=td(pt),rn=nd(pt);q({x:be,y:qe,clientY:P.clientY,element:`${me.length} elements: ${Oe}${Rt}`,elementPath:"multi-select",boundingBox:{x:Me.left,y:Me.top+window.scrollY,width:Me.right-Me.left,height:Me.bottom-Me.top},isMultiSelect:!0,fullPath:od(pt),accessibility:rd(pt),computedStyles:rn,computedStylesObj:Sr,nearbyElements:ed(pt),cssClasses:Gi(pt),nearbyText:Ji(pt)})}else{const Me=Math.abs(_e-G),Oe=Math.abs(je-se);Me>20&&Oe>20&&q({x:be,y:qe,clientY:P.clientY,element:"Area selection",elementPath:`region at (${Math.round(G)}, ${Math.round(se)})`,boundingBox:{x:G,y:se+window.scrollY,width:Me,height:Oe},isMultiSelect:!0})}oe(null)}else J&&(Nn.current=!0);dn.current=null,Tt.current=null,no(!1),jn.current&&(jn.current.innerHTML="")};return document.addEventListener("mouseup",w),()=>document.removeEventListener("mouseup",w)},[b,mt]);const fn=M.useCallback(w=>{var J;if(!H)return;const P={id:Date.now().toString(),x:H.x,y:H.y,comment:w,element:H.element,elementPath:H.elementPath,timestamp:Date.now(),selectedText:H.selectedText,boundingBox:H.boundingBox,nearbyText:H.nearbyText,cssClasses:H.cssClasses,isMultiSelect:H.isMultiSelect,isFixed:H.isFixed,fullPath:H.fullPath,accessibility:H.accessibility,computedStyles:H.computedStyles,nearbyElements:H.nearbyElements};z(ee=>[...ee,P]),tn.current=P.id,setTimeout(()=>{tn.current=null},300),setTimeout(()=>{_r(ee=>new Set(ee).add(P.id))},250),d==null||d(P),Sn(!0),setTimeout(()=>{q(null),Sn(!1)},150),(J=window.getSelection())==null||J.removeAllRanges()},[H,d]),Jo=M.useCallback(()=>{Sn(!0),setTimeout(()=>{q(null),Sn(!1)},150)},[]),oo=M.useCallback(w=>{const P=k.findIndex(ee=>ee.id===w),J=k[P];Y(w),gr(ee=>new Set(ee).add(w)),J&&(f==null||f(J)),setTimeout(()=>{z(ee=>ee.filter(G=>G.id!==w)),gr(ee=>{const G=new Set(ee);return G.delete(w),G}),Y(null),P<k.length-1&&(W(P),setTimeout(()=>W(null),200))},150)},[k,f]),Go=M.useCallback(w=>{D(w),fe(null)},[]),Zo=M.useCallback(w=>{if(!x)return;const P={...x,comment:w};z(J=>J.map(ee=>ee.id===x.id?P:ee)),m==null||m(P),Qt(!0),setTimeout(()=>{D(null),Qt(!1)},150)},[x,m]),el=M.useCallback(()=>{Qt(!0),setTimeout(()=>{D(null),Qt(!1)},150)},[]),wr=M.useCallback(()=>{const w=k.length;if(w===0)return;y==null||y(k),dt(!0),st(!0);const P=w*30+200;setTimeout(()=>{z([]),_r(new Set),localStorage.removeItem(as(wt)),dt(!1)},P),setTimeout(()=>st(!1),1500)},[wt,k,y]),tl=M.useCallback(async()=>{const w=_0(k,wt,ue.outputDetail);if(w){if(L)try{await navigator.clipboard.writeText(w)}catch{}h==null||h(w),lt(!0),setTimeout(()=>lt(!1),2e3),ue.autoClearAfterCopy&&setTimeout(()=>wr(),500)}},[k,wt,ue.outputDetail,ue.autoClearAfterCopy,wr,L,h]);M.useEffect(()=>{if(!cn)return;const w=5,P=ee=>{const G=ee.clientX-cn.x,se=ee.clientY-cn.y,_e=Math.sqrt(G*G+se*se);if(!en&&_e>w&&Vn(!0),en||_e>w){let je=cn.toolbarX+G,Ue=cn.toolbarY+se;const Ce=20,me=257,be=44,qe=44;if(b)je=Math.max(Ce,Math.min(window.innerWidth-me-Ce,je));else{const Me=me-be,Oe=Ce-Me,Rt=window.innerWidth-Ce-Me-be;je=Math.max(Oe,Math.min(Rt,je))}Ue=Math.max(Ce,Math.min(window.innerHeight-qe-Ce,Ue)),Zr({x:je,y:Ue})}},J=()=>{en&&(hr.current=!0,setTimeout(()=>{hr.current=!1},50)),Vn(!1),bn(null)};return document.addEventListener("mousemove",P),document.addEventListener("mouseup",J),()=>{document.removeEventListener("mousemove",P),document.removeEventListener("mouseup",J)}},[cn,en,b]);const ms=M.useCallback(w=>{if(w.target.closest("button")||w.target.closest(`.${E.settingsPanel}`))return;const P=w.currentTarget.parentElement;if(!P)return;const J=P.getBoundingClientRect(),ee=(De==null?void 0:De.x)??J.left,G=(De==null?void 0:De.y)??J.top,se=(Math.random()-.5)*10;ds(se),bn({x:w.clientX,y:w.clientY,toolbarX:ee,toolbarY:G})},[De]);if(M.useEffect(()=>{if(!De)return;const w=()=>{let se=De.x,_e=De.y;if(b)se=Math.max(20,Math.min(window.innerWidth-257-20,se));else{const Ce=window.innerWidth-20-213-44;se=Math.max(-193,Math.min(Ce,se))}_e=Math.max(20,Math.min(window.innerHeight-44-20,_e)),(se!==De.x||_e!==De.y)&&Zr({x:se,y:_e})};return w(),window.addEventListener("resize",w),()=>window.removeEventListener("resize",w)},[De,b]),M.useEffect(()=>{const w=P=>{P.key==="Escape"&&(H||b&&C(!1))};return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[b,H]),!he)return null;const kr=k.length>0,$e=k.filter(w=>!yr.has(w.id)),nl=k.filter(w=>yr.has(w.id)),br=w=>{const se=w.x/100*window.innerWidth,_e=typeof w.y=="string"?parseFloat(w.y):w.y,je={};window.innerHeight-_e-22-10<80&&(je.top="auto",je.bottom="calc(100% + 10px)");const Ce=se-200/2,me=10;if(Ce<me){const be=me-Ce;je.left=`calc(50% + ${be}px)`}else if(Ce+200>window.innerWidth-me){const be=Ce+200-(window.innerWidth-me);je.left=`calc(50% - ${be}px)`}return je};return Yp.createPortal(l.jsxs(l.Fragment,{children:[l.jsx("div",{className:E.toolbar,"data-feedback-toolbar":!0,style:De?{left:De.x,top:De.y,right:"auto",bottom:"auto"}:void 0,children:l.jsxs("div",{className:`${E.toolbarContainer} ${Pe?"":E.light} ${b?E.expanded:E.collapsed} ${Jr?E.entrance:""} ${en?E.dragging:""}`,onClick:b?void 0:w=>{if(hr.current){w.preventDefault();return}C(!0)},onMouseDown:ms,role:b?void 0:"button",tabIndex:b?-1:0,title:b?void 0:"Start feedback mode",style:en?{transform:`scale(1.05) rotate(${Kn}deg)`,cursor:"grabbing"}:void 0,children:[l.jsxs("div",{className:`${E.toggleContent} ${b?E.hidden:E.visible}`,children:[l.jsx(Qp,{size:24}),kr&&l.jsx("span",{className:`${E.badge} ${b?E.fadeOut:""} ${Jr?E.entrance:""}`,style:{backgroundColor:ue.annotationColor},children:k.length})]}),l.jsxs("div",{className:`${E.controlsContent} ${b?E.visible:E.hidden} ${De&&De.y<100?E.tooltipBelow:""} ${Xo||un?E.tooltipsHidden:""}`,onMouseLeave:Vo,children:[l.jsxs("div",{className:`${E.buttonWrapper} ${De&&De.x<120?E.buttonWrapperAlignLeft:""}`,children:[l.jsx("button",{className:`${E.controlButton} ${Pe?"":E.light}`,onClick:w=>{w.stopPropagation(),Zt(),fs()},"data-active":ve,children:l.jsx(Kp,{size:24,isPaused:ve})}),l.jsxs("span",{className:E.buttonTooltip,children:[ve?"Resume animations":"Pause animations",l.jsx("span",{className:E.shortcut,children:"P"})]})]}),l.jsxs("div",{className:E.buttonWrapper,children:[l.jsx("button",{className:`${E.controlButton} ${Pe?"":E.light}`,onClick:w=>{w.stopPropagation(),Zt(),I(!B)},disabled:!kr,children:l.jsx(Vp,{size:24,isOpen:B})}),l.jsxs("span",{className:E.buttonTooltip,children:[B?"Hide markers":"Show markers",l.jsx("span",{className:E.shortcut,children:"H"})]})]}),l.jsxs("div",{className:E.buttonWrapper,children:[l.jsx("button",{className:`${E.controlButton} ${Pe?"":E.light}`,onClick:w=>{w.stopPropagation(),Zt(),tl()},disabled:!kr,"data-active":Ie,children:l.jsx(Xp,{size:24,copied:Ie})}),l.jsxs("span",{className:E.buttonTooltip,children:["Copy feedback",l.jsx("span",{className:E.shortcut,children:"C"})]})]}),l.jsxs("div",{className:E.buttonWrapper,children:[l.jsx("button",{className:`${E.controlButton} ${Pe?"":E.light}`,onClick:w=>{w.stopPropagation(),Zt(),wr()},disabled:!kr,"data-danger":!0,children:l.jsx(Jp,{size:24})}),l.jsxs("span",{className:E.buttonTooltip,children:["Clear all",l.jsx("span",{className:E.shortcut,children:"X"})]})]}),l.jsxs("div",{className:E.buttonWrapper,children:[l.jsx("button",{className:`${E.controlButton} ${Pe?"":E.light}`,onClick:w=>{w.stopPropagation(),Zt(),Kr(!un)},children:l.jsx(qp,{size:24})}),l.jsx("span",{className:E.buttonTooltip,children:"Settings"})]}),l.jsx("div",{className:`${E.divider} ${Pe?"":E.light}`}),l.jsxs("div",{className:`${E.buttonWrapper} ${De&&typeof window<"u"&&De.x>window.innerWidth-120?E.buttonWrapperAlignRight:""}`,children:[l.jsx("button",{className:`${E.controlButton} ${Pe?"":E.light}`,onClick:w=>{w.stopPropagation(),Zt(),C(!1)},children:l.jsx(Gp,{size:24})}),l.jsxs("span",{className:E.buttonTooltip,children:["Exit",l.jsx("span",{className:E.shortcut,children:"Esc"})]})]})]}),l.jsxs("div",{className:`${E.settingsPanel} ${Pe?E.dark:E.light} ${fr?E.enter:E.exit}`,onClick:w=>w.stopPropagation(),style:De&&De.y<230?{bottom:"auto",top:"calc(100% + 0.5rem)"}:void 0,children:[l.jsxs("div",{className:E.settingsHeader,children:[l.jsxs("span",{className:E.settingsBrand,children:[l.jsx("span",{className:E.settingsBrandSlash,style:{color:ue.annotationColor,transition:"color 0.2s ease"},children:"/"}),"agentation"]}),l.jsxs("span",{className:E.settingsVersion,children:["v","1.3.1"]}),l.jsx("button",{className:E.themeToggle,onClick:()=>pr(!Pe),title:Pe?"Switch to light mode":"Switch to dark mode",children:Pe?l.jsx(Zp,{size:14}):l.jsx(e0,{size:14})})]}),l.jsx("div",{className:E.settingsSection,children:l.jsxs("div",{className:E.settingsRow,children:[l.jsxs("div",{className:`${E.settingsLabel} ${Pe?"":E.light}`,children:["Output Detail",l.jsx("span",{className:E.helpIcon,"data-tooltip":"Controls how much detail is included in the copied output",children:l.jsx(Jc,{size:20})})]}),l.jsxs("button",{className:`${E.cycleButton} ${Pe?"":E.light}`,onClick:()=>{const P=(Ho.findIndex(J=>J.value===ue.outputDetail)+1)%Ho.length;Wt(J=>({...J,outputDetail:Ho[P].value}))},children:[l.jsx("span",{className:E.cycleButtonText,children:(lo=Ho.find(w=>w.value===ue.outputDetail))==null?void 0:lo.label},ue.outputDetail),l.jsx("span",{className:E.cycleDots,children:Ho.map((w,P)=>l.jsx("span",{className:`${E.cycleDot} ${Pe?"":E.light} ${ue.outputDetail===w.value?E.active:""}`},w.value))})]})]})}),l.jsxs("div",{className:E.settingsSection,children:[l.jsx("div",{className:`${E.settingsLabel} ${E.settingsLabelMarker} ${Pe?"":E.light}`,children:"Marker Colour"}),l.jsx("div",{className:E.colorOptions,children:p0.map(w=>l.jsx("div",{onClick:()=>Wt(P=>({...P,annotationColor:w.value})),style:{borderColor:ue.annotationColor===w.value?w.value:"transparent"},className:`${E.colorOptionRing} ${ue.annotationColor===w.value?E.selected:""}`,children:l.jsx("div",{className:`${E.colorOption} ${ue.annotationColor===w.value?E.selected:""}`,style:{backgroundColor:w.value},title:w.label})},w.value))})]}),l.jsxs("div",{className:E.settingsSection,children:[l.jsxs("label",{className:E.settingsToggle,children:[l.jsx("input",{type:"checkbox",id:"autoClearAfterCopy",checked:ue.autoClearAfterCopy,onChange:w=>Wt(P=>({...P,autoClearAfterCopy:w.target.checked}))}),l.jsx("label",{className:`${E.customCheckbox} ${ue.autoClearAfterCopy?E.checked:""}`,htmlFor:"autoClearAfterCopy",children:ue.autoClearAfterCopy&&l.jsx(Gc,{size:14})}),l.jsxs("span",{className:`${E.toggleLabel} ${Pe?"":E.light}`,children:["Clear after output",l.jsx("span",{className:E.helpIcon,"data-tooltip":"Automatically clear annotations after copying",children:l.jsx(Jc,{size:20})})]})]}),l.jsxs("label",{className:E.settingsToggle,children:[l.jsx("input",{type:"checkbox",id:"blockInteractions",checked:ue.blockInteractions,onChange:w=>Wt(P=>({...P,blockInteractions:w.target.checked}))}),l.jsx("label",{className:`${E.customCheckbox} ${ue.blockInteractions?E.checked:""}`,htmlFor:"blockInteractions",children:ue.blockInteractions&&l.jsx(Gc,{size:14})}),l.jsx("span",{className:`${E.toggleLabel} ${Pe?"":E.light}`,children:"Block page interactions"})]})]})]})]})}),l.jsxs("div",{className:E.markersLayer,"data-feedback-toolbar":!0,children:[g&&$e.filter(w=>!w.isFixed).map((w,P)=>{const J=!N&&it===w.id,ee=Le===w.id,G=J||ee,se=w.isMultiSelect,_e=se?"#34C759":ue.annotationColor,je=k.findIndex(me=>me.id===w.id),Ue=!eo.has(w.id),Ce=N?E.exit:Ge?E.clearing:Ue?E.enter:"";return l.jsxs("div",{className:`${E.marker} ${G?E.hovered:""} ${se?E.multiSelect:""} ${Ce}`,"data-annotation-marker":!0,style:{left:`${w.x}%`,top:w.y,backgroundColor:G?void 0:_e,animationDelay:N?`${($e.length-1-P)*20}ms`:`${P*20}ms`},onMouseEnter:()=>!N&&w.id!==tn.current&&fe(w.id),onMouseLeave:()=>fe(null),onClick:me=>{me.stopPropagation(),N||oo(w.id)},onContextMenu:me=>{me.preventDefault(),me.stopPropagation(),N||Go(w)},children:[G?l.jsx(Zc,{size:se?18:16}):l.jsx("span",{className:Z!==null&&je>=Z?E.renumber:void 0,children:je+1}),J&&!x&&l.jsxs("div",{className:`${E.markerTooltip} ${Pe?"":E.light} ${E.enter}`,style:br(w),children:[l.jsxs("span",{className:E.markerQuote,children:[w.element,w.selectedText&&` "${w.selectedText.slice(0,30)}${w.selectedText.length>30?"...":""}"`]}),l.jsx("span",{className:E.markerNote,children:w.comment})]})]},w.id)}),g&&!N&&nl.filter(w=>!w.isFixed).map(w=>{const P=w.isMultiSelect;return l.jsx("div",{className:`${E.marker} ${E.hovered} ${P?E.multiSelect:""} ${E.exit}`,"data-annotation-marker":!0,style:{left:`${w.x}%`,top:w.y},children:l.jsx(Zc,{size:P?12:10})},w.id)})]}),l.jsxs("div",{className:E.fixedMarkersLayer,"data-feedback-toolbar":!0,children:[g&&$e.filter(w=>w.isFixed).map((w,P)=>{const J=$e.filter(be=>be.isFixed),ee=!N&&it===w.id,G=Le===w.id,se=ee||G,_e=w.isMultiSelect,je=_e?"#34C759":ue.annotationColor,Ue=k.findIndex(be=>be.id===w.id),Ce=!eo.has(w.id),me=N?E.exit:Ge?E.clearing:Ce?E.enter:"";return l.jsxs("div",{className:`${E.marker} ${E.fixed} ${se?E.hovered:""} ${_e?E.multiSelect:""} ${me}`,"data-annotation-marker":!0,style:{left:`${w.x}%`,top:w.y,backgroundColor:se?void 0:je,animationDelay:N?`${(J.length-1-P)*20}ms`:`${P*20}ms`},onMouseEnter:()=>!N&&w.id!==tn.current&&fe(w.id),onMouseLeave:()=>fe(null),onClick:be=>{be.stopPropagation(),N||oo(w.id)},onContextMenu:be=>{be.preventDefault(),be.stopPropagation(),N||Go(w)},children:[se?l.jsx(qc,{size:_e?12:10}):l.jsx("span",{className:Z!==null&&Ue>=Z?E.renumber:void 0,children:Ue+1}),ee&&!x&&l.jsxs("div",{className:`${E.markerTooltip} ${Pe?"":E.light} ${E.enter}`,style:br(w),children:[l.jsxs("span",{className:E.markerQuote,children:[w.element,w.selectedText&&` "${w.selectedText.slice(0,30)}${w.selectedText.length>30?"...":""}"`]}),l.jsx("span",{className:E.markerNote,children:w.comment})]})]},w.id)}),g&&!N&&nl.filter(w=>w.isFixed).map(w=>{const P=w.isMultiSelect;return l.jsx("div",{className:`${E.marker} ${E.fixed} ${E.hovered} ${P?E.multiSelect:""} ${E.exit}`,"data-annotation-marker":!0,style:{left:`${w.x}%`,top:w.y},children:l.jsx(qc,{size:P?12:10})},w.id)})]}),b&&l.jsxs("div",{className:E.overlay,"data-feedback-toolbar":!0,style:H||x?{zIndex:99999}:void 0,children:[(xe==null?void 0:xe.rect)&&!H&&!we&&!mt&&l.jsx("div",{className:`${E.hoverHighlight} ${E.enter}`,style:{left:xe.rect.left,top:xe.rect.top,width:xe.rect.width,height:xe.rect.height,borderColor:`${ue.annotationColor}80`,backgroundColor:`${ue.annotationColor}0A`}}),it&&!H&&(()=>{const w=k.find(ee=>ee.id===it);if(!(w!=null&&w.boundingBox))return null;const P=w.boundingBox,J=w.isMultiSelect;return l.jsx("div",{className:`${J?E.multiSelectOutline:E.singleSelectOutline} ${E.enter}`,style:{left:P.x,top:P.y-ie,width:P.width,height:P.height,...J?{}:{borderColor:`${ue.annotationColor}99`,backgroundColor:`${ue.annotationColor}0D`}}})})(),xe&&!H&&!we&&!mt&&l.jsx("div",{className:`${E.hoverTooltip} ${E.enter}`,style:{left:Math.max(8,Math.min(Ye.x,window.innerWidth-100)),top:Math.max(Ye.y-32,8)},children:xe.element}),H&&l.jsxs(l.Fragment,{children:[H.boundingBox&&l.jsx("div",{className:`${H.isMultiSelect?E.multiSelectOutline:E.singleSelectOutline} ${qn?E.exit:E.enter}`,style:{left:H.boundingBox.x,top:H.boundingBox.y-ie,width:H.boundingBox.width,height:H.boundingBox.height,...H.isMultiSelect?{}:{borderColor:`${ue.annotationColor}99`,backgroundColor:`${ue.annotationColor}0D`}}}),l.jsx("div",{className:`${E.marker} ${E.pending} ${H.isMultiSelect?E.multiSelect:""} ${qn?E.exit:E.enter}`,style:{left:`${H.x}%`,top:H.clientY,backgroundColor:H.isMultiSelect?"#34C759":ue.annotationColor},children:l.jsx(Wp,{size:12})}),l.jsx(Kc,{ref:Ko,element:H.element,selectedText:H.selectedText,computedStyles:H.computedStylesObj,placeholder:H.element==="Area selection"?"What should change in this area?":H.isMultiSelect?"Feedback for this group of elements...":"What should change?",onSubmit:fn,onCancel:Jo,isExiting:qn,lightMode:!Pe,accentColor:H.isMultiSelect?"#34C759":ue.annotationColor,style:{left:Math.max(160,Math.min(window.innerWidth-160,H.x/100*window.innerWidth)),...H.clientY>window.innerHeight-290?{bottom:window.innerHeight-H.clientY+20}:{top:H.clientY+20}}})]}),x&&l.jsxs(l.Fragment,{children:[x.boundingBox&&l.jsx("div",{className:`${x.isMultiSelect?E.multiSelectOutline:E.singleSelectOutline} ${E.enter}`,style:{left:x.boundingBox.x,top:x.boundingBox.y-ie,width:x.boundingBox.width,height:x.boundingBox.height,...x.isMultiSelect?{}:{borderColor:`${ue.annotationColor}99`,backgroundColor:`${ue.annotationColor}0D`}}}),l.jsx(Kc,{ref:En,element:x.element,selectedText:x.selectedText,computedStyles:i0(x.computedStyles),placeholder:"Edit your feedback...",initialValue:x.comment,submitLabel:"Save",onSubmit:Zo,onCancel:el,isExiting:to,lightMode:!Pe,accentColor:x.isMultiSelect?"#34C759":ue.annotationColor,style:(()=>{const w=x.isFixed?x.y:x.y-ie;return{left:Math.max(160,Math.min(window.innerWidth-160,x.x/100*window.innerWidth)),...w>window.innerHeight-290?{bottom:window.innerHeight-w+20}:{top:w+20}}})()})]}),mt&&l.jsxs(l.Fragment,{children:[l.jsx("div",{ref:Cn,className:E.dragSelection}),l.jsx("div",{ref:jn,className:E.highlightsContainer})]})]})]}),document.body)}const g0=M.lazy(()=>vm(()=>import("./Scene-Bt8DZeLV.js"),[]).then(i=>({default:i.Scene})));function x0(){const{gameState:i}=kn(),[u,a]=M.useState(!1),[d,f]=M.useState(!1),[m,y]=M.useState(!1),[h,L]=M.useState("idle");Lm();const{restoreAutoSave:b}=Dm({enabled:i==="playing",onSave:C=>{C&&(L("saved"),setTimeout(()=>L("idle"),2e3))}});return M.useEffect(()=>{i==="playing"&&b()&&console.log("Restored auto-saved design")},[i,b]),i==="menu"?l.jsx(pp,{}):l.jsxs("div",{className:"w-full h-full relative bg-background",children:[l.jsx(M.Suspense,{fallback:l.jsx(Om,{}),children:l.jsx(g0,{})}),l.jsx(kp,{}),l.jsx(Ap,{}),l.jsx(vp,{}),l.jsx(wp,{}),l.jsx(Mp,{onOpenQuestionCreator:()=>a(!0),onOpenMathChallenge:()=>f(!0),onOpenSaveLoad:()=>y(!0)}),l.jsx(bp,{}),l.jsx(Fp,{isOpen:m,onClose:()=>y(!1),lastSaveStatus:h}),l.jsx(Tp,{isOpen:u,onClose:()=>a(!1)}),l.jsx(Dp,{isOpen:d,onClose:()=>f(!1)}),l.jsx(Op,{}),l.jsx(Rp,{}),l.jsx(y0,{})]})}ym.createRoot(document.getElementById("root")).render(l.jsx(M.StrictMode,{children:l.jsx(x0,{})}));export{pd as C,Qo as X,ra as a,ym as b,ae as c,Vr as d,dr as e,sa as f,um as g,Se as h,w0 as i,l as j,k0 as k,b0 as l,Ip as m,Wm as n,M as r,ct as u,v0 as w};
