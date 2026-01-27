(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))d(f);new MutationObserver(f=>{for(const m of f)if(m.type==="childList")for(const w of m.addedNodes)w.tagName==="LINK"&&w.rel==="modulepreload"&&d(w)}).observe(document,{childList:!0,subtree:!0});function i(f){const m={};return f.integrity&&(m.integrity=f.integrity),f.referrerPolicy&&(m.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?m.credentials="include":f.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function d(f){if(f.ep)return;f.ep=!0;const m=i(f);fetch(f.href,m)}})();function tm(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Bi={exports:{}},Bo={},Ai={exports:{}},me={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bc;function nm(){if(bc)return me;bc=1;var a=Symbol.for("react.element"),c=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),m=Symbol.for("react.provider"),w=Symbol.for("react.context"),_=Symbol.for("react.forward_ref"),M=Symbol.for("react.suspense"),S=Symbol.for("react.memo"),N=Symbol.for("react.lazy"),k=Symbol.iterator;function P(y){return y===null||typeof y!="object"?null:(y=k&&y[k]||y["@@iterator"],typeof y=="function"?y:null)}var F={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},D=Object.assign,x={};function K(y,I,se){this.props=y,this.context=I,this.refs=x,this.updater=se||F}K.prototype.isReactComponent={},K.prototype.setState=function(y,I){if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,y,I,"setState")},K.prototype.forceUpdate=function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};function L(){}L.prototype=K.prototype;function ze(y,I,se){this.props=y,this.context=I,this.refs=x,this.updater=se||F}var Me=ze.prototype=new L;Me.constructor=ze,D(Me,K.prototype),Me.isPureReactComponent=!0;var oe=Array.isArray,We=Object.prototype.hasOwnProperty,qe={current:null},Y={key:!0,ref:!0,__self:!0,__source:!0};function Xe(y,I,se){var ce,ge={},xe=null,pe=null;if(I!=null)for(ce in I.ref!==void 0&&(pe=I.ref),I.key!==void 0&&(xe=""+I.key),I)We.call(I,ce)&&!Y.hasOwnProperty(ce)&&(ge[ce]=I[ce]);var Le=arguments.length-2;if(Le===1)ge.children=se;else if(1<Le){for(var ye=Array(Le),ct=0;ct<Le;ct++)ye[ct]=arguments[ct+2];ge.children=ye}if(y&&y.defaultProps)for(ce in Le=y.defaultProps,Le)ge[ce]===void 0&&(ge[ce]=Le[ce]);return{$$typeof:a,type:y,key:xe,ref:pe,props:ge,_owner:qe.current}}function at(y,I){return{$$typeof:a,type:y.type,key:I,ref:y.ref,props:y.props,_owner:y._owner}}function vt(y){return typeof y=="object"&&y!==null&&y.$$typeof===a}function Wt(y){var I={"=":"=0",":":"=2"};return"$"+y.replace(/[=:]/g,function(se){return I[se]})}var ot=/\/+/g;function Ge(y,I){return typeof y=="object"&&y!==null&&y.key!=null?Wt(""+y.key):I.toString(36)}function ut(y,I,se,ce,ge){var xe=typeof y;(xe==="undefined"||xe==="boolean")&&(y=null);var pe=!1;if(y===null)pe=!0;else switch(xe){case"string":case"number":pe=!0;break;case"object":switch(y.$$typeof){case a:case c:pe=!0}}if(pe)return pe=y,ge=ge(pe),y=ce===""?"."+Ge(pe,0):ce,oe(ge)?(se="",y!=null&&(se=y.replace(ot,"$&/")+"/"),ut(ge,I,se,"",function(ct){return ct})):ge!=null&&(vt(ge)&&(ge=at(ge,se+(!ge.key||pe&&pe.key===ge.key?"":(""+ge.key).replace(ot,"$&/")+"/")+y)),I.push(ge)),1;if(pe=0,ce=ce===""?".":ce+":",oe(y))for(var Le=0;Le<y.length;Le++){xe=y[Le];var ye=ce+Ge(xe,Le);pe+=ut(xe,I,se,ye,ge)}else if(ye=P(y),typeof ye=="function")for(y=ye.call(y),Le=0;!(xe=y.next()).done;)xe=xe.value,ye=ce+Ge(xe,Le++),pe+=ut(xe,I,se,ye,ge);else if(xe==="object")throw I=String(y),Error("Objects are not valid as a React child (found: "+(I==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":I)+"). If you meant to render a collection of children, use an array instead.");return pe}function lt(y,I,se){if(y==null)return y;var ce=[],ge=0;return ut(y,ce,"","",function(xe){return I.call(se,xe,ge++)}),ce}function de(y){if(y._status===-1){var I=y._result;I=I(),I.then(function(se){(y._status===0||y._status===-1)&&(y._status=1,y._result=se)},function(se){(y._status===0||y._status===-1)&&(y._status=2,y._result=se)}),y._status===-1&&(y._status=0,y._result=I)}if(y._status===1)return y._result.default;throw y._result}var je={current:null},A={transition:null},J={ReactCurrentDispatcher:je,ReactCurrentBatchConfig:A,ReactCurrentOwner:qe};function W(){throw Error("act(...) is not supported in production builds of React.")}return me.Children={map:lt,forEach:function(y,I,se){lt(y,function(){I.apply(this,arguments)},se)},count:function(y){var I=0;return lt(y,function(){I++}),I},toArray:function(y){return lt(y,function(I){return I})||[]},only:function(y){if(!vt(y))throw Error("React.Children.only expected to receive a single React element child.");return y}},me.Component=K,me.Fragment=i,me.Profiler=f,me.PureComponent=ze,me.StrictMode=d,me.Suspense=M,me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J,me.act=W,me.cloneElement=function(y,I,se){if(y==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+y+".");var ce=D({},y.props),ge=y.key,xe=y.ref,pe=y._owner;if(I!=null){if(I.ref!==void 0&&(xe=I.ref,pe=qe.current),I.key!==void 0&&(ge=""+I.key),y.type&&y.type.defaultProps)var Le=y.type.defaultProps;for(ye in I)We.call(I,ye)&&!Y.hasOwnProperty(ye)&&(ce[ye]=I[ye]===void 0&&Le!==void 0?Le[ye]:I[ye])}var ye=arguments.length-2;if(ye===1)ce.children=se;else if(1<ye){Le=Array(ye);for(var ct=0;ct<ye;ct++)Le[ct]=arguments[ct+2];ce.children=Le}return{$$typeof:a,type:y.type,key:ge,ref:xe,props:ce,_owner:pe}},me.createContext=function(y){return y={$$typeof:w,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},y.Provider={$$typeof:m,_context:y},y.Consumer=y},me.createElement=Xe,me.createFactory=function(y){var I=Xe.bind(null,y);return I.type=y,I},me.createRef=function(){return{current:null}},me.forwardRef=function(y){return{$$typeof:_,render:y}},me.isValidElement=vt,me.lazy=function(y){return{$$typeof:N,_payload:{_status:-1,_result:y},_init:de}},me.memo=function(y,I){return{$$typeof:S,type:y,compare:I===void 0?null:I}},me.startTransition=function(y){var I=A.transition;A.transition={};try{y()}finally{A.transition=I}},me.unstable_act=W,me.useCallback=function(y,I){return je.current.useCallback(y,I)},me.useContext=function(y){return je.current.useContext(y)},me.useDebugValue=function(){},me.useDeferredValue=function(y){return je.current.useDeferredValue(y)},me.useEffect=function(y,I){return je.current.useEffect(y,I)},me.useId=function(){return je.current.useId()},me.useImperativeHandle=function(y,I,se){return je.current.useImperativeHandle(y,I,se)},me.useInsertionEffect=function(y,I){return je.current.useInsertionEffect(y,I)},me.useLayoutEffect=function(y,I){return je.current.useLayoutEffect(y,I)},me.useMemo=function(y,I){return je.current.useMemo(y,I)},me.useReducer=function(y,I,se){return je.current.useReducer(y,I,se)},me.useRef=function(y){return je.current.useRef(y)},me.useState=function(y){return je.current.useState(y)},me.useSyncExternalStore=function(y,I,se){return je.current.useSyncExternalStore(y,I,se)},me.useTransition=function(){return je.current.useTransition()},me.version="18.3.1",me}var Sc;function Ji(){return Sc||(Sc=1,Ai.exports=nm()),Ai.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cc;function rm(){if(Cc)return Bo;Cc=1;var a=Ji(),c=Symbol.for("react.element"),i=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,f=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,m={key:!0,ref:!0,__self:!0,__source:!0};function w(_,M,S){var N,k={},P=null,F=null;S!==void 0&&(P=""+S),M.key!==void 0&&(P=""+M.key),M.ref!==void 0&&(F=M.ref);for(N in M)d.call(M,N)&&!m.hasOwnProperty(N)&&(k[N]=M[N]);if(_&&_.defaultProps)for(N in M=_.defaultProps,M)k[N]===void 0&&(k[N]=M[N]);return{$$typeof:c,type:_,key:P,ref:F,props:k,_owner:f.current}}return Bo.Fragment=i,Bo.jsx=w,Bo.jsxs=w,Bo}var jc;function om(){return jc||(jc=1,Bi.exports=rm()),Bi.exports}var s=om(),T=Ji();const rs=tm(T);var os={},Fi={exports:{}},Et={},Yi={exports:{}},Hi={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nc;function lm(){return Nc||(Nc=1,(function(a){function c(A,J){var W=A.length;A.push(J);e:for(;0<W;){var y=W-1>>>1,I=A[y];if(0<f(I,J))A[y]=J,A[W]=I,W=y;else break e}}function i(A){return A.length===0?null:A[0]}function d(A){if(A.length===0)return null;var J=A[0],W=A.pop();if(W!==J){A[0]=W;e:for(var y=0,I=A.length,se=I>>>1;y<se;){var ce=2*(y+1)-1,ge=A[ce],xe=ce+1,pe=A[xe];if(0>f(ge,W))xe<I&&0>f(pe,ge)?(A[y]=pe,A[xe]=W,y=xe):(A[y]=ge,A[ce]=W,y=ce);else if(xe<I&&0>f(pe,W))A[y]=pe,A[xe]=W,y=xe;else break e}}return J}function f(A,J){var W=A.sortIndex-J.sortIndex;return W!==0?W:A.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var m=performance;a.unstable_now=function(){return m.now()}}else{var w=Date,_=w.now();a.unstable_now=function(){return w.now()-_}}var M=[],S=[],N=1,k=null,P=3,F=!1,D=!1,x=!1,K=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,ze=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Me(A){for(var J=i(S);J!==null;){if(J.callback===null)d(S);else if(J.startTime<=A)d(S),J.sortIndex=J.expirationTime,c(M,J);else break;J=i(S)}}function oe(A){if(x=!1,Me(A),!D)if(i(M)!==null)D=!0,de(We);else{var J=i(S);J!==null&&je(oe,J.startTime-A)}}function We(A,J){D=!1,x&&(x=!1,L(Xe),Xe=-1),F=!0;var W=P;try{for(Me(J),k=i(M);k!==null&&(!(k.expirationTime>J)||A&&!Wt());){var y=k.callback;if(typeof y=="function"){k.callback=null,P=k.priorityLevel;var I=y(k.expirationTime<=J);J=a.unstable_now(),typeof I=="function"?k.callback=I:k===i(M)&&d(M),Me(J)}else d(M);k=i(M)}if(k!==null)var se=!0;else{var ce=i(S);ce!==null&&je(oe,ce.startTime-J),se=!1}return se}finally{k=null,P=W,F=!1}}var qe=!1,Y=null,Xe=-1,at=5,vt=-1;function Wt(){return!(a.unstable_now()-vt<at)}function ot(){if(Y!==null){var A=a.unstable_now();vt=A;var J=!0;try{J=Y(!0,A)}finally{J?Ge():(qe=!1,Y=null)}}else qe=!1}var Ge;if(typeof ze=="function")Ge=function(){ze(ot)};else if(typeof MessageChannel<"u"){var ut=new MessageChannel,lt=ut.port2;ut.port1.onmessage=ot,Ge=function(){lt.postMessage(null)}}else Ge=function(){K(ot,0)};function de(A){Y=A,qe||(qe=!0,Ge())}function je(A,J){Xe=K(function(){A(a.unstable_now())},J)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(A){A.callback=null},a.unstable_continueExecution=function(){D||F||(D=!0,de(We))},a.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):at=0<A?Math.floor(1e3/A):5},a.unstable_getCurrentPriorityLevel=function(){return P},a.unstable_getFirstCallbackNode=function(){return i(M)},a.unstable_next=function(A){switch(P){case 1:case 2:case 3:var J=3;break;default:J=P}var W=P;P=J;try{return A()}finally{P=W}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(A,J){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var W=P;P=A;try{return J()}finally{P=W}},a.unstable_scheduleCallback=function(A,J,W){var y=a.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?y+W:y):W=y,A){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=W+I,A={id:N++,callback:J,priorityLevel:A,startTime:W,expirationTime:I,sortIndex:-1},W>y?(A.sortIndex=W,c(S,A),i(M)===null&&A===i(S)&&(x?(L(Xe),Xe=-1):x=!0,je(oe,W-y))):(A.sortIndex=I,c(M,A),D||F||(D=!0,de(We))),A},a.unstable_shouldYield=Wt,a.unstable_wrapCallback=function(A){var J=P;return function(){var W=P;P=J;try{return A.apply(this,arguments)}finally{P=W}}}})(Hi)),Hi}var Ec;function sm(){return Ec||(Ec=1,Yi.exports=lm()),Yi.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mc;function im(){if(Mc)return Et;Mc=1;var a=Ji(),c=sm();function i(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,f={};function m(e,t){w(e,t),w(e+"Capture",t)}function w(e,t){for(f[e]=t,e=0;e<t.length;e++)d.add(t[e])}var _=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),M=Object.prototype.hasOwnProperty,S=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,N={},k={};function P(e){return M.call(k,e)?!0:M.call(N,e)?!1:S.test(e)?k[e]=!0:(N[e]=!0,!1)}function F(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function D(e,t,n,r){if(t===null||typeof t>"u"||F(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function x(e,t,n,r,o,l,u){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=u}var K={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){K[e]=new x(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];K[t]=new x(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){K[e]=new x(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){K[e]=new x(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){K[e]=new x(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){K[e]=new x(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){K[e]=new x(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){K[e]=new x(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){K[e]=new x(e,5,!1,e.toLowerCase(),null,!1,!1)});var L=/[\-:]([a-z])/g;function ze(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(L,ze);K[t]=new x(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(L,ze);K[t]=new x(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(L,ze);K[t]=new x(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){K[e]=new x(e,1,!1,e.toLowerCase(),null,!1,!1)}),K.xlinkHref=new x("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){K[e]=new x(e,1,!1,e.toLowerCase(),null,!0,!0)});function Me(e,t,n,r){var o=K.hasOwnProperty(t)?K[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(D(t,n,o,r)&&(n=null),r||o===null?P(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var oe=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,We=Symbol.for("react.element"),qe=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),Xe=Symbol.for("react.strict_mode"),at=Symbol.for("react.profiler"),vt=Symbol.for("react.provider"),Wt=Symbol.for("react.context"),ot=Symbol.for("react.forward_ref"),Ge=Symbol.for("react.suspense"),ut=Symbol.for("react.suspense_list"),lt=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),je=Symbol.for("react.offscreen"),A=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=A&&e[A]||e["@@iterator"],typeof e=="function"?e:null)}var W=Object.assign,y;function I(e){if(y===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);y=t&&t[1]||""}return`
`+y+e}var se=!1;function ce(e,t){if(!e||se)return"";se=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(E){var r=E}Reflect.construct(e,[],t)}else{try{t.call()}catch(E){r=E}e.call(t.prototype)}else{try{throw Error()}catch(E){r=E}e()}}catch(E){if(E&&r&&typeof E.stack=="string"){for(var o=E.stack.split(`
`),l=r.stack.split(`
`),u=o.length-1,p=l.length-1;1<=u&&0<=p&&o[u]!==l[p];)p--;for(;1<=u&&0<=p;u--,p--)if(o[u]!==l[p]){if(u!==1||p!==1)do if(u--,p--,0>p||o[u]!==l[p]){var h=`
`+o[u].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=u&&0<=p);break}}}finally{se=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?I(e):""}function ge(e){switch(e.tag){case 5:return I(e.type);case 16:return I("Lazy");case 13:return I("Suspense");case 19:return I("SuspenseList");case 0:case 2:case 15:return e=ce(e.type,!1),e;case 11:return e=ce(e.type.render,!1),e;case 1:return e=ce(e.type,!0),e;default:return""}}function xe(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Y:return"Fragment";case qe:return"Portal";case at:return"Profiler";case Xe:return"StrictMode";case Ge:return"Suspense";case ut:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Wt:return(e.displayName||"Context")+".Consumer";case vt:return(e._context.displayName||"Context")+".Provider";case ot:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case lt:return t=e.displayName||null,t!==null?t:xe(e.type)||"Memo";case de:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}function pe(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(t);case 8:return t===Xe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Le(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ye(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ct(e){var t=ye(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(u){r=""+u,l.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(u){r=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function un(e){e._valueTracker||(e._valueTracker=ct(e))}function Xr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=ye(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function dr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fr(e,t){var n=t.checked;return W({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Qo(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Le(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Vr(e,t){t=t.checked,t!=null&&Me(e,"checked",t,!1)}function Zt(e,t){Vr(e,t);var n=Le(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ae(e,t.type,n):t.hasOwnProperty("defaultValue")&&ae(e,t.type,Le(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Xo(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ae(e,t,n){(t!=="number"||dr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Ut=Array.isArray;function Te(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Le(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function mr(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(i(91));return W({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Kr(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(i(92));if(Ut(n)){if(1<n.length)throw Error(i(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Le(n)}}function qr(e,t){var n=Le(t.value),r=Le(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Pe(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Gr(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function en(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Gr(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Xn,cn=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Xn=Xn||document.createElement("div"),Xn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Xn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function kn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Vn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},as=["Webkit","ms","Moz","O"];Object.keys(Vn).forEach(function(e){as.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Vn[t]=Vn[e]})});function pr(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Vn.hasOwnProperty(e)&&Vn[e]?(""+t).trim():t+"px"}function Jr(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=pr(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var hr=W({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _r(e,t){if(t){if(hr[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(i(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(i(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(i(61))}if(t.style!=null&&typeof t.style!="object")throw Error(i(62))}}function yr(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kn=null;function bn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zr=null,Qt=null,dt=null;function eo(e){if(e=So(e)){if(typeof Zr!="function")throw Error(i(280));var t=e.stateNode;t&&(t=gl(t),Zr(e.stateNode,e.type,t))}}function dn(e){Qt?dt?dt.push(e):dt=[e]:Qt=e}function Tt(){if(Qt){var e=Qt,t=dt;if(dt=Qt=null,eo(e),t)for(e=0;e<t.length;e++)eo(t[e])}}function Sn(e,t){return e(t)}function Cn(){}var jn=!1;function to(e,t,n){if(jn)return e(t,n);jn=!0;try{return Sn(e,t,n)}finally{jn=!1,(Qt!==null||dt!==null)&&(Cn(),Tt())}}function tn(e,t){var n=e.stateNode;if(n===null)return null;var r=gl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(i(231,t,typeof n));return n}var qn=!1;if(_)try{var Gn={};Object.defineProperty(Gn,"passive",{get:function(){qn=!0}}),window.addEventListener("test",Gn,Gn),window.removeEventListener("test",Gn,Gn)}catch{qn=!1}function Vo(e,t,n,r,o,l,u,p,h){var E=Array.prototype.slice.call(arguments,3);try{t.apply(n,E)}catch(O){this.onError(O)}}var Nn=!1,nn=null,wt=!1,gr=null,Ko={onError:function(e){Nn=!0,nn=e}};function xr(e,t,n,r,o,l,u,p,h){Nn=!1,nn=null,Vo.apply(Ko,arguments)}function us(e,t,n,r,o,l,u,p,h){if(xr.apply(this,arguments),Nn){if(Nn){var E=nn;Nn=!1,nn=null}else throw Error(i(198));wt||(wt=!0,gr=E)}}function fn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function qo(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function no(e){if(fn(e)!==e)throw Error(i(188))}function Go(e){var t=e.alternate;if(!t){if(t=fn(e),t===null)throw Error(i(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var l=o.alternate;if(l===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===n)return no(o),e;if(l===r)return no(o),t;l=l.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=l;else{for(var u=!1,p=o.child;p;){if(p===n){u=!0,n=o,r=l;break}if(p===r){u=!0,r=o,n=l;break}p=p.sibling}if(!u){for(p=l.child;p;){if(p===n){u=!0,n=l,r=o;break}if(p===r){u=!0,r=l,n=o;break}p=p.sibling}if(!u)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function Jo(e){return e=Go(e),e!==null?Zo(e):null}function Zo(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Zo(e);if(t!==null)return t;e=e.sibling}return null}var vr=c.unstable_scheduleCallback,el=c.unstable_cancelCallback,cs=c.unstable_shouldYield,wr=c.unstable_requestPaint,De=c.unstable_now,tl=c.unstable_getCurrentPriorityLevel,kr=c.unstable_ImmediatePriority,ro=c.unstable_UserBlockingPriority,v=c.unstable_NormalPriority,z=c.unstable_LowPriority,q=c.unstable_IdlePriority,Z=null,G=null;function le(e){if(G&&typeof G.onCommitFiberRoot=="function")try{G.onCommitFiberRoot(Z,e,void 0,(e.current.flags&128)===128)}catch{}}var he=Math.clz32?Math.clz32:ke,be=Math.log,Fe=Math.LN2;function ke(e){return e>>>=0,e===0?32:31-(be(e)/Fe|0)|0}var fe=64,ve=4194304;function Ve(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ne(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,l=e.pingedLanes,u=n&268435455;if(u!==0){var p=u&~o;p!==0?r=Ve(p):(l&=u,l!==0&&(r=Ve(l)))}else u=n&~o,u!==0?r=Ve(u):l!==0&&(r=Ve(l));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,l=t&-t,o>=l||o===16&&(l&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-he(t),o=1<<n,r|=e[n],t&=~o;return r}function Ie(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ot(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes;0<l;){var u=31-he(l),p=1<<u,h=o[u];h===-1?((p&n)===0||(p&r)!==0)&&(o[u]=Ie(p,t)):h<=t&&(e.expiredLanes|=p),l&=~p}}function ft(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function br(){var e=fe;return fe<<=1,(fe&4194240)===0&&(fe=64),e}function rn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function kt(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-he(t),e[t]=n}function Se(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-he(n),l=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~l}}function _e(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-he(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var ue=0;function Ue(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var mn,zt,oo,nl,lo,so=!1,rl=[],En=null,Mn=null,Ln=null,io=new Map,ao=new Map,Tn=[],kd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sa(e,t){switch(e){case"focusin":case"focusout":En=null;break;case"dragenter":case"dragleave":Mn=null;break;case"mouseover":case"mouseout":Ln=null;break;case"pointerover":case"pointerout":io.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ao.delete(t.pointerId)}}function uo(e,t,n,r,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[o]},t!==null&&(t=So(t),t!==null&&zt(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function bd(e,t,n,r,o){switch(t){case"focusin":return En=uo(En,e,t,n,r,o),!0;case"dragenter":return Mn=uo(Mn,e,t,n,r,o),!0;case"mouseover":return Ln=uo(Ln,e,t,n,r,o),!0;case"pointerover":var l=o.pointerId;return io.set(l,uo(io.get(l)||null,e,t,n,r,o)),!0;case"gotpointercapture":return l=o.pointerId,ao.set(l,uo(ao.get(l)||null,e,t,n,r,o)),!0}return!1}function ia(e){var t=Jn(e.target);if(t!==null){var n=fn(t);if(n!==null){if(t=n.tag,t===13){if(t=qo(n),t!==null){e.blockedOn=t,lo(e.priority,function(){oo(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ol(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=fs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Kn=r,n.target.dispatchEvent(r),Kn=null}else return t=So(n),t!==null&&zt(t),e.blockedOn=n,!1;t.shift()}return!0}function aa(e,t,n){ol(e)&&n.delete(t)}function Sd(){so=!1,En!==null&&ol(En)&&(En=null),Mn!==null&&ol(Mn)&&(Mn=null),Ln!==null&&ol(Ln)&&(Ln=null),io.forEach(aa),ao.forEach(aa)}function co(e,t){e.blockedOn===t&&(e.blockedOn=null,so||(so=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Sd)))}function fo(e){function t(o){return co(o,e)}if(0<rl.length){co(rl[0],e);for(var n=1;n<rl.length;n++){var r=rl[n];r.blockedOn===e&&(r.blockedOn=null)}}for(En!==null&&co(En,e),Mn!==null&&co(Mn,e),Ln!==null&&co(Ln,e),io.forEach(t),ao.forEach(t),n=0;n<Tn.length;n++)r=Tn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Tn.length&&(n=Tn[0],n.blockedOn===null);)ia(n),n.blockedOn===null&&Tn.shift()}var Sr=oe.ReactCurrentBatchConfig,ll=!0;function Cd(e,t,n,r){var o=ue,l=Sr.transition;Sr.transition=null;try{ue=1,ds(e,t,n,r)}finally{ue=o,Sr.transition=l}}function jd(e,t,n,r){var o=ue,l=Sr.transition;Sr.transition=null;try{ue=4,ds(e,t,n,r)}finally{ue=o,Sr.transition=l}}function ds(e,t,n,r){if(ll){var o=fs(e,t,n,r);if(o===null)Ms(e,t,r,sl,n),sa(e,r);else if(bd(o,e,t,n,r))r.stopPropagation();else if(sa(e,r),t&4&&-1<kd.indexOf(e)){for(;o!==null;){var l=So(o);if(l!==null&&mn(l),l=fs(e,t,n,r),l===null&&Ms(e,t,r,sl,n),l===o)break;o=l}o!==null&&r.stopPropagation()}else Ms(e,t,r,null,n)}}var sl=null;function fs(e,t,n,r){if(sl=null,e=bn(r),e=Jn(e),e!==null)if(t=fn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=qo(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return sl=e,null}function ua(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tl()){case kr:return 1;case ro:return 4;case v:case z:return 16;case q:return 536870912;default:return 16}default:return 16}}var zn=null,ms=null,il=null;function ca(){if(il)return il;var e,t=ms,n=t.length,r,o="value"in zn?zn.value:zn.textContent,l=o.length;for(e=0;e<n&&t[e]===o[e];e++);var u=n-e;for(r=1;r<=u&&t[n-r]===o[l-r];r++);return il=o.slice(e,1<r?1-r:void 0)}function al(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ul(){return!0}function da(){return!1}function Pt(e){function t(n,r,o,l,u){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var p in e)e.hasOwnProperty(p)&&(n=e[p],this[p]=n?n(l):l[p]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?ul:da,this.isPropagationStopped=da,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ul)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ul)},persist:function(){},isPersistent:ul}),t}var Cr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ps=Pt(Cr),mo=W({},Cr,{view:0,detail:0}),Nd=Pt(mo),hs,_s,po,cl=W({},mo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gs,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==po&&(po&&e.type==="mousemove"?(hs=e.screenX-po.screenX,_s=e.screenY-po.screenY):_s=hs=0,po=e),hs)},movementY:function(e){return"movementY"in e?e.movementY:_s}}),fa=Pt(cl),Ed=W({},cl,{dataTransfer:0}),Md=Pt(Ed),Ld=W({},mo,{relatedTarget:0}),ys=Pt(Ld),Td=W({},Cr,{animationName:0,elapsedTime:0,pseudoElement:0}),zd=Pt(Td),Pd=W({},Cr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Id=Pt(Pd),Dd=W({},Cr,{data:0}),ma=Pt(Dd),$d={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Od={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Rd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Rd[e])?!!t[e]:!1}function gs(){return Bd}var Ad=W({},mo,{key:function(e){if(e.key){var t=$d[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=al(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Od[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gs,charCode:function(e){return e.type==="keypress"?al(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?al(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Fd=Pt(Ad),Yd=W({},cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pa=Pt(Yd),Hd=W({},mo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gs}),Wd=Pt(Hd),Ud=W({},Cr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qd=Pt(Ud),Xd=W({},cl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Vd=Pt(Xd),Kd=[9,13,27,32],xs=_&&"CompositionEvent"in window,ho=null;_&&"documentMode"in document&&(ho=document.documentMode);var qd=_&&"TextEvent"in window&&!ho,ha=_&&(!xs||ho&&8<ho&&11>=ho),_a=" ",ya=!1;function ga(e,t){switch(e){case"keyup":return Kd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function xa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var jr=!1;function Gd(e,t){switch(e){case"compositionend":return xa(t);case"keypress":return t.which!==32?null:(ya=!0,_a);case"textInput":return e=t.data,e===_a&&ya?null:e;default:return null}}function Jd(e,t){if(jr)return e==="compositionend"||!xs&&ga(e,t)?(e=ca(),il=ms=zn=null,jr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ha&&t.locale!=="ko"?null:t.data;default:return null}}var Zd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function va(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Zd[e.type]:t==="textarea"}function wa(e,t,n,r){dn(r),t=hl(t,"onChange"),0<t.length&&(n=new ps("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var _o=null,yo=null;function ef(e){Ba(e,0)}function dl(e){var t=Tr(e);if(Xr(t))return e}function tf(e,t){if(e==="change")return t}var ka=!1;if(_){var vs;if(_){var ws="oninput"in document;if(!ws){var ba=document.createElement("div");ba.setAttribute("oninput","return;"),ws=typeof ba.oninput=="function"}vs=ws}else vs=!1;ka=vs&&(!document.documentMode||9<document.documentMode)}function Sa(){_o&&(_o.detachEvent("onpropertychange",Ca),yo=_o=null)}function Ca(e){if(e.propertyName==="value"&&dl(yo)){var t=[];wa(t,yo,e,bn(e)),to(ef,t)}}function nf(e,t,n){e==="focusin"?(Sa(),_o=t,yo=n,_o.attachEvent("onpropertychange",Ca)):e==="focusout"&&Sa()}function rf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return dl(yo)}function of(e,t){if(e==="click")return dl(t)}function lf(e,t){if(e==="input"||e==="change")return dl(t)}function sf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Xt=typeof Object.is=="function"?Object.is:sf;function go(e,t){if(Xt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!M.call(t,o)||!Xt(e[o],t[o]))return!1}return!0}function ja(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Na(e,t){var n=ja(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ja(n)}}function Ea(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ea(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ma(){for(var e=window,t=dr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=dr(e.document)}return t}function ks(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function af(e){var t=Ma(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Ea(n.ownerDocument.documentElement,n)){if(r!==null&&ks(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,l=Math.min(r.start,o);r=r.end===void 0?l:Math.min(r.end,o),!e.extend&&l>r&&(o=r,r=l,l=o),o=Na(n,l);var u=Na(n,r);o&&u&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(u.node,u.offset)):(t.setEnd(u.node,u.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var uf=_&&"documentMode"in document&&11>=document.documentMode,Nr=null,bs=null,xo=null,Ss=!1;function La(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ss||Nr==null||Nr!==dr(r)||(r=Nr,"selectionStart"in r&&ks(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),xo&&go(xo,r)||(xo=r,r=hl(bs,"onSelect"),0<r.length&&(t=new ps("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Nr)))}function fl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Er={animationend:fl("Animation","AnimationEnd"),animationiteration:fl("Animation","AnimationIteration"),animationstart:fl("Animation","AnimationStart"),transitionend:fl("Transition","TransitionEnd")},Cs={},Ta={};_&&(Ta=document.createElement("div").style,"AnimationEvent"in window||(delete Er.animationend.animation,delete Er.animationiteration.animation,delete Er.animationstart.animation),"TransitionEvent"in window||delete Er.transitionend.transition);function ml(e){if(Cs[e])return Cs[e];if(!Er[e])return e;var t=Er[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ta)return Cs[e]=t[n];return e}var za=ml("animationend"),Pa=ml("animationiteration"),Ia=ml("animationstart"),Da=ml("transitionend"),$a=new Map,Oa="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Pn(e,t){$a.set(e,t),m(t,[e])}for(var js=0;js<Oa.length;js++){var Ns=Oa[js],cf=Ns.toLowerCase(),df=Ns[0].toUpperCase()+Ns.slice(1);Pn(cf,"on"+df)}Pn(za,"onAnimationEnd"),Pn(Pa,"onAnimationIteration"),Pn(Ia,"onAnimationStart"),Pn("dblclick","onDoubleClick"),Pn("focusin","onFocus"),Pn("focusout","onBlur"),Pn(Da,"onTransitionEnd"),w("onMouseEnter",["mouseout","mouseover"]),w("onMouseLeave",["mouseout","mouseover"]),w("onPointerEnter",["pointerout","pointerover"]),w("onPointerLeave",["pointerout","pointerover"]),m("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),m("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),m("onBeforeInput",["compositionend","keypress","textInput","paste"]),m("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ff=new Set("cancel close invalid load scroll toggle".split(" ").concat(vo));function Ra(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,us(r,t,void 0,e),e.currentTarget=null}function Ba(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var u=r.length-1;0<=u;u--){var p=r[u],h=p.instance,E=p.currentTarget;if(p=p.listener,h!==l&&o.isPropagationStopped())break e;Ra(o,p,E),l=h}else for(u=0;u<r.length;u++){if(p=r[u],h=p.instance,E=p.currentTarget,p=p.listener,h!==l&&o.isPropagationStopped())break e;Ra(o,p,E),l=h}}}if(wt)throw e=gr,wt=!1,gr=null,e}function Oe(e,t){var n=t[Ds];n===void 0&&(n=t[Ds]=new Set);var r=e+"__bubble";n.has(r)||(Aa(t,e,2,!1),n.add(r))}function Es(e,t,n){var r=0;t&&(r|=4),Aa(n,e,r,t)}var pl="_reactListening"+Math.random().toString(36).slice(2);function wo(e){if(!e[pl]){e[pl]=!0,d.forEach(function(n){n!=="selectionchange"&&(ff.has(n)||Es(n,!1,e),Es(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[pl]||(t[pl]=!0,Es("selectionchange",!1,t))}}function Aa(e,t,n,r){switch(ua(t)){case 1:var o=Cd;break;case 4:o=jd;break;default:o=ds}n=o.bind(null,t,n,e),o=void 0,!qn||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Ms(e,t,n,r,o){var l=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var u=r.tag;if(u===3||u===4){var p=r.stateNode.containerInfo;if(p===o||p.nodeType===8&&p.parentNode===o)break;if(u===4)for(u=r.return;u!==null;){var h=u.tag;if((h===3||h===4)&&(h=u.stateNode.containerInfo,h===o||h.nodeType===8&&h.parentNode===o))return;u=u.return}for(;p!==null;){if(u=Jn(p),u===null)return;if(h=u.tag,h===5||h===6){r=l=u;continue e}p=p.parentNode}}r=r.return}to(function(){var E=l,O=bn(n),R=[];e:{var $=$a.get(e);if($!==void 0){var H=ps,Q=e;switch(e){case"keypress":if(al(n)===0)break e;case"keydown":case"keyup":H=Fd;break;case"focusin":Q="focus",H=ys;break;case"focusout":Q="blur",H=ys;break;case"beforeblur":case"afterblur":H=ys;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":H=fa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":H=Md;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":H=Wd;break;case za:case Pa:case Ia:H=zd;break;case Da:H=Qd;break;case"scroll":H=Nd;break;case"wheel":H=Vd;break;case"copy":case"cut":case"paste":H=Id;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":H=pa}var X=(t&4)!==0,Ke=!X&&e==="scroll",b=X?$!==null?$+"Capture":null:$;X=[];for(var g=E,C;g!==null;){C=g;var B=C.stateNode;if(C.tag===5&&B!==null&&(C=B,b!==null&&(B=tn(g,b),B!=null&&X.push(ko(g,B,C)))),Ke)break;g=g.return}0<X.length&&($=new H($,Q,null,n,O),R.push({event:$,listeners:X}))}}if((t&7)===0){e:{if($=e==="mouseover"||e==="pointerover",H=e==="mouseout"||e==="pointerout",$&&n!==Kn&&(Q=n.relatedTarget||n.fromElement)&&(Jn(Q)||Q[pn]))break e;if((H||$)&&($=O.window===O?O:($=O.ownerDocument)?$.defaultView||$.parentWindow:window,H?(Q=n.relatedTarget||n.toElement,H=E,Q=Q?Jn(Q):null,Q!==null&&(Ke=fn(Q),Q!==Ke||Q.tag!==5&&Q.tag!==6)&&(Q=null)):(H=null,Q=E),H!==Q)){if(X=fa,B="onMouseLeave",b="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(X=pa,B="onPointerLeave",b="onPointerEnter",g="pointer"),Ke=H==null?$:Tr(H),C=Q==null?$:Tr(Q),$=new X(B,g+"leave",H,n,O),$.target=Ke,$.relatedTarget=C,B=null,Jn(O)===E&&(X=new X(b,g+"enter",Q,n,O),X.target=C,X.relatedTarget=Ke,B=X),Ke=B,H&&Q)t:{for(X=H,b=Q,g=0,C=X;C;C=Mr(C))g++;for(C=0,B=b;B;B=Mr(B))C++;for(;0<g-C;)X=Mr(X),g--;for(;0<C-g;)b=Mr(b),C--;for(;g--;){if(X===b||b!==null&&X===b.alternate)break t;X=Mr(X),b=Mr(b)}X=null}else X=null;H!==null&&Fa(R,$,H,X,!1),Q!==null&&Ke!==null&&Fa(R,Ke,Q,X,!0)}}e:{if($=E?Tr(E):window,H=$.nodeName&&$.nodeName.toLowerCase(),H==="select"||H==="input"&&$.type==="file")var V=tf;else if(va($))if(ka)V=lf;else{V=rf;var te=nf}else(H=$.nodeName)&&H.toLowerCase()==="input"&&($.type==="checkbox"||$.type==="radio")&&(V=of);if(V&&(V=V(e,E))){wa(R,V,n,O);break e}te&&te(e,$,E),e==="focusout"&&(te=$._wrapperState)&&te.controlled&&$.type==="number"&&ae($,"number",$.value)}switch(te=E?Tr(E):window,e){case"focusin":(va(te)||te.contentEditable==="true")&&(Nr=te,bs=E,xo=null);break;case"focusout":xo=bs=Nr=null;break;case"mousedown":Ss=!0;break;case"contextmenu":case"mouseup":case"dragend":Ss=!1,La(R,n,O);break;case"selectionchange":if(uf)break;case"keydown":case"keyup":La(R,n,O)}var ne;if(xs)e:{switch(e){case"compositionstart":var re="onCompositionStart";break e;case"compositionend":re="onCompositionEnd";break e;case"compositionupdate":re="onCompositionUpdate";break e}re=void 0}else jr?ga(e,n)&&(re="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(re="onCompositionStart");re&&(ha&&n.locale!=="ko"&&(jr||re!=="onCompositionStart"?re==="onCompositionEnd"&&jr&&(ne=ca()):(zn=O,ms="value"in zn?zn.value:zn.textContent,jr=!0)),te=hl(E,re),0<te.length&&(re=new ma(re,e,null,n,O),R.push({event:re,listeners:te}),ne?re.data=ne:(ne=xa(n),ne!==null&&(re.data=ne)))),(ne=qd?Gd(e,n):Jd(e,n))&&(E=hl(E,"onBeforeInput"),0<E.length&&(O=new ma("onBeforeInput","beforeinput",null,n,O),R.push({event:O,listeners:E}),O.data=ne))}Ba(R,t)})}function ko(e,t,n){return{instance:e,listener:t,currentTarget:n}}function hl(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,l=o.stateNode;o.tag===5&&l!==null&&(o=l,l=tn(e,n),l!=null&&r.unshift(ko(e,l,o)),l=tn(e,t),l!=null&&r.push(ko(e,l,o))),e=e.return}return r}function Mr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Fa(e,t,n,r,o){for(var l=t._reactName,u=[];n!==null&&n!==r;){var p=n,h=p.alternate,E=p.stateNode;if(h!==null&&h===r)break;p.tag===5&&E!==null&&(p=E,o?(h=tn(n,l),h!=null&&u.unshift(ko(n,h,p))):o||(h=tn(n,l),h!=null&&u.push(ko(n,h,p)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var mf=/\r\n?/g,pf=/\u0000|\uFFFD/g;function Ya(e){return(typeof e=="string"?e:""+e).replace(mf,`
`).replace(pf,"")}function _l(e,t,n){if(t=Ya(t),Ya(e)!==t&&n)throw Error(i(425))}function yl(){}var Ls=null,Ts=null;function zs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ps=typeof setTimeout=="function"?setTimeout:void 0,hf=typeof clearTimeout=="function"?clearTimeout:void 0,Ha=typeof Promise=="function"?Promise:void 0,_f=typeof queueMicrotask=="function"?queueMicrotask:typeof Ha<"u"?function(e){return Ha.resolve(null).then(e).catch(yf)}:Ps;function yf(e){setTimeout(function(){throw e})}function Is(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),fo(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);fo(t)}function In(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Wa(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Lr=Math.random().toString(36).slice(2),on="__reactFiber$"+Lr,bo="__reactProps$"+Lr,pn="__reactContainer$"+Lr,Ds="__reactEvents$"+Lr,gf="__reactListeners$"+Lr,xf="__reactHandles$"+Lr;function Jn(e){var t=e[on];if(t)return t;for(var n=e.parentNode;n;){if(t=n[pn]||n[on]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Wa(e);e!==null;){if(n=e[on])return n;e=Wa(e)}return t}e=n,n=e.parentNode}return null}function So(e){return e=e[on]||e[pn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Tr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(i(33))}function gl(e){return e[bo]||null}var $s=[],zr=-1;function Dn(e){return{current:e}}function Re(e){0>zr||(e.current=$s[zr],$s[zr]=null,zr--)}function $e(e,t){zr++,$s[zr]=e.current,e.current=t}var $n={},mt=Dn($n),bt=Dn(!1),Zn=$n;function Pr(e,t){var n=e.type.contextTypes;if(!n)return $n;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},l;for(l in n)o[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function St(e){return e=e.childContextTypes,e!=null}function xl(){Re(bt),Re(mt)}function Ua(e,t,n){if(mt.current!==$n)throw Error(i(168));$e(mt,t),$e(bt,n)}function Qa(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(i(108,pe(e)||"Unknown",o));return W({},n,r)}function vl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||$n,Zn=mt.current,$e(mt,e),$e(bt,bt.current),!0}function Xa(e,t,n){var r=e.stateNode;if(!r)throw Error(i(169));n?(e=Qa(e,t,Zn),r.__reactInternalMemoizedMergedChildContext=e,Re(bt),Re(mt),$e(mt,e)):Re(bt),$e(bt,n)}var hn=null,wl=!1,Os=!1;function Va(e){hn===null?hn=[e]:hn.push(e)}function vf(e){wl=!0,Va(e)}function On(){if(!Os&&hn!==null){Os=!0;var e=0,t=ue;try{var n=hn;for(ue=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}hn=null,wl=!1}catch(o){throw hn!==null&&(hn=hn.slice(e+1)),vr(kr,On),o}finally{ue=t,Os=!1}}return null}var Ir=[],Dr=0,kl=null,bl=0,Rt=[],Bt=0,er=null,_n=1,yn="";function tr(e,t){Ir[Dr++]=bl,Ir[Dr++]=kl,kl=e,bl=t}function Ka(e,t,n){Rt[Bt++]=_n,Rt[Bt++]=yn,Rt[Bt++]=er,er=e;var r=_n;e=yn;var o=32-he(r)-1;r&=~(1<<o),n+=1;var l=32-he(t)+o;if(30<l){var u=o-o%5;l=(r&(1<<u)-1).toString(32),r>>=u,o-=u,_n=1<<32-he(t)+o|n<<o|r,yn=l+e}else _n=1<<l|n<<o|r,yn=e}function Rs(e){e.return!==null&&(tr(e,1),Ka(e,1,0))}function Bs(e){for(;e===kl;)kl=Ir[--Dr],Ir[Dr]=null,bl=Ir[--Dr],Ir[Dr]=null;for(;e===er;)er=Rt[--Bt],Rt[Bt]=null,yn=Rt[--Bt],Rt[Bt]=null,_n=Rt[--Bt],Rt[Bt]=null}var It=null,Dt=null,Ae=!1,Vt=null;function qa(e,t){var n=Ht(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ga(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,It=e,Dt=In(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,It=e,Dt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=er!==null?{id:_n,overflow:yn}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ht(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,It=e,Dt=null,!0):!1;default:return!1}}function As(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Fs(e){if(Ae){var t=Dt;if(t){var n=t;if(!Ga(e,t)){if(As(e))throw Error(i(418));t=In(n.nextSibling);var r=It;t&&Ga(e,t)?qa(r,n):(e.flags=e.flags&-4097|2,Ae=!1,It=e)}}else{if(As(e))throw Error(i(418));e.flags=e.flags&-4097|2,Ae=!1,It=e}}}function Ja(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;It=e}function Sl(e){if(e!==It)return!1;if(!Ae)return Ja(e),Ae=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!zs(e.type,e.memoizedProps)),t&&(t=Dt)){if(As(e))throw Za(),Error(i(418));for(;t;)qa(e,t),t=In(t.nextSibling)}if(Ja(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(i(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Dt=In(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Dt=null}}else Dt=It?In(e.stateNode.nextSibling):null;return!0}function Za(){for(var e=Dt;e;)e=In(e.nextSibling)}function $r(){Dt=It=null,Ae=!1}function Ys(e){Vt===null?Vt=[e]:Vt.push(e)}var wf=oe.ReactCurrentBatchConfig;function Co(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(i(309));var r=n.stateNode}if(!r)throw Error(i(147,e));var o=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(u){var p=o.refs;u===null?delete p[l]:p[l]=u},t._stringRef=l,t)}if(typeof e!="string")throw Error(i(284));if(!n._owner)throw Error(i(290,e))}return e}function Cl(e,t){throw e=Object.prototype.toString.call(t),Error(i(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function eu(e){var t=e._init;return t(e._payload)}function tu(e){function t(b,g){if(e){var C=b.deletions;C===null?(b.deletions=[g],b.flags|=16):C.push(g)}}function n(b,g){if(!e)return null;for(;g!==null;)t(b,g),g=g.sibling;return null}function r(b,g){for(b=new Map;g!==null;)g.key!==null?b.set(g.key,g):b.set(g.index,g),g=g.sibling;return b}function o(b,g){return b=Un(b,g),b.index=0,b.sibling=null,b}function l(b,g,C){return b.index=C,e?(C=b.alternate,C!==null?(C=C.index,C<g?(b.flags|=2,g):C):(b.flags|=2,g)):(b.flags|=1048576,g)}function u(b){return e&&b.alternate===null&&(b.flags|=2),b}function p(b,g,C,B){return g===null||g.tag!==6?(g=Pi(C,b.mode,B),g.return=b,g):(g=o(g,C),g.return=b,g)}function h(b,g,C,B){var V=C.type;return V===Y?O(b,g,C.props.children,B,C.key):g!==null&&(g.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===de&&eu(V)===g.type)?(B=o(g,C.props),B.ref=Co(b,g,C),B.return=b,B):(B=Kl(C.type,C.key,C.props,null,b.mode,B),B.ref=Co(b,g,C),B.return=b,B)}function E(b,g,C,B){return g===null||g.tag!==4||g.stateNode.containerInfo!==C.containerInfo||g.stateNode.implementation!==C.implementation?(g=Ii(C,b.mode,B),g.return=b,g):(g=o(g,C.children||[]),g.return=b,g)}function O(b,g,C,B,V){return g===null||g.tag!==7?(g=ur(C,b.mode,B,V),g.return=b,g):(g=o(g,C),g.return=b,g)}function R(b,g,C){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Pi(""+g,b.mode,C),g.return=b,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case We:return C=Kl(g.type,g.key,g.props,null,b.mode,C),C.ref=Co(b,null,g),C.return=b,C;case qe:return g=Ii(g,b.mode,C),g.return=b,g;case de:var B=g._init;return R(b,B(g._payload),C)}if(Ut(g)||J(g))return g=ur(g,b.mode,C,null),g.return=b,g;Cl(b,g)}return null}function $(b,g,C,B){var V=g!==null?g.key:null;if(typeof C=="string"&&C!==""||typeof C=="number")return V!==null?null:p(b,g,""+C,B);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case We:return C.key===V?h(b,g,C,B):null;case qe:return C.key===V?E(b,g,C,B):null;case de:return V=C._init,$(b,g,V(C._payload),B)}if(Ut(C)||J(C))return V!==null?null:O(b,g,C,B,null);Cl(b,C)}return null}function H(b,g,C,B,V){if(typeof B=="string"&&B!==""||typeof B=="number")return b=b.get(C)||null,p(g,b,""+B,V);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case We:return b=b.get(B.key===null?C:B.key)||null,h(g,b,B,V);case qe:return b=b.get(B.key===null?C:B.key)||null,E(g,b,B,V);case de:var te=B._init;return H(b,g,C,te(B._payload),V)}if(Ut(B)||J(B))return b=b.get(C)||null,O(g,b,B,V,null);Cl(g,B)}return null}function Q(b,g,C,B){for(var V=null,te=null,ne=g,re=g=0,rt=null;ne!==null&&re<C.length;re++){ne.index>re?(rt=ne,ne=null):rt=ne.sibling;var Ee=$(b,ne,C[re],B);if(Ee===null){ne===null&&(ne=rt);break}e&&ne&&Ee.alternate===null&&t(b,ne),g=l(Ee,g,re),te===null?V=Ee:te.sibling=Ee,te=Ee,ne=rt}if(re===C.length)return n(b,ne),Ae&&tr(b,re),V;if(ne===null){for(;re<C.length;re++)ne=R(b,C[re],B),ne!==null&&(g=l(ne,g,re),te===null?V=ne:te.sibling=ne,te=ne);return Ae&&tr(b,re),V}for(ne=r(b,ne);re<C.length;re++)rt=H(ne,b,re,C[re],B),rt!==null&&(e&&rt.alternate!==null&&ne.delete(rt.key===null?re:rt.key),g=l(rt,g,re),te===null?V=rt:te.sibling=rt,te=rt);return e&&ne.forEach(function(Qn){return t(b,Qn)}),Ae&&tr(b,re),V}function X(b,g,C,B){var V=J(C);if(typeof V!="function")throw Error(i(150));if(C=V.call(C),C==null)throw Error(i(151));for(var te=V=null,ne=g,re=g=0,rt=null,Ee=C.next();ne!==null&&!Ee.done;re++,Ee=C.next()){ne.index>re?(rt=ne,ne=null):rt=ne.sibling;var Qn=$(b,ne,Ee.value,B);if(Qn===null){ne===null&&(ne=rt);break}e&&ne&&Qn.alternate===null&&t(b,ne),g=l(Qn,g,re),te===null?V=Qn:te.sibling=Qn,te=Qn,ne=rt}if(Ee.done)return n(b,ne),Ae&&tr(b,re),V;if(ne===null){for(;!Ee.done;re++,Ee=C.next())Ee=R(b,Ee.value,B),Ee!==null&&(g=l(Ee,g,re),te===null?V=Ee:te.sibling=Ee,te=Ee);return Ae&&tr(b,re),V}for(ne=r(b,ne);!Ee.done;re++,Ee=C.next())Ee=H(ne,b,re,Ee.value,B),Ee!==null&&(e&&Ee.alternate!==null&&ne.delete(Ee.key===null?re:Ee.key),g=l(Ee,g,re),te===null?V=Ee:te.sibling=Ee,te=Ee);return e&&ne.forEach(function(em){return t(b,em)}),Ae&&tr(b,re),V}function Ke(b,g,C,B){if(typeof C=="object"&&C!==null&&C.type===Y&&C.key===null&&(C=C.props.children),typeof C=="object"&&C!==null){switch(C.$$typeof){case We:e:{for(var V=C.key,te=g;te!==null;){if(te.key===V){if(V=C.type,V===Y){if(te.tag===7){n(b,te.sibling),g=o(te,C.props.children),g.return=b,b=g;break e}}else if(te.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===de&&eu(V)===te.type){n(b,te.sibling),g=o(te,C.props),g.ref=Co(b,te,C),g.return=b,b=g;break e}n(b,te);break}else t(b,te);te=te.sibling}C.type===Y?(g=ur(C.props.children,b.mode,B,C.key),g.return=b,b=g):(B=Kl(C.type,C.key,C.props,null,b.mode,B),B.ref=Co(b,g,C),B.return=b,b=B)}return u(b);case qe:e:{for(te=C.key;g!==null;){if(g.key===te)if(g.tag===4&&g.stateNode.containerInfo===C.containerInfo&&g.stateNode.implementation===C.implementation){n(b,g.sibling),g=o(g,C.children||[]),g.return=b,b=g;break e}else{n(b,g);break}else t(b,g);g=g.sibling}g=Ii(C,b.mode,B),g.return=b,b=g}return u(b);case de:return te=C._init,Ke(b,g,te(C._payload),B)}if(Ut(C))return Q(b,g,C,B);if(J(C))return X(b,g,C,B);Cl(b,C)}return typeof C=="string"&&C!==""||typeof C=="number"?(C=""+C,g!==null&&g.tag===6?(n(b,g.sibling),g=o(g,C),g.return=b,b=g):(n(b,g),g=Pi(C,b.mode,B),g.return=b,b=g),u(b)):n(b,g)}return Ke}var Or=tu(!0),nu=tu(!1),jl=Dn(null),Nl=null,Rr=null,Hs=null;function Ws(){Hs=Rr=Nl=null}function Us(e){var t=jl.current;Re(jl),e._currentValue=t}function Qs(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Br(e,t){Nl=e,Hs=Rr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(Ct=!0),e.firstContext=null)}function At(e){var t=e._currentValue;if(Hs!==e)if(e={context:e,memoizedValue:t,next:null},Rr===null){if(Nl===null)throw Error(i(308));Rr=e,Nl.dependencies={lanes:0,firstContext:e}}else Rr=Rr.next=e;return t}var nr=null;function Xs(e){nr===null?nr=[e]:nr.push(e)}function ru(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Xs(t)):(n.next=o.next,o.next=n),t.interleaved=n,gn(e,r)}function gn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Rn=!1;function Vs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ou(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function xn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Bn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ce&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,gn(e,n)}return o=r.interleaved,o===null?(t.next=t,Xs(r)):(t.next=o.next,o.next=t),r.interleaved=t,gn(e,n)}function El(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,_e(e,n)}}function lu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var u={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?o=l=u:l=l.next=u,n=n.next}while(n!==null);l===null?o=l=t:l=l.next=t}else o=l=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ml(e,t,n,r){var o=e.updateQueue;Rn=!1;var l=o.firstBaseUpdate,u=o.lastBaseUpdate,p=o.shared.pending;if(p!==null){o.shared.pending=null;var h=p,E=h.next;h.next=null,u===null?l=E:u.next=E,u=h;var O=e.alternate;O!==null&&(O=O.updateQueue,p=O.lastBaseUpdate,p!==u&&(p===null?O.firstBaseUpdate=E:p.next=E,O.lastBaseUpdate=h))}if(l!==null){var R=o.baseState;u=0,O=E=h=null,p=l;do{var $=p.lane,H=p.eventTime;if((r&$)===$){O!==null&&(O=O.next={eventTime:H,lane:0,tag:p.tag,payload:p.payload,callback:p.callback,next:null});e:{var Q=e,X=p;switch($=t,H=n,X.tag){case 1:if(Q=X.payload,typeof Q=="function"){R=Q.call(H,R,$);break e}R=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=X.payload,$=typeof Q=="function"?Q.call(H,R,$):Q,$==null)break e;R=W({},R,$);break e;case 2:Rn=!0}}p.callback!==null&&p.lane!==0&&(e.flags|=64,$=o.effects,$===null?o.effects=[p]:$.push(p))}else H={eventTime:H,lane:$,tag:p.tag,payload:p.payload,callback:p.callback,next:null},O===null?(E=O=H,h=R):O=O.next=H,u|=$;if(p=p.next,p===null){if(p=o.shared.pending,p===null)break;$=p,p=$.next,$.next=null,o.lastBaseUpdate=$,o.shared.pending=null}}while(!0);if(O===null&&(h=R),o.baseState=h,o.firstBaseUpdate=E,o.lastBaseUpdate=O,t=o.shared.interleaved,t!==null){o=t;do u|=o.lane,o=o.next;while(o!==t)}else l===null&&(o.shared.lanes=0);lr|=u,e.lanes=u,e.memoizedState=R}}function su(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(i(191,o));o.call(r)}}}var jo={},ln=Dn(jo),No=Dn(jo),Eo=Dn(jo);function rr(e){if(e===jo)throw Error(i(174));return e}function Ks(e,t){switch($e(Eo,t),$e(No,e),$e(ln,jo),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:en(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=en(t,e)}Re(ln),$e(ln,t)}function Ar(){Re(ln),Re(No),Re(Eo)}function iu(e){rr(Eo.current);var t=rr(ln.current),n=en(t,e.type);t!==n&&($e(No,e),$e(ln,n))}function qs(e){No.current===e&&(Re(ln),Re(No))}var Ye=Dn(0);function Ll(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Gs=[];function Js(){for(var e=0;e<Gs.length;e++)Gs[e]._workInProgressVersionPrimary=null;Gs.length=0}var Tl=oe.ReactCurrentDispatcher,Zs=oe.ReactCurrentBatchConfig,or=0,He=null,Ze=null,tt=null,zl=!1,Mo=!1,Lo=0,kf=0;function pt(){throw Error(i(321))}function ei(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Xt(e[n],t[n]))return!1;return!0}function ti(e,t,n,r,o,l){if(or=l,He=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Tl.current=e===null||e.memoizedState===null?jf:Nf,e=n(r,o),Mo){l=0;do{if(Mo=!1,Lo=0,25<=l)throw Error(i(301));l+=1,tt=Ze=null,t.updateQueue=null,Tl.current=Ef,e=n(r,o)}while(Mo)}if(Tl.current=Dl,t=Ze!==null&&Ze.next!==null,or=0,tt=Ze=He=null,zl=!1,t)throw Error(i(300));return e}function ni(){var e=Lo!==0;return Lo=0,e}function sn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tt===null?He.memoizedState=tt=e:tt=tt.next=e,tt}function Ft(){if(Ze===null){var e=He.alternate;e=e!==null?e.memoizedState:null}else e=Ze.next;var t=tt===null?He.memoizedState:tt.next;if(t!==null)tt=t,Ze=e;else{if(e===null)throw Error(i(310));Ze=e,e={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},tt===null?He.memoizedState=tt=e:tt=tt.next=e}return tt}function To(e,t){return typeof t=="function"?t(e):t}function ri(e){var t=Ft(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=Ze,o=r.baseQueue,l=n.pending;if(l!==null){if(o!==null){var u=o.next;o.next=l.next,l.next=u}r.baseQueue=o=l,n.pending=null}if(o!==null){l=o.next,r=r.baseState;var p=u=null,h=null,E=l;do{var O=E.lane;if((or&O)===O)h!==null&&(h=h.next={lane:0,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null}),r=E.hasEagerState?E.eagerState:e(r,E.action);else{var R={lane:O,action:E.action,hasEagerState:E.hasEagerState,eagerState:E.eagerState,next:null};h===null?(p=h=R,u=r):h=h.next=R,He.lanes|=O,lr|=O}E=E.next}while(E!==null&&E!==l);h===null?u=r:h.next=p,Xt(r,t.memoizedState)||(Ct=!0),t.memoizedState=r,t.baseState=u,t.baseQueue=h,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do l=o.lane,He.lanes|=l,lr|=l,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function oi(e){var t=Ft(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,l=t.memoizedState;if(o!==null){n.pending=null;var u=o=o.next;do l=e(l,u.action),u=u.next;while(u!==o);Xt(l,t.memoizedState)||(Ct=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function au(){}function uu(e,t){var n=He,r=Ft(),o=t(),l=!Xt(r.memoizedState,o);if(l&&(r.memoizedState=o,Ct=!0),r=r.queue,li(fu.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||tt!==null&&tt.memoizedState.tag&1){if(n.flags|=2048,zo(9,du.bind(null,n,r,o,t),void 0,null),nt===null)throw Error(i(349));(or&30)!==0||cu(n,t,o)}return o}function cu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=He.updateQueue,t===null?(t={lastEffect:null,stores:null},He.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function du(e,t,n,r){t.value=n,t.getSnapshot=r,mu(t)&&pu(e)}function fu(e,t,n){return n(function(){mu(t)&&pu(e)})}function mu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Xt(e,n)}catch{return!0}}function pu(e){var t=gn(e,1);t!==null&&Jt(t,e,1,-1)}function hu(e){var t=sn();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:To,lastRenderedState:e},t.queue=e,e=e.dispatch=Cf.bind(null,He,e),[t.memoizedState,e]}function zo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=He.updateQueue,t===null?(t={lastEffect:null,stores:null},He.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function _u(){return Ft().memoizedState}function Pl(e,t,n,r){var o=sn();He.flags|=e,o.memoizedState=zo(1|t,n,void 0,r===void 0?null:r)}function Il(e,t,n,r){var o=Ft();r=r===void 0?null:r;var l=void 0;if(Ze!==null){var u=Ze.memoizedState;if(l=u.destroy,r!==null&&ei(r,u.deps)){o.memoizedState=zo(t,n,l,r);return}}He.flags|=e,o.memoizedState=zo(1|t,n,l,r)}function yu(e,t){return Pl(8390656,8,e,t)}function li(e,t){return Il(2048,8,e,t)}function gu(e,t){return Il(4,2,e,t)}function xu(e,t){return Il(4,4,e,t)}function vu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wu(e,t,n){return n=n!=null?n.concat([e]):null,Il(4,4,vu.bind(null,t,e),n)}function si(){}function ku(e,t){var n=Ft();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ei(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bu(e,t){var n=Ft();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ei(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Su(e,t,n){return(or&21)===0?(e.baseState&&(e.baseState=!1,Ct=!0),e.memoizedState=n):(Xt(n,t)||(n=br(),He.lanes|=n,lr|=n,e.baseState=!0),t)}function bf(e,t){var n=ue;ue=n!==0&&4>n?n:4,e(!0);var r=Zs.transition;Zs.transition={};try{e(!1),t()}finally{ue=n,Zs.transition=r}}function Cu(){return Ft().memoizedState}function Sf(e,t,n){var r=Hn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},ju(e))Nu(t,n);else if(n=ru(e,t,n,r),n!==null){var o=gt();Jt(n,e,r,o),Eu(n,t,r)}}function Cf(e,t,n){var r=Hn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(ju(e))Nu(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var u=t.lastRenderedState,p=l(u,n);if(o.hasEagerState=!0,o.eagerState=p,Xt(p,u)){var h=t.interleaved;h===null?(o.next=o,Xs(t)):(o.next=h.next,h.next=o),t.interleaved=o;return}}catch{}finally{}n=ru(e,t,o,r),n!==null&&(o=gt(),Jt(n,e,r,o),Eu(n,t,r))}}function ju(e){var t=e.alternate;return e===He||t!==null&&t===He}function Nu(e,t){Mo=zl=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Eu(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,_e(e,n)}}var Dl={readContext:At,useCallback:pt,useContext:pt,useEffect:pt,useImperativeHandle:pt,useInsertionEffect:pt,useLayoutEffect:pt,useMemo:pt,useReducer:pt,useRef:pt,useState:pt,useDebugValue:pt,useDeferredValue:pt,useTransition:pt,useMutableSource:pt,useSyncExternalStore:pt,useId:pt,unstable_isNewReconciler:!1},jf={readContext:At,useCallback:function(e,t){return sn().memoizedState=[e,t===void 0?null:t],e},useContext:At,useEffect:yu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Pl(4194308,4,vu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Pl(4194308,4,e,t)},useInsertionEffect:function(e,t){return Pl(4,2,e,t)},useMemo:function(e,t){var n=sn();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=sn();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Sf.bind(null,He,e),[r.memoizedState,e]},useRef:function(e){var t=sn();return e={current:e},t.memoizedState=e},useState:hu,useDebugValue:si,useDeferredValue:function(e){return sn().memoizedState=e},useTransition:function(){var e=hu(!1),t=e[0];return e=bf.bind(null,e[1]),sn().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=He,o=sn();if(Ae){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),nt===null)throw Error(i(349));(or&30)!==0||cu(r,t,n)}o.memoizedState=n;var l={value:n,getSnapshot:t};return o.queue=l,yu(fu.bind(null,r,l,e),[e]),r.flags|=2048,zo(9,du.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=sn(),t=nt.identifierPrefix;if(Ae){var n=yn,r=_n;n=(r&~(1<<32-he(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Lo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=kf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Nf={readContext:At,useCallback:ku,useContext:At,useEffect:li,useImperativeHandle:wu,useInsertionEffect:gu,useLayoutEffect:xu,useMemo:bu,useReducer:ri,useRef:_u,useState:function(){return ri(To)},useDebugValue:si,useDeferredValue:function(e){var t=Ft();return Su(t,Ze.memoizedState,e)},useTransition:function(){var e=ri(To)[0],t=Ft().memoizedState;return[e,t]},useMutableSource:au,useSyncExternalStore:uu,useId:Cu,unstable_isNewReconciler:!1},Ef={readContext:At,useCallback:ku,useContext:At,useEffect:li,useImperativeHandle:wu,useInsertionEffect:gu,useLayoutEffect:xu,useMemo:bu,useReducer:oi,useRef:_u,useState:function(){return oi(To)},useDebugValue:si,useDeferredValue:function(e){var t=Ft();return Ze===null?t.memoizedState=e:Su(t,Ze.memoizedState,e)},useTransition:function(){var e=oi(To)[0],t=Ft().memoizedState;return[e,t]},useMutableSource:au,useSyncExternalStore:uu,useId:Cu,unstable_isNewReconciler:!1};function Kt(e,t){if(e&&e.defaultProps){t=W({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ii(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:W({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var $l={isMounted:function(e){return(e=e._reactInternals)?fn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=gt(),o=Hn(e),l=xn(r,o);l.payload=t,n!=null&&(l.callback=n),t=Bn(e,l,o),t!==null&&(Jt(t,e,o,r),El(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=gt(),o=Hn(e),l=xn(r,o);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=Bn(e,l,o),t!==null&&(Jt(t,e,o,r),El(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=gt(),r=Hn(e),o=xn(n,r);o.tag=2,t!=null&&(o.callback=t),t=Bn(e,o,r),t!==null&&(Jt(t,e,r,n),El(t,e,r))}};function Mu(e,t,n,r,o,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,u):t.prototype&&t.prototype.isPureReactComponent?!go(n,r)||!go(o,l):!0}function Lu(e,t,n){var r=!1,o=$n,l=t.contextType;return typeof l=="object"&&l!==null?l=At(l):(o=St(t)?Zn:mt.current,r=t.contextTypes,l=(r=r!=null)?Pr(e,o):$n),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=$l,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=l),t}function Tu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&$l.enqueueReplaceState(t,t.state,null)}function ai(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Vs(e);var l=t.contextType;typeof l=="object"&&l!==null?o.context=At(l):(l=St(t)?Zn:mt.current,o.context=Pr(e,l)),o.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(ii(e,t,l,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&$l.enqueueReplaceState(o,o.state,null),Ml(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Fr(e,t){try{var n="",r=t;do n+=ge(r),r=r.return;while(r);var o=n}catch(l){o=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:o,digest:null}}function ui(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ci(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Mf=typeof WeakMap=="function"?WeakMap:Map;function zu(e,t,n){n=xn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Hl||(Hl=!0,Ci=r),ci(e,t)},n}function Pu(e,t,n){n=xn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){ci(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){ci(e,t),typeof r!="function"&&(Fn===null?Fn=new Set([this]):Fn.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})}),n}function Iu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Mf;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Hf.bind(null,e,t,n),t.then(e,e))}function Du(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function $u(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=xn(-1,1),t.tag=2,Bn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var Lf=oe.ReactCurrentOwner,Ct=!1;function yt(e,t,n,r){t.child=e===null?nu(t,null,n,r):Or(t,e.child,n,r)}function Ou(e,t,n,r,o){n=n.render;var l=t.ref;return Br(t,o),r=ti(e,t,n,r,l,o),n=ni(),e!==null&&!Ct?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(Ae&&n&&Rs(t),t.flags|=1,yt(e,t,r,o),t.child)}function Ru(e,t,n,r,o){if(e===null){var l=n.type;return typeof l=="function"&&!zi(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Bu(e,t,l,r,o)):(e=Kl(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,(e.lanes&o)===0){var u=l.memoizedProps;if(n=n.compare,n=n!==null?n:go,n(u,r)&&e.ref===t.ref)return vn(e,t,o)}return t.flags|=1,e=Un(l,r),e.ref=t.ref,e.return=t,t.child=e}function Bu(e,t,n,r,o){if(e!==null){var l=e.memoizedProps;if(go(l,r)&&e.ref===t.ref)if(Ct=!1,t.pendingProps=r=l,(e.lanes&o)!==0)(e.flags&131072)!==0&&(Ct=!0);else return t.lanes=e.lanes,vn(e,t,o)}return di(e,t,n,r,o)}function Au(e,t,n){var r=t.pendingProps,o=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},$e(Hr,$t),$t|=n;else{if((n&1073741824)===0)return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,$e(Hr,$t),$t|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,$e(Hr,$t),$t|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,$e(Hr,$t),$t|=r;return yt(e,t,o,n),t.child}function Fu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function di(e,t,n,r,o){var l=St(n)?Zn:mt.current;return l=Pr(t,l),Br(t,o),n=ti(e,t,n,r,l,o),r=ni(),e!==null&&!Ct?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(Ae&&r&&Rs(t),t.flags|=1,yt(e,t,n,o),t.child)}function Yu(e,t,n,r,o){if(St(n)){var l=!0;vl(t)}else l=!1;if(Br(t,o),t.stateNode===null)Rl(e,t),Lu(t,n,r),ai(t,n,r,o),r=!0;else if(e===null){var u=t.stateNode,p=t.memoizedProps;u.props=p;var h=u.context,E=n.contextType;typeof E=="object"&&E!==null?E=At(E):(E=St(n)?Zn:mt.current,E=Pr(t,E));var O=n.getDerivedStateFromProps,R=typeof O=="function"||typeof u.getSnapshotBeforeUpdate=="function";R||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(p!==r||h!==E)&&Tu(t,u,r,E),Rn=!1;var $=t.memoizedState;u.state=$,Ml(t,r,u,o),h=t.memoizedState,p!==r||$!==h||bt.current||Rn?(typeof O=="function"&&(ii(t,n,O,r),h=t.memoizedState),(p=Rn||Mu(t,n,p,r,$,h,E))?(R||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=h),u.props=r,u.state=h,u.context=E,r=p):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{u=t.stateNode,ou(e,t),p=t.memoizedProps,E=t.type===t.elementType?p:Kt(t.type,p),u.props=E,R=t.pendingProps,$=u.context,h=n.contextType,typeof h=="object"&&h!==null?h=At(h):(h=St(n)?Zn:mt.current,h=Pr(t,h));var H=n.getDerivedStateFromProps;(O=typeof H=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(p!==R||$!==h)&&Tu(t,u,r,h),Rn=!1,$=t.memoizedState,u.state=$,Ml(t,r,u,o);var Q=t.memoizedState;p!==R||$!==Q||bt.current||Rn?(typeof H=="function"&&(ii(t,n,H,r),Q=t.memoizedState),(E=Rn||Mu(t,n,E,r,$,Q,h)||!1)?(O||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,Q,h),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,Q,h)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&$===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&$===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=Q),u.props=r,u.state=Q,u.context=h,r=E):(typeof u.componentDidUpdate!="function"||p===e.memoizedProps&&$===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||p===e.memoizedProps&&$===e.memoizedState||(t.flags|=1024),r=!1)}return fi(e,t,n,r,l,o)}function fi(e,t,n,r,o,l){Fu(e,t);var u=(t.flags&128)!==0;if(!r&&!u)return o&&Xa(t,n,!1),vn(e,t,l);r=t.stateNode,Lf.current=t;var p=u&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&u?(t.child=Or(t,e.child,null,l),t.child=Or(t,null,p,l)):yt(e,t,p,l),t.memoizedState=r.state,o&&Xa(t,n,!0),t.child}function Hu(e){var t=e.stateNode;t.pendingContext?Ua(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ua(e,t.context,!1),Ks(e,t.containerInfo)}function Wu(e,t,n,r,o){return $r(),Ys(o),t.flags|=256,yt(e,t,n,r),t.child}var mi={dehydrated:null,treeContext:null,retryLane:0};function pi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Uu(e,t,n){var r=t.pendingProps,o=Ye.current,l=!1,u=(t.flags&128)!==0,p;if((p=u)||(p=e!==null&&e.memoizedState===null?!1:(o&2)!==0),p?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),$e(Ye,o&1),e===null)return Fs(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(u=r.children,e=r.fallback,l?(r=t.mode,l=t.child,u={mode:"hidden",children:u},(r&1)===0&&l!==null?(l.childLanes=0,l.pendingProps=u):l=ql(u,r,0,null),e=ur(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=pi(n),t.memoizedState=mi,e):hi(t,u));if(o=e.memoizedState,o!==null&&(p=o.dehydrated,p!==null))return Tf(e,t,u,r,p,o,n);if(l){l=r.fallback,u=t.mode,o=e.child,p=o.sibling;var h={mode:"hidden",children:r.children};return(u&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=h,t.deletions=null):(r=Un(o,h),r.subtreeFlags=o.subtreeFlags&14680064),p!==null?l=Un(p,l):(l=ur(l,u,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,u=e.child.memoizedState,u=u===null?pi(n):{baseLanes:u.baseLanes|n,cachePool:null,transitions:u.transitions},l.memoizedState=u,l.childLanes=e.childLanes&~n,t.memoizedState=mi,r}return l=e.child,e=l.sibling,r=Un(l,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function hi(e,t){return t=ql({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Ol(e,t,n,r){return r!==null&&Ys(r),Or(t,e.child,null,n),e=hi(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Tf(e,t,n,r,o,l,u){if(n)return t.flags&256?(t.flags&=-257,r=ui(Error(i(422))),Ol(e,t,u,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,o=t.mode,r=ql({mode:"visible",children:r.children},o,0,null),l=ur(l,o,u,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,(t.mode&1)!==0&&Or(t,e.child,null,u),t.child.memoizedState=pi(u),t.memoizedState=mi,l);if((t.mode&1)===0)return Ol(e,t,u,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var p=r.dgst;return r=p,l=Error(i(419)),r=ui(l,r,void 0),Ol(e,t,u,r)}if(p=(u&e.childLanes)!==0,Ct||p){if(r=nt,r!==null){switch(u&-u){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|u))!==0?0:o,o!==0&&o!==l.retryLane&&(l.retryLane=o,gn(e,o),Jt(r,e,o,-1))}return Ti(),r=ui(Error(i(421))),Ol(e,t,u,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Wf.bind(null,e),o._reactRetry=t,null):(e=l.treeContext,Dt=In(o.nextSibling),It=t,Ae=!0,Vt=null,e!==null&&(Rt[Bt++]=_n,Rt[Bt++]=yn,Rt[Bt++]=er,_n=e.id,yn=e.overflow,er=t),t=hi(t,r.children),t.flags|=4096,t)}function Qu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Qs(e.return,t,n)}function _i(e,t,n,r,o){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=o)}function Xu(e,t,n){var r=t.pendingProps,o=r.revealOrder,l=r.tail;if(yt(e,t,r.children,n),r=Ye.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Qu(e,n,t);else if(e.tag===19)Qu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if($e(Ye,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&Ll(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),_i(t,!1,o,n,l);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Ll(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}_i(t,!0,n,null,l);break;case"together":_i(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Rl(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function vn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),lr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Un(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Un(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function zf(e,t,n){switch(t.tag){case 3:Hu(t),$r();break;case 5:iu(t);break;case 1:St(t.type)&&vl(t);break;case 4:Ks(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;$e(jl,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?($e(Ye,Ye.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Uu(e,t,n):($e(Ye,Ye.current&1),e=vn(e,t,n),e!==null?e.sibling:null);$e(Ye,Ye.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Xu(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),$e(Ye,Ye.current),r)break;return null;case 22:case 23:return t.lanes=0,Au(e,t,n)}return vn(e,t,n)}var Vu,yi,Ku,qu;Vu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},yi=function(){},Ku=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,rr(ln.current);var l=null;switch(n){case"input":o=fr(e,o),r=fr(e,r),l=[];break;case"select":o=W({},o,{value:void 0}),r=W({},r,{value:void 0}),l=[];break;case"textarea":o=mr(e,o),r=mr(e,r),l=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=yl)}_r(n,r);var u;n=null;for(E in o)if(!r.hasOwnProperty(E)&&o.hasOwnProperty(E)&&o[E]!=null)if(E==="style"){var p=o[E];for(u in p)p.hasOwnProperty(u)&&(n||(n={}),n[u]="")}else E!=="dangerouslySetInnerHTML"&&E!=="children"&&E!=="suppressContentEditableWarning"&&E!=="suppressHydrationWarning"&&E!=="autoFocus"&&(f.hasOwnProperty(E)?l||(l=[]):(l=l||[]).push(E,null));for(E in r){var h=r[E];if(p=o!=null?o[E]:void 0,r.hasOwnProperty(E)&&h!==p&&(h!=null||p!=null))if(E==="style")if(p){for(u in p)!p.hasOwnProperty(u)||h&&h.hasOwnProperty(u)||(n||(n={}),n[u]="");for(u in h)h.hasOwnProperty(u)&&p[u]!==h[u]&&(n||(n={}),n[u]=h[u])}else n||(l||(l=[]),l.push(E,n)),n=h;else E==="dangerouslySetInnerHTML"?(h=h?h.__html:void 0,p=p?p.__html:void 0,h!=null&&p!==h&&(l=l||[]).push(E,h)):E==="children"?typeof h!="string"&&typeof h!="number"||(l=l||[]).push(E,""+h):E!=="suppressContentEditableWarning"&&E!=="suppressHydrationWarning"&&(f.hasOwnProperty(E)?(h!=null&&E==="onScroll"&&Oe("scroll",e),l||p===h||(l=[])):(l=l||[]).push(E,h))}n&&(l=l||[]).push("style",n);var E=l;(t.updateQueue=E)&&(t.flags|=4)}},qu=function(e,t,n,r){n!==r&&(t.flags|=4)};function Po(e,t){if(!Ae)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ht(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Pf(e,t,n){var r=t.pendingProps;switch(Bs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ht(t),null;case 1:return St(t.type)&&xl(),ht(t),null;case 3:return r=t.stateNode,Ar(),Re(bt),Re(mt),Js(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Sl(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Vt!==null&&(Ei(Vt),Vt=null))),yi(e,t),ht(t),null;case 5:qs(t);var o=rr(Eo.current);if(n=t.type,e!==null&&t.stateNode!=null)Ku(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(i(166));return ht(t),null}if(e=rr(ln.current),Sl(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[on]=t,r[bo]=l,e=(t.mode&1)!==0,n){case"dialog":Oe("cancel",r),Oe("close",r);break;case"iframe":case"object":case"embed":Oe("load",r);break;case"video":case"audio":for(o=0;o<vo.length;o++)Oe(vo[o],r);break;case"source":Oe("error",r);break;case"img":case"image":case"link":Oe("error",r),Oe("load",r);break;case"details":Oe("toggle",r);break;case"input":Qo(r,l),Oe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},Oe("invalid",r);break;case"textarea":Kr(r,l),Oe("invalid",r)}_r(n,l),o=null;for(var u in l)if(l.hasOwnProperty(u)){var p=l[u];u==="children"?typeof p=="string"?r.textContent!==p&&(l.suppressHydrationWarning!==!0&&_l(r.textContent,p,e),o=["children",p]):typeof p=="number"&&r.textContent!==""+p&&(l.suppressHydrationWarning!==!0&&_l(r.textContent,p,e),o=["children",""+p]):f.hasOwnProperty(u)&&p!=null&&u==="onScroll"&&Oe("scroll",r)}switch(n){case"input":un(r),Xo(r,l,!0);break;case"textarea":un(r),Pe(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=yl)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{u=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Gr(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=u.createElement(n,{is:r.is}):(e=u.createElement(n),n==="select"&&(u=e,r.multiple?u.multiple=!0:r.size&&(u.size=r.size))):e=u.createElementNS(e,n),e[on]=t,e[bo]=r,Vu(e,t,!1,!1),t.stateNode=e;e:{switch(u=yr(n,r),n){case"dialog":Oe("cancel",e),Oe("close",e),o=r;break;case"iframe":case"object":case"embed":Oe("load",e),o=r;break;case"video":case"audio":for(o=0;o<vo.length;o++)Oe(vo[o],e);o=r;break;case"source":Oe("error",e),o=r;break;case"img":case"image":case"link":Oe("error",e),Oe("load",e),o=r;break;case"details":Oe("toggle",e),o=r;break;case"input":Qo(e,r),o=fr(e,r),Oe("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=W({},r,{value:void 0}),Oe("invalid",e);break;case"textarea":Kr(e,r),o=mr(e,r),Oe("invalid",e);break;default:o=r}_r(n,o),p=o;for(l in p)if(p.hasOwnProperty(l)){var h=p[l];l==="style"?Jr(e,h):l==="dangerouslySetInnerHTML"?(h=h?h.__html:void 0,h!=null&&cn(e,h)):l==="children"?typeof h=="string"?(n!=="textarea"||h!=="")&&kn(e,h):typeof h=="number"&&kn(e,""+h):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(f.hasOwnProperty(l)?h!=null&&l==="onScroll"&&Oe("scroll",e):h!=null&&Me(e,l,h,u))}switch(n){case"input":un(e),Xo(e,r,!1);break;case"textarea":un(e),Pe(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Le(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Te(e,!!r.multiple,l,!1):r.defaultValue!=null&&Te(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=yl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ht(t),null;case 6:if(e&&t.stateNode!=null)qu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(i(166));if(n=rr(Eo.current),rr(ln.current),Sl(t)){if(r=t.stateNode,n=t.memoizedProps,r[on]=t,(l=r.nodeValue!==n)&&(e=It,e!==null))switch(e.tag){case 3:_l(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&_l(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[on]=t,t.stateNode=r}return ht(t),null;case 13:if(Re(Ye),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ae&&Dt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Za(),$r(),t.flags|=98560,l=!1;else if(l=Sl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(i(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(i(317));l[on]=t}else $r(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ht(t),l=!1}else Vt!==null&&(Ei(Vt),Vt=null),l=!0;if(!l)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ye.current&1)!==0?et===0&&(et=3):Ti())),t.updateQueue!==null&&(t.flags|=4),ht(t),null);case 4:return Ar(),yi(e,t),e===null&&wo(t.stateNode.containerInfo),ht(t),null;case 10:return Us(t.type._context),ht(t),null;case 17:return St(t.type)&&xl(),ht(t),null;case 19:if(Re(Ye),l=t.memoizedState,l===null)return ht(t),null;if(r=(t.flags&128)!==0,u=l.rendering,u===null)if(r)Po(l,!1);else{if(et!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Ll(e),u!==null){for(t.flags|=128,Po(l,!1),r=u.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,u=l.alternate,u===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=u.childLanes,l.lanes=u.lanes,l.child=u.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=u.memoizedProps,l.memoizedState=u.memoizedState,l.updateQueue=u.updateQueue,l.type=u.type,e=u.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return $e(Ye,Ye.current&1|2),t.child}e=e.sibling}l.tail!==null&&De()>Wr&&(t.flags|=128,r=!0,Po(l,!1),t.lanes=4194304)}else{if(!r)if(e=Ll(u),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Po(l,!0),l.tail===null&&l.tailMode==="hidden"&&!u.alternate&&!Ae)return ht(t),null}else 2*De()-l.renderingStartTime>Wr&&n!==1073741824&&(t.flags|=128,r=!0,Po(l,!1),t.lanes=4194304);l.isBackwards?(u.sibling=t.child,t.child=u):(n=l.last,n!==null?n.sibling=u:t.child=u,l.last=u)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=De(),t.sibling=null,n=Ye.current,$e(Ye,r?n&1|2:n&1),t):(ht(t),null);case 22:case 23:return Li(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?($t&1073741824)!==0&&(ht(t),t.subtreeFlags&6&&(t.flags|=8192)):ht(t),null;case 24:return null;case 25:return null}throw Error(i(156,t.tag))}function If(e,t){switch(Bs(t),t.tag){case 1:return St(t.type)&&xl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ar(),Re(bt),Re(mt),Js(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return qs(t),null;case 13:if(Re(Ye),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));$r()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Re(Ye),null;case 4:return Ar(),null;case 10:return Us(t.type._context),null;case 22:case 23:return Li(),null;case 24:return null;default:return null}}var Bl=!1,_t=!1,Df=typeof WeakSet=="function"?WeakSet:Set,U=null;function Yr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Qe(e,t,r)}else n.current=null}function gi(e,t,n){try{n()}catch(r){Qe(e,t,r)}}var Gu=!1;function $f(e,t){if(Ls=ll,e=Ma(),ks(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var u=0,p=-1,h=-1,E=0,O=0,R=e,$=null;t:for(;;){for(var H;R!==n||o!==0&&R.nodeType!==3||(p=u+o),R!==l||r!==0&&R.nodeType!==3||(h=u+r),R.nodeType===3&&(u+=R.nodeValue.length),(H=R.firstChild)!==null;)$=R,R=H;for(;;){if(R===e)break t;if($===n&&++E===o&&(p=u),$===l&&++O===r&&(h=u),(H=R.nextSibling)!==null)break;R=$,$=R.parentNode}R=H}n=p===-1||h===-1?null:{start:p,end:h}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ts={focusedElem:e,selectionRange:n},ll=!1,U=t;U!==null;)if(t=U,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,U=e;else for(;U!==null;){t=U;try{var Q=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(Q!==null){var X=Q.memoizedProps,Ke=Q.memoizedState,b=t.stateNode,g=b.getSnapshotBeforeUpdate(t.elementType===t.type?X:Kt(t.type,X),Ke);b.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var C=t.stateNode.containerInfo;C.nodeType===1?C.textContent="":C.nodeType===9&&C.documentElement&&C.removeChild(C.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(i(163))}}catch(B){Qe(t,t.return,B)}if(e=t.sibling,e!==null){e.return=t.return,U=e;break}U=t.return}return Q=Gu,Gu=!1,Q}function Io(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var l=o.destroy;o.destroy=void 0,l!==void 0&&gi(t,n,l)}o=o.next}while(o!==r)}}function Al(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function xi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Ju(e){var t=e.alternate;t!==null&&(e.alternate=null,Ju(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[on],delete t[bo],delete t[Ds],delete t[gf],delete t[xf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Zu(e){return e.tag===5||e.tag===3||e.tag===4}function ec(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Zu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function vi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=yl));else if(r!==4&&(e=e.child,e!==null))for(vi(e,t,n),e=e.sibling;e!==null;)vi(e,t,n),e=e.sibling}function wi(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(wi(e,t,n),e=e.sibling;e!==null;)wi(e,t,n),e=e.sibling}var st=null,qt=!1;function An(e,t,n){for(n=n.child;n!==null;)tc(e,t,n),n=n.sibling}function tc(e,t,n){if(G&&typeof G.onCommitFiberUnmount=="function")try{G.onCommitFiberUnmount(Z,n)}catch{}switch(n.tag){case 5:_t||Yr(n,t);case 6:var r=st,o=qt;st=null,An(e,t,n),st=r,qt=o,st!==null&&(qt?(e=st,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):st.removeChild(n.stateNode));break;case 18:st!==null&&(qt?(e=st,n=n.stateNode,e.nodeType===8?Is(e.parentNode,n):e.nodeType===1&&Is(e,n),fo(e)):Is(st,n.stateNode));break;case 4:r=st,o=qt,st=n.stateNode.containerInfo,qt=!0,An(e,t,n),st=r,qt=o;break;case 0:case 11:case 14:case 15:if(!_t&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var l=o,u=l.destroy;l=l.tag,u!==void 0&&((l&2)!==0||(l&4)!==0)&&gi(n,t,u),o=o.next}while(o!==r)}An(e,t,n);break;case 1:if(!_t&&(Yr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(p){Qe(n,t,p)}An(e,t,n);break;case 21:An(e,t,n);break;case 22:n.mode&1?(_t=(r=_t)||n.memoizedState!==null,An(e,t,n),_t=r):An(e,t,n);break;default:An(e,t,n)}}function nc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Df),t.forEach(function(r){var o=Uf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Gt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var l=e,u=t,p=u;e:for(;p!==null;){switch(p.tag){case 5:st=p.stateNode,qt=!1;break e;case 3:st=p.stateNode.containerInfo,qt=!0;break e;case 4:st=p.stateNode.containerInfo,qt=!0;break e}p=p.return}if(st===null)throw Error(i(160));tc(l,u,o),st=null,qt=!1;var h=o.alternate;h!==null&&(h.return=null),o.return=null}catch(E){Qe(o,t,E)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)rc(t,e),t=t.sibling}function rc(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Gt(t,e),an(e),r&4){try{Io(3,e,e.return),Al(3,e)}catch(X){Qe(e,e.return,X)}try{Io(5,e,e.return)}catch(X){Qe(e,e.return,X)}}break;case 1:Gt(t,e),an(e),r&512&&n!==null&&Yr(n,n.return);break;case 5:if(Gt(t,e),an(e),r&512&&n!==null&&Yr(n,n.return),e.flags&32){var o=e.stateNode;try{kn(o,"")}catch(X){Qe(e,e.return,X)}}if(r&4&&(o=e.stateNode,o!=null)){var l=e.memoizedProps,u=n!==null?n.memoizedProps:l,p=e.type,h=e.updateQueue;if(e.updateQueue=null,h!==null)try{p==="input"&&l.type==="radio"&&l.name!=null&&Vr(o,l),yr(p,u);var E=yr(p,l);for(u=0;u<h.length;u+=2){var O=h[u],R=h[u+1];O==="style"?Jr(o,R):O==="dangerouslySetInnerHTML"?cn(o,R):O==="children"?kn(o,R):Me(o,O,R,E)}switch(p){case"input":Zt(o,l);break;case"textarea":qr(o,l);break;case"select":var $=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!l.multiple;var H=l.value;H!=null?Te(o,!!l.multiple,H,!1):$!==!!l.multiple&&(l.defaultValue!=null?Te(o,!!l.multiple,l.defaultValue,!0):Te(o,!!l.multiple,l.multiple?[]:"",!1))}o[bo]=l}catch(X){Qe(e,e.return,X)}}break;case 6:if(Gt(t,e),an(e),r&4){if(e.stateNode===null)throw Error(i(162));o=e.stateNode,l=e.memoizedProps;try{o.nodeValue=l}catch(X){Qe(e,e.return,X)}}break;case 3:if(Gt(t,e),an(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{fo(t.containerInfo)}catch(X){Qe(e,e.return,X)}break;case 4:Gt(t,e),an(e);break;case 13:Gt(t,e),an(e),o=e.child,o.flags&8192&&(l=o.memoizedState!==null,o.stateNode.isHidden=l,!l||o.alternate!==null&&o.alternate.memoizedState!==null||(Si=De())),r&4&&nc(e);break;case 22:if(O=n!==null&&n.memoizedState!==null,e.mode&1?(_t=(E=_t)||O,Gt(t,e),_t=E):Gt(t,e),an(e),r&8192){if(E=e.memoizedState!==null,(e.stateNode.isHidden=E)&&!O&&(e.mode&1)!==0)for(U=e,O=e.child;O!==null;){for(R=U=O;U!==null;){switch($=U,H=$.child,$.tag){case 0:case 11:case 14:case 15:Io(4,$,$.return);break;case 1:Yr($,$.return);var Q=$.stateNode;if(typeof Q.componentWillUnmount=="function"){r=$,n=$.return;try{t=r,Q.props=t.memoizedProps,Q.state=t.memoizedState,Q.componentWillUnmount()}catch(X){Qe(r,n,X)}}break;case 5:Yr($,$.return);break;case 22:if($.memoizedState!==null){sc(R);continue}}H!==null?(H.return=$,U=H):sc(R)}O=O.sibling}e:for(O=null,R=e;;){if(R.tag===5){if(O===null){O=R;try{o=R.stateNode,E?(l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(p=R.stateNode,h=R.memoizedProps.style,u=h!=null&&h.hasOwnProperty("display")?h.display:null,p.style.display=pr("display",u))}catch(X){Qe(e,e.return,X)}}}else if(R.tag===6){if(O===null)try{R.stateNode.nodeValue=E?"":R.memoizedProps}catch(X){Qe(e,e.return,X)}}else if((R.tag!==22&&R.tag!==23||R.memoizedState===null||R===e)&&R.child!==null){R.child.return=R,R=R.child;continue}if(R===e)break e;for(;R.sibling===null;){if(R.return===null||R.return===e)break e;O===R&&(O=null),R=R.return}O===R&&(O=null),R.sibling.return=R.return,R=R.sibling}}break;case 19:Gt(t,e),an(e),r&4&&nc(e);break;case 21:break;default:Gt(t,e),an(e)}}function an(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Zu(n)){var r=n;break e}n=n.return}throw Error(i(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(kn(o,""),r.flags&=-33);var l=ec(e);wi(e,l,o);break;case 3:case 4:var u=r.stateNode.containerInfo,p=ec(e);vi(e,p,u);break;default:throw Error(i(161))}}catch(h){Qe(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Of(e,t,n){U=e,oc(e)}function oc(e,t,n){for(var r=(e.mode&1)!==0;U!==null;){var o=U,l=o.child;if(o.tag===22&&r){var u=o.memoizedState!==null||Bl;if(!u){var p=o.alternate,h=p!==null&&p.memoizedState!==null||_t;p=Bl;var E=_t;if(Bl=u,(_t=h)&&!E)for(U=o;U!==null;)u=U,h=u.child,u.tag===22&&u.memoizedState!==null?ic(o):h!==null?(h.return=u,U=h):ic(o);for(;l!==null;)U=l,oc(l),l=l.sibling;U=o,Bl=p,_t=E}lc(e)}else(o.subtreeFlags&8772)!==0&&l!==null?(l.return=o,U=l):lc(e)}}function lc(e){for(;U!==null;){var t=U;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:_t||Al(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!_t)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Kt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&su(t,l,r);break;case 3:var u=t.updateQueue;if(u!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}su(t,u,n)}break;case 5:var p=t.stateNode;if(n===null&&t.flags&4){n=p;var h=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":h.autoFocus&&n.focus();break;case"img":h.src&&(n.src=h.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var E=t.alternate;if(E!==null){var O=E.memoizedState;if(O!==null){var R=O.dehydrated;R!==null&&fo(R)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(i(163))}_t||t.flags&512&&xi(t)}catch($){Qe(t,t.return,$)}}if(t===e){U=null;break}if(n=t.sibling,n!==null){n.return=t.return,U=n;break}U=t.return}}function sc(e){for(;U!==null;){var t=U;if(t===e){U=null;break}var n=t.sibling;if(n!==null){n.return=t.return,U=n;break}U=t.return}}function ic(e){for(;U!==null;){var t=U;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Al(4,t)}catch(h){Qe(t,n,h)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(h){Qe(t,o,h)}}var l=t.return;try{xi(t)}catch(h){Qe(t,l,h)}break;case 5:var u=t.return;try{xi(t)}catch(h){Qe(t,u,h)}}}catch(h){Qe(t,t.return,h)}if(t===e){U=null;break}var p=t.sibling;if(p!==null){p.return=t.return,U=p;break}U=t.return}}var Rf=Math.ceil,Fl=oe.ReactCurrentDispatcher,ki=oe.ReactCurrentOwner,Yt=oe.ReactCurrentBatchConfig,Ce=0,nt=null,Je=null,it=0,$t=0,Hr=Dn(0),et=0,Do=null,lr=0,Yl=0,bi=0,$o=null,jt=null,Si=0,Wr=1/0,wn=null,Hl=!1,Ci=null,Fn=null,Wl=!1,Yn=null,Ul=0,Oo=0,ji=null,Ql=-1,Xl=0;function gt(){return(Ce&6)!==0?De():Ql!==-1?Ql:Ql=De()}function Hn(e){return(e.mode&1)===0?1:(Ce&2)!==0&&it!==0?it&-it:wf.transition!==null?(Xl===0&&(Xl=br()),Xl):(e=ue,e!==0||(e=window.event,e=e===void 0?16:ua(e.type)),e)}function Jt(e,t,n,r){if(50<Oo)throw Oo=0,ji=null,Error(i(185));kt(e,n,r),((Ce&2)===0||e!==nt)&&(e===nt&&((Ce&2)===0&&(Yl|=n),et===4&&Wn(e,it)),Nt(e,r),n===1&&Ce===0&&(t.mode&1)===0&&(Wr=De()+500,wl&&On()))}function Nt(e,t){var n=e.callbackNode;Ot(e,t);var r=Ne(e,e===nt?it:0);if(r===0)n!==null&&el(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&el(n),t===1)e.tag===0?vf(uc.bind(null,e)):Va(uc.bind(null,e)),_f(function(){(Ce&6)===0&&On()}),n=null;else{switch(Ue(r)){case 1:n=kr;break;case 4:n=ro;break;case 16:n=v;break;case 536870912:n=q;break;default:n=v}n=yc(n,ac.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function ac(e,t){if(Ql=-1,Xl=0,(Ce&6)!==0)throw Error(i(327));var n=e.callbackNode;if(Ur()&&e.callbackNode!==n)return null;var r=Ne(e,e===nt?it:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Vl(e,r);else{t=r;var o=Ce;Ce|=2;var l=dc();(nt!==e||it!==t)&&(wn=null,Wr=De()+500,ir(e,t));do try{Ff();break}catch(p){cc(e,p)}while(!0);Ws(),Fl.current=l,Ce=o,Je!==null?t=0:(nt=null,it=0,t=et)}if(t!==0){if(t===2&&(o=ft(e),o!==0&&(r=o,t=Ni(e,o))),t===1)throw n=Do,ir(e,0),Wn(e,r),Nt(e,De()),n;if(t===6)Wn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Bf(o)&&(t=Vl(e,r),t===2&&(l=ft(e),l!==0&&(r=l,t=Ni(e,l))),t===1))throw n=Do,ir(e,0),Wn(e,r),Nt(e,De()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(i(345));case 2:ar(e,jt,wn);break;case 3:if(Wn(e,r),(r&130023424)===r&&(t=Si+500-De(),10<t)){if(Ne(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){gt(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ps(ar.bind(null,e,jt,wn),t);break}ar(e,jt,wn);break;case 4:if(Wn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var u=31-he(r);l=1<<u,u=t[u],u>o&&(o=u),r&=~l}if(r=o,r=De()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Rf(r/1960))-r,10<r){e.timeoutHandle=Ps(ar.bind(null,e,jt,wn),r);break}ar(e,jt,wn);break;case 5:ar(e,jt,wn);break;default:throw Error(i(329))}}}return Nt(e,De()),e.callbackNode===n?ac.bind(null,e):null}function Ni(e,t){var n=$o;return e.current.memoizedState.isDehydrated&&(ir(e,t).flags|=256),e=Vl(e,t),e!==2&&(t=jt,jt=n,t!==null&&Ei(t)),e}function Ei(e){jt===null?jt=e:jt.push.apply(jt,e)}function Bf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],l=o.getSnapshot;o=o.value;try{if(!Xt(l(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Wn(e,t){for(t&=~bi,t&=~Yl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-he(t),r=1<<n;e[n]=-1,t&=~r}}function uc(e){if((Ce&6)!==0)throw Error(i(327));Ur();var t=Ne(e,0);if((t&1)===0)return Nt(e,De()),null;var n=Vl(e,t);if(e.tag!==0&&n===2){var r=ft(e);r!==0&&(t=r,n=Ni(e,r))}if(n===1)throw n=Do,ir(e,0),Wn(e,t),Nt(e,De()),n;if(n===6)throw Error(i(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,ar(e,jt,wn),Nt(e,De()),null}function Mi(e,t){var n=Ce;Ce|=1;try{return e(t)}finally{Ce=n,Ce===0&&(Wr=De()+500,wl&&On())}}function sr(e){Yn!==null&&Yn.tag===0&&(Ce&6)===0&&Ur();var t=Ce;Ce|=1;var n=Yt.transition,r=ue;try{if(Yt.transition=null,ue=1,e)return e()}finally{ue=r,Yt.transition=n,Ce=t,(Ce&6)===0&&On()}}function Li(){$t=Hr.current,Re(Hr)}function ir(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,hf(n)),Je!==null)for(n=Je.return;n!==null;){var r=n;switch(Bs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&xl();break;case 3:Ar(),Re(bt),Re(mt),Js();break;case 5:qs(r);break;case 4:Ar();break;case 13:Re(Ye);break;case 19:Re(Ye);break;case 10:Us(r.type._context);break;case 22:case 23:Li()}n=n.return}if(nt=e,Je=e=Un(e.current,null),it=$t=t,et=0,Do=null,bi=Yl=lr=0,jt=$o=null,nr!==null){for(t=0;t<nr.length;t++)if(n=nr[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,l=n.pending;if(l!==null){var u=l.next;l.next=o,r.next=u}n.pending=r}nr=null}return e}function cc(e,t){do{var n=Je;try{if(Ws(),Tl.current=Dl,zl){for(var r=He.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}zl=!1}if(or=0,tt=Ze=He=null,Mo=!1,Lo=0,ki.current=null,n===null||n.return===null){et=1,Do=t,Je=null;break}e:{var l=e,u=n.return,p=n,h=t;if(t=it,p.flags|=32768,h!==null&&typeof h=="object"&&typeof h.then=="function"){var E=h,O=p,R=O.tag;if((O.mode&1)===0&&(R===0||R===11||R===15)){var $=O.alternate;$?(O.updateQueue=$.updateQueue,O.memoizedState=$.memoizedState,O.lanes=$.lanes):(O.updateQueue=null,O.memoizedState=null)}var H=Du(u);if(H!==null){H.flags&=-257,$u(H,u,p,l,t),H.mode&1&&Iu(l,E,t),t=H,h=E;var Q=t.updateQueue;if(Q===null){var X=new Set;X.add(h),t.updateQueue=X}else Q.add(h);break e}else{if((t&1)===0){Iu(l,E,t),Ti();break e}h=Error(i(426))}}else if(Ae&&p.mode&1){var Ke=Du(u);if(Ke!==null){(Ke.flags&65536)===0&&(Ke.flags|=256),$u(Ke,u,p,l,t),Ys(Fr(h,p));break e}}l=h=Fr(h,p),et!==4&&(et=2),$o===null?$o=[l]:$o.push(l),l=u;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var b=zu(l,h,t);lu(l,b);break e;case 1:p=h;var g=l.type,C=l.stateNode;if((l.flags&128)===0&&(typeof g.getDerivedStateFromError=="function"||C!==null&&typeof C.componentDidCatch=="function"&&(Fn===null||!Fn.has(C)))){l.flags|=65536,t&=-t,l.lanes|=t;var B=Pu(l,p,t);lu(l,B);break e}}l=l.return}while(l!==null)}mc(n)}catch(V){t=V,Je===n&&n!==null&&(Je=n=n.return);continue}break}while(!0)}function dc(){var e=Fl.current;return Fl.current=Dl,e===null?Dl:e}function Ti(){(et===0||et===3||et===2)&&(et=4),nt===null||(lr&268435455)===0&&(Yl&268435455)===0||Wn(nt,it)}function Vl(e,t){var n=Ce;Ce|=2;var r=dc();(nt!==e||it!==t)&&(wn=null,ir(e,t));do try{Af();break}catch(o){cc(e,o)}while(!0);if(Ws(),Ce=n,Fl.current=r,Je!==null)throw Error(i(261));return nt=null,it=0,et}function Af(){for(;Je!==null;)fc(Je)}function Ff(){for(;Je!==null&&!cs();)fc(Je)}function fc(e){var t=_c(e.alternate,e,$t);e.memoizedProps=e.pendingProps,t===null?mc(e):Je=t,ki.current=null}function mc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Pf(n,t,$t),n!==null){Je=n;return}}else{if(n=If(n,t),n!==null){n.flags&=32767,Je=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{et=6,Je=null;return}}if(t=t.sibling,t!==null){Je=t;return}Je=t=e}while(t!==null);et===0&&(et=5)}function ar(e,t,n){var r=ue,o=Yt.transition;try{Yt.transition=null,ue=1,Yf(e,t,n,r)}finally{Yt.transition=o,ue=r}return null}function Yf(e,t,n,r){do Ur();while(Yn!==null);if((Ce&6)!==0)throw Error(i(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(i(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(Se(e,l),e===nt&&(Je=nt=null,it=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Wl||(Wl=!0,yc(v,function(){return Ur(),null})),l=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||l){l=Yt.transition,Yt.transition=null;var u=ue;ue=1;var p=Ce;Ce|=4,ki.current=null,$f(e,n),rc(n,e),af(Ts),ll=!!Ls,Ts=Ls=null,e.current=n,Of(n),wr(),Ce=p,ue=u,Yt.transition=l}else e.current=n;if(Wl&&(Wl=!1,Yn=e,Ul=o),l=e.pendingLanes,l===0&&(Fn=null),le(n.stateNode),Nt(e,De()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(Hl)throw Hl=!1,e=Ci,Ci=null,e;return(Ul&1)!==0&&e.tag!==0&&Ur(),l=e.pendingLanes,(l&1)!==0?e===ji?Oo++:(Oo=0,ji=e):Oo=0,On(),null}function Ur(){if(Yn!==null){var e=Ue(Ul),t=Yt.transition,n=ue;try{if(Yt.transition=null,ue=16>e?16:e,Yn===null)var r=!1;else{if(e=Yn,Yn=null,Ul=0,(Ce&6)!==0)throw Error(i(331));var o=Ce;for(Ce|=4,U=e.current;U!==null;){var l=U,u=l.child;if((U.flags&16)!==0){var p=l.deletions;if(p!==null){for(var h=0;h<p.length;h++){var E=p[h];for(U=E;U!==null;){var O=U;switch(O.tag){case 0:case 11:case 15:Io(8,O,l)}var R=O.child;if(R!==null)R.return=O,U=R;else for(;U!==null;){O=U;var $=O.sibling,H=O.return;if(Ju(O),O===E){U=null;break}if($!==null){$.return=H,U=$;break}U=H}}}var Q=l.alternate;if(Q!==null){var X=Q.child;if(X!==null){Q.child=null;do{var Ke=X.sibling;X.sibling=null,X=Ke}while(X!==null)}}U=l}}if((l.subtreeFlags&2064)!==0&&u!==null)u.return=l,U=u;else e:for(;U!==null;){if(l=U,(l.flags&2048)!==0)switch(l.tag){case 0:case 11:case 15:Io(9,l,l.return)}var b=l.sibling;if(b!==null){b.return=l.return,U=b;break e}U=l.return}}var g=e.current;for(U=g;U!==null;){u=U;var C=u.child;if((u.subtreeFlags&2064)!==0&&C!==null)C.return=u,U=C;else e:for(u=g;U!==null;){if(p=U,(p.flags&2048)!==0)try{switch(p.tag){case 0:case 11:case 15:Al(9,p)}}catch(V){Qe(p,p.return,V)}if(p===u){U=null;break e}var B=p.sibling;if(B!==null){B.return=p.return,U=B;break e}U=p.return}}if(Ce=o,On(),G&&typeof G.onPostCommitFiberRoot=="function")try{G.onPostCommitFiberRoot(Z,e)}catch{}r=!0}return r}finally{ue=n,Yt.transition=t}}return!1}function pc(e,t,n){t=Fr(n,t),t=zu(e,t,1),e=Bn(e,t,1),t=gt(),e!==null&&(kt(e,1,t),Nt(e,t))}function Qe(e,t,n){if(e.tag===3)pc(e,e,n);else for(;t!==null;){if(t.tag===3){pc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Fn===null||!Fn.has(r))){e=Fr(n,e),e=Pu(t,e,1),t=Bn(t,e,1),e=gt(),t!==null&&(kt(t,1,e),Nt(t,e));break}}t=t.return}}function Hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=gt(),e.pingedLanes|=e.suspendedLanes&n,nt===e&&(it&n)===n&&(et===4||et===3&&(it&130023424)===it&&500>De()-Si?ir(e,0):bi|=n),Nt(e,t)}function hc(e,t){t===0&&((e.mode&1)===0?t=1:(t=ve,ve<<=1,(ve&130023424)===0&&(ve=4194304)));var n=gt();e=gn(e,t),e!==null&&(kt(e,t,n),Nt(e,n))}function Wf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hc(e,n)}function Uf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(i(314))}r!==null&&r.delete(t),hc(e,n)}var _c;_c=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||bt.current)Ct=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return Ct=!1,zf(e,t,n);Ct=(e.flags&131072)!==0}else Ct=!1,Ae&&(t.flags&1048576)!==0&&Ka(t,bl,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Rl(e,t),e=t.pendingProps;var o=Pr(t,mt.current);Br(t,n),o=ti(null,t,r,e,o,n);var l=ni();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,St(r)?(l=!0,vl(t)):l=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Vs(t),o.updater=$l,t.stateNode=o,o._reactInternals=t,ai(t,r,e,n),t=fi(null,t,r,!0,l,n)):(t.tag=0,Ae&&l&&Rs(t),yt(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Rl(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Xf(r),e=Kt(r,e),o){case 0:t=di(null,t,r,e,n);break e;case 1:t=Yu(null,t,r,e,n);break e;case 11:t=Ou(null,t,r,e,n);break e;case 14:t=Ru(null,t,r,Kt(r.type,e),n);break e}throw Error(i(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),di(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),Yu(e,t,r,o,n);case 3:e:{if(Hu(t),e===null)throw Error(i(387));r=t.pendingProps,l=t.memoizedState,o=l.element,ou(e,t),Ml(t,r,null,n);var u=t.memoizedState;if(r=u.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){o=Fr(Error(i(423)),t),t=Wu(e,t,r,n,o);break e}else if(r!==o){o=Fr(Error(i(424)),t),t=Wu(e,t,r,n,o);break e}else for(Dt=In(t.stateNode.containerInfo.firstChild),It=t,Ae=!0,Vt=null,n=nu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if($r(),r===o){t=vn(e,t,n);break e}yt(e,t,r,n)}t=t.child}return t;case 5:return iu(t),e===null&&Fs(t),r=t.type,o=t.pendingProps,l=e!==null?e.memoizedProps:null,u=o.children,zs(r,o)?u=null:l!==null&&zs(r,l)&&(t.flags|=32),Fu(e,t),yt(e,t,u,n),t.child;case 6:return e===null&&Fs(t),null;case 13:return Uu(e,t,n);case 4:return Ks(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Or(t,null,r,n):yt(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),Ou(e,t,r,o,n);case 7:return yt(e,t,t.pendingProps,n),t.child;case 8:return yt(e,t,t.pendingProps.children,n),t.child;case 12:return yt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,l=t.memoizedProps,u=o.value,$e(jl,r._currentValue),r._currentValue=u,l!==null)if(Xt(l.value,u)){if(l.children===o.children&&!bt.current){t=vn(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var p=l.dependencies;if(p!==null){u=l.child;for(var h=p.firstContext;h!==null;){if(h.context===r){if(l.tag===1){h=xn(-1,n&-n),h.tag=2;var E=l.updateQueue;if(E!==null){E=E.shared;var O=E.pending;O===null?h.next=h:(h.next=O.next,O.next=h),E.pending=h}}l.lanes|=n,h=l.alternate,h!==null&&(h.lanes|=n),Qs(l.return,n,t),p.lanes|=n;break}h=h.next}}else if(l.tag===10)u=l.type===t.type?null:l.child;else if(l.tag===18){if(u=l.return,u===null)throw Error(i(341));u.lanes|=n,p=u.alternate,p!==null&&(p.lanes|=n),Qs(u,n,t),u=l.sibling}else u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===t){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}yt(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Br(t,n),o=At(o),r=r(o),t.flags|=1,yt(e,t,r,n),t.child;case 14:return r=t.type,o=Kt(r,t.pendingProps),o=Kt(r.type,o),Ru(e,t,r,o,n);case 15:return Bu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Kt(r,o),Rl(e,t),t.tag=1,St(r)?(e=!0,vl(t)):e=!1,Br(t,n),Lu(t,r,o),ai(t,r,o,n),fi(null,t,r,!0,e,n);case 19:return Xu(e,t,n);case 22:return Au(e,t,n)}throw Error(i(156,t.tag))};function yc(e,t){return vr(e,t)}function Qf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ht(e,t,n,r){return new Qf(e,t,n,r)}function zi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Xf(e){if(typeof e=="function")return zi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ot)return 11;if(e===lt)return 14}return 2}function Un(e,t){var n=e.alternate;return n===null?(n=Ht(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Kl(e,t,n,r,o,l){var u=2;if(r=e,typeof e=="function")zi(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case Y:return ur(n.children,o,l,t);case Xe:u=8,o|=8;break;case at:return e=Ht(12,n,t,o|2),e.elementType=at,e.lanes=l,e;case Ge:return e=Ht(13,n,t,o),e.elementType=Ge,e.lanes=l,e;case ut:return e=Ht(19,n,t,o),e.elementType=ut,e.lanes=l,e;case je:return ql(n,o,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vt:u=10;break e;case Wt:u=9;break e;case ot:u=11;break e;case lt:u=14;break e;case de:u=16,r=null;break e}throw Error(i(130,e==null?e:typeof e,""))}return t=Ht(u,n,t,o),t.elementType=e,t.type=r,t.lanes=l,t}function ur(e,t,n,r){return e=Ht(7,e,r,t),e.lanes=n,e}function ql(e,t,n,r){return e=Ht(22,e,r,t),e.elementType=je,e.lanes=n,e.stateNode={isHidden:!1},e}function Pi(e,t,n){return e=Ht(6,e,null,t),e.lanes=n,e}function Ii(e,t,n){return t=Ht(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Vf(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=rn(0),this.expirationTimes=rn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rn(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Di(e,t,n,r,o,l,u,p,h){return e=new Vf(e,t,n,p,h),t===1?(t=1,l===!0&&(t|=8)):t=0,l=Ht(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vs(l),e}function Kf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qe,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function gc(e){if(!e)return $n;e=e._reactInternals;e:{if(fn(e)!==e||e.tag!==1)throw Error(i(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(St(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(i(171))}if(e.tag===1){var n=e.type;if(St(n))return Qa(e,n,t)}return t}function xc(e,t,n,r,o,l,u,p,h){return e=Di(n,r,!0,e,o,l,u,p,h),e.context=gc(null),n=e.current,r=gt(),o=Hn(n),l=xn(r,o),l.callback=t??null,Bn(n,l,o),e.current.lanes=o,kt(e,o,r),Nt(e,r),e}function Gl(e,t,n,r){var o=t.current,l=gt(),u=Hn(o);return n=gc(n),t.context===null?t.context=n:t.pendingContext=n,t=xn(l,u),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Bn(o,t,u),e!==null&&(Jt(e,o,u,l),El(e,o,u)),u}function Jl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function vc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function $i(e,t){vc(e,t),(e=e.alternate)&&vc(e,t)}function qf(){return null}var wc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Oi(e){this._internalRoot=e}Zl.prototype.render=Oi.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));Gl(e,t,null,null)},Zl.prototype.unmount=Oi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;sr(function(){Gl(null,e,null,null)}),t[pn]=null}};function Zl(e){this._internalRoot=e}Zl.prototype.unstable_scheduleHydration=function(e){if(e){var t=nl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Tn.length&&t!==0&&t<Tn[n].priority;n++);Tn.splice(n,0,e),n===0&&ia(e)}};function Ri(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function es(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function kc(){}function Gf(e,t,n,r,o){if(o){if(typeof r=="function"){var l=r;r=function(){var E=Jl(u);l.call(E)}}var u=xc(t,r,e,0,null,!1,!1,"",kc);return e._reactRootContainer=u,e[pn]=u.current,wo(e.nodeType===8?e.parentNode:e),sr(),u}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var p=r;r=function(){var E=Jl(h);p.call(E)}}var h=Di(e,0,!1,null,null,!1,!1,"",kc);return e._reactRootContainer=h,e[pn]=h.current,wo(e.nodeType===8?e.parentNode:e),sr(function(){Gl(t,h,n,r)}),h}function ts(e,t,n,r,o){var l=n._reactRootContainer;if(l){var u=l;if(typeof o=="function"){var p=o;o=function(){var h=Jl(u);p.call(h)}}Gl(t,u,e,o)}else u=Gf(n,t,e,o,r);return Jl(u)}mn=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Ve(t.pendingLanes);n!==0&&(_e(t,n|1),Nt(t,De()),(Ce&6)===0&&(Wr=De()+500,On()))}break;case 13:sr(function(){var r=gn(e,1);if(r!==null){var o=gt();Jt(r,e,1,o)}}),$i(e,1)}},zt=function(e){if(e.tag===13){var t=gn(e,134217728);if(t!==null){var n=gt();Jt(t,e,134217728,n)}$i(e,134217728)}},oo=function(e){if(e.tag===13){var t=Hn(e),n=gn(e,t);if(n!==null){var r=gt();Jt(n,e,t,r)}$i(e,t)}},nl=function(){return ue},lo=function(e,t){var n=ue;try{return ue=e,t()}finally{ue=n}},Zr=function(e,t,n){switch(t){case"input":if(Zt(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=gl(r);if(!o)throw Error(i(90));Xr(r),Zt(r,o)}}}break;case"textarea":qr(e,n);break;case"select":t=n.value,t!=null&&Te(e,!!n.multiple,t,!1)}},Sn=Mi,Cn=sr;var Jf={usingClientEntryPoint:!1,Events:[So,Tr,gl,dn,Tt,Mi]},Ro={findFiberByHostInstance:Jn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Zf={bundleType:Ro.bundleType,version:Ro.version,rendererPackageName:Ro.rendererPackageName,rendererConfig:Ro.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:oe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Jo(e),e===null?null:e.stateNode},findFiberByHostInstance:Ro.findFiberByHostInstance||qf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ns=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ns.isDisabled&&ns.supportsFiber)try{Z=ns.inject(Zf),G=ns}catch{}}return Et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jf,Et.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ri(t))throw Error(i(200));return Kf(e,t,null,n)},Et.createRoot=function(e,t){if(!Ri(e))throw Error(i(299));var n=!1,r="",o=wc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Di(e,1,!1,null,null,n,!1,r,o),e[pn]=t.current,wo(e.nodeType===8?e.parentNode:e),new Oi(t)},Et.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(i(188)):(e=Object.keys(e).join(","),Error(i(268,e)));return e=Jo(t),e=e===null?null:e.stateNode,e},Et.flushSync=function(e){return sr(e)},Et.hydrate=function(e,t,n){if(!es(t))throw Error(i(200));return ts(null,e,t,!0,n)},Et.hydrateRoot=function(e,t,n){if(!Ri(e))throw Error(i(405));var r=n!=null&&n.hydratedSources||null,o=!1,l="",u=wc;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),t=xc(t,null,e,1,n??null,o,!1,l,u),e[pn]=t.current,wo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Zl(t)},Et.render=function(e,t,n){if(!es(t))throw Error(i(200));return ts(null,e,t,!1,n)},Et.unmountComponentAtNode=function(e){if(!es(e))throw Error(i(40));return e._reactRootContainer?(sr(function(){ts(null,null,e,!1,function(){e._reactRootContainer=null,e[pn]=null})}),!0):!1},Et.unstable_batchedUpdates=Mi,Et.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!es(n))throw Error(i(200));if(e==null||e._reactInternals===void 0)throw Error(i(38));return ts(e,t,n,!1,r)},Et.version="18.3.1-next-f1338f8080-20240426",Et}var Lc;function ed(){if(Lc)return Fi.exports;Lc=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(c){console.error(c)}}return a(),Fi.exports=im(),Fi.exports}var Tc;function am(){if(Tc)return os;Tc=1;var a=ed();return os.createRoot=a.createRoot,os.hydrateRoot=a.hydrateRoot,os}var um=am();const cm="modulepreload",dm=function(a){return"/"+a},zc={},fm=function(c,i,d){let f=Promise.resolve();if(i&&i.length>0){let w=function(S){return Promise.all(S.map(N=>Promise.resolve(N).then(k=>({status:"fulfilled",value:k}),k=>({status:"rejected",reason:k}))))};document.getElementsByTagName("link");const _=document.querySelector("meta[property=csp-nonce]"),M=(_==null?void 0:_.nonce)||(_==null?void 0:_.getAttribute("nonce"));f=w(i.map(S=>{if(S=dm(S),S in zc)return;zc[S]=!0;const N=S.endsWith(".css"),k=N?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${S}"]${k}`))return;const P=document.createElement("link");if(P.rel=N?"stylesheet":cm,N||(P.as="script"),P.crossOrigin="",P.href=S,M&&P.setAttribute("nonce",M),document.head.appendChild(P),N)return new Promise((F,D)=>{P.addEventListener("load",F),P.addEventListener("error",()=>D(new Error(`Unable to preload CSS for ${S}`)))})}))}function m(w){const _=new Event("vite:preloadError",{cancelable:!0});if(_.payload=w,window.dispatchEvent(_),!_.defaultPrevented)throw w}return f.then(w=>{for(const _ of w||[])_.status==="rejected"&&m(_.reason);return c().catch(m)})},Pc=a=>{let c;const i=new Set,d=(S,N)=>{const k=typeof S=="function"?S(c):S;if(!Object.is(k,c)){const P=c;c=N??(typeof k!="object"||k===null)?k:Object.assign({},c,k),i.forEach(F=>F(c,P))}},f=()=>c,_={setState:d,getState:f,getInitialState:()=>M,subscribe:S=>(i.add(S),()=>i.delete(S))},M=c=a(d,f,_);return _},mm=(a=>a?Pc(a):Pc),pm=a=>a;function hm(a,c=pm){const i=rs.useSyncExternalStore(a.subscribe,rs.useCallback(()=>c(a.getState()),[a,c]),rs.useCallback(()=>c(a.getInitialState()),[a,c]));return rs.useDebugValue(i),i}const Ic=a=>{const c=mm(a),i=d=>hm(c,d);return Object.assign(i,c),i},Qr=(a=>a?Ic(a):Ic),cr=Qr(a=>({gameState:"menu",selectedHouseType:null,showTutorial:!0,onboardingStep:null,hasCompletedOnboarding:!1,setGameState:c=>a({gameState:c}),selectHouseType:c=>a({selectedHouseType:c}),startDesign:c=>a(i=>({gameState:"playing",selectedHouseType:c,onboardingStep:i.hasCompletedOnboarding?null:"draw-walls"})),pauseGame:()=>a({gameState:"paused"}),resumeGame:()=>a({gameState:"playing"}),returnToMenu:()=>a({gameState:"menu",selectedHouseType:null}),setShowTutorial:c=>a({showTutorial:c}),setOnboardingStep:c=>a({onboardingStep:c}),completeOnboarding:()=>a({onboardingStep:null,hasCompletedOnboarding:!0}),startOnboarding:()=>a({onboardingStep:"draw-walls"})})),we={primary:"#2D5A3D",success:"#4A7C59",danger:"#B54A32",background:"#F5F1EB",gridMinor:"#D4CFC6",gridMajor:"#B8B0A4",rooms:["#E8E0F0","#B2D8D8","#E8DCC8","#C8E6C9","#FFCCBC","#BBDEFB","#F5F5DC","#E0E0E0"]},l0="#6B7B6B",s0="#EDE8E0",i0="#C9C2B8",Ki=[{type:"shipping-container",name:"Shipping Container",description:"8ft x 20ft compact living space",gridWidth:20,gridHeight:8},{type:"cabin",name:"Tiny Cabin",description:"16ft x 12ft cozy cabin design",gridWidth:16,gridHeight:12},{type:"school-bus",name:"School Bus",description:"35ft x 8ft converted bus layout",gridWidth:35,gridHeight:8,blockedAreas:[{x:0,y:0,width:4,height:8,label:"Driver Area"},{x:6,y:0,width:3,height:2,label:"Wheel Well"},{x:6,y:6,width:3,height:2,label:"Wheel Well"},{x:28,y:0,width:3,height:2,label:"Wheel Well"},{x:28,y:6,width:3,height:2,label:"Wheel Well"}]}],Zi=a=>Ki.find(c=>c.type===a)||Ki[0],Dc=a=>{const c=Zi(a),i=new Set;if(c.blockedAreas)for(const d of c.blockedAreas)for(let f=d.x;f<d.x+d.width;f++)for(let m=d.y;m<d.y+d.height;m++)i.add(`${f},${m}`);return i},ea=(a,c)=>`${a},${c}`,td=(a,c,i)=>i.has(ea(a,c)),ee=(a,c,i,d)=>{td(a,c,d)||i.set(ea(a,c),{type:"wall"})},Mt=(a,c,i,d,f,m)=>{const w=[],_=new Set,M=[[a,c]];for(;M.length>0;){const[S,N]=M.shift(),k=ea(S,N);if(_.has(k)||S<0||S>=i||N<0||N>=d||td(S,N,m))continue;const P=f.get(k);(P==null?void 0:P.type)!=="wall"&&(_.add(k),w.push(k),M.push([S+1,N],[S-1,N],[S,N+1],[S,N-1]))}return w},Lt=a=>{const c=new Set(a);let i=0;for(const d of a){const[f,m]=d.split(",").map(Number);c.has(`${f+1},${m}`)||i++,c.has(`${f-1},${m}`)||i++,c.has(`${f},${m+1}`)||i++,c.has(`${f},${m-1}`)||i++}return i},_m={id:"studio",name:"Studio Layout",description:"Open living space with compact bathroom",generate:(a,c,i)=>{const d=new Map,f=[],m=Math.max(3,Math.floor(a*.22)),w=Math.max(3,Math.floor(c*.35)),_=0,M=c-w;for(let L=M;L<c;L++)ee(_,L,d,i);for(let L=M;L<c;L++)L!==M+Math.floor(w/2)&&ee(_+m,L,d,i);for(let L=_;L<=_+m;L++)ee(L,c-1,d,i);for(let L=_;L<=_+m;L++)ee(L,M,d,i);for(let L=0;L<M;L++)ee(0,L,d,i);for(let L=0;L<c;L++)ee(a-1,L,d,i);for(let L=0;L<a;L++)ee(L,0,d,i);for(let L=_+m+1;L<a;L++)ee(L,c-1,d,i);const S=M+Math.floor(w/2);f.push({id:`door_bathroom_${Date.now()}`,x:_+m,y:S,orientation:"vertical"});const N=Mt(_+1,M+1,a,c,d,i),k=we.rooms[0],P=`room_bathroom_${Date.now()}`;N.forEach(L=>{d.set(L,{type:"floor",roomId:P,color:k})});const F=Mt(Math.floor(a/2),Math.floor(c/2),a,c,d,i),D=we.rooms[1],x=`room_living_${Date.now()+1}`;F.forEach(L=>{d.set(L,{type:"floor",roomId:x,color:D})});const K=[{id:P,cells:N,color:k,label:"Bathroom",area:N.length,perimeter:Lt(N)},{id:x,cells:F,color:D,label:"Living Area",area:F.length,perimeter:Lt(F)}];return{cells:d,rooms:K,doors:f}}},ym={id:"one-bedroom",name:"One Bedroom",description:"Separate bedroom, bathroom, and living space",generate:(a,c,i)=>{const d=new Map,f=[];if(a>c){const w=Math.floor(a*.4),_=Math.max(3,Math.floor(a*.2));for(let L=0;L<c;L++)ee(0,L,d,i);for(let L=0;L<c;L++)L!==Math.floor(c/2)&&ee(w,L,d,i);for(let L=0;L<=w;L++)ee(L,0,d,i);for(let L=0;L<=w;L++)ee(L,c-1,d,i);const M=a-_-1,S=Math.floor(c*.5),N=c-S;for(let L=N;L<c;L++)L!==N+Math.floor(S/2)&&ee(M,L,d,i);for(let L=M;L<a;L++)ee(L,N,d,i);for(let L=M;L<a;L++)ee(L,c-1,d,i);for(let L=N;L<c;L++)ee(a-1,L,d,i);for(let L=w+1;L<a;L++)ee(L,0,d,i);for(let L=M+1;L<a;L++)ee(L,c-1,d,i);for(let L=0;L<N;L++)ee(a-1,L,d,i);f.push({id:`door_bedroom_${Date.now()}`,x:w,y:Math.floor(c/2),orientation:"vertical"}),f.push({id:`door_bathroom_${Date.now()}`,x:M,y:N+Math.floor(S/2),orientation:"vertical"});const k=Mt(Math.floor(w/2),Math.floor(c/2),a,c,d,i),P=Mt(M+1,N+1,a,c,d,i),F=Mt(w+Math.floor((M-w)/2),Math.floor(c/2),a,c,d,i),D=`room_bedroom_${Date.now()}`,x=`room_bathroom_${Date.now()+1}`,K=`room_living_${Date.now()+2}`;return k.forEach(L=>d.set(L,{type:"floor",roomId:D,color:we.rooms[0]})),P.forEach(L=>d.set(L,{type:"floor",roomId:x,color:we.rooms[1]})),F.forEach(L=>d.set(L,{type:"floor",roomId:K,color:we.rooms[2]})),{cells:d,rooms:[{id:D,cells:k,color:we.rooms[0],label:"Bedroom",area:k.length,perimeter:Lt(k)},{id:x,cells:P,color:we.rooms[1],label:"Bathroom",area:P.length,perimeter:Lt(P)},{id:K,cells:F,color:we.rooms[2],label:"Living Area",area:F.length,perimeter:Lt(F)}],doors:f}}else{const w=Math.floor(c*.4),_=Math.max(3,Math.floor(c*.25));for(let D=0;D<a;D++)ee(D,c-1,d,i);for(let D=0;D<a;D++)D!==Math.floor(a/2)&&ee(D,c-w-1,d,i);for(let D=c-w-1;D<c;D++)ee(0,D,d,i);for(let D=c-w-1;D<c;D++)ee(a-1,D,d,i);for(let D=0;D<a;D++)ee(D,0,d,i);for(let D=0;D<a;D++)D!==Math.floor(a/2)&&ee(D,_,d,i);for(let D=0;D<=_;D++)ee(0,D,d,i);for(let D=0;D<=_;D++)ee(a-1,D,d,i);for(let D=_+1;D<c-w-1;D++)ee(0,D,d,i);for(let D=_+1;D<c-w-1;D++)ee(a-1,D,d,i);f.push({id:`door_bedroom_${Date.now()}`,x:Math.floor(a/2),y:c-w-1,orientation:"horizontal"}),f.push({id:`door_bathroom_${Date.now()}`,x:Math.floor(a/2),y:_,orientation:"horizontal"});const M=Mt(Math.floor(a/2),c-Math.floor(w/2),a,c,d,i),S=Mt(Math.floor(a/2),Math.floor(_/2),a,c,d,i),N=Mt(Math.floor(a/2),_+Math.floor((c-w-_)/2),a,c,d,i),k=`room_bedroom_${Date.now()}`,P=`room_bathroom_${Date.now()+1}`,F=`room_living_${Date.now()+2}`;return M.forEach(D=>d.set(D,{type:"floor",roomId:k,color:we.rooms[0]})),S.forEach(D=>d.set(D,{type:"floor",roomId:P,color:we.rooms[1]})),N.forEach(D=>d.set(D,{type:"floor",roomId:F,color:we.rooms[2]})),{cells:d,rooms:[{id:k,cells:M,color:we.rooms[0],label:"Bedroom",area:M.length,perimeter:Lt(M)},{id:P,cells:S,color:we.rooms[1],label:"Bathroom",area:S.length,perimeter:Lt(S)},{id:F,cells:N,color:we.rooms[2],label:"Living Area",area:N.length,perimeter:Lt(N)}],doors:f}}}},gm={id:"two-room",name:"Two Room Split",description:"Two main rooms with central bathroom",generate:(a,c,i)=>{const d=new Map,f=[];if(a>c){const w=Math.max(3,Math.floor(a*.25)),_=Math.floor((a-w)/2);for(let x=0;x<c;x++)ee(0,x,d,i);for(let x=0;x<c;x++)x!==Math.floor(c/2)&&ee(_-1,x,d,i);for(let x=0;x<_;x++)ee(x,0,d,i);for(let x=0;x<_;x++)ee(x,c-1,d,i);for(let x=0;x<c;x++)x!==Math.floor(c/2)&&ee(_-1,x,d,i);for(let x=0;x<c;x++)x!==Math.floor(c/2)&&ee(_+w,x,d,i);for(let x=_;x<=_+w;x++)ee(x,0,d,i);for(let x=_;x<=_+w;x++)ee(x,c-1,d,i);for(let x=0;x<c;x++)x!==Math.floor(c/2)&&ee(_+w,x,d,i);for(let x=0;x<c;x++)ee(a-1,x,d,i);for(let x=_+w;x<a;x++)ee(x,0,d,i);for(let x=_+w;x<a;x++)ee(x,c-1,d,i);const M=Math.floor(c/2);f.push({id:`door_left_${Date.now()}`,x:_-1,y:M,orientation:"vertical"}),f.push({id:`door_right_${Date.now()}`,x:_+w,y:M,orientation:"vertical"});const S=Mt(Math.floor(_/2),Math.floor(c/2),a,c,d,i),N=Mt(_+Math.floor(w/2),Math.floor(c/2),a,c,d,i),k=Mt(_+w+Math.floor((a-_-w)/2),Math.floor(c/2),a,c,d,i),P=`room_left_${Date.now()}`,F=`room_bathroom_${Date.now()+1}`,D=`room_right_${Date.now()+2}`;return S.forEach(x=>d.set(x,{type:"floor",roomId:P,color:we.rooms[0]})),N.forEach(x=>d.set(x,{type:"floor",roomId:F,color:we.rooms[1]})),k.forEach(x=>d.set(x,{type:"floor",roomId:D,color:we.rooms[2]})),{cells:d,rooms:[{id:P,cells:S,color:we.rooms[0],label:"Room 1",area:S.length,perimeter:Lt(S)},{id:F,cells:N,color:we.rooms[1],label:"Bathroom",area:N.length,perimeter:Lt(N)},{id:D,cells:k,color:we.rooms[2],label:"Room 2",area:k.length,perimeter:Lt(k)}],doors:f}}else{const w=Math.max(3,Math.floor(c*.25)),_=Math.floor((c-w)/2);for(let x=0;x<a;x++)ee(x,c-1,d,i);for(let x=0;x<a;x++)x!==Math.floor(a/2)&&ee(x,_+w,d,i);for(let x=_+w;x<c;x++)ee(0,x,d,i);for(let x=_+w;x<c;x++)ee(a-1,x,d,i);for(let x=0;x<a;x++)x!==Math.floor(a/2)&&ee(x,_,d,i);for(let x=0;x<a;x++)x!==Math.floor(a/2)&&ee(x,_+w,d,i);for(let x=_;x<=_+w;x++)ee(0,x,d,i);for(let x=_;x<=_+w;x++)ee(a-1,x,d,i);for(let x=0;x<a;x++)ee(x,0,d,i);for(let x=0;x<a;x++)x!==Math.floor(a/2)&&ee(x,_,d,i);for(let x=0;x<_;x++)ee(0,x,d,i);for(let x=0;x<_;x++)ee(a-1,x,d,i);const M=Math.floor(a/2);f.push({id:`door_back_${Date.now()}`,x:M,y:_+w,orientation:"horizontal"}),f.push({id:`door_front_${Date.now()}`,x:M,y:_,orientation:"horizontal"});const S=Mt(Math.floor(a/2),_+w+Math.floor((c-_-w)/2),a,c,d,i),N=Mt(Math.floor(a/2),_+Math.floor(w/2),a,c,d,i),k=Mt(Math.floor(a/2),Math.floor(_/2),a,c,d,i),P=`room_back_${Date.now()}`,F=`room_bathroom_${Date.now()+1}`,D=`room_front_${Date.now()+2}`;return S.forEach(x=>d.set(x,{type:"floor",roomId:P,color:we.rooms[0]})),N.forEach(x=>d.set(x,{type:"floor",roomId:F,color:we.rooms[1]})),k.forEach(x=>d.set(x,{type:"floor",roomId:D,color:we.rooms[2]})),{cells:d,rooms:[{id:P,cells:S,color:we.rooms[0],label:"Room 1",area:S.length,perimeter:Lt(S)},{id:F,cells:N,color:we.rooms[1],label:"Bathroom",area:N.length,perimeter:Lt(N)},{id:D,cells:k,color:we.rooms[2],label:"Room 2",area:k.length,perimeter:Lt(k)}],doors:f}}}},qi=[_m,ym,gm],Ao=(a,c)=>`${a},${c}`,xt=Qr((a,c)=>({houseType:"shipping-container",gridWidth:20,gridHeight:8,cells:new Map,rooms:[],furniture:[],doors:[],windows:[],selectedCells:new Set,hoveredCell:null,initializeGrid:i=>{const d=Zi(i),f=Dc(i),m=new Map;f.forEach(w=>{m.set(w,{type:"blocked"})}),a({houseType:i,gridWidth:d.gridWidth,gridHeight:d.gridHeight,cells:m,rooms:[],furniture:[],doors:[],windows:[],selectedCells:new Set})},setCell:(i,d,f,m)=>{const w=Ao(i,d);a(_=>{const M=_.cells.get(w);if((M==null?void 0:M.type)==="blocked")return _;const S=new Map(_.cells);return S.set(w,{type:f,roomId:m}),{cells:S}})},setCells:i=>{a(d=>{const f=new Map(d.cells);for(const{x:m,y:w,type:_}of i){const M=Ao(m,w);f.set(M,{type:_})}return{cells:f}})},clearCell:(i,d)=>{const f=Ao(i,d);a(m=>{const w=m.cells.get(f);if((w==null?void 0:w.type)==="blocked")return m;const _=new Map(m.cells);return _.delete(f),{cells:_}})},fillRoom:(i,d,f)=>{const m=c(),w=Ao(i,d),_=m.cells.get(w);if((_==null?void 0:_.type)==="wall"||(_==null?void 0:_.type)==="blocked")return;const M=we.rooms[f%we.rooms.length],S=`room_${Date.now()}`,N=new Set,k=[],P=[[i,d]];for(;P.length>0;){const[x,K]=P.shift(),L=Ao(x,K);if(N.has(L)||x<0||x>=m.gridWidth||K<0||K>=m.gridHeight)continue;const ze=m.cells.get(L);(ze==null?void 0:ze.type)==="wall"||(ze==null?void 0:ze.type)==="blocked"||(N.add(L),k.push(L),P.push([x+1,K],[x-1,K],[x,K+1],[x,K-1]))}const F=new Map(m.cells);for(const x of k)F.set(x,{type:"floor",roomId:S,color:M});const D={id:S,cells:k,color:M,area:k.length,perimeter:xm(k,m.gridWidth,m.gridHeight)};a({cells:F,rooms:[...m.rooms,D]})},addFurniture:i=>a(d=>({furniture:[...d.furniture,i]})),removeFurniture:i=>a(d=>({furniture:d.furniture.filter(f=>f.id!==i)})),updateFurniture:(i,d)=>a(f=>({furniture:f.furniture.map(m=>m.id===i?{...m,...d}:m)})),addDoor:i=>a(d=>({doors:[...d.doors,i]})),removeDoor:i=>a(d=>({doors:d.doors.filter(f=>f.id!==i)})),addWindow:i=>a(d=>({windows:[...d.windows,i]})),removeWindow:i=>a(d=>({windows:d.windows.filter(f=>f.id!==i)})),setHoveredCell:i=>a({hoveredCell:i}),selectCell:i=>a(d=>{const f=new Set(d.selectedCells);return f.add(i),{selectedCells:f}}),deselectCell:i=>a(d=>{const f=new Set(d.selectedCells);return f.delete(i),{selectedCells:f}}),clearSelection:()=>a({selectedCells:new Set}),getSnapshot:()=>{const i=c();return{houseType:i.houseType,gridWidth:i.gridWidth,gridHeight:i.gridHeight,cells:new Map(i.cells),rooms:[...i.rooms],furniture:[...i.furniture],doors:[...i.doors],windows:[...i.windows],selectedCells:new Set(i.selectedCells),hoveredCell:i.hoveredCell}},restoreSnapshot:i=>a({houseType:i.houseType,gridWidth:i.gridWidth,gridHeight:i.gridHeight,cells:new Map(i.cells),rooms:[...i.rooms],furniture:[...i.furniture],doors:[...i.doors],windows:[...i.windows],selectedCells:new Set(i.selectedCells),hoveredCell:i.hoveredCell}),clearDesign:()=>{a({cells:new Map,rooms:[],furniture:[],doors:[],windows:[],selectedCells:new Set})},applyFloorplanTemplate:i=>{const d=c(),f=qi.find(S=>S.id===i);if(!f){console.error(`Template ${i} not found`);return}const m=new Set(Dc(d.houseType)),{cells:w,rooms:_,doors:M}=f.generate(d.gridWidth,d.gridHeight,m);m.forEach(S=>{w.set(S,{type:"blocked"})}),a({cells:w,rooms:_,doors:M,windows:[],furniture:[],selectedCells:new Set})}}));function xm(a,c,i){const d=new Set(a);let f=0;for(const m of a){const[w,_]=m.split(",").map(Number);d.has(`${w+1},${_}`)||f++,d.has(`${w-1},${_}`)||f++,d.has(`${w},${_+1}`)||f++,d.has(`${w},${_-1}`)||f++}return f}const ta=Qr((a,c)=>({past:[],future:[],maxHistory:30,pushState:()=>{const d=xt.getState().getSnapshot(),f=Wi(d);a(m=>{const w=[...m.past,f];return w.length>m.maxHistory&&w.shift(),{past:w,future:[]}})},undo:()=>{const i=c();if(i.past.length===0)return;const d=xt.getState(),f=d.getSnapshot(),m=Wi(f),w=i.past[i.past.length-1],_=$c(w);d.restoreSnapshot(_),a({past:i.past.slice(0,-1),future:[m,...i.future]})},redo:()=>{const i=c();if(i.future.length===0)return;const d=xt.getState(),f=d.getSnapshot(),m=Wi(f),w=i.future[0],_=$c(w);d.restoreSnapshot(_),a({past:[...i.past,m],future:i.future.slice(1)})},canUndo:()=>c().past.length>0,canRedo:()=>c().future.length>0,clearHistory:()=>a({past:[],future:[]})}));function Wi(a){return JSON.stringify({...a,cells:Array.from(a.cells.entries()),selectedCells:Array.from(a.selectedCells)})}function $c(a){const c=JSON.parse(a);return{...c,cells:new Map(c.cells),selectedCells:new Set(c.selectedCells)}}const Wo=Qr(a=>({currentTool:"wall",selectedFurnitureType:null,roomColorIndex:0,setTool:c=>a({currentTool:c,selectedFurnitureType:null}),setSelectedFurniture:c=>a({selectedFurnitureType:c,currentTool:c?"furniture":"select"}),nextRoomColor:()=>a(c=>({roomColorIndex:(c.roomColorIndex+1)%8})),setRoomColorIndex:c=>a({roomColorIndex:c})})),vm={v:"select",s:"select",w:"wall",e:"erase",f:"fill",d:"door",i:"window",g:"furniture",t:"label"};function wm(){const{undo:a,redo:c}=ta(),{setTool:i}=Wo(),{gameState:d,pauseGame:f,resumeGame:m}=cr();T.useEffect(()=>{const w=_=>{if(!(_.target instanceof HTMLInputElement||_.target instanceof HTMLTextAreaElement)){if((_.ctrlKey||_.metaKey)&&_.key==="z"&&!_.shiftKey){_.preventDefault(),a();return}if((_.ctrlKey||_.metaKey)&&(_.key==="y"||_.key==="z"&&_.shiftKey)){_.preventDefault(),c();return}if(_.key==="Escape"){d==="playing"?f():d==="paused"&&m();return}if(d==="playing"){const M=vm[_.key.toLowerCase()];M&&i(M)}}};return window.addEventListener("keydown",w,{passive:!0}),()=>window.removeEventListener("keydown",w)},[a,c,i,d,f,m])}function km(){return s.jsx("div",{className:"w-full h-full flex items-center justify-center bg-background",children:s.jsxs("div",{className:"flex flex-col items-center gap-4 animate-pulse",children:[s.jsx("span",{className:"text-lg font-display text-text/80",children:"Loading Scene..."}),s.jsxs("div",{className:"flex gap-2",children:[s.jsx("div",{className:"w-3 h-3 rounded-full animate-bounce",style:{backgroundColor:we.primary,animationDelay:"0ms"}}),s.jsx("div",{className:"w-3 h-3 rounded-full animate-bounce",style:{backgroundColor:we.primary,animationDelay:"150ms"}}),s.jsx("div",{className:"w-3 h-3 rounded-full animate-bounce",style:{backgroundColor:we.primary,animationDelay:"300ms"}})]})]})})}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),nd=(...a)=>a.filter((c,i,d)=>!!c&&c.trim()!==""&&d.indexOf(c)===i).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Sm={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=T.forwardRef(({color:a="currentColor",size:c=24,strokeWidth:i=2,absoluteStrokeWidth:d,className:f="",children:m,iconNode:w,..._},M)=>T.createElement("svg",{ref:M,...Sm,width:c,height:c,stroke:a,strokeWidth:d?Number(i)*24/Number(c):i,className:nd("lucide",f),..._},[...w.map(([S,N])=>T.createElement(S,N)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=(a,c)=>{const i=T.forwardRef(({className:d,...f},m)=>T.createElement(Cm,{ref:m,iconNode:c,className:nd(`lucide-${bm(a)}`,d),...f}));return i.displayName=`${a}`,i};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=ie("Archive",[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1",key:"1wp1u1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",key:"1s80jp"}],["path",{d:"M10 12h4",key:"a56b0p"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=ie("Armchair",[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3",key:"irtipd"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"1qyhux"}],["path",{d:"M5 18v2",key:"ppbyun"}],["path",{d:"M19 18v2",key:"gy7782"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oc=ie("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=ie("Bath",[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=ie("Bed",[["path",{d:"M2 4v16",key:"vw9hq8"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10",key:"1dgv2r"}],["path",{d:"M2 17h20",key:"18nfp3"}],["path",{d:"M6 8v9",key:"1yriud"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gi=ie("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=ie("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=ie("ChefHat",[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lm=ie("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=ie("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zm=ie("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=ie("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=ie("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const na=ie("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=ie("Container",[["path",{d:"M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z",key:"1t2lqe"}],["path",{d:"M10 21.9V14L2.1 9.1",key:"o7czzq"}],["path",{d:"m10 14 11.9-6.9",key:"zm5e20"}],["path",{d:"M14 19.8v-8.1",key:"159ecu"}],["path",{d:"M18 17.5V9.4",key:"11uown"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=ie("DoorOpen",[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14",key:"hrm0s9"}],["path",{d:"M2 20h3",key:"1gaodv"}],["path",{d:"M13 20h9",key:"s90cdi"}],["path",{d:"M10 12v.01",key:"vx6srw"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",key:"199qr4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=ie("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=ie("Eraser",[["path",{d:"m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21",key:"182aya"}],["path",{d:"M22 21H7",key:"t4ddhn"}],["path",{d:"m5 11 9 9",key:"1mo9qw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=ie("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is=ie("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=ie("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rc=ie("LayoutTemplate",[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1",key:"f1a2em"}],["rect",{width:"9",height:"7",x:"3",y:"14",rx:"1",key:"jqznyg"}],["rect",{width:"5",height:"7",x:"16",y:"14",rx:"1",key:"q5h2i8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=ie("Leaf",[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=ie("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=ie("MousePointer",[["path",{d:"M12.586 12.586 19 19",key:"ea5xo7"}],["path",{d:"M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z",key:"277e5u"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ra=ie("Move",[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m19 9 3 3-3 3",key:"1mg7y2"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m5 9-3 3 3 3",key:"j64kie"}],["path",{d:"m9 5 3-3 3 3",key:"l8vdw6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ls=ie("PaintBucket",[["path",{d:"m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z",key:"irua1i"}],["path",{d:"m5 2 5 5",key:"1lls2c"}],["path",{d:"M2 13h15",key:"1hkzvu"}],["path",{d:"M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z",key:"xk76lq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fm=ie("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ym=ie("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=ie("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wm=ie("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=ie("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Um=ie("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ud=ie("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cd=ie("Sofa",[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qm=ie("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oa=ie("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=ie("Truck",[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=ie("Type",[["polyline",{points:"4 7 4 4 20 4 20 7",key:"1nosan"}],["line",{x1:"9",x2:"15",y1:"20",y2:"20",key:"swin9y"}],["line",{x1:"12",x2:"12",y1:"4",y2:"20",key:"1tx1rr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Km=ie("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=ie("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=ie("Warehouse",[["path",{d:"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z",key:"gksnxg"}],["path",{d:"M6 18h12",key:"9pbo8z"}],["path",{d:"M6 14h12",key:"4cwo0f"}],["rect",{width:"12",height:"12",x:"6",y:"10",key:"apd30q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uo=ie("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const la=ie("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);function Jm({onSelectTemplate:a,onStartFromScratch:c}){return s.jsx("div",{className:"fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-fade-in",children:s.jsxs("div",{className:"max-w-5xl w-full",children:[s.jsxs("div",{className:"text-center mb-12",children:[s.jsx("div",{className:"w-16 h-16 bg-primary text-background rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl",children:s.jsx(Rc,{size:32})}),s.jsx("h2",{className:"font-display text-5xl font-bold text-primary mb-4",children:"Choose Your Layout"}),s.jsx("p",{className:"text-text-muted text-lg max-w-2xl mx-auto",children:"Start with a pre-designed floorplan or create your own from scratch"})]}),s.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",children:[qi.map((i,d)=>s.jsxs("button",{onClick:()=>a(i.id),className:`group relative flex flex-col bg-surface hover:bg-white rounded-[2rem] p-6
                transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
                border border-transparent hover:border-accent/20 text-left h-full`,style:{animationDelay:`${d*100}ms`},children:[s.jsx("div",{className:`w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4
                group-hover:bg-accent group-hover:text-white transition-all duration-300`,children:s.jsx(Rc,{size:20})}),s.jsxs("div",{className:"flex-1",children:[s.jsx("h3",{className:"font-display text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors",children:i.name}),s.jsx("div",{className:"h-px w-8 bg-accent/30 mb-3 group-hover:w-full transition-all duration-500"}),s.jsx("p",{className:"text-text-muted text-sm leading-relaxed",children:i.description})]}),s.jsx("div",{className:`absolute top-6 right-6 w-8 h-8 rounded-full border border-primary/10 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-300`,children:s.jsx("span",{className:"text-accent text-sm",children:"→"})})]},i.id)),s.jsxs("button",{onClick:c,className:`group relative flex flex-col bg-gradient-to-br from-accent/10 to-accent/5
              hover:from-accent hover:to-accent/90 rounded-[2rem] p-6
              transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl
              border-2 border-accent/30 hover:border-accent text-left h-full`,style:{animationDelay:`${qi.length*100}ms`},children:[s.jsx("div",{className:`w-12 h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-4
              group-hover:bg-white/20 group-hover:text-white transition-all duration-300`,children:s.jsx(Ym,{size:20})}),s.jsxs("div",{className:"flex-1",children:[s.jsx("h3",{className:"font-display text-2xl font-bold text-accent mb-2 group-hover:text-white transition-colors",children:"Start Fresh"}),s.jsx("div",{className:"h-px w-8 bg-accent/50 mb-3 group-hover:w-full group-hover:bg-white/50 transition-all duration-500"}),s.jsx("p",{className:"text-accent/80 text-sm leading-relaxed group-hover:text-white/90 transition-colors",children:"Design your own floorplan from an empty canvas"})]}),s.jsx("div",{className:`absolute top-6 right-6 w-8 h-8 rounded-full border border-accent/30 flex items-center justify-center
              opacity-0 group-hover:opacity-100 group-hover:border-white/50 transition-all duration-300`,children:s.jsx("span",{className:"text-accent group-hover:text-white text-sm",children:"→"})})]})]}),s.jsx("div",{className:"text-center",children:s.jsx("p",{className:"text-xs text-text-muted/60 uppercase tracking-wider font-bold",children:"All templates can be customized after selection"})})]})})}const Zm={"shipping-container":s.jsx(Dm,{strokeWidth:1,className:"w-full h-full"}),cabin:s.jsx(Gm,{strokeWidth:1,className:"w-full h-full"}),"school-bus":s.jsx(Xm,{strokeWidth:1,className:"w-full h-full"})};function ep(){const{startDesign:a}=cr(),{initializeGrid:c,applyFloorplanTemplate:i}=xt(),{clearHistory:d}=ta(),[f,m]=T.useState(null),w=S=>{m(S)},_=S=>{f&&(c(f),i(S),d(),a(f))},M=()=>{f&&(c(f),d(),a(f))};return s.jsxs(s.Fragment,{children:[f&&s.jsx(Jm,{onSelectTemplate:_,onStartFromScratch:M}),s.jsxs("div",{className:"fixed inset-0 bg-background overflow-hidden flex flex-col lg:flex-row",children:[s.jsx("div",{className:"absolute inset-0 bg-texture-dots pointer-events-none z-0"}),s.jsx("div",{className:"relative z-10 w-full lg:w-1/3 min-w-[400px] flex flex-col justify-center p-12 lg:p-16",children:s.jsxs("div",{className:"space-y-6 animate-fade-in",children:[s.jsx("div",{className:"w-16 h-16 bg-primary text-background rounded-2xl flex items-center justify-center mb-8 shadow-xl rotate-3",children:s.jsx(is,{size:32})}),s.jsxs("h1",{className:"font-display text-6xl lg:text-7xl font-bold leading-[0.9] text-primary tracking-tight",children:["Tiny",s.jsx("br",{}),"House",s.jsx("br",{}),s.jsx("span",{className:"text-accent italic font-light",children:"Architect"})]}),s.jsx("p",{className:"text-text-muted text-lg max-w-sm font-light leading-relaxed border-l-2 border-accent/30 pl-6",children:"Design sustainable living spaces. solve geometry puzzles. Build your future, one square foot at a time."}),s.jsxs("div",{className:"pt-8 flex gap-4 text-xs font-bold tracking-widest uppercase text-primary text-text-muted",children:[s.jsx("span",{children:"Design"})," • ",s.jsx("span",{children:"Calculate"})," • ",s.jsx("span",{children:"Build"})]})]})}),s.jsxs("div",{className:"relative z-10 flex-1 flex flex-col justify-center p-6 lg:p-16 h-full overflow-y-auto custom-scrollbar",children:[s.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 w-full max-w-6xl mx-auto items-stretch",children:Ki.map((S,N)=>s.jsxs("button",{onClick:()=>w(S.type),className:`group relative flex flex-col bg-surface hover:bg-white rounded-[2rem] p-8 
                transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl border border-transparent hover:border-accent/20 text-left w-full`,style:{animationDelay:`${N*150}ms`},children:[s.jsx("div",{className:`absolute top-8 right-8 w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center
                opacity-0 group-hover:opacity-100 transition-opacity duration-500`,children:s.jsx("span",{className:"text-primary text-xl",children:"→"})}),s.jsx("div",{className:"w-20 h-20 text-primary mb-8 opacity-80 group-hover:scale-110 group-hover:text-accent transition-all duration-500 ease-out",children:Zm[S.type]}),s.jsxs("div",{className:"mt-auto",children:[s.jsx("h2",{className:"font-display text-3xl font-bold text-primary mb-3 group-hover:text-primary transition-colors",children:S.name}),s.jsx("div",{className:"h-px w-12 bg-accent/30 mb-4 group-hover:w-full transition-all duration-500"}),s.jsx("p",{className:"font-sans text-text-muted text-sm mb-4",children:S.description}),s.jsxs("div",{className:"inline-flex items-center px-3 py-1 bg-white rounded-full text-xs font-bold text-primary tracking-wide shadow-sm",children:[S.gridWidth," × ",S.gridHeight," FT"]})]})]},S.type))}),s.jsxs("div",{className:`fixed bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:right-12 lg:translate-x-0 
          bg-white/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/50
          flex items-center gap-6 text-xs font-bold text-primary/60 uppercase tracking-wider animate-slide-up`,children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(id,{size:14})," ",s.jsx("span",{children:"Paint"})]}),s.jsx("div",{className:"w-px h-3 bg-primary/10"}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(ra,{size:14})," ",s.jsx("span",{children:"Pan"})]}),s.jsx("div",{className:"w-px h-3 bg-primary/10"}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(la,{size:14})," ",s.jsx("span",{children:"Zoom"})]}),s.jsxs("div",{className:"hidden sm:flex items-center gap-2",children:[s.jsx("div",{className:"w-px h-3 bg-primary/10"}),s.jsx(ad,{size:14})," ",s.jsx("span",{children:"Rotate"})]})]})]}),s.jsx("div",{className:"fixed top-0 right-0 w-[50vw] h-full bg-surface/50 -skew-x-12 translate-x-32 -z-0"})]})]})}const dd=[{type:"bed-single",name:"Twin Bed",width:3,height:6,modelHeight:1.2,color:"#8B7355",category:"bedroom",modelPath:"/assets/furniture/OBJ/BedTwin.obj"},{type:"bed-double",name:"Double Bed",width:5,height:6,modelHeight:1.2,color:"#8B7355",category:"bedroom",modelPath:"/assets/furniture/OBJ/BedDouble.obj"},{type:"sofa",name:"Sofa",width:6,height:3,modelHeight:1,color:"#6B8E23",category:"living",modelPath:"/assets/furniture/OBJ/Sofa.obj"},{type:"sofa-2",name:"Sofa 2-Seat",width:4,height:3,modelHeight:1,color:"#4A3728",category:"living",modelPath:"/assets/furniture/OBJ/Sofa2.obj"},{type:"sofa-3",name:"L-Shape Sofa",width:6,height:4,modelHeight:1,color:"#3D3D3D",category:"living",modelPath:"/assets/furniture/OBJ/Sofa3.obj"},{type:"chair",name:"Chair",width:2,height:2,modelHeight:1,color:"#A0522D",category:"living",modelPath:"/assets/furniture/OBJ/Chair.obj"},{type:"sofa-chair",name:"Armchair",width:3,height:3,modelHeight:1,color:"#8B4513",category:"living",modelPath:"/assets/furniture/OBJ/Sofa_individual.obj"},{type:"table",name:"Coffee Table",width:3,height:2,modelHeight:.5,color:"#DEB887",category:"living",modelPath:"/assets/furniture/OBJ/Table.obj"},{type:"table-2",name:"Dining Table",width:4,height:3,modelHeight:.8,color:"#8B7355",category:"living",modelPath:"/assets/furniture/OBJ/Table2.obj"},{type:"desk",name:"Desk",width:4,height:2,modelHeight:.8,color:"#D2691E",category:"living",modelPath:"/assets/furniture/OBJ/Desk.obj"},{type:"office-chair",name:"Office Chair",width:2,height:2,modelHeight:1.2,color:"#4169E1",category:"living",modelPath:"/assets/furniture/OBJ/OfficeChair.obj"},{type:"stool",name:"Stool",width:1,height:1,modelHeight:.6,color:"#CD853F",category:"living",modelPath:"/assets/furniture/OBJ/Stool.obj"},{type:"nightstand",name:"Nightstand",width:2,height:2,modelHeight:.6,color:"#8B7355",category:"bedroom",modelPath:"/assets/furniture/OBJ/NightStand.obj"},{type:"bookcase",name:"Bookcase",width:3,height:1,modelHeight:2,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/Bookcase.obj"},{type:"bookcase-books",name:"Bookcase with Books",width:3,height:1,modelHeight:2,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/Bookcase_Books.obj"},{type:"closet",name:"Tall Closet",width:3,height:2,modelHeight:2.2,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/Closet.obj"},{type:"closet-short",name:"Short Closet",width:3,height:2,modelHeight:1.5,color:"#8B7355",category:"storage",modelPath:"/assets/furniture/OBJ/ShortCloset.obj"},{type:"door-1",name:"Door",width:1,height:1,modelHeight:2.2,color:"#8B4513",category:"doors",modelPath:"/assets/furniture/OBJ/Door1.obj"},{type:"door-2",name:"Glass Door",width:1,height:1,modelHeight:2.2,color:"#5D4037",category:"doors",modelPath:"/assets/furniture/OBJ/Door2.obj"},{type:"door-3",name:"Panel Door",width:1,height:1,modelHeight:2.2,color:"#6D4C41",category:"doors",modelPath:"/assets/furniture/OBJ/Door3.obj"},{type:"toilet",name:"Toilet",width:2,height:2,modelHeight:.6,color:"#F5F5F5",category:"bathroom",modelPath:""},{type:"sink",name:"Sink",width:2,height:1,modelHeight:.85,color:"#E0E0E0",category:"bathroom",modelPath:""},{type:"shower",name:"Shower",width:3,height:3,modelHeight:2,color:"#ADD8E6",category:"bathroom",modelPath:""},{type:"stove",name:"Stove",width:2,height:2,modelHeight:.9,color:"#2F2F2F",category:"kitchen",modelPath:""},{type:"fridge",name:"Fridge",width:2,height:3,modelHeight:1.8,color:"#C0C0C0",category:"kitchen",modelPath:""},{type:"counter",name:"Counter",width:4,height:2,modelHeight:.9,color:"#8B8682",category:"kitchen",modelPath:""}],tp=[{id:"bedroom",name:"Bedroom",icon:"bed"},{id:"living",name:"Living",icon:"sofa"},{id:"storage",name:"Storage",icon:"archive"},{id:"doors",name:"Doors",icon:"door-open"},{id:"bathroom",name:"Bathroom",icon:"bath"},{id:"kitchen",name:"Kitchen",icon:"utensils"}],a0=a=>dd.find(c=>c.type===a),np={bedroom:s.jsx(Em,{size:18}),living:s.jsx(cd,{size:18}),storage:s.jsx(jm,{size:18}),doors:s.jsx(ld,{size:18}),bathroom:s.jsx(Nm,{size:18}),kitchen:s.jsx(Mm,{size:18})};function rp({isOpen:a,onClose:c}){const[i,d]=T.useState("bedroom"),{setSelectedFurniture:f}=Wo(),{addFurniture:m,gridWidth:w,gridHeight:_}=xt();if(!a)return null;const M=dd.filter(N=>N.category===i),S=N=>{const k={id:`furniture_${Date.now()}`,type:N.type,x:Math.floor(w/2-N.width/2),y:Math.floor(_/2-N.height/2),width:N.width,height:N.height,rotation:0};m(k),f(N.type)};return s.jsxs("div",{className:"absolute right-20 top-1/2 -translate-y-1/2 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-fade-in",children:[s.jsxs("div",{className:"flex items-center justify-between px-4 py-3 bg-primary text-white",children:[s.jsx("h3",{className:"font-semibold",children:"Furniture & Items"}),s.jsx("button",{onClick:c,className:"p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer",children:s.jsx(Uo,{size:18})})]}),s.jsx("div",{className:"flex flex-wrap gap-1 p-2 bg-gray-50 border-b border-gray-100",children:tp.map(N=>s.jsxs("button",{onClick:()=>d(N.id),className:`
              flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
              transition-all cursor-pointer
              ${i===N.id?"bg-primary text-white":"bg-white text-gray-600 hover:bg-gray-100"}
            `,children:[np[N.id],N.name]},N.id))}),s.jsxs("div",{className:"p-3 max-h-80 overflow-y-auto custom-scrollbar",children:[s.jsx("div",{className:"grid grid-cols-2 gap-2",children:M.map(N=>s.jsxs("button",{onClick:()=>S(N),className:`group p-3 rounded-xl border-2 border-gray-100 hover:border-primary
                bg-white hover:bg-primary/5 transition-all cursor-pointer text-left`,children:[s.jsx("div",{className:`w-full aspect-square rounded-lg mb-2 flex items-center justify-center
                  group-hover:scale-105 transition-transform`,style:{backgroundColor:N.color+"20"},children:s.jsx("div",{className:"w-3/4 h-3/4 rounded",style:{backgroundColor:N.color}})}),s.jsx("div",{className:"text-sm font-medium text-gray-800 truncate",children:N.name}),s.jsxs("div",{className:"text-xs text-gray-400",children:[N.width," x ",N.height," ft"]})]},N.type))}),M.length===0&&s.jsx("div",{className:"text-center py-8 text-gray-400",children:"No items in this category"})]}),s.jsx("div",{className:"px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500",children:"Click an item to add it to your design"})]})}const Bc=["Lavender","Teal","Sand","Sage","Coral","Sky","Cream","Stone"];function op({isOpen:a,onClose:c}){const{roomColorIndex:i,setRoomColorIndex:d}=Wo();return a?s.jsxs("div",{className:"absolute right-20 top-1/2 -translate-y-1/2 w-56 bg-white rounded-2xl shadow-2xl overflow-hidden z-20 animate-fade-in",children:[s.jsxs("div",{className:"flex items-center justify-between px-4 py-3 bg-primary text-white",children:[s.jsx("h3",{className:"font-semibold",children:"Room Colors"}),s.jsx("button",{onClick:c,className:"p-1 hover:bg-white/20 rounded-lg transition-colors cursor-pointer",children:s.jsx(Uo,{size:18})})]}),s.jsxs("div",{className:"p-4",children:[s.jsx("div",{className:"grid grid-cols-4 gap-2",children:we.rooms.map((f,m)=>s.jsx("button",{onClick:()=>d(m),className:`
                relative w-12 h-12 rounded-xl transition-all cursor-pointer
                hover:scale-110 hover:shadow-lg
                ${i===m?"ring-2 ring-primary ring-offset-2":""}
              `,style:{backgroundColor:f},title:Bc[m],children:i===m&&s.jsx("div",{className:"absolute inset-0 flex items-center justify-center",children:s.jsx(od,{size:20,className:"text-gray-700"})})},m))}),s.jsxs("div",{className:"mt-4 p-3 bg-gray-50 rounded-xl flex items-center gap-3",children:[s.jsx("div",{className:"w-10 h-10 rounded-lg shadow-inner",style:{backgroundColor:we.rooms[i]}}),s.jsxs("div",{children:[s.jsx("div",{className:"text-sm font-medium text-gray-800",children:Bc[i]}),s.jsx("div",{className:"text-xs text-gray-400",children:we.rooms[i]})]})]})]}),s.jsx("div",{className:"px-4 py-2 bg-gray-50 border-t border-gray-100 text-xs text-gray-500",children:"Select a color, then click inside walls to fill"})]}):null}function lp({icon:a,label:c,isActive:i,isHighlighted:d,onClick:f,showIndicator:m}){return s.jsxs("button",{onClick:f,className:`
        relative group w-14 h-14 flex flex-col items-center justify-center
        transition-all duration-300 ease-out cursor-pointer
        ${i?"bg-accent/10 text-accent ring-1 ring-accent/20 z-10":"bg-transparent text-primary/60 hover:bg-primary/5 hover:text-primary"}
        ${d&&!i?"animate-pulse ring-2 ring-accent/50 z-20":""}
      `,"aria-label":c,"aria-pressed":i,children:[s.jsx("div",{className:`transition-transform duration-300 ${i?"-translate-y-1":"group-hover:-translate-y-0.5"}`,children:a}),s.jsx("span",{className:`
        text-[10px] mt-0.5 font-display tracking-wider scale-90 transition-all duration-300
        ${i?"font-bold opacity-100":"font-medium opacity-60 group-hover:opacity-90"}
      `,children:c}),i&&s.jsx("div",{className:"absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-accent animate-in fade-in zoom-in duration-300"}),m]})}function sp(){const{currentTool:a,setTool:c,roomColorIndex:i}=Wo(),{undo:d,redo:f,canUndo:m,canRedo:w}=ta(),{pauseGame:_,onboardingStep:M}=cr(),N=(L=>{switch(L){case"draw-walls":return"wall";case"select-fill":return"fill";default:return null}})(M),[k,P]=T.useState(!1),[F,D]=T.useState(!1),x=L=>{L==="furniture"?(P(!k),D(!1)):L==="fill"?(D(!F),P(!1)):(P(!1),D(!1)),c(L)},K=[{tool:"select",icon:s.jsx(id,{size:20,className:"stroke-[1.5]"}),label:"Select"},{tool:"wall",icon:s.jsx(oa,{size:20,className:"stroke-[1.5]"}),label:"Wall"},{tool:"erase",icon:s.jsx(sd,{size:20,className:"stroke-[1.5]"}),label:"Erase"},{tool:"fill",icon:s.jsx(ls,{size:20,className:"stroke-[1.5]"}),label:"Fill",indicator:s.jsx("div",{className:"absolute bottom-2 right-2 w-2.5 h-2.5 rounded-full border border-white/40 shadow-sm ring-1 ring-black/5",style:{backgroundColor:we.rooms[i]}})},{tool:"door",icon:s.jsx(ld,{size:20,className:"stroke-[1.5]"}),label:"Door"},{tool:"window",icon:s.jsx(Rm,{size:20,className:"stroke-[1.5]"}),label:"Wind"},{tool:"furniture",icon:s.jsx(rd,{size:20,className:"stroke-[1.5]"}),label:"Item",indicator:k?s.jsx("div",{className:"absolute right-2 top-2 w-1.5 h-1.5 bg-accent rounded-full animate-pulse"}):null},{tool:"label",icon:s.jsx(Vm,{size:20,className:"stroke-[1.5]"}),label:"Text"}];return s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10 select-none",children:[s.jsx("div",{className:"bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-primary/5 flex flex-col divide-y divide-primary/5",children:K.map(({tool:L,icon:ze,label:Me,indicator:oe})=>s.jsx(lp,{tool:L,icon:ze,label:Me,isActive:a===L,isHighlighted:N===L,onClick:()=>x(L),showIndicator:oe},L))}),s.jsxs("div",{className:"bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-primary/5 flex flex-col divide-y divide-primary/5",children:[s.jsx("button",{onClick:d,disabled:!m(),className:`
              w-14 h-12 flex items-center justify-center transition-colors
              ${m()?"text-primary/70 hover:bg-primary/5 hover:text-primary":"text-primary/20 cursor-not-allowed"}
            `,"aria-label":"Undo",children:s.jsx(Km,{size:18,className:"stroke-[1.5]"})}),s.jsx("button",{onClick:f,disabled:!w(),className:`
              w-14 h-12 flex items-center justify-center transition-colors
              ${w()?"text-primary/70 hover:bg-primary/5 hover:text-primary":"text-primary/20 cursor-not-allowed"}
            `,"aria-label":"Redo",children:s.jsx(Wm,{size:18,className:"stroke-[1.5]"})}),s.jsx("button",{className:"w-14 h-12 text-primary/70 hover:bg-primary/5 hover:text-primary transition-colors flex items-center justify-center","aria-label":"Save design",children:s.jsx(ud,{size:18,className:"stroke-[1.5]"})}),s.jsx("button",{onClick:_,className:"w-14 h-12 text-primary/70 hover:bg-primary/5 hover:text-primary transition-colors flex items-center justify-center","aria-label":"Pause",children:s.jsx(Fm,{size:18,className:"stroke-[1.5]"})})]})]}),s.jsx(rp,{isOpen:k,onClose:()=>P(!1)}),s.jsx(op,{isOpen:F,onClose:()=>D(!1)})]})}function ip(){return s.jsx("div",{className:"absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2 shadow-2xl z-10 select-none",children:s.jsxs("div",{className:"flex items-center gap-4 text-xs text-white/60 font-mono",children:[s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx(Am,{size:12,className:"text-blue-400"}),s.jsx("span",{children:"Click to paint"})]}),s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx(ra,{size:12,className:"text-blue-400"}),s.jsx("span",{children:"Drag to view"})]}),s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx(la,{size:12,className:"text-blue-400"}),s.jsx("span",{children:"Scroll"})]}),s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx(ad,{size:12,className:"text-blue-400"}),s.jsx("span",{children:"2x Click rotate"})]})]})})}function ap(){const{houseType:a,cells:c,rooms:i}=xt(),d=Zi(a),f=Array.from(c.values()).filter(w=>w.type==="wall").length,m=i.reduce((w,_)=>w+_.area,0);return s.jsxs("div",{className:"absolute top-6 left-6 right-24 flex items-center justify-between z-10 select-none pointer-events-none",children:[s.jsxs("div",{className:"pointer-events-auto bg-surface/95 backdrop-blur-md border border-white/50 rounded-[2rem] px-8 py-3 shadow-xl ring-1 ring-primary/5 flex items-center gap-8 text-primary animate-fade-in",children:[s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx("div",{className:"w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary",children:s.jsx(is,{size:16,className:"stroke-[2]"})}),s.jsx("span",{className:"font-display font-bold tracking-tight text-lg text-primary",children:d.name})]}),s.jsx("div",{className:"h-8 w-px bg-primary/10"}),s.jsxs("div",{className:"flex items-center gap-6",children:[s.jsxs("div",{className:"flex flex-col",children:[s.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5",children:"Dimensions"}),s.jsxs("span",{className:"font-sans text-sm font-medium text-primary",children:[s.jsxs("span",{className:"text-accent font-bold",children:[d.gridWidth,"'"]})," ","×"," ",s.jsxs("span",{className:"text-accent font-bold",children:[d.gridHeight,"'"]})]})]}),s.jsx("div",{className:"w-px h-6 bg-primary/5"}),s.jsxs("div",{className:"flex flex-col",children:[s.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5",children:"Walls"}),s.jsx("span",{className:"font-sans text-sm font-bold text-primary",children:f})]}),s.jsx("div",{className:"w-px h-6 bg-primary/5"}),s.jsxs("div",{className:"flex flex-col",children:[s.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase mb-0.5",children:"Total Area"}),s.jsxs("span",{className:"font-sans text-sm font-medium text-primary",children:[s.jsx("span",{className:"text-accent font-bold",children:m})," ",s.jsx("span",{className:"text-[10px] text-text-muted",children:"FT²"})]})]})]})]}),s.jsxs("div",{className:"pointer-events-auto bg-surface/90 backdrop-blur-sm border border-white/50 rounded-full px-4 py-2 shadow-sm flex items-center gap-2",children:[s.jsxs("div",{className:"relative flex items-center justify-center w-2 h-2",children:[s.jsx("div",{className:"absolute w-full h-full bg-emerald-500 rounded-full animate-ping opacity-75"}),s.jsx("div",{className:"relative w-1.5 h-1.5 bg-emerald-500 rounded-full"})]}),s.jsx("span",{className:"text-[10px] font-bold text-primary/40 uppercase tracking-widest font-display",children:"Auto-saved"})]})]})}function up(){const{gameState:a,resumeGame:c,returnToMenu:i,setShowTutorial:d}=cr();return a!=="paused"?null:s.jsx("div",{className:"fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50",children:s.jsxs("div",{className:"bg-white rounded-2xl p-8 shadow-2xl max-w-sm w-full mx-4 animate-fade-in",children:[s.jsx("h2",{className:"text-2xl font-bold text-text-primary text-center mb-6",children:"Paused"}),s.jsxs("div",{className:"flex flex-col gap-3",children:[s.jsxs("button",{onClick:c,className:`flex items-center justify-center gap-3 w-full py-4 bg-primary text-white
              rounded-xl font-semibold hover:bg-primary/90 transition-colors cursor-pointer`,children:[s.jsx(Hm,{size:24}),"Resume"]}),s.jsxs("button",{className:`flex items-center justify-center gap-3 w-full py-4 bg-success text-white
              rounded-xl font-semibold hover:bg-success/90 transition-colors cursor-pointer`,children:[s.jsx(ud,{size:24}),"Save Design"]}),s.jsxs("button",{onClick:()=>{d(!0),c()},className:`flex items-center justify-center gap-3 w-full py-4 bg-white text-text-primary
              border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors cursor-pointer`,children:[s.jsx(na,{size:24}),"Tutorial"]}),s.jsxs("button",{onClick:i,className:`flex items-center justify-center gap-3 w-full py-4 bg-white text-danger
              border-2 border-danger rounded-xl font-semibold hover:bg-danger/10 transition-colors cursor-pointer`,children:[s.jsx(is,{size:24}),"Exit to Menu"]})]})]})})}const Yo={1:500,2:750,3:1e3,4:1500,5:2e3},Ac=1,fd=Qr(a=>({budgetCap:Yo[Ac],currentLevel:Ac,budgetEnabled:!0,setBudgetCap:c=>a({budgetCap:c}),setLevel:c=>a({currentLevel:c,budgetCap:Yo[c]??null}),toggleBudgetEnabled:()=>a(c=>({budgetEnabled:!c.budgetEnabled,budgetCap:c.budgetEnabled?null:Yo[c.currentLevel]})),setBudgetEnabled:c=>a(i=>({budgetEnabled:c,budgetCap:c?Yo[i.currentLevel]:null}))})),md=2,pd=5,cp={"bed-single":150,"bed-double":300,nightstand:50,sofa:400,"sofa-2":500,"sofa-3":600,"sofa-chair":250,chair:75,"office-chair":150,stool:40,table:200,"table-2":350,desk:250,bookcase:120,"bookcase-books":150,closet:400,"closet-short":250,"door-1":100,"door-2":150,"door-3":200,toilet:200,sink:150,shower:500,stove:600,fridge:800,counter:300};function hd(){const a=xt(d=>d.rooms),c=xt(d=>d.furniture),i=fd(d=>d.budgetCap);return T.useMemo(()=>{const d=a.reduce((k,P)=>k+P.area,0),f=a.reduce((k,P)=>k+P.perimeter,0),m=c.reduce((k,P)=>k+cp[P.type],0),w=d*md,_=f*pd,M=w+_+m,S=i!==null&&M>i,N=i!==null?i-M:null;return{flooringCost:w,wallCost:_,furnitureCost:m,totalCost:M,budgetCap:i,isOverBudget:S,remainingBudget:N}},[a,c,i])}const _d="THDS_",yd="local",gd=a=>`${_d}design_${yd}_${a}`,xd=()=>`${_d}designs_${yd}`;function dp(a,c,i,d,f,m,w,_){const M=Date.now(),S={id:a,name:c,houseType:i,cells:Object.fromEntries(d),rooms:f,furniture:m,doors:w,windows:_,questions:[],createdAt:M,updatedAt:M},N=fp(a);N&&(S.createdAt=N.createdAt,S.questions=N.questions),localStorage.setItem(gd(a),JSON.stringify(S));const k=mp();return k.includes(a)||(k.push(a),localStorage.setItem(xd(),JSON.stringify(k))),S}function fp(a){const c=localStorage.getItem(gd(a));if(!c)return null;try{return JSON.parse(c)}catch{return null}}function mp(){const a=localStorage.getItem(xd());if(!a)return[];try{return JSON.parse(a)}catch{return[]}}function pp(a){const c={...a,exportedAt:new Date().toISOString(),version:"1.0"};return JSON.stringify(c,null,2)}function hp(a){const c=pp(a),i=new Blob([c],{type:"application/json"}),d=URL.createObjectURL(i),f=document.createElement("a");f.href=d,f.download=`${a.name.replace(/\s+/g,"_")}_${a.id}.json`,document.body.appendChild(f),f.click(),document.body.removeChild(f),URL.revokeObjectURL(d)}function _p({onOpenQuestionCreator:a,onOpenMathChallenge:c}){const{rooms:i,houseType:d,cells:f,furniture:m,doors:w,windows:_}=xt(),{isOverBudget:M,budgetCap:S}=hd(),N=i.length>0,k=N&&!M,P=()=>{const F=`design_${Date.now()}`,D=dp(F,"My Tiny House",d,f,i,m,w,_);hp(D)};return s.jsxs("div",{className:"absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 select-none",children:[s.jsxs("div",{className:"relative group",children:[s.jsxs("button",{onClick:c,disabled:!k,className:`
            relative flex items-center gap-2 px-6 py-2.5 rounded-xl border-2 text-sm font-display font-bold uppercase tracking-wider
            transition-all duration-200 overflow-hidden shadow-lg
            ${k?"bg-accent text-white border-accent/80 hover:bg-accent/90 hover:border-accent hover:shadow-xl hover:scale-[1.02]":M?"bg-red-500/10 text-red-500/70 border-red-500/30 cursor-not-allowed":"bg-primary/10 text-primary/30 border-primary/10 cursor-not-allowed"}
          `,children:[M&&N?s.jsx(Pm,{size:16,className:"animate-pulse"}):s.jsx(Om,{size:16}),"Challenge"]}),M&&N&&S&&s.jsxs("div",{className:"absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-red-500 text-white text-xs font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none",children:[s.jsx("div",{className:"absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-red-500 rotate-45"}),"Over budget! Stay under $",S.toLocaleString()]})]}),s.jsxs("div",{className:"flex bg-surface/95 backdrop-blur-md border border-white/50 rounded-xl overflow-hidden divide-x divide-primary/10 shadow-lg",children:[s.jsx("button",{onClick:a,disabled:!N,title:"Create Question",className:`
              p-2.5 transition-colors
              ${N?"text-primary/70 hover:text-primary hover:bg-primary/5":"text-primary/20 cursor-not-allowed"}
            `,children:s.jsx(Gi,{size:18})}),s.jsxs("button",{className:"flex items-center gap-2 px-4 py-2.5 text-xs font-display font-semibold uppercase tracking-wide text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors",children:[s.jsx(qm,{size:16}),s.jsx("span",{className:"hidden sm:inline",children:"Partner"})]}),s.jsx("button",{onClick:P,className:"p-2.5 text-primary/70 hover:text-primary hover:bg-primary/5 transition-colors",title:"Export Design",children:s.jsx($m,{size:18})})]})]})}function yp({isOpen:a,onClose:c}){const{rooms:i}=xt(),[d,f]=T.useState(null),[m,w]=T.useState("area"),[_,M]=T.useState(!1);if(!a)return null;const S=()=>{if(!d)return;const N={id:`q_${Date.now()}`,type:m,roomId:d.id,prompt:m==="area"?`What is the area of this ${d.label||"room"}?`:`What is the perimeter of this ${d.label||"room"}?`,answer:m==="area"?d.area:d.perimeter,unit:m==="area"?"ft²":"ft",createdAt:Date.now()};console.log("Question created:",N),M(!0)};return s.jsx("div",{className:"fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full animate-fade-in",children:[s.jsxs("div",{className:"flex items-center justify-between px-6 py-4 border-b border-gray-100",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(Gi,{className:"text-primary",size:24}),s.jsx("h2",{className:"text-xl font-bold text-text-primary",children:"Create Question"})]}),s.jsx("button",{onClick:c,className:"p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer",children:s.jsx(Uo,{size:20,className:"text-gray-500"})})]}),s.jsxs("div",{className:"p-6 space-y-6",children:[s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Select a Room"}),i.length===0?s.jsxs("div",{className:"p-4 bg-warning/10 rounded-lg text-warning text-sm flex items-center gap-2",children:[s.jsx(na,{size:16}),"Use the Fill tool to create rooms first"]}):s.jsx("div",{className:"grid grid-cols-2 gap-2",children:i.map(N=>s.jsxs("button",{onClick:()=>f(N),className:`
                      p-3 rounded-lg border-2 text-left transition-all cursor-pointer
                      ${(d==null?void 0:d.id)===N.id?"border-primary bg-primary/5":"border-gray-200 hover:border-gray-300"}
                    `,children:[s.jsx("div",{className:"w-6 h-6 rounded mb-1",style:{backgroundColor:N.color}}),s.jsx("div",{className:"text-sm font-medium text-gray-800",children:N.label||`Room ${i.indexOf(N)+1}`}),s.jsxs("div",{className:"text-xs text-gray-500",children:[N.area," ft² • ",N.perimeter," ft perimeter"]})]},N.id))})]}),s.jsxs("div",{children:[s.jsx("label",{className:"block text-sm font-medium text-gray-700 mb-2",children:"Question Type"}),s.jsxs("div",{className:"flex gap-3",children:[s.jsxs("button",{onClick:()=>w("area"),className:`
                  flex-1 p-4 rounded-xl border-2 transition-all cursor-pointer
                  ${m==="area"?"border-primary bg-primary/5":"border-gray-200 hover:border-gray-300"}
                `,children:[s.jsx(Gi,{size:24,className:m==="area"?"text-primary":"text-gray-400"}),s.jsx("div",{className:"mt-2 font-medium text-gray-800",children:"Area"}),s.jsx("div",{className:"text-xs text-gray-500",children:"Square feet (ft²)"})]}),s.jsxs("button",{onClick:()=>w("perimeter"),className:`
                  flex-1 p-4 rounded-xl border-2 transition-all cursor-pointer
                  ${m==="perimeter"?"border-primary bg-primary/5":"border-gray-200 hover:border-gray-300"}
                `,children:[s.jsx(Um,{size:24,className:m==="perimeter"?"text-primary":"text-gray-400"}),s.jsx("div",{className:"mt-2 font-medium text-gray-800",children:"Perimeter"}),s.jsx("div",{className:"text-xs text-gray-500",children:"Linear feet (ft)"})]})]})]}),d&&s.jsxs("div",{className:"p-4 bg-gray-50 rounded-xl",children:[s.jsx("div",{className:"text-sm font-medium text-gray-700 mb-2",children:"Question Preview"}),s.jsx("div",{className:"text-gray-800",children:m==="area"?`What is the area of this ${d.label||"room"}?`:`What is the perimeter of this ${d.label||"room"}?`}),_&&s.jsxs("div",{className:"mt-2 p-2 bg-success/10 rounded-lg text-success font-medium",children:["Answer: ",m==="area"?d.area:d.perimeter," ",m==="area"?"ft²":"ft"]})]})]}),s.jsxs("div",{className:"px-6 py-4 border-t border-gray-100 flex gap-3",children:[s.jsx("button",{onClick:c,className:`flex-1 py-3 rounded-xl border-2 border-gray-200 font-medium text-gray-700
              hover:bg-gray-50 transition-colors cursor-pointer`,children:"Cancel"}),s.jsxs("button",{onClick:S,disabled:!d,className:`
              flex-1 py-3 rounded-xl font-medium flex items-center justify-center gap-2
              transition-colors cursor-pointer
              ${d?"bg-primary text-white hover:bg-primary/90":"bg-gray-200 text-gray-400 cursor-not-allowed"}
            `,children:[s.jsx(od,{size:20}),"Create Question"]})]})]})})}const gp=(a,c)=>{const i=a.label||`Room ${c+1}`;return{id:`area_${a.id}_${Date.now()}`,type:"area",roomId:a.id,roomLabel:i,roomColor:a.color,prompt:`Calculate the area of the ${i.toLowerCase()}. The room contains ${a.cells.length} square feet cells.`,hint:"Area is calculated by counting the total number of square feet. Each cell is 1 ft × 1 ft = 1 ft².",correctAnswer:a.area,unit:"ft²",userAnswer:null,isCorrect:null,showHint:!1}},xp=(a,c)=>{const i=a.label||`Room ${c+1}`;return{id:`perimeter_${a.id}_${Date.now()}`,type:"perimeter",roomId:a.id,roomLabel:i,roomColor:a.color,prompt:`Calculate the perimeter of the ${i.toLowerCase()}. Count the outer edges of the room.`,hint:"Perimeter is the total length around the outside of the room. Count each exposed edge (1 ft each) on the boundary of the room.",correctAnswer:a.perimeter,unit:"ft",userAnswer:null,isCorrect:null,showHint:!1}},vp=Qr((a,c)=>({currentChallenge:null,challengeHistory:[],startChallenge:i=>{if(i.length===0)return;const d=i.length>1?Math.floor(Math.random()*i.length):0,f=i[d],m=[gp(f,d),xp(f,d)],w={id:`challenge_${Date.now()}`,questions:m,currentQuestionIndex:0,isComplete:!1,score:0,totalQuestions:m.length,startedAt:Date.now(),completedAt:null};a({currentChallenge:w})},submitAnswer:(i,d)=>{const{currentChallenge:f}=c();if(!f)return;const m=f.questions[i];if(!m)return;const w=d===m.correctAnswer,_=[...f.questions];_[i]={...m,userAnswer:d,isCorrect:w};const M=_.filter(S=>S.isCorrect===!0).length;a({currentChallenge:{...f,questions:_,score:M}})},toggleHint:i=>{const{currentChallenge:d}=c();if(!d)return;const f=[...d.questions],m=f[i];m&&(f[i]={...m,showHint:!m.showHint},a({currentChallenge:{...d,questions:f}}))},nextQuestion:()=>{const{currentChallenge:i}=c();if(!i)return;const d=Math.min(i.currentQuestionIndex+1,i.questions.length-1);a({currentChallenge:{...i,currentQuestionIndex:d}})},previousQuestion:()=>{const{currentChallenge:i}=c();if(!i)return;const d=Math.max(i.currentQuestionIndex-1,0);a({currentChallenge:{...i,currentQuestionIndex:d}})},completeChallenge:()=>{const{currentChallenge:i,challengeHistory:d}=c();if(!i)return;const f={...i,isComplete:!0,completedAt:Date.now()};a({currentChallenge:f,challengeHistory:[...d,f]})},resetChallenge:()=>{a({currentChallenge:null})}}));function wp({isOpen:a,onClose:c}){const{rooms:i}=xt(),{currentChallenge:d,startChallenge:f}=vp(),m=T.useRef(!1);return T.useEffect(()=>{a||(m.current=!1)},[a]),T.useEffect(()=>{a&&!d&&i.length>0&&!m.current&&(f(i),m.current=!0)},[a,d,i,f]),T.useEffect(()=>{if(a&&i.length>0&&!d){const w=setTimeout(()=>c(),100);return()=>clearTimeout(w)}},[a,d,i.length,c]),a&&i.length===0?s.jsx("div",{className:"fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fade-in",children:[s.jsx("div",{className:"w-16 h-16 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4",children:s.jsx(na,{size:32,className:"text-amber-600"})}),s.jsx("h2",{className:"text-xl font-bold text-gray-800 mb-2",children:"No Rooms Yet"}),s.jsx("p",{className:"text-gray-600 mb-6",children:"Use the Fill tool to create rooms in your tiny house design before starting a math challenge."}),s.jsx("button",{onClick:c,className:`w-full py-3 rounded-xl bg-primary text-white font-medium
              hover:bg-primary/90 transition-colors cursor-pointer`,children:"Back to Design"})]})}):null}const Ui=[{title:"Welcome to Tiny House Design!",description:"Design your own tiny house floor plan and learn about area and perimeter along the way.",icon:null,image:null},{title:"Draw Walls",description:"Select the Wall tool and click or drag on the grid to draw walls. Walls are the foundation of your rooms.",icon:s.jsx(oa,{size:48,className:"text-primary"})},{title:"Erase Mistakes",description:"Made a mistake? Use the Eraser tool to remove walls or other elements from your design.",icon:s.jsx(sd,{size:48,className:"text-primary"})},{title:"Fill Rooms",description:"Use the Fill tool to color enclosed areas. Each room will automatically calculate its area and perimeter!",icon:s.jsx(ls,{size:48,className:"text-primary"})},{title:"Add Furniture",description:"Select the Items tool to open the furniture library. Click on furniture to add it to your design.",icon:s.jsx(rd,{size:48,className:"text-primary"})},{title:"Navigate Your Design",description:"Use two fingers to rotate the view, pinch to zoom, and scroll to move around your design.",icon:s.jsxs("div",{className:"flex gap-4",children:[s.jsx(ra,{size:32,className:"text-primary"}),s.jsx(la,{size:32,className:"text-primary"})]})},{title:"You're Ready!",description:"Start designing your tiny house. When you create rooms, you can generate math questions about area and perimeter.",icon:null}];function kp(){const{showTutorial:a,setShowTutorial:c,startOnboarding:i,hasCompletedOnboarding:d}=cr(),{rooms:f}=xt(),[m,w]=T.useState(0);if(!a||f.length>0||d)return null;const _=Ui[m],M=m===0,S=m===Ui.length-1,N=()=>{S?(c(!1),w(0),i()):w(m+1)},k=()=>{M||w(m-1)},P=()=>{c(!1),w(0),i()};return s.jsx("div",{className:"fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4",children:s.jsxs("div",{className:"bg-white rounded-2xl shadow-2xl max-w-lg w-full animate-fade-in overflow-hidden",children:[s.jsx("button",{onClick:P,className:"absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer",children:s.jsx(Uo,{size:20,className:"text-gray-400"})}),s.jsxs("div",{className:"p-8 text-center",children:[_.icon&&s.jsx("div",{className:"mb-6 flex justify-center",children:s.jsx("div",{className:"w-24 h-24 bg-primary/10 rounded-2xl flex items-center justify-center",children:_.icon})}),s.jsx("div",{className:"flex justify-center gap-1.5 mb-6",children:Ui.map((F,D)=>s.jsx("div",{className:`w-2 h-2 rounded-full transition-colors ${D===m?"bg-primary":"bg-gray-200"}`},D))}),s.jsx("h2",{className:"text-2xl font-bold text-text-primary mb-3",children:_.title}),s.jsx("p",{className:"text-gray-600 leading-relaxed",children:_.description})]}),s.jsxs("div",{className:"px-8 py-4 bg-gray-50 flex items-center justify-between",children:[s.jsx("button",{onClick:P,className:"text-gray-500 hover:text-gray-700 font-medium cursor-pointer",children:"Skip Tutorial"}),s.jsxs("div",{className:"flex gap-3",children:[!M&&s.jsxs("button",{onClick:k,className:`px-4 py-2 rounded-lg border-2 border-gray-200 font-medium text-gray-700
                  hover:bg-gray-100 transition-colors flex items-center gap-1 cursor-pointer`,children:[s.jsx(Tm,{size:18}),"Back"]}),s.jsxs("button",{onClick:N,className:`px-6 py-2 rounded-lg bg-primary text-white font-medium
                hover:bg-primary/90 transition-colors flex items-center gap-1 cursor-pointer`,children:[S?"Get Started":"Next",!S&&s.jsx(zm,{size:18})]})]})]})]})})}const bp={"draw-walls":{title:"Draw Walls",description:"Click and drag on the grid to create your enclosure. Form a complete shape with at least 4 walls.",icon:s.jsx(oa,{size:32,strokeWidth:1.5}),hint:"Start with a simple rectangle"},"select-fill":{title:"Select Fill Tool",description:"Select the paint bucket tool from the toolbar to begin defining your interior spaces.",icon:s.jsx(ls,{size:32,strokeWidth:1.5}),hint:"Locate the paint bucket icon"},"fill-room":{title:"Define Room",description:"Click inside your enclosed walls to establish a room. We'll automatically calculate area and perimeter.",icon:s.jsx(ls,{size:32,strokeWidth:1.5}),hint:"Click inside the walls"},complete:{title:"Room Created",description:"Excellent work. Your space is now defined. Continue building to expand your architectural vision.",icon:s.jsx(Qm,{size:32,strokeWidth:1.5}),hint:""}};function Sp(){const{onboardingStep:a,setOnboardingStep:c,completeOnboarding:i,showTutorial:d}=cr(),{cells:f,rooms:m}=xt(),{currentTool:w}=Wo(),[_,M]=T.useState(0),[S,N]=T.useState(!1);if(T.useEffect(()=>{let x=0;f.forEach(K=>{K.type==="wall"&&x++}),M(x)},[f]),T.useEffect(()=>{if(a==="draw-walls"&&_>=4){const x=setTimeout(()=>{c("select-fill")},500);return()=>clearTimeout(x)}},[a,_,c]),T.useEffect(()=>{a==="select-fill"&&w==="fill"&&c("fill-room")},[a,w,c]),T.useEffect(()=>{a==="fill-room"&&m.length>0&&(c("complete"),N(!0))},[a,m.length,c]),T.useEffect(()=>{if(a==="complete"){const x=setTimeout(()=>{i()},4e3);return()=>clearTimeout(x)}},[a,i]),!a||d)return null;const k=bp[a],P=a==="draw-walls"?1:a==="select-fill"?2:a==="fill-room"?3:4,F=()=>{i()},D=()=>{i()};return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-slide-up w-full max-w-lg px-4",children:s.jsxs("div",{className:"bg-surface/95 backdrop-blur-md rounded-[2rem] shadow-2xl p-8 relative border border-white/50 ring-1 ring-primary/5",children:[a!=="complete"&&s.jsx("button",{onClick:F,className:"absolute top-6 right-6 p-2 rounded-full hover:bg-primary/5 transition-colors cursor-pointer group",title:"Skip tutorial",children:s.jsx(Uo,{size:18,className:"text-primary/40 group-hover:text-primary transition-colors",strokeWidth:1.5})}),s.jsxs("div",{className:"flex items-start gap-6",children:[s.jsx("div",{className:`
              w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-500
              ${a==="complete"?"bg-accent/10 text-accent":"bg-primary/5 text-primary"}
            `,children:k.icon}),s.jsxs("div",{className:"flex-1 min-w-0 pt-1",children:[s.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[a!=="complete"&&s.jsxs("span",{className:"text-[10px] font-bold tracking-widest uppercase text-accent bg-accent/10 px-2 py-1 rounded-full",children:["Step ",P,"/3"]}),s.jsx("h3",{className:"font-display text-2xl font-bold text-primary",children:k.title})]}),s.jsx("p",{className:"font-sans text-text-muted leading-relaxed text-base",children:k.description}),k.hint&&s.jsxs("div",{className:"mt-4 flex items-center gap-2 text-primary/80 font-medium text-sm bg-white/50 px-3 py-1.5 rounded-lg inline-flex border border-primary/5",children:[s.jsx(Oc,{size:14}),k.hint]})]})]}),a!=="complete"&&s.jsx("div",{className:"mt-8 flex gap-2",children:["draw-walls","select-fill","fill-room"].map((x,K)=>{const L=P>K+1,ze=P===K+1;return s.jsx("div",{className:`
                      h-1 flex-1 rounded-full transition-all duration-500
                      ${L?"bg-accent":ze?"bg-primary":"bg-primary/10"}
                    `},x)})}),a==="complete"&&s.jsxs("button",{onClick:D,className:`mt-6 w-full py-4 bg-primary text-white rounded-xl font-medium tracking-wide
                hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 
                flex items-center justify-center gap-2 cursor-pointer group`,children:[s.jsx(Im,{size:20,className:"group-hover:scale-110 transition-transform"}),"Start Designing"]})]})}),a==="select-fill"&&s.jsx("div",{className:"absolute right-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none",children:s.jsx("div",{className:"animate-pulse-soft flex items-center gap-3",children:s.jsxs("div",{className:"bg-primary text-white px-4 py-2.5 rounded-xl shadow-xl text-sm font-bold tracking-wide flex items-center gap-2 font-display",children:[s.jsx("span",{className:"font-sans",children:"Select Tool"}),s.jsx(Oc,{size:16})]})})}),S&&s.jsx("div",{className:"fixed inset-0 pointer-events-none z-30",children:[...Array(25)].map((x,K)=>s.jsx("div",{className:"absolute animate-confetti",style:{left:`${Math.random()*100}%`,top:"-20px",animationDelay:`${Math.random()*.5}s`,animationDuration:`${1.5+Math.random()}s`},children:s.jsx("div",{className:"w-2.5 h-2.5 rounded-sm shadow-sm",style:{backgroundColor:["#2c4a3b","#d27d56","#e8dcc8","#b2d8d8","#ecc94b"][K%5],transform:`rotate(${Math.random()*360}deg)`}})},K))})]})}const Fc={1:"Starter",2:"Easy",3:"Medium",4:"Hard",5:"Expert"},vd=T.memo(function({value:c,prefix:i="$"}){const[d,f]=T.useState(c),m=T.useRef(c),w=T.useRef();return T.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){f(c);return}const M=m.current,S=c,N=300,k=performance.now(),P=F=>{const D=F-k,x=Math.min(D/N,1),K=1-Math.pow(1-x,3),L=M+(S-M)*K;f(Math.round(L)),x<1&&(w.current=requestAnimationFrame(P))};return w.current=requestAnimationFrame(P),m.current=c,()=>{w.current&&cancelAnimationFrame(w.current)}},[c]),s.jsxs("span",{className:"tabular-nums",children:[i,d.toLocaleString()]})});function Cp({size:a=14,color:c}){return s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",stroke:c,strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[s.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}),s.jsx("path",{d:"M3 9h18"}),s.jsx("path",{d:"M3 15h18"}),s.jsx("path",{d:"M9 3v18"}),s.jsx("path",{d:"M15 3v18"})]})}function Qi({icon:a,label:c,quantity:i,rate:d,cost:f,color:m}){const w=Math.min(f/1e3*100,100);return s.jsxs("div",{className:"group relative",children:[s.jsx("div",{className:"absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200",style:{backgroundColor:`${m}08`}}),s.jsxs("div",{className:"relative flex items-center gap-3 py-2 px-2 -mx-2 rounded-xl transition-colors duration-200 cursor-default",children:[s.jsx("div",{className:"w-8 h-8 rounded-[10px] flex items-center justify-center transition-transform duration-200 group-hover:scale-105",style:{backgroundColor:`${m}15`},children:s.jsx(a,{size:14,color:m})}),s.jsxs("div",{className:"flex-1 min-w-0",children:[s.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[s.jsx("span",{className:"text-xs font-semibold text-primary truncate",children:c}),s.jsx("span",{className:"text-[10px] text-text-muted font-medium tabular-nums",children:d?`${i} × $${d}`:`${i} items`})]}),s.jsx("div",{className:"mt-1.5 h-1 bg-primary/5 rounded-full overflow-hidden",children:s.jsx("div",{className:"h-full rounded-full transition-all duration-500 ease-out",style:{width:`${w}%`,backgroundColor:m,opacity:.6}})})]}),s.jsx("div",{className:"text-sm font-bold tabular-nums transition-colors duration-200",style:{color:m},children:s.jsx(vd,{value:f})})]})]})}function jp(){const{flooringCost:a,wallCost:c,furnitureCost:i,totalCost:d,budgetCap:f,isOverBudget:m}=hd(),w=xt(oe=>oe.rooms),_=xt(oe=>oe.furniture),{currentLevel:M,setLevel:S,budgetEnabled:N,toggleBudgetEnabled:k}=fd(),[P,F]=T.useState(!1),D=w.reduce((oe,We)=>oe+We.area,0),x=w.reduce((oe,We)=>oe+We.perimeter,0),K=_.length,L=f?d/f*100:0,ze=()=>f?m?"border-red-400/70 shadow-red-500/10":L>85?"border-amber-400/70 shadow-amber-500/10":"border-emerald-400/70 shadow-emerald-500/10":"border-white/50",Me=oe=>{S(oe),F(!1)};return s.jsx("div",{className:"absolute top-24 left-6 z-10 select-none pointer-events-none animate-fade-in",children:s.jsxs("div",{className:`
          pointer-events-auto
          bg-surface/95 backdrop-blur-md
          border-2 ${ze()}
          rounded-[1.5rem]
          px-5 py-4
          shadow-xl ring-1 ring-primary/5
          transition-all duration-300
          w-64
          ${m?"animate-pulse-subtle":""}
        `,children:[s.jsxs("div",{className:"flex items-center justify-between mb-3",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsxs("div",{className:"relative",children:[s.jsx("div",{className:"w-8 h-8 rounded-[10px] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center",children:s.jsx(Bm,{size:15,className:"text-primary stroke-[2.5]"})}),s.jsx("div",{className:`absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full border-2 border-surface transition-colors ${N?m?"bg-red-500":"bg-emerald-500":"bg-gray-400"}`})]}),s.jsxs("div",{children:[s.jsx("span",{className:"font-display font-bold tracking-tight text-base text-primary block leading-tight",children:"Budget"}),s.jsx("span",{className:"text-[10px] text-text-muted font-medium uppercase tracking-wide",children:"Materials"})]})]}),s.jsxs("div",{className:"relative",children:[s.jsxs("button",{onClick:()=>F(!P),className:`
                flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide
                transition-all duration-200 cursor-pointer
                ${N?"bg-primary/10 text-primary hover:bg-primary/20":"bg-gray-200 text-gray-500 hover:bg-gray-300"}
              `,children:[N?Fc[M]:"Off",s.jsx(Lm,{size:12,className:`transition-transform ${P?"rotate-180":""}`})]}),P&&s.jsxs("div",{className:"absolute top-full right-0 mt-1 bg-surface border border-white/50 rounded-xl shadow-xl overflow-hidden z-20 min-w-[120px]",children:[s.jsx("button",{onClick:()=>{k(),F(!1)},className:`
                    w-full px-3 py-2 text-left text-[10px] font-bold uppercase tracking-wide
                    transition-colors cursor-pointer border-b border-primary/10
                    ${N?"text-text-muted hover:bg-primary/5":"bg-primary/10 text-primary"}
                  `,children:N?"Turn Off":"Turn On"}),N&&Object.entries(Yo).map(([oe,We])=>s.jsxs("button",{onClick:()=>Me(Number(oe)),className:`
                      w-full px-3 py-2 text-left text-[10px] transition-colors cursor-pointer
                      flex items-center justify-between
                      ${M===Number(oe)?"bg-primary/10 text-primary font-bold":"text-text-muted hover:bg-primary/5"}
                    `,children:[s.jsx("span",{className:"uppercase tracking-wide",children:Fc[Number(oe)]}),s.jsxs("span",{className:"text-[9px] opacity-70",children:["$",We]})]},oe))]})]})]}),s.jsxs("div",{className:"space-y-1",children:[s.jsx(Qi,{icon:is,label:"Flooring",quantity:D,rate:md,cost:a,color:"#2D5A3D"}),s.jsx(Qi,{icon:Cp,label:"Walls",quantity:x,rate:pd,cost:c,color:"#8B5A2B"}),s.jsx(Qi,{icon:cd,label:"Furniture",quantity:K,cost:i,color:"#C67B4E"})]}),s.jsxs("div",{className:"relative my-4",children:[s.jsx("div",{className:"h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"}),s.jsx("div",{className:"absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary/10 border border-primary/20"})]}),s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("div",{className:"flex flex-col",children:[s.jsx("span",{className:"text-[10px] font-bold tracking-wider text-text-muted uppercase",children:"Total"}),f&&s.jsxs("span",{className:"text-[10px] text-text-muted",children:["of $",f.toLocaleString()," budget"]})]}),s.jsx("div",{className:`
            text-xl font-display font-bold tracking-tight
            transition-colors duration-300
            ${m?"text-red-500":"text-accent"}
          `,children:s.jsx(vd,{value:d})})]}),f&&s.jsxs("div",{className:"mt-3",children:[s.jsx("div",{className:"h-2 bg-primary/5 rounded-full overflow-hidden",children:s.jsx("div",{className:`
                  h-full rounded-full transition-all duration-500 ease-out
                  ${m?"bg-gradient-to-r from-red-400 to-red-500":L>85?"bg-gradient-to-r from-amber-400 to-amber-500":"bg-gradient-to-r from-emerald-400 to-emerald-500"}
                `,style:{width:`${Math.min(L,100)}%`}})}),s.jsxs("div",{className:"flex justify-between mt-1",children:[s.jsxs("span",{className:"text-[9px] text-text-muted",children:[L.toFixed(0),"% used"]}),m&&s.jsxs("span",{className:"text-[9px] text-red-500 font-semibold",children:["Over by $",(d-f).toLocaleString()]})]})]})]})})}var Np=ed(),Ep=`@keyframes styles-module__popupEnter___AuQDN {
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
}`,Mp={popup:"styles-module__popup___IhzrD",enter:"styles-module__enter___L7U7N",entered:"styles-module__entered___COX-w",exit:"styles-module__exit___5eGjE",shake:"styles-module__shake___jdbWe",header:"styles-module__header___wWsSi",element:"styles-module__element___fTV2z",headerToggle:"styles-module__headerToggle___WpW0b",chevron:"styles-module__chevron___ZZJlR",expanded:"styles-module__expanded___2Hxgv",stylesWrapper:"styles-module__stylesWrapper___pnHgy",stylesInner:"styles-module__stylesInner___YYZe2",stylesBlock:"styles-module__stylesBlock___VfQKn",styleLine:"styles-module__styleLine___1YQiD",styleProperty:"styles-module__styleProperty___84L1i",styleValue:"styles-module__styleValue___q51-h",timestamp:"styles-module__timestamp___Dtpsv",quote:"styles-module__quote___mcMmQ",textarea:"styles-module__textarea___jrSae",actions:"styles-module__actions___D6x3f",cancel:"styles-module__cancel___hRjnL",submit:"styles-module__submit___K-mIR",light:"styles-module__light___6AaSQ"};if(typeof document<"u"){let a=document.getElementById("feedback-tool-styles-annotation-popup-css-styles");a||(a=document.createElement("style"),a.id="feedback-tool-styles-annotation-popup-css-styles",a.textContent=Ep,document.head.appendChild(a))}var Be=Mp,Yc=T.forwardRef(function({element:c,timestamp:i,selectedText:d,placeholder:f="What should change?",initialValue:m="",submitLabel:w="Add",onSubmit:_,onCancel:M,style:S,accentColor:N="#3c82f7",isExiting:k=!1,lightMode:P=!1,computedStyles:F},D){const[x,K]=T.useState(m),[L,ze]=T.useState(!1),[Me,oe]=T.useState("initial"),[We,qe]=T.useState(!1),[Y,Xe]=T.useState(!1),at=T.useRef(null),vt=T.useRef(null);T.useEffect(()=>{k&&Me!=="exit"&&oe("exit")},[k,Me]),T.useEffect(()=>{requestAnimationFrame(()=>{oe("enter")});const de=setTimeout(()=>{oe("entered")},200),je=setTimeout(()=>{const A=at.current;A&&(A.focus(),A.selectionStart=A.selectionEnd=A.value.length,A.scrollTop=A.scrollHeight)},50);return()=>{clearTimeout(de),clearTimeout(je)}},[]);const Wt=T.useCallback(()=>{ze(!0),setTimeout(()=>{var de;ze(!1),(de=at.current)==null||de.focus()},250)},[]);T.useImperativeHandle(D,()=>({shake:Wt}),[Wt]);const ot=T.useCallback(()=>{oe("exit"),setTimeout(()=>{M()},150)},[M]),Ge=T.useCallback(()=>{x.trim()&&_(x.trim())},[x,_]),ut=T.useCallback(de=>{de.key==="Enter"&&!de.shiftKey&&(de.preventDefault(),Ge()),de.key==="Escape"&&ot()},[Ge,ot]),lt=[Be.popup,P?Be.light:"",Me==="enter"?Be.enter:"",Me==="entered"?Be.entered:"",Me==="exit"?Be.exit:"",L?Be.shake:""].filter(Boolean).join(" ");return s.jsxs("div",{ref:vt,className:lt,"data-annotation-popup":!0,style:S,onClick:de=>de.stopPropagation(),children:[s.jsxs("div",{className:Be.header,children:[F&&Object.keys(F).length>0?s.jsxs("button",{className:Be.headerToggle,onClick:()=>{const de=Y;Xe(!Y),de&&setTimeout(()=>{var je;return(je=at.current)==null?void 0:je.focus()},0)},type:"button",children:[s.jsx("svg",{className:`${Be.chevron} ${Y?Be.expanded:""}`,width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:s.jsx("path",{d:"M5.5 10.25L9 7.25L5.75 4",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),s.jsx("span",{className:Be.element,children:c})]}):s.jsx("span",{className:Be.element,children:c}),i&&s.jsx("span",{className:Be.timestamp,children:i})]}),F&&Object.keys(F).length>0&&s.jsx("div",{className:`${Be.stylesWrapper} ${Y?Be.expanded:""}`,children:s.jsx("div",{className:Be.stylesInner,children:s.jsx("div",{className:Be.stylesBlock,children:Object.entries(F).map(([de,je])=>s.jsxs("div",{className:Be.styleLine,children:[s.jsx("span",{className:Be.styleProperty,children:de.replace(/([A-Z])/g,"-$1").toLowerCase()}),": ",s.jsx("span",{className:Be.styleValue,children:je}),";"]},de))})})}),d&&s.jsxs("div",{className:Be.quote,children:["“",d.slice(0,80),d.length>80?"...":"","”"]}),s.jsx("textarea",{ref:at,className:Be.textarea,style:{borderColor:We?N:void 0},placeholder:f,value:x,onChange:de=>K(de.target.value),onFocus:()=>qe(!0),onBlur:()=>qe(!1),rows:2,onKeyDown:ut}),s.jsxs("div",{className:Be.actions,children:[s.jsx("button",{className:Be.cancel,onClick:ot,children:"Cancel"}),s.jsx("button",{className:Be.submit,style:{backgroundColor:N,opacity:x.trim()?1:.4},onClick:Ge,disabled:!x.trim(),children:w})]})]})}),Hc=({size:a=16})=>s.jsx("svg",{width:a,height:a,viewBox:"0 0 16 16",fill:"none",children:s.jsx("path",{d:"M4 4l8 8M12 4l-8 8",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})}),Lp=({size:a=16})=>s.jsx("svg",{width:a,height:a,viewBox:"0 0 16 16",fill:"none",children:s.jsx("path",{d:"M8 3v10M3 8h10",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})}),Tp=({size:a=24,style:c={}})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",style:c,children:[s.jsxs("g",{clipPath:"url(#clip0_list_sparkle)",children:[s.jsx("path",{d:"M11.5 12L5.5 12",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("path",{d:"M18.5 6.75L5.5 6.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("path",{d:"M9.25 17.25L5.5 17.25",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("path",{d:"M16 12.75L16.5179 13.9677C16.8078 14.6494 17.3506 15.1922 18.0323 15.4821L19.25 16L18.0323 16.5179C17.3506 16.8078 16.8078 17.3506 16.5179 18.0323L16 19.25L15.4821 18.0323C15.1922 17.3506 14.6494 16.8078 13.9677 16.5179L12.75 16L13.9677 15.4821C14.6494 15.1922 15.1922 14.6494 15.4821 13.9677L16 12.75Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round"})]}),s.jsx("defs",{children:s.jsx("clipPath",{id:"clip0_list_sparkle",children:s.jsx("rect",{width:"24",height:"24",fill:"white"})})})]}),Wc=({size:a=20})=>s.jsx("svg",{width:a,height:a,viewBox:"0 0 20 20",fill:"none",children:s.jsx("path",{d:"M10 3.33301C13.6816 3.33318 16.6658 6.31838 16.666 10C16.6658 13.6816 13.6816 16.6658 10 16.666C6.31836 16.6658 3.33318 13.6816 3.33301 10C3.33321 6.31838 6.31838 3.33319 10 3.33301ZM10 4.58301C7.00873 4.58319 4.58321 7.00874 4.58301 10C4.58318 12.9913 7.00872 15.4158 10 15.416C12.9913 15.4158 15.4158 12.9913 15.416 10C15.4158 7.00874 12.9912 4.58318 10 4.58301ZM10.0059 12.3955C10.3509 12.3955 10.6307 12.6755 10.6309 13.0205C10.6309 13.3657 10.351 13.6455 10.0059 13.6455H10C9.65482 13.6455 9.375 13.3657 9.375 13.0205C9.3752 12.6755 9.65494 12.3955 10 12.3955H10.0059ZM8.7168 6.6875C9.21305 6.39589 9.79695 6.28941 10.3643 6.38672C10.9314 6.48413 11.4458 6.77949 11.8164 7.21973C12.1868 7.65987 12.3903 8.21677 12.3896 8.79199L12.3818 8.96191C12.3064 9.79544 11.6881 10.3569 11.2354 10.667C11.0017 10.827 10.7702 10.9462 10.5898 11.0312C10.5068 11.2788 10.2755 11.4589 10 11.459C9.65518 11.4588 9.37535 11.1788 9.375 10.834V10.6045C9.375 10.3374 9.54513 10.0992 9.79785 10.0127C9.79944 10.0121 9.80223 10.011 9.80566 10.0098C9.81443 10.0066 9.82943 10.0017 9.84863 9.99414C9.88759 9.97889 9.94594 9.95512 10.0166 9.92285C10.1601 9.85732 10.3469 9.76066 10.5293 9.63574C10.9282 9.36253 11.1394 9.07213 11.1396 8.79199V8.79102C11.1401 8.51071 11.0408 8.23891 10.8604 8.02441C10.6798 7.80996 10.4286 7.66661 10.1523 7.61914C9.87611 7.57183 9.59223 7.62367 9.35059 7.76562C9.10896 7.90763 8.92515 8.1302 8.83203 8.39453C8.71753 8.71983 8.36054 8.89136 8.03516 8.77734C7.70969 8.66285 7.53811 8.30597 7.65234 7.98047C7.84336 7.43747 8.22055 6.97917 8.7168 6.6875Z",fill:"currentColor"})}),Uc=({size:a=14})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 14 14",fill:"none",children:[s.jsx("style",{children:`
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
    `}),s.jsx("path",{className:"check-path-animated",d:"M3.9375 7L6.125 9.1875L10.5 4.8125",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),zp=({size:a=24,copied:c=!1})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:[s.jsx("style",{children:`
      .copy-icon, .check-icon {
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
    `}),s.jsxs("g",{className:"copy-icon",style:{opacity:c?0:1,transform:c?"scale(0.8)":"scale(1)",transformOrigin:"center"},children:[s.jsx("path",{d:"M4.75 11.25C4.75 10.4216 5.42157 9.75 6.25 9.75H12.75C13.5784 9.75 14.25 10.4216 14.25 11.25V17.75C14.25 18.5784 13.5784 19.25 12.75 19.25H6.25C5.42157 19.25 4.75 18.5784 4.75 17.75V11.25Z",stroke:"currentColor",strokeWidth:"1.5"}),s.jsx("path",{d:"M17.25 14.25H17.75C18.5784 14.25 19.25 13.5784 19.25 12.75V6.25C19.25 5.42157 18.5784 4.75 17.75 4.75H11.25C10.4216 4.75 9.75 5.42157 9.75 6.25V6.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),s.jsxs("g",{className:"check-icon",style:{opacity:c?1:0,transform:c?"scale(1)":"scale(0.8)",transformOrigin:"center"},children:[s.jsx("path",{d:"M12 20C7.58172 20 4 16.4182 4 12C4 7.58172 7.58172 4 12 4C16.4182 4 20 7.58172 20 12C20 16.4182 16.4182 20 12 20Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("path",{d:"M15 10L11 14.25L9.25 12.25",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),Pp=({size:a=24,isOpen:c=!0})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:[s.jsx("style",{children:`
      .eye-open, .eye-closed {
        transition: opacity 0.2s ease;
      }
    `}),s.jsxs("g",{className:"eye-open",style:{opacity:c?1:0},children:[s.jsx("path",{d:"M3.91752 12.7539C3.65127 12.2996 3.65037 11.7515 3.9149 11.2962C4.9042 9.59346 7.72688 5.49994 12 5.49994C16.2731 5.49994 19.0958 9.59346 20.0851 11.2962C20.3496 11.7515 20.3487 12.2996 20.0825 12.7539C19.0908 14.4459 16.2694 18.4999 12 18.4999C7.73064 18.4999 4.90918 14.4459 3.91752 12.7539Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("path",{d:"M12 14.8261C13.5608 14.8261 14.8261 13.5608 14.8261 12C14.8261 10.4392 13.5608 9.17392 12 9.17392C10.4392 9.17392 9.17391 10.4392 9.17391 12C9.17391 13.5608 10.4392 14.8261 12 14.8261Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),s.jsxs("g",{className:"eye-closed",style:{opacity:c?0:1},children:[s.jsx("path",{d:"M18.6025 9.28503C18.9174 8.9701 19.4364 8.99481 19.7015 9.35271C20.1484 9.95606 20.4943 10.507 20.7342 10.9199C21.134 11.6086 21.1329 12.4454 20.7303 13.1328C20.2144 14.013 19.2151 15.5225 17.7723 16.8193C16.3293 18.1162 14.3852 19.2497 12.0008 19.25C11.4192 19.25 10.8638 19.1823 10.3355 19.0613C9.77966 18.934 9.63498 18.2525 10.0382 17.8493C10.2412 17.6463 10.5374 17.573 10.8188 17.6302C11.1993 17.7076 11.5935 17.75 12.0008 17.75C13.8848 17.7497 15.4867 16.8568 16.7693 15.7041C18.0522 14.5511 18.9606 13.1867 19.4363 12.375C19.5656 12.1543 19.5659 11.8943 19.4373 11.6729C19.2235 11.3049 18.921 10.8242 18.5364 10.3003C18.3085 9.98991 18.3302 9.5573 18.6025 9.28503ZM12.0008 4.75C12.5814 4.75006 13.1358 4.81803 13.6632 4.93953C14.2182 5.06741 14.362 5.74812 13.9593 6.15091C13.7558 6.35435 13.4589 6.42748 13.1771 6.36984C12.7983 6.29239 12.4061 6.25006 12.0008 6.25C10.1167 6.25 8.51415 7.15145 7.23028 8.31543C5.94678 9.47919 5.03918 10.8555 4.56426 11.6729C4.43551 11.8945 4.43582 12.1542 4.56524 12.375C4.77587 12.7343 5.07189 13.2012 5.44718 13.7105C5.67623 14.0213 5.65493 14.4552 5.38193 14.7282C5.0671 15.0431 4.54833 15.0189 4.28292 14.6614C3.84652 14.0736 3.50813 13.5369 3.27129 13.1328C2.86831 12.4451 2.86717 11.6088 3.26739 10.9199C3.78185 10.0345 4.77959 8.51239 6.22247 7.2041C7.66547 5.89584 9.61202 4.75 12.0008 4.75Z",fill:"currentColor"}),s.jsx("path",{d:"M5 19L19 5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]})]}),Ip=({size:a=24,isPaused:c=!1})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:[s.jsx("style",{children:`
      .pause-bar, .play-triangle {
        transition: opacity 0.15s ease;
      }
    `}),s.jsx("path",{className:"pause-bar",d:"M8 6L8 18",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",style:{opacity:c?0:1}}),s.jsx("path",{className:"pause-bar",d:"M16 18L16 6",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",style:{opacity:c?0:1}}),s.jsx("path",{className:"play-triangle",d:"M17.75 10.701C18.75 11.2783 18.75 12.7217 17.75 13.299L8.75 18.4952C7.75 19.0725 6.5 18.3509 6.5 17.1962L6.5 6.80384C6.5 5.64914 7.75 4.92746 8.75 5.50481L17.75 10.701Z",stroke:"currentColor",strokeWidth:"1.5",style:{opacity:c?1:0}})]}),Dp=({size:a=16})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:[s.jsx("path",{d:"M10.6504 5.81117C10.9939 4.39628 13.0061 4.39628 13.3496 5.81117C13.5715 6.72517 14.6187 7.15891 15.4219 6.66952C16.6652 5.91193 18.0881 7.33479 17.3305 8.57815C16.8411 9.38134 17.2748 10.4285 18.1888 10.6504C19.6037 10.9939 19.6037 13.0061 18.1888 13.3496C17.2748 13.5715 16.8411 14.6187 17.3305 15.4219C18.0881 16.6652 16.6652 18.0881 15.4219 17.3305C14.6187 16.8411 13.5715 17.2748 13.3496 18.1888C13.0061 19.6037 10.9939 19.6037 10.6504 18.1888C10.4285 17.2748 9.38135 16.8411 8.57815 17.3305C7.33479 18.0881 5.91193 16.6652 6.66952 15.4219C7.15891 14.6187 6.72517 13.5715 5.81117 13.3496C4.39628 13.0061 4.39628 10.9939 5.81117 10.6504C6.72517 10.4285 7.15891 9.38134 6.66952 8.57815C5.91193 7.33479 7.33479 5.91192 8.57815 6.66952C9.38135 7.15891 10.4285 6.72517 10.6504 5.81117Z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("circle",{cx:"12",cy:"12",r:"2.5",stroke:"currentColor",strokeWidth:"1.5"})]}),$p=({size:a=16})=>s.jsx("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:s.jsx("path",{d:"M13.5 4C14.7426 4 15.75 5.00736 15.75 6.25V7H18.5C18.9142 7 19.25 7.33579 19.25 7.75C19.25 8.16421 18.9142 8.5 18.5 8.5H17.9678L17.6328 16.2217C17.61 16.7475 17.5912 17.1861 17.5469 17.543C17.5015 17.9087 17.4225 18.2506 17.2461 18.5723C16.9747 19.0671 16.5579 19.4671 16.0518 19.7168C15.7227 19.8791 15.3772 19.9422 15.0098 19.9717C14.6514 20.0004 14.2126 20 13.6865 20H10.3135C9.78735 20 9.34856 20.0004 8.99023 19.9717C8.62278 19.9422 8.27729 19.8791 7.94824 19.7168C7.44205 19.4671 7.02532 19.0671 6.75391 18.5723C6.57751 18.2506 6.49853 17.9087 6.45312 17.543C6.40883 17.1861 6.39005 16.7475 6.36719 16.2217L6.03223 8.5H5.5C5.08579 8.5 4.75 8.16421 4.75 7.75C4.75 7.33579 5.08579 7 5.5 7H8.25V6.25C8.25 5.00736 9.25736 4 10.5 4H13.5ZM7.86621 16.1562C7.89013 16.7063 7.90624 17.0751 7.94141 17.3584C7.97545 17.6326 8.02151 17.7644 8.06934 17.8516C8.19271 18.0763 8.38239 18.2577 8.6123 18.3711C8.70153 18.4151 8.83504 18.4545 9.11035 18.4766C9.39482 18.4994 9.76335 18.5 10.3135 18.5H13.6865C14.2367 18.5 14.6052 18.4994 14.8896 18.4766C15.165 18.4545 15.2985 18.4151 15.3877 18.3711C15.6176 18.2577 15.8073 18.0763 15.9307 17.8516C15.9785 17.7644 16.0245 17.6326 16.0586 17.3584C16.0938 17.0751 16.1099 16.7063 16.1338 16.1562L16.4668 8.5H7.5332L7.86621 16.1562ZM9.97656 10.75C10.3906 10.7371 10.7371 11.0626 10.75 11.4766L10.875 15.4766C10.8879 15.8906 10.5624 16.2371 10.1484 16.25C9.73443 16.2629 9.38794 15.9374 9.375 15.5234L9.25 11.5234C9.23706 11.1094 9.56255 10.7629 9.97656 10.75ZM14.0244 10.75C14.4384 10.7635 14.7635 11.1105 14.75 11.5244L14.6201 15.5244C14.6066 15.9384 14.2596 16.2634 13.8457 16.25C13.4317 16.2365 13.1067 15.8896 13.1201 15.4756L13.251 11.4756C13.2645 11.0617 13.6105 10.7366 14.0244 10.75ZM10.5 5.5C10.0858 5.5 9.75 5.83579 9.75 6.25V7H14.25V6.25C14.25 5.83579 13.9142 5.5 13.5 5.5H10.5Z",fill:"currentColor"})}),Qc=({size:a=16})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:[s.jsxs("g",{clipPath:"url(#clip0_2_53)",children:[s.jsx("path",{d:"M16.25 16.25L7.75 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),s.jsx("path",{d:"M7.75 16.25L16.25 7.75",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),s.jsx("defs",{children:s.jsx("clipPath",{id:"clip0_2_53",children:s.jsx("rect",{width:"24",height:"24",fill:"white"})})})]}),Op=({size:a=24})=>s.jsx("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:s.jsx("path",{d:"M16.7198 6.21973C17.0127 5.92683 17.4874 5.92683 17.7803 6.21973C18.0732 6.51262 18.0732 6.9874 17.7803 7.28027L13.0606 12L17.7803 16.7197C18.0732 17.0126 18.0732 17.4874 17.7803 17.7803C17.4875 18.0731 17.0127 18.0731 16.7198 17.7803L12.0001 13.0605L7.28033 17.7803C6.98746 18.0731 6.51268 18.0731 6.21979 17.7803C5.92689 17.4874 5.92689 17.0126 6.21979 16.7197L10.9395 12L6.21979 7.28027C5.92689 6.98738 5.92689 6.51262 6.21979 6.21973C6.51268 5.92683 6.98744 5.92683 7.28033 6.21973L12.0001 10.9395L16.7198 6.21973Z",fill:"currentColor"})}),Rp=({size:a=16})=>s.jsxs("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:[s.jsx("circle",{cx:"12",cy:"12",r:"4",stroke:"currentColor",strokeWidth:"1.5"}),s.jsx("path",{d:"M12 5V3",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),s.jsx("path",{d:"M12 21V19",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),s.jsx("path",{d:"M16.95 7.05L18.36 5.64",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),s.jsx("path",{d:"M5.64 18.36L7.05 16.95",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),s.jsx("path",{d:"M19 12H21",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),s.jsx("path",{d:"M3 12H5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),s.jsx("path",{d:"M16.95 16.95L18.36 18.36",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"}),s.jsx("path",{d:"M5.64 5.64L7.05 7.05",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})]}),Bp=({size:a=16})=>s.jsx("svg",{width:a,height:a,viewBox:"0 0 24 24",fill:"none",children:s.jsx("path",{d:"M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})});function Ap(a,c=4){const i=[];let d=a,f=0;for(;d&&f<c;){const m=d.tagName.toLowerCase();if(m==="html"||m==="body")break;let w=m;if(d.id)w=`#${d.id}`;else if(d.className&&typeof d.className=="string"){const _=d.className.split(/\s+/).find(M=>M.length>2&&!M.match(/^[a-z]{1,2}$/)&&!M.match(/[A-Z0-9]{5,}/));_&&(w=`.${_.split("_")[0]}`)}i.unshift(w),d=d.parentElement,f++}return i.join(" > ")}function Ho(a){var d,f,m,w,_,M,S,N;const c=Ap(a);if(a.dataset.element)return{name:a.dataset.element,path:c};const i=a.tagName.toLowerCase();if(["path","circle","rect","line","g"].includes(i)){const k=a.closest("svg");if(k){const P=k.parentElement;if(P)return{name:`graphic in ${Ho(P).name}`,path:c}}return{name:"graphic element",path:c}}if(i==="svg"){const k=a.parentElement;if((k==null?void 0:k.tagName.toLowerCase())==="button"){const P=(d=k.textContent)==null?void 0:d.trim();return{name:P?`icon in "${P}" button`:"button icon",path:c}}return{name:"icon",path:c}}if(i==="button"){const k=(f=a.textContent)==null?void 0:f.trim(),P=a.getAttribute("aria-label");return P?{name:`button [${P}]`,path:c}:{name:k?`button "${k.slice(0,25)}"`:"button",path:c}}if(i==="a"){const k=(m=a.textContent)==null?void 0:m.trim(),P=a.getAttribute("href");return k?{name:`link "${k.slice(0,25)}"`,path:c}:P?{name:`link to ${P.slice(0,30)}`,path:c}:{name:"link",path:c}}if(i==="input"){const k=a.getAttribute("type")||"text",P=a.getAttribute("placeholder"),F=a.getAttribute("name");return P?{name:`input "${P}"`,path:c}:F?{name:`input [${F}]`,path:c}:{name:`${k} input`,path:c}}if(["h1","h2","h3","h4","h5","h6"].includes(i)){const k=(w=a.textContent)==null?void 0:w.trim();return{name:k?`${i} "${k.slice(0,35)}"`:i,path:c}}if(i==="p"){const k=(_=a.textContent)==null?void 0:_.trim();return k?{name:`paragraph: "${k.slice(0,40)}${k.length>40?"...":""}"`,path:c}:{name:"paragraph",path:c}}if(i==="span"||i==="label"){const k=(M=a.textContent)==null?void 0:M.trim();return k&&k.length<40?{name:`"${k}"`,path:c}:{name:i,path:c}}if(i==="li"){const k=(S=a.textContent)==null?void 0:S.trim();return k&&k.length<40?{name:`list item: "${k.slice(0,35)}"`,path:c}:{name:"list item",path:c}}if(i==="blockquote")return{name:"blockquote",path:c};if(i==="code"){const k=(N=a.textContent)==null?void 0:N.trim();return k&&k.length<30?{name:`code: \`${k}\``,path:c}:{name:"code",path:c}}if(i==="pre")return{name:"code block",path:c};if(i==="img"){const k=a.getAttribute("alt");return{name:k?`image "${k.slice(0,30)}"`:"image",path:c}}if(i==="video")return{name:"video",path:c};if(["div","section","article","nav","header","footer","aside","main"].includes(i)){const k=a.className,P=a.getAttribute("role"),F=a.getAttribute("aria-label");if(F)return{name:`${i} [${F}]`,path:c};if(P)return{name:`${P}`,path:c};if(typeof k=="string"&&k){const D=k.split(/[\s_-]+/).map(x=>x.replace(/[A-Z0-9]{5,}.*$/,"")).filter(x=>x.length>2&&!/^[a-z]{1,2}$/.test(x)).slice(0,2);if(D.length>0)return{name:D.join(" "),path:c}}return{name:i==="div"?"container":i,path:c}}return{name:i,path:c}}function Xi(a){var m,w,_;const c=[],i=(m=a.textContent)==null?void 0:m.trim();i&&i.length<100&&c.push(i);const d=a.previousElementSibling;if(d){const M=(w=d.textContent)==null?void 0:w.trim();M&&M.length<50&&c.unshift(`[before: "${M.slice(0,40)}"]`)}const f=a.nextElementSibling;if(f){const M=(_=f.textContent)==null?void 0:_.trim();M&&M.length<50&&c.push(`[after: "${M.slice(0,40)}"]`)}return c.join(" ")}function Xc(a){const c=a.parentElement;if(!c)return"";const i=Array.from(c.children).filter(M=>M!==a&&M instanceof HTMLElement);if(i.length===0)return"";const d=i.slice(0,4).map(M=>{var P;const S=M.tagName.toLowerCase(),N=M.className;let k="";if(typeof N=="string"&&N){const F=N.split(/\s+/).map(D=>D.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(D=>D.length>2&&!/^[a-z]{1,2}$/.test(D));F&&(k=`.${F}`)}if(S==="button"||S==="a"){const F=(P=M.textContent)==null?void 0:P.trim().slice(0,15);if(F)return`${S}${k} "${F}"`}return`${S}${k}`});let m=c.tagName.toLowerCase();if(typeof c.className=="string"&&c.className){const M=c.className.split(/\s+/).map(S=>S.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(S=>S.length>2&&!/^[a-z]{1,2}$/.test(S));M&&(m=`.${M}`)}const w=c.children.length,_=w>d.length+1?` (${w} total in ${m})`:"";return d.join(", ")+_}function Vi(a){const c=a.className;return typeof c!="string"||!c?"":c.split(/\s+/).filter(d=>d.length>0).map(d=>{const f=d.match(/^([a-zA-Z][a-zA-Z0-9_-]*?)(?:_[a-zA-Z0-9]{5,})?$/);return f?f[1]:d}).filter((d,f,m)=>m.indexOf(d)===f).join(", ")}var wd=new Set(["none","normal","auto","0px","rgba(0, 0, 0, 0)","transparent","static","visible"]),Fp=new Set(["p","span","h1","h2","h3","h4","h5","h6","label","li","td","th","blockquote","figcaption","caption","legend","dt","dd","pre","code","em","strong","b","i","a","time","cite","q"]),Yp=new Set(["input","textarea","select"]),Hp=new Set(["img","video","canvas","svg"]),Wp=new Set(["div","section","article","nav","header","footer","aside","main","ul","ol","form","fieldset"]);function Vc(a){if(typeof window>"u")return{};const c=window.getComputedStyle(a),i={},d=a.tagName.toLowerCase();let f;Fp.has(d)?f=["color","fontSize","fontWeight","fontFamily","lineHeight"]:d==="button"||d==="a"&&a.getAttribute("role")==="button"?f=["backgroundColor","color","padding","borderRadius","fontSize"]:Yp.has(d)?f=["backgroundColor","color","padding","borderRadius","fontSize"]:Hp.has(d)?f=["width","height","objectFit","borderRadius"]:Wp.has(d)?f=["display","padding","margin","gap","backgroundColor"]:f=["color","fontSize","margin","padding","backgroundColor"];for(const m of f){const w=m.replace(/([A-Z])/g,"-$1").toLowerCase(),_=c.getPropertyValue(w);_&&!wd.has(_)&&(i[m]=_)}return i}var Up=["color","backgroundColor","borderColor","fontSize","fontWeight","fontFamily","lineHeight","letterSpacing","textAlign","width","height","padding","margin","border","borderRadius","display","position","top","right","bottom","left","zIndex","flexDirection","justifyContent","alignItems","gap","opacity","visibility","overflow","boxShadow","transform"];function Kc(a){if(typeof window>"u")return"";const c=window.getComputedStyle(a),i=[];for(const d of Up){const f=d.replace(/([A-Z])/g,"-$1").toLowerCase(),m=c.getPropertyValue(f);m&&!wd.has(m)&&i.push(`${f}: ${m}`)}return i.join("; ")}function Qp(a){if(!a)return;const c={},i=a.split(";").map(d=>d.trim()).filter(Boolean);for(const d of i){const f=d.indexOf(":");if(f>0){const m=d.slice(0,f).trim(),w=d.slice(f+1).trim();m&&w&&(c[m]=w)}}return Object.keys(c).length>0?c:void 0}function qc(a){const c=[],i=a.getAttribute("role"),d=a.getAttribute("aria-label"),f=a.getAttribute("aria-describedby"),m=a.getAttribute("tabindex"),w=a.getAttribute("aria-hidden");return i&&c.push(`role="${i}"`),d&&c.push(`aria-label="${d}"`),f&&c.push(`aria-describedby="${f}"`),m&&c.push(`tabindex=${m}`),w==="true"&&c.push("aria-hidden"),a.matches("a, button, input, select, textarea, [tabindex]")&&c.push("focusable"),c.join(", ")}function Gc(a){const c=[];let i=a;for(;i&&i.tagName.toLowerCase()!=="html";){const d=i.tagName.toLowerCase();let f=d;if(i.id)f=`${d}#${i.id}`;else if(i.className&&typeof i.className=="string"){const m=i.className.split(/\s+/).map(w=>w.replace(/[_][a-zA-Z0-9]{5,}.*$/,"")).find(w=>w.length>2);m&&(f=`${d}.${m}`)}c.unshift(f),i=i.parentElement}return c.join(" > ")}var Xp="feedback-annotations-",Vp=7;function ss(a){return`${Xp}${a}`}function Kp(a){if(typeof window>"u")return[];try{const c=localStorage.getItem(ss(a));if(!c)return[];const i=JSON.parse(c),d=Date.now()-Vp*24*60*60*1e3;return i.filter(f=>!f.timestamp||f.timestamp>d)}catch{return[]}}function qp(a,c){if(!(typeof window>"u"))try{localStorage.setItem(ss(a),JSON.stringify(c))}catch{}}var Gp=`@keyframes styles-module__toolbarEnter___u8RRu {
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
}`,Jp={toolbar:"styles-module__toolbar___wNsdK",toolbarContainer:"styles-module__toolbarContainer___dIhma",dragging:"styles-module__dragging___xrolZ",entrance:"styles-module__entrance___sgHd8",collapsed:"styles-module__collapsed___Rydsn",expanded:"styles-module__expanded___ofKPx",toggleContent:"styles-module__toggleContent___0yfyP",visible:"styles-module__visible___KHwEW",hidden:"styles-module__hidden___Ae8H4",controlsContent:"styles-module__controlsContent___9GJWU",badge:"styles-module__badge___2XsgF",fadeOut:"styles-module__fadeOut___6Ut6-",controlButton:"styles-module__controlButton___8Q0jc",buttonWrapper:"styles-module__buttonWrapper___rBcdv",buttonTooltip:"styles-module__buttonTooltip___Burd9",shortcut:"styles-module__shortcut___lEAQk",tooltipBelow:"styles-module__tooltipBelow___m6ats",tooltipsHidden:"styles-module__tooltipsHidden___VtLJG",buttonWrapperAlignLeft:"styles-module__buttonWrapperAlignLeft___myzIp",buttonWrapperAlignRight:"styles-module__buttonWrapperAlignRight___HCQFR",divider:"styles-module__divider___c--s1",overlay:"styles-module__overlay___Q1O9y",hoverHighlight:"styles-module__hoverHighlight___ogakW",enter:"styles-module__enter___WFIki",multiSelectOutline:"styles-module__multiSelectOutline___cSJ-m",exit:"styles-module__exit___fyOJ0",singleSelectOutline:"styles-module__singleSelectOutline___QhX-O",hoverTooltip:"styles-module__hoverTooltip___bvLk7",markersLayer:"styles-module__markersLayer___-25j1",fixedMarkersLayer:"styles-module__fixedMarkersLayer___ffyX6",marker:"styles-module__marker___6sQrs",clearing:"styles-module__clearing___FQ--7",pending:"styles-module__pending___2IHLC",fixed:"styles-module__fixed___dBMHC",multiSelect:"styles-module__multiSelect___YWiuz",hovered:"styles-module__hovered___ZgXIy",renumber:"styles-module__renumber___nCTxD",markerTooltip:"styles-module__markerTooltip___aLJID",markerQuote:"styles-module__markerQuote___FHmrz",markerNote:"styles-module__markerNote___QkrrS",settingsPanel:"styles-module__settingsPanel___OxX3Y",settingsHeader:"styles-module__settingsHeader___pwDY9",settingsBrand:"styles-module__settingsBrand___0gJeM",settingsBrandSlash:"styles-module__settingsBrandSlash___uTG18",settingsVersion:"styles-module__settingsVersion___TUcFq",settingsSection:"styles-module__settingsSection___m-YM2",settingsLabel:"styles-module__settingsLabel___8UjfX",cycleButton:"styles-module__cycleButton___FMKfw",cycleDot:"styles-module__cycleDot___nPgLY",toggleLabel:"styles-module__toggleLabel___Xm8Aa",customCheckbox:"styles-module__customCheckbox___U39ax",helpIcon:"styles-module__helpIcon___xQg56",themeToggle:"styles-module__themeToggle___2rUjA",dark:"styles-module__dark___ILIQf",selected:"styles-module__selected___OwRqP",settingsRow:"styles-module__settingsRow___3sdhc",light:"styles-module__light___r6n4Y",cycleButtonText:"styles-module__cycleButtonText___fD1LR",cycleDots:"styles-module__cycleDots___LWuoQ",active:"styles-module__active___-zoN6",settingsLabelMarker:"styles-module__settingsLabelMarker___ewdtV",colorOptions:"styles-module__colorOptions___iHCNX",colorOption:"styles-module__colorOption___IodiY",colorOptionRing:"styles-module__colorOptionRing___U2xpo",settingsToggle:"styles-module__settingsToggle___fBrFn",checked:"styles-module__checked___mnZLo",dragSelection:"styles-module__dragSelection___kZLq2",highlightsContainer:"styles-module__highlightsContainer___-0xzG",selectedElementHighlight:"styles-module__selectedElementHighlight___fyVlI"};if(typeof document<"u"){let a=document.getElementById("feedback-tool-styles-page-toolbar-css-styles");a||(a=document.createElement("style"),a.id="feedback-tool-styles-page-toolbar-css-styles",a.textContent=Gp,document.head.appendChild(a))}var j=Jp,Jc=!1,Zc={outputDetail:"standard",autoClearAfterCopy:!1,annotationColor:"#3c82f7",blockInteractions:!1},Fo=[{value:"compact",label:"Compact"},{value:"standard",label:"Standard"},{value:"detailed",label:"Detailed"},{value:"forensic",label:"Forensic"}],Zp=[{value:"#AF52DE",label:"Purple"},{value:"#3c82f7",label:"Blue"},{value:"#5AC8FA",label:"Cyan"},{value:"#34C759",label:"Green"},{value:"#FFD60A",label:"Yellow"},{value:"#FF9500",label:"Orange"},{value:"#FF3B30",label:"Red"}];function e0(a){let c=a;for(;c&&c!==document.body;){const d=window.getComputedStyle(c).position;if(d==="fixed"||d==="sticky")return!0;c=c.parentElement}return!1}function t0(a,c,i="standard"){if(a.length===0)return"";const d=typeof window<"u"?`${window.innerWidth}×${window.innerHeight}`:"unknown";let f=`## Page Feedback: ${c}
`;return i==="forensic"?(f+=`
**Environment:**
`,f+=`- Viewport: ${d}
`,typeof window<"u"&&(f+=`- URL: ${window.location.href}
`,f+=`- User Agent: ${navigator.userAgent}
`,f+=`- Timestamp: ${new Date().toISOString()}
`,f+=`- Device Pixel Ratio: ${window.devicePixelRatio}
`),f+=`
---
`):i!=="compact"&&(f+=`**Viewport:** ${d}
`),f+=`
`,a.forEach((m,w)=>{i==="compact"?(f+=`${w+1}. **${m.element}**: ${m.comment}`,m.selectedText&&(f+=` (re: "${m.selectedText.slice(0,30)}${m.selectedText.length>30?"...":""}")`),f+=`
`):i==="forensic"?(f+=`### ${w+1}. ${m.element}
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

`):(f+=`### ${w+1}. ${m.element}
`,f+=`**Location:** ${m.elementPath}
`,i==="detailed"&&(m.cssClasses&&(f+=`**Classes:** ${m.cssClasses}
`),m.boundingBox&&(f+=`**Position:** ${Math.round(m.boundingBox.x)}px, ${Math.round(m.boundingBox.y)}px (${Math.round(m.boundingBox.width)}×${Math.round(m.boundingBox.height)}px)
`)),m.selectedText&&(f+=`**Selected text:** "${m.selectedText}"
`),i==="detailed"&&m.nearbyText&&!m.selectedText&&(f+=`**Context:** ${m.nearbyText.slice(0,100)}
`),f+=`**Feedback:** ${m.comment}

`)}),f.trim()}function n0({demoAnnotations:a,demoDelay:c=1e3,enableDemoMode:i=!1,onAnnotationAdd:d,onAnnotationDelete:f,onAnnotationUpdate:m,onAnnotationsClear:w,onCopy:_,copyToClipboard:M=!0}={}){var ro;const[S,N]=T.useState(!1),[k,P]=T.useState([]),[F,D]=T.useState(!0),[x,K]=T.useState(!1),[L,ze]=T.useState(!1),[Me,oe]=T.useState(null),[We,qe]=T.useState({x:0,y:0}),[Y,Xe]=T.useState(null),[at,vt]=T.useState(!1),[Wt,ot]=T.useState(!1),[Ge,ut]=T.useState(!1),[lt,de]=T.useState(null),[je,A]=T.useState(null),[J,W]=T.useState(null),[y,I]=T.useState(null),[se,ce]=T.useState(0),[ge,xe]=T.useState(!1),[pe,Le]=T.useState(!1),[ye,ct]=T.useState(!1),[un,Xr]=T.useState(!1),[dr,fr]=T.useState(!1),[Qo,Vr]=T.useState(!1),Zt=()=>{Vr(!0)},Xo=()=>{Vr(!1)},[ae,Ut]=T.useState(Zc),[Te,mr]=T.useState(!0),[Kr,qr]=T.useState(!1),[Pe,Gr]=T.useState(null),[en,Xn]=T.useState(!1),[cn,kn]=T.useState(null),[Vn,as]=T.useState(0),pr=T.useRef(!1),[Jr,hr]=T.useState(new Set),[_r,yr]=T.useState(new Set),[Kn,bn]=T.useState(!1),[Zr,Qt]=T.useState(!1),[dt,eo]=T.useState(!1),dn=T.useRef(null),Tt=T.useRef(null),Sn=T.useRef(null),Cn=T.useRef(null),jn=T.useRef(!1),to=T.useRef(0),tn=T.useRef(null),qn=8,Gn=50,Vo=T.useRef(null),Nn=T.useRef(null),nn=T.useRef(null),wt=typeof window<"u"?window.location.pathname:"/";T.useEffect(()=>{if(un)fr(!0);else{const v=setTimeout(()=>fr(!1),0);return()=>clearTimeout(v)}},[un]);const gr=S&&F;T.useEffect(()=>{if(gr){ze(!1),K(!0),hr(new Set);const v=setTimeout(()=>{hr(z=>{const q=new Set(z);return k.forEach(Z=>q.add(Z.id)),q})},350);return()=>clearTimeout(v)}else if(x){ze(!0);const v=setTimeout(()=>{K(!1),ze(!1)},250);return()=>clearTimeout(v)}},[gr]),T.useEffect(()=>{Le(!0),ce(window.scrollY);const v=Kp(wt);P(v),Jc||(qr(!0),Jc=!0,setTimeout(()=>qr(!1),750));try{const z=localStorage.getItem("feedback-toolbar-settings");z&&Ut({...Zc,...JSON.parse(z)})}catch{}try{const z=localStorage.getItem("feedback-toolbar-theme");z!==null&&mr(z==="dark")}catch{}},[wt]),T.useEffect(()=>{pe&&localStorage.setItem("feedback-toolbar-settings",JSON.stringify(ae))},[ae,pe]),T.useEffect(()=>{pe&&localStorage.setItem("feedback-toolbar-theme",Te?"dark":"light")},[Te,pe]),T.useEffect(()=>{if(!i||!pe||!a||a.length===0||k.length>0)return;const v=[];return v.push(setTimeout(()=>{N(!0)},c-200)),a.forEach((z,q)=>{const Z=c+q*300;v.push(setTimeout(()=>{const G=document.querySelector(z.selector);if(!G)return;const le=G.getBoundingClientRect(),{name:he,path:be}=Ho(G),Fe={id:`demo-${Date.now()}-${q}`,x:(le.left+le.width/2)/window.innerWidth*100,y:le.top+le.height/2+window.scrollY,comment:z.comment,element:he,elementPath:be,timestamp:Date.now(),selectedText:z.selectedText,boundingBox:{x:le.left,y:le.top+window.scrollY,width:le.width,height:le.height},nearbyText:Xi(G),cssClasses:Vi(G)};P(ke=>[...ke,Fe])},Z))}),()=>{v.forEach(clearTimeout)}},[i,pe,a,c]),T.useEffect(()=>{const v=()=>{ce(window.scrollY),xe(!0),nn.current&&clearTimeout(nn.current),nn.current=setTimeout(()=>{xe(!1)},150)};return window.addEventListener("scroll",v,{passive:!0}),()=>{window.removeEventListener("scroll",v),nn.current&&clearTimeout(nn.current)}},[]),T.useEffect(()=>{pe&&k.length>0?qp(wt,k):pe&&k.length===0&&localStorage.removeItem(ss(wt))},[k,wt,pe]);const Ko=T.useCallback(()=>{if(ye)return;const v=document.createElement("style");v.id="feedback-freeze-styles",v.textContent=`
      *:not([data-feedback-toolbar]):not([data-feedback-toolbar] *):not([data-annotation-popup]):not([data-annotation-popup] *):not([data-annotation-marker]):not([data-annotation-marker] *),
      *:not([data-feedback-toolbar]):not([data-feedback-toolbar] *):not([data-annotation-popup]):not([data-annotation-popup] *):not([data-annotation-marker]):not([data-annotation-marker] *)::before,
      *:not([data-feedback-toolbar]):not([data-feedback-toolbar] *):not([data-annotation-popup]):not([data-annotation-popup] *):not([data-annotation-marker]):not([data-annotation-marker] *)::after {
        animation-play-state: paused !important;
        transition: none !important;
      }
    `,document.head.appendChild(v),document.querySelectorAll("video").forEach(z=>{z.paused||(z.dataset.wasPaused="false",z.pause())}),ct(!0)},[ye]),xr=T.useCallback(()=>{if(!ye)return;const v=document.getElementById("feedback-freeze-styles");v&&v.remove(),document.querySelectorAll("video").forEach(z=>{z.dataset.wasPaused==="false"&&(z.play(),delete z.dataset.wasPaused)}),ct(!1)},[ye]),us=T.useCallback(()=>{ye?xr():Ko()},[ye,Ko,xr]);T.useEffect(()=>{S||(Xe(null),I(null),oe(null),Xr(!1),ye&&xr())},[S,ye,xr]),T.useEffect(()=>{if(!S)return;const v=document.createElement("style");return v.id="feedback-cursor-styles",v.textContent=`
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
    `,document.head.appendChild(v),()=>{const z=document.getElementById("feedback-cursor-styles");z&&z.remove()}},[S]),T.useEffect(()=>{if(!S||Y)return;const v=z=>{if(z.target.closest("[data-feedback-toolbar]")){oe(null);return}const q=document.elementFromPoint(z.clientX,z.clientY);if(!q||q.closest("[data-feedback-toolbar]")){oe(null);return}const{name:Z,path:G}=Ho(q),le=q.getBoundingClientRect();oe({element:Z,elementPath:G,rect:le}),qe({x:z.clientX,y:z.clientY})};return document.addEventListener("mousemove",v),()=>document.removeEventListener("mousemove",v)},[S,Y]),T.useEffect(()=>{if(!S)return;const v=z=>{var Ot,ft;if(jn.current){jn.current=!1;return}const q=z.target;if(q.closest("[data-feedback-toolbar]")||q.closest("[data-annotation-popup]")||q.closest("[data-annotation-marker]"))return;const Z=q.closest("button, a, input, select, textarea, [role='button'], [onclick]");if(ae.blockInteractions&&Z&&(z.preventDefault(),z.stopPropagation()),Y){if(Z&&!ae.blockInteractions)return;z.preventDefault(),(Ot=Vo.current)==null||Ot.shake();return}if(y){if(Z&&!ae.blockInteractions)return;z.preventDefault(),(ft=Nn.current)==null||ft.shake();return}z.preventDefault();const G=document.elementFromPoint(z.clientX,z.clientY);if(!G)return;const{name:le,path:he}=Ho(G),be=G.getBoundingClientRect(),Fe=z.clientX/window.innerWidth*100,ke=e0(G),fe=ke?z.clientY:z.clientY+window.scrollY,ve=window.getSelection();let Ve;ve&&ve.toString().trim().length>0&&(Ve=ve.toString().trim().slice(0,500));const Ne=Vc(G),Ie=Kc(G);Xe({x:Fe,y:fe,clientY:z.clientY,element:le,elementPath:he,selectedText:Ve,boundingBox:{x:be.left,y:ke?be.top:be.top+window.scrollY,width:be.width,height:be.height},nearbyText:Xi(G),cssClasses:Vi(G),isFixed:ke,fullPath:Gc(G),accessibility:qc(G),computedStyles:Ie,computedStylesObj:Ne,nearbyElements:Xc(G)}),oe(null)};return document.addEventListener("click",v,!0),()=>document.removeEventListener("click",v,!0)},[S,Y,y,ae.blockInteractions]),T.useEffect(()=>{if(!S||Y)return;const v=z=>{const q=z.target;q.closest("[data-feedback-toolbar]")||q.closest("[data-annotation-marker]")||q.closest("[data-annotation-popup]")||new Set(["P","SPAN","H1","H2","H3","H4","H5","H6","LI","TD","TH","LABEL","BLOCKQUOTE","FIGCAPTION","CAPTION","LEGEND","DT","DD","PRE","CODE","EM","STRONG","B","I","U","S","A","TIME","ADDRESS","CITE","Q","ABBR","DFN","MARK","SMALL","SUB","SUP"]).has(q.tagName)||q.isContentEditable||(dn.current={x:z.clientX,y:z.clientY})};return document.addEventListener("mousedown",v),()=>document.removeEventListener("mousedown",v)},[S,Y]),T.useEffect(()=>{if(!S||Y)return;const v=z=>{if(!dn.current)return;const q=z.clientX-dn.current.x,Z=z.clientY-dn.current.y,G=q*q+Z*Z,le=qn*qn;if(!dt&&G>=le&&(Tt.current=dn.current,eo(!0)),(dt||G>=le)&&Tt.current){if(Sn.current){const Se=Math.min(Tt.current.x,z.clientX),_e=Math.min(Tt.current.y,z.clientY),ue=Math.abs(z.clientX-Tt.current.x),Ue=Math.abs(z.clientY-Tt.current.y);Sn.current.style.transform=`translate(${Se}px, ${_e}px)`,Sn.current.style.width=`${ue}px`,Sn.current.style.height=`${Ue}px`}const he=Date.now();if(he-to.current<Gn)return;to.current=he;const be=Tt.current.x,Fe=Tt.current.y,ke=Math.min(be,z.clientX),fe=Math.min(Fe,z.clientY),ve=Math.max(be,z.clientX),Ve=Math.max(Fe,z.clientY),Ne=(ke+ve)/2,Ie=(fe+Ve)/2,Ot=new Set,ft=[[ke,fe],[ve,fe],[ke,Ve],[ve,Ve],[Ne,Ie],[Ne,fe],[Ne,Ve],[ke,Ie],[ve,Ie]];for(const[Se,_e]of ft){const ue=document.elementsFromPoint(Se,_e);for(const Ue of ue)Ue instanceof HTMLElement&&Ot.add(Ue)}const br=document.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th, div, span, section, article, aside, nav");for(const Se of br)if(Se instanceof HTMLElement){const _e=Se.getBoundingClientRect(),ue=_e.left+_e.width/2,Ue=_e.top+_e.height/2,mn=ue>=ke&&ue<=ve&&Ue>=fe&&Ue<=Ve,zt=Math.min(_e.right,ve)-Math.max(_e.left,ke),oo=Math.min(_e.bottom,Ve)-Math.max(_e.top,fe),nl=zt>0&&oo>0?zt*oo:0,lo=_e.width*_e.height,so=lo>0?nl/lo:0;(mn||so>.5)&&Ot.add(Se)}const rn=[],kt=new Set(["BUTTON","A","INPUT","IMG","P","H1","H2","H3","H4","H5","H6","LI","LABEL","TD","TH","SECTION","ARTICLE","ASIDE","NAV"]);for(const Se of Ot){if(Se.closest("[data-feedback-toolbar]")||Se.closest("[data-annotation-marker]"))continue;const _e=Se.getBoundingClientRect();if(!(_e.width>window.innerWidth*.8&&_e.height>window.innerHeight*.5)&&!(_e.width<10||_e.height<10)&&_e.left<ve&&_e.right>ke&&_e.top<Ve&&_e.bottom>fe){const ue=Se.tagName;let Ue=kt.has(ue);if(!Ue&&(ue==="DIV"||ue==="SPAN")){const mn=Se.textContent&&Se.textContent.trim().length>0,zt=Se.onclick!==null||Se.getAttribute("role")==="button"||Se.getAttribute("role")==="link"||Se.classList.contains("clickable")||Se.hasAttribute("data-clickable");(mn||zt)&&!Se.querySelector("p, h1, h2, h3, h4, h5, h6, button, a")&&(Ue=!0)}if(Ue){let mn=!1;for(const zt of rn)if(zt.left<=_e.left&&zt.right>=_e.right&&zt.top<=_e.top&&zt.bottom>=_e.bottom){mn=!0;break}mn||rn.push(_e)}}}if(Cn.current){const Se=Cn.current;for(;Se.children.length>rn.length;)Se.removeChild(Se.lastChild);rn.forEach((_e,ue)=>{let Ue=Se.children[ue];Ue||(Ue=document.createElement("div"),Ue.className=j.selectedElementHighlight,Se.appendChild(Ue)),Ue.style.transform=`translate(${_e.left}px, ${_e.top}px)`,Ue.style.width=`${_e.width}px`,Ue.style.height=`${_e.height}px`})}}};return document.addEventListener("mousemove",v,{passive:!0}),()=>document.removeEventListener("mousemove",v)},[S,Y,dt,qn]),T.useEffect(()=>{if(!S)return;const v=z=>{const q=dt,Z=Tt.current;if(dt&&Z){jn.current=!0;const G=Math.min(Z.x,z.clientX),le=Math.min(Z.y,z.clientY),he=Math.max(Z.x,z.clientX),be=Math.max(Z.y,z.clientY),Fe=[];document.querySelectorAll("button, a, input, img, p, h1, h2, h3, h4, h5, h6, li, label, td, th").forEach(Ne=>{if(!(Ne instanceof HTMLElement)||Ne.closest("[data-feedback-toolbar]")||Ne.closest("[data-annotation-marker]"))return;const Ie=Ne.getBoundingClientRect();Ie.width>window.innerWidth*.8&&Ie.height>window.innerHeight*.5||Ie.width<10||Ie.height<10||Ie.left<he&&Ie.right>G&&Ie.top<be&&Ie.bottom>le&&Fe.push({element:Ne,rect:Ie})});const fe=Fe.filter(({element:Ne})=>!Fe.some(({element:Ie})=>Ie!==Ne&&Ne.contains(Ie))),ve=z.clientX/window.innerWidth*100,Ve=z.clientY+window.scrollY;if(fe.length>0){const Ne=fe.reduce((kt,{rect:Se})=>({left:Math.min(kt.left,Se.left),top:Math.min(kt.top,Se.top),right:Math.max(kt.right,Se.right),bottom:Math.max(kt.bottom,Se.bottom)}),{left:1/0,top:1/0,right:-1/0,bottom:-1/0}),Ie=fe.slice(0,5).map(({element:kt})=>Ho(kt).name).join(", "),Ot=fe.length>5?` +${fe.length-5} more`:"",ft=fe[0].element,br=Vc(ft),rn=Kc(ft);Xe({x:ve,y:Ve,clientY:z.clientY,element:`${fe.length} elements: ${Ie}${Ot}`,elementPath:"multi-select",boundingBox:{x:Ne.left,y:Ne.top+window.scrollY,width:Ne.right-Ne.left,height:Ne.bottom-Ne.top},isMultiSelect:!0,fullPath:Gc(ft),accessibility:qc(ft),computedStyles:rn,computedStylesObj:br,nearbyElements:Xc(ft),cssClasses:Vi(ft),nearbyText:Xi(ft)})}else{const Ne=Math.abs(he-G),Ie=Math.abs(be-le);Ne>20&&Ie>20&&Xe({x:ve,y:Ve,clientY:z.clientY,element:"Area selection",elementPath:`region at (${Math.round(G)}, ${Math.round(le)})`,boundingBox:{x:G,y:le+window.scrollY,width:Ne,height:Ie},isMultiSelect:!0})}oe(null)}else q&&(jn.current=!0);dn.current=null,Tt.current=null,eo(!1),Cn.current&&(Cn.current.innerHTML="")};return document.addEventListener("mouseup",v),()=>document.removeEventListener("mouseup",v)},[S,dt]);const fn=T.useCallback(v=>{var q;if(!Y)return;const z={id:Date.now().toString(),x:Y.x,y:Y.y,comment:v,element:Y.element,elementPath:Y.elementPath,timestamp:Date.now(),selectedText:Y.selectedText,boundingBox:Y.boundingBox,nearbyText:Y.nearbyText,cssClasses:Y.cssClasses,isMultiSelect:Y.isMultiSelect,isFixed:Y.isFixed,fullPath:Y.fullPath,accessibility:Y.accessibility,computedStyles:Y.computedStyles,nearbyElements:Y.nearbyElements};P(Z=>[...Z,z]),tn.current=z.id,setTimeout(()=>{tn.current=null},300),setTimeout(()=>{hr(Z=>new Set(Z).add(z.id))},250),d==null||d(z),bn(!0),setTimeout(()=>{Xe(null),bn(!1)},150),(q=window.getSelection())==null||q.removeAllRanges()},[Y,d]),qo=T.useCallback(()=>{bn(!0),setTimeout(()=>{Xe(null),bn(!1)},150)},[]),no=T.useCallback(v=>{const z=k.findIndex(Z=>Z.id===v),q=k[z];A(v),yr(Z=>new Set(Z).add(v)),q&&(f==null||f(q)),setTimeout(()=>{P(Z=>Z.filter(G=>G.id!==v)),yr(Z=>{const G=new Set(Z);return G.delete(v),G}),A(null),z<k.length-1&&(W(z),setTimeout(()=>W(null),200))},150)},[k,f]),Go=T.useCallback(v=>{I(v),de(null)},[]),Jo=T.useCallback(v=>{if(!y)return;const z={...y,comment:v};P(q=>q.map(Z=>Z.id===y.id?z:Z)),m==null||m(z),Qt(!0),setTimeout(()=>{I(null),Qt(!1)},150)},[y,m]),Zo=T.useCallback(()=>{Qt(!0),setTimeout(()=>{I(null),Qt(!1)},150)},[]),vr=T.useCallback(()=>{const v=k.length;if(v===0)return;w==null||w(k),ut(!0),ot(!0);const z=v*30+200;setTimeout(()=>{P([]),hr(new Set),localStorage.removeItem(ss(wt)),ut(!1)},z),setTimeout(()=>ot(!1),1500)},[wt,k,w]),el=T.useCallback(async()=>{const v=t0(k,wt,ae.outputDetail);if(v){if(M)try{await navigator.clipboard.writeText(v)}catch{}_==null||_(v),vt(!0),setTimeout(()=>vt(!1),2e3),ae.autoClearAfterCopy&&setTimeout(()=>vr(),500)}},[k,wt,ae.outputDetail,ae.autoClearAfterCopy,vr,M,_]);T.useEffect(()=>{if(!cn)return;const v=5,z=Z=>{const G=Z.clientX-cn.x,le=Z.clientY-cn.y,he=Math.sqrt(G*G+le*le);if(!en&&he>v&&Xn(!0),en||he>v){let be=cn.toolbarX+G,Fe=cn.toolbarY+le;const ke=20,fe=257,ve=44,Ve=44;if(S)be=Math.max(ke,Math.min(window.innerWidth-fe-ke,be));else{const Ne=fe-ve,Ie=ke-Ne,Ot=window.innerWidth-ke-Ne-ve;be=Math.max(Ie,Math.min(Ot,be))}Fe=Math.max(ke,Math.min(window.innerHeight-Ve-ke,Fe)),Gr({x:be,y:Fe})}},q=()=>{en&&(pr.current=!0,setTimeout(()=>{pr.current=!1},50)),Xn(!1),kn(null)};return document.addEventListener("mousemove",z),document.addEventListener("mouseup",q),()=>{document.removeEventListener("mousemove",z),document.removeEventListener("mouseup",q)}},[cn,en,S]);const cs=T.useCallback(v=>{if(v.target.closest("button")||v.target.closest(`.${j.settingsPanel}`))return;const z=v.currentTarget.parentElement;if(!z)return;const q=z.getBoundingClientRect(),Z=(Pe==null?void 0:Pe.x)??q.left,G=(Pe==null?void 0:Pe.y)??q.top,le=(Math.random()-.5)*10;as(le),kn({x:v.clientX,y:v.clientY,toolbarX:Z,toolbarY:G})},[Pe]);if(T.useEffect(()=>{if(!Pe)return;const v=()=>{let le=Pe.x,he=Pe.y;if(S)le=Math.max(20,Math.min(window.innerWidth-257-20,le));else{const ke=window.innerWidth-20-213-44;le=Math.max(-193,Math.min(ke,le))}he=Math.max(20,Math.min(window.innerHeight-44-20,he)),(le!==Pe.x||he!==Pe.y)&&Gr({x:le,y:he})};return v(),window.addEventListener("resize",v),()=>window.removeEventListener("resize",v)},[Pe,S]),T.useEffect(()=>{const v=z=>{z.key==="Escape"&&(Y||S&&N(!1))};return document.addEventListener("keydown",v),()=>document.removeEventListener("keydown",v)},[S,Y]),!pe)return null;const wr=k.length>0,De=k.filter(v=>!_r.has(v.id)),tl=k.filter(v=>_r.has(v.id)),kr=v=>{const le=v.x/100*window.innerWidth,he=typeof v.y=="string"?parseFloat(v.y):v.y,be={};window.innerHeight-he-22-10<80&&(be.top="auto",be.bottom="calc(100% + 10px)");const ke=le-200/2,fe=10;if(ke<fe){const ve=fe-ke;be.left=`calc(50% + ${ve}px)`}else if(ke+200>window.innerWidth-fe){const ve=ke+200-(window.innerWidth-fe);be.left=`calc(50% - ${ve}px)`}return be};return Np.createPortal(s.jsxs(s.Fragment,{children:[s.jsx("div",{className:j.toolbar,"data-feedback-toolbar":!0,style:Pe?{left:Pe.x,top:Pe.y,right:"auto",bottom:"auto"}:void 0,children:s.jsxs("div",{className:`${j.toolbarContainer} ${Te?"":j.light} ${S?j.expanded:j.collapsed} ${Kr?j.entrance:""} ${en?j.dragging:""}`,onClick:S?void 0:v=>{if(pr.current){v.preventDefault();return}N(!0)},onMouseDown:cs,role:S?void 0:"button",tabIndex:S?-1:0,title:S?void 0:"Start feedback mode",style:en?{transform:`scale(1.05) rotate(${Vn}deg)`,cursor:"grabbing"}:void 0,children:[s.jsxs("div",{className:`${j.toggleContent} ${S?j.hidden:j.visible}`,children:[s.jsx(Tp,{size:24}),wr&&s.jsx("span",{className:`${j.badge} ${S?j.fadeOut:""} ${Kr?j.entrance:""}`,style:{backgroundColor:ae.annotationColor},children:k.length})]}),s.jsxs("div",{className:`${j.controlsContent} ${S?j.visible:j.hidden} ${Pe&&Pe.y<100?j.tooltipBelow:""} ${Qo||un?j.tooltipsHidden:""}`,onMouseLeave:Xo,children:[s.jsxs("div",{className:`${j.buttonWrapper} ${Pe&&Pe.x<120?j.buttonWrapperAlignLeft:""}`,children:[s.jsx("button",{className:`${j.controlButton} ${Te?"":j.light}`,onClick:v=>{v.stopPropagation(),Zt(),us()},"data-active":ye,children:s.jsx(Ip,{size:24,isPaused:ye})}),s.jsxs("span",{className:j.buttonTooltip,children:[ye?"Resume animations":"Pause animations",s.jsx("span",{className:j.shortcut,children:"P"})]})]}),s.jsxs("div",{className:j.buttonWrapper,children:[s.jsx("button",{className:`${j.controlButton} ${Te?"":j.light}`,onClick:v=>{v.stopPropagation(),Zt(),D(!F)},disabled:!wr,children:s.jsx(Pp,{size:24,isOpen:F})}),s.jsxs("span",{className:j.buttonTooltip,children:[F?"Hide markers":"Show markers",s.jsx("span",{className:j.shortcut,children:"H"})]})]}),s.jsxs("div",{className:j.buttonWrapper,children:[s.jsx("button",{className:`${j.controlButton} ${Te?"":j.light}`,onClick:v=>{v.stopPropagation(),Zt(),el()},disabled:!wr,"data-active":at,children:s.jsx(zp,{size:24,copied:at})}),s.jsxs("span",{className:j.buttonTooltip,children:["Copy feedback",s.jsx("span",{className:j.shortcut,children:"C"})]})]}),s.jsxs("div",{className:j.buttonWrapper,children:[s.jsx("button",{className:`${j.controlButton} ${Te?"":j.light}`,onClick:v=>{v.stopPropagation(),Zt(),vr()},disabled:!wr,"data-danger":!0,children:s.jsx($p,{size:24})}),s.jsxs("span",{className:j.buttonTooltip,children:["Clear all",s.jsx("span",{className:j.shortcut,children:"X"})]})]}),s.jsxs("div",{className:j.buttonWrapper,children:[s.jsx("button",{className:`${j.controlButton} ${Te?"":j.light}`,onClick:v=>{v.stopPropagation(),Zt(),Xr(!un)},children:s.jsx(Dp,{size:24})}),s.jsx("span",{className:j.buttonTooltip,children:"Settings"})]}),s.jsx("div",{className:`${j.divider} ${Te?"":j.light}`}),s.jsxs("div",{className:`${j.buttonWrapper} ${Pe&&typeof window<"u"&&Pe.x>window.innerWidth-120?j.buttonWrapperAlignRight:""}`,children:[s.jsx("button",{className:`${j.controlButton} ${Te?"":j.light}`,onClick:v=>{v.stopPropagation(),Zt(),N(!1)},children:s.jsx(Op,{size:24})}),s.jsxs("span",{className:j.buttonTooltip,children:["Exit",s.jsx("span",{className:j.shortcut,children:"Esc"})]})]})]}),s.jsxs("div",{className:`${j.settingsPanel} ${Te?j.dark:j.light} ${dr?j.enter:j.exit}`,onClick:v=>v.stopPropagation(),style:Pe&&Pe.y<230?{bottom:"auto",top:"calc(100% + 0.5rem)"}:void 0,children:[s.jsxs("div",{className:j.settingsHeader,children:[s.jsxs("span",{className:j.settingsBrand,children:[s.jsx("span",{className:j.settingsBrandSlash,style:{color:ae.annotationColor,transition:"color 0.2s ease"},children:"/"}),"agentation"]}),s.jsxs("span",{className:j.settingsVersion,children:["v","1.3.1"]}),s.jsx("button",{className:j.themeToggle,onClick:()=>mr(!Te),title:Te?"Switch to light mode":"Switch to dark mode",children:Te?s.jsx(Rp,{size:14}):s.jsx(Bp,{size:14})})]}),s.jsx("div",{className:j.settingsSection,children:s.jsxs("div",{className:j.settingsRow,children:[s.jsxs("div",{className:`${j.settingsLabel} ${Te?"":j.light}`,children:["Output Detail",s.jsx("span",{className:j.helpIcon,"data-tooltip":"Controls how much detail is included in the copied output",children:s.jsx(Wc,{size:20})})]}),s.jsxs("button",{className:`${j.cycleButton} ${Te?"":j.light}`,onClick:()=>{const z=(Fo.findIndex(q=>q.value===ae.outputDetail)+1)%Fo.length;Ut(q=>({...q,outputDetail:Fo[z].value}))},children:[s.jsx("span",{className:j.cycleButtonText,children:(ro=Fo.find(v=>v.value===ae.outputDetail))==null?void 0:ro.label},ae.outputDetail),s.jsx("span",{className:j.cycleDots,children:Fo.map((v,z)=>s.jsx("span",{className:`${j.cycleDot} ${Te?"":j.light} ${ae.outputDetail===v.value?j.active:""}`},v.value))})]})]})}),s.jsxs("div",{className:j.settingsSection,children:[s.jsx("div",{className:`${j.settingsLabel} ${j.settingsLabelMarker} ${Te?"":j.light}`,children:"Marker Colour"}),s.jsx("div",{className:j.colorOptions,children:Zp.map(v=>s.jsx("div",{onClick:()=>Ut(z=>({...z,annotationColor:v.value})),style:{borderColor:ae.annotationColor===v.value?v.value:"transparent"},className:`${j.colorOptionRing} ${ae.annotationColor===v.value?j.selected:""}`,children:s.jsx("div",{className:`${j.colorOption} ${ae.annotationColor===v.value?j.selected:""}`,style:{backgroundColor:v.value},title:v.label})},v.value))})]}),s.jsxs("div",{className:j.settingsSection,children:[s.jsxs("label",{className:j.settingsToggle,children:[s.jsx("input",{type:"checkbox",id:"autoClearAfterCopy",checked:ae.autoClearAfterCopy,onChange:v=>Ut(z=>({...z,autoClearAfterCopy:v.target.checked}))}),s.jsx("label",{className:`${j.customCheckbox} ${ae.autoClearAfterCopy?j.checked:""}`,htmlFor:"autoClearAfterCopy",children:ae.autoClearAfterCopy&&s.jsx(Uc,{size:14})}),s.jsxs("span",{className:`${j.toggleLabel} ${Te?"":j.light}`,children:["Clear after output",s.jsx("span",{className:j.helpIcon,"data-tooltip":"Automatically clear annotations after copying",children:s.jsx(Wc,{size:20})})]})]}),s.jsxs("label",{className:j.settingsToggle,children:[s.jsx("input",{type:"checkbox",id:"blockInteractions",checked:ae.blockInteractions,onChange:v=>Ut(z=>({...z,blockInteractions:v.target.checked}))}),s.jsx("label",{className:`${j.customCheckbox} ${ae.blockInteractions?j.checked:""}`,htmlFor:"blockInteractions",children:ae.blockInteractions&&s.jsx(Uc,{size:14})}),s.jsx("span",{className:`${j.toggleLabel} ${Te?"":j.light}`,children:"Block page interactions"})]})]})]})]})}),s.jsxs("div",{className:j.markersLayer,"data-feedback-toolbar":!0,children:[x&&De.filter(v=>!v.isFixed).map((v,z)=>{const q=!L&&lt===v.id,Z=je===v.id,G=q||Z,le=v.isMultiSelect,he=le?"#34C759":ae.annotationColor,be=k.findIndex(fe=>fe.id===v.id),Fe=!Jr.has(v.id),ke=L?j.exit:Ge?j.clearing:Fe?j.enter:"";return s.jsxs("div",{className:`${j.marker} ${G?j.hovered:""} ${le?j.multiSelect:""} ${ke}`,"data-annotation-marker":!0,style:{left:`${v.x}%`,top:v.y,backgroundColor:G?void 0:he,animationDelay:L?`${(De.length-1-z)*20}ms`:`${z*20}ms`},onMouseEnter:()=>!L&&v.id!==tn.current&&de(v.id),onMouseLeave:()=>de(null),onClick:fe=>{fe.stopPropagation(),L||no(v.id)},onContextMenu:fe=>{fe.preventDefault(),fe.stopPropagation(),L||Go(v)},children:[G?s.jsx(Qc,{size:le?18:16}):s.jsx("span",{className:J!==null&&be>=J?j.renumber:void 0,children:be+1}),q&&!y&&s.jsxs("div",{className:`${j.markerTooltip} ${Te?"":j.light} ${j.enter}`,style:kr(v),children:[s.jsxs("span",{className:j.markerQuote,children:[v.element,v.selectedText&&` "${v.selectedText.slice(0,30)}${v.selectedText.length>30?"...":""}"`]}),s.jsx("span",{className:j.markerNote,children:v.comment})]})]},v.id)}),x&&!L&&tl.filter(v=>!v.isFixed).map(v=>{const z=v.isMultiSelect;return s.jsx("div",{className:`${j.marker} ${j.hovered} ${z?j.multiSelect:""} ${j.exit}`,"data-annotation-marker":!0,style:{left:`${v.x}%`,top:v.y},children:s.jsx(Qc,{size:z?12:10})},v.id)})]}),s.jsxs("div",{className:j.fixedMarkersLayer,"data-feedback-toolbar":!0,children:[x&&De.filter(v=>v.isFixed).map((v,z)=>{const q=De.filter(ve=>ve.isFixed),Z=!L&&lt===v.id,G=je===v.id,le=Z||G,he=v.isMultiSelect,be=he?"#34C759":ae.annotationColor,Fe=k.findIndex(ve=>ve.id===v.id),ke=!Jr.has(v.id),fe=L?j.exit:Ge?j.clearing:ke?j.enter:"";return s.jsxs("div",{className:`${j.marker} ${j.fixed} ${le?j.hovered:""} ${he?j.multiSelect:""} ${fe}`,"data-annotation-marker":!0,style:{left:`${v.x}%`,top:v.y,backgroundColor:le?void 0:be,animationDelay:L?`${(q.length-1-z)*20}ms`:`${z*20}ms`},onMouseEnter:()=>!L&&v.id!==tn.current&&de(v.id),onMouseLeave:()=>de(null),onClick:ve=>{ve.stopPropagation(),L||no(v.id)},onContextMenu:ve=>{ve.preventDefault(),ve.stopPropagation(),L||Go(v)},children:[le?s.jsx(Hc,{size:he?12:10}):s.jsx("span",{className:J!==null&&Fe>=J?j.renumber:void 0,children:Fe+1}),Z&&!y&&s.jsxs("div",{className:`${j.markerTooltip} ${Te?"":j.light} ${j.enter}`,style:kr(v),children:[s.jsxs("span",{className:j.markerQuote,children:[v.element,v.selectedText&&` "${v.selectedText.slice(0,30)}${v.selectedText.length>30?"...":""}"`]}),s.jsx("span",{className:j.markerNote,children:v.comment})]})]},v.id)}),x&&!L&&tl.filter(v=>v.isFixed).map(v=>{const z=v.isMultiSelect;return s.jsx("div",{className:`${j.marker} ${j.fixed} ${j.hovered} ${z?j.multiSelect:""} ${j.exit}`,"data-annotation-marker":!0,style:{left:`${v.x}%`,top:v.y},children:s.jsx(Hc,{size:z?12:10})},v.id)})]}),S&&s.jsxs("div",{className:j.overlay,"data-feedback-toolbar":!0,style:Y||y?{zIndex:99999}:void 0,children:[(Me==null?void 0:Me.rect)&&!Y&&!ge&&!dt&&s.jsx("div",{className:`${j.hoverHighlight} ${j.enter}`,style:{left:Me.rect.left,top:Me.rect.top,width:Me.rect.width,height:Me.rect.height,borderColor:`${ae.annotationColor}80`,backgroundColor:`${ae.annotationColor}0A`}}),lt&&!Y&&(()=>{const v=k.find(Z=>Z.id===lt);if(!(v!=null&&v.boundingBox))return null;const z=v.boundingBox,q=v.isMultiSelect;return s.jsx("div",{className:`${q?j.multiSelectOutline:j.singleSelectOutline} ${j.enter}`,style:{left:z.x,top:z.y-se,width:z.width,height:z.height,...q?{}:{borderColor:`${ae.annotationColor}99`,backgroundColor:`${ae.annotationColor}0D`}}})})(),Me&&!Y&&!ge&&!dt&&s.jsx("div",{className:`${j.hoverTooltip} ${j.enter}`,style:{left:Math.max(8,Math.min(We.x,window.innerWidth-100)),top:Math.max(We.y-32,8)},children:Me.element}),Y&&s.jsxs(s.Fragment,{children:[Y.boundingBox&&s.jsx("div",{className:`${Y.isMultiSelect?j.multiSelectOutline:j.singleSelectOutline} ${Kn?j.exit:j.enter}`,style:{left:Y.boundingBox.x,top:Y.boundingBox.y-se,width:Y.boundingBox.width,height:Y.boundingBox.height,...Y.isMultiSelect?{}:{borderColor:`${ae.annotationColor}99`,backgroundColor:`${ae.annotationColor}0D`}}}),s.jsx("div",{className:`${j.marker} ${j.pending} ${Y.isMultiSelect?j.multiSelect:""} ${Kn?j.exit:j.enter}`,style:{left:`${Y.x}%`,top:Y.clientY,backgroundColor:Y.isMultiSelect?"#34C759":ae.annotationColor},children:s.jsx(Lp,{size:12})}),s.jsx(Yc,{ref:Vo,element:Y.element,selectedText:Y.selectedText,computedStyles:Y.computedStylesObj,placeholder:Y.element==="Area selection"?"What should change in this area?":Y.isMultiSelect?"Feedback for this group of elements...":"What should change?",onSubmit:fn,onCancel:qo,isExiting:Kn,lightMode:!Te,accentColor:Y.isMultiSelect?"#34C759":ae.annotationColor,style:{left:Math.max(160,Math.min(window.innerWidth-160,Y.x/100*window.innerWidth)),...Y.clientY>window.innerHeight-290?{bottom:window.innerHeight-Y.clientY+20}:{top:Y.clientY+20}}})]}),y&&s.jsxs(s.Fragment,{children:[y.boundingBox&&s.jsx("div",{className:`${y.isMultiSelect?j.multiSelectOutline:j.singleSelectOutline} ${j.enter}`,style:{left:y.boundingBox.x,top:y.boundingBox.y-se,width:y.boundingBox.width,height:y.boundingBox.height,...y.isMultiSelect?{}:{borderColor:`${ae.annotationColor}99`,backgroundColor:`${ae.annotationColor}0D`}}}),s.jsx(Yc,{ref:Nn,element:y.element,selectedText:y.selectedText,computedStyles:Qp(y.computedStyles),placeholder:"Edit your feedback...",initialValue:y.comment,submitLabel:"Save",onSubmit:Jo,onCancel:Zo,isExiting:Zr,lightMode:!Te,accentColor:y.isMultiSelect?"#34C759":ae.annotationColor,style:(()=>{const v=y.isFixed?y.y:y.y-se;return{left:Math.max(160,Math.min(window.innerWidth-160,y.x/100*window.innerWidth)),...v>window.innerHeight-290?{bottom:window.innerHeight-v+20}:{top:v+20}}})()})]}),dt&&s.jsxs(s.Fragment,{children:[s.jsx("div",{ref:Sn,className:j.dragSelection}),s.jsx("div",{ref:Cn,className:j.highlightsContainer})]})]})]}),document.body)}const r0=T.lazy(()=>fm(()=>import("./Scene-CHUNCdGD.js"),[]).then(a=>({default:a.Scene})));function o0(){const{gameState:a}=cr(),[c,i]=T.useState(!1),[d,f]=T.useState(!1);return wm(),a==="menu"?s.jsx(ep,{}):s.jsxs("div",{className:"w-full h-full relative bg-background",children:[s.jsx(T.Suspense,{fallback:s.jsx(km,{}),children:s.jsx(r0,{})}),s.jsx(ap,{}),s.jsx(jp,{}),s.jsx(sp,{}),s.jsx(ip,{}),s.jsx(_p,{onOpenQuestionCreator:()=>i(!0),onOpenMathChallenge:()=>f(!0)}),s.jsx(up,{}),s.jsx(yp,{isOpen:c,onClose:()=>i(!1)}),s.jsx(wp,{isOpen:d,onClose:()=>f(!1)}),s.jsx(kp,{}),s.jsx(Sp,{}),s.jsx(n0,{})]})}um.createRoot(document.getElementById("root")).render(s.jsx(T.StrictMode,{children:s.jsx(o0,{})}));export{od as C,Uo as X,Ji as a,um as b,ie as c,Qr as d,Wo as e,ta as f,tm as g,we as h,s0 as i,s as j,i0 as k,a0 as l,vp as m,Tm as n,T as r,xt as u,l0 as w};
