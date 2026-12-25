(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function t(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var n={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},r={duration:.5,overwrite:!1,delay:0},i,a,o,s=1e8,c=1/s,l=Math.PI*2,u=l/4,d=0,f=Math.sqrt,p=Math.cos,m=Math.sin,h=function(e){return typeof e==`string`},g=function(e){return typeof e==`function`},_=function(e){return typeof e==`number`},v=function(e){return e===void 0},y=function(e){return typeof e==`object`},b=function(e){return e!==!1},x=function(){return typeof window<`u`},S=function(e){return g(e)||h(e)},C=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},w=Array.isArray,T=/random\([^)]+\)/g,E=/,\s*/g,D=/(?:-?\.?\d|\.)+/gi,O=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,k=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,A=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,j=/[+-]=-?[.\d]+/,M=/[^,'"\[\]\s]+/gi,N=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,P,F,I,L,R={},ee={},te,ne=function(e){return(ee=tt(e,R))&&xa},re=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},ie=function(e,t){return!t&&console.warn(e)},ae=function(e,t){return e&&(R[e]=t)&&ee&&(ee[e]=t)||R},oe=function(){return 0},se={suppressEvents:!0,isStart:!0,kill:!1},ce={suppressEvents:!0,kill:!1},le={suppressEvents:!0},ue={},de=[],fe={},pe,me={},he={},ge=30,_e=[],ve=``,ye=function(e){var t=e[0],n,r;if(y(t)||g(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=_e.length;r--&&!_e[r].targetTest(t););n=_e[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ii(e[r],n)))||e.splice(r,1);return e},z=function(e){return e._gsap||ye(fn(e))[0]._gsap},be=function(e,t,n){return(n=e[t])&&g(n)?e[t]():v(n)&&e.getAttribute&&e.getAttribute(t)||n},B=function(e,t){return(e=e.split(`,`)).forEach(t)||e},V=function(e){return Math.round(e*1e5)/1e5||0},H=function(e){return Math.round(e*1e7)/1e7||0},xe=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},U=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},W=function(){var e=de.length,t=de.slice(0),n,r;for(fe={},de.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Se=function(e){return!!(e._initted||e._startAt||e.add)},Ce=function(e,t,n,r){de.length&&!a&&W(),e.render(t,n,r||!!(a&&t<0&&Se(e))),de.length&&!a&&W()},we=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(M).length<2?t:h(e)?e.trim():e},Te=function(e){return e},Ee=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},et=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},tt=function(e,t){for(var n in t)e[n]=t[n];return e},nt=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=y(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},rt=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},it=function(e){var t=e.parent||P,n=e.keyframes?et(w(e.keyframes)):Ee;if(b(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},at=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},ot=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},st=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},ct=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},lt=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},ut=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},dt=function(e,t,n,r){return e._startAt&&(a?e._startAt.revert(ce):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},ft=function e(t){return!t||t._ts&&e(t.parent)},pt=function(e){return e._repeat?mt(e._tTime,e=e.duration()+e._rDelay)*e:0},mt=function(e,t){var n=Math.floor(e=H(e/t));return e&&n===e?n-1:n},ht=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},gt=function(e){return e._end=H(e._start+(e._tDur/Math.abs(e._ts||e._rts||c)||0))},_t=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=H(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),gt(e),n._dirty||lt(n,e)),e},vt=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=ht(e.rawTime(),t),!t._dur||on(0,t.totalDuration(),n)-t._tTime>c)&&t.render(n,!0),lt(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-c}},yt=function(e,t,n,r){return t.parent&&ct(t),t._start=H((_(n)?n:!n&&Ct(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==P?nn(e,n,t):e._time)+t._delay),t._end=H(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ot(e,t,`_first`,`_last`,e._sort?`_start`:0),Ct(t)||(e._recent=t),r||vt(e,t),e._ts<0&&_t(e,e._tTime),e},bt=function(e,t){return(R.ScrollTrigger||re(`scrollTrigger`,t))&&R.ScrollTrigger.create(t,e)},xt=function(e,t,n,r,i){if(pi(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!a&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&pe!==_r.frame)return de.push(e),e._lazy=[i,r],1},St=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},Ct=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},wt=function(e,t,n,r){var i=e.ratio,o=t<0||!t&&(!e._start&&St(e)&&(e._initted||!Ct(e))||(e._ts<0||e._dp._ts<0)&&!Ct(e))?0:1,s=e._rDelay,l=0,u,d,f;if(s&&e._repeat&&(l=on(0,e._tDur,t),d=mt(l,s),e._yoyo&&d&1&&(o=1-o),d!==mt(e._tTime,s)&&(i=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==i||a||r||e._zTime===c||!t&&e._zTime){if(!e._initted&&xt(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?c:0),n||=t&&!f,e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,u=e._pt;u;)u.r(o,u.d),u=u._next;t<0&&dt(e,t,n,!0),e._onUpdate&&!n&&nr(e,`onUpdate`),l&&e._repeat&&!n&&e.parent&&nr(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ct(e,1),!n&&!a&&(nr(e,o?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},Tt=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},Et=function(e,t,n,r){var i=e._repeat,a=H(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:H(a*(i+1)+e._rDelay*i):a,o>0&&!r&&_t(e,e._tTime=e._tDur*o),e.parent&&gt(e),n||lt(e.parent,e),e},en=function(e){return e instanceof oi?lt(e):Et(e,e._dur)},tn={_start:0,endTime:oe,totalDuration:oe},nn=function e(t,n,r){var i=t.labels,a=t._recent||tn,o=t.duration()>=s?a.endTime(!1):t._dur,c,l,u;return h(n)&&(isNaN(n)||n in i)?(l=n.charAt(0),u=n.substr(-1)===`%`,c=n.indexOf(`=`),l===`<`||l===`>`?(c>=0&&(n=n.replace(/=/,``)),(l===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(u?(c<0?a:r).totalDuration()/100:1)):c<0?(n in i||(i[n]=o),i[n]):(l=parseFloat(n.charAt(c-1)+n.substr(c+1)),u&&r&&(l=l/100*(w(r)?r[0]:r).totalDuration()),c>1?e(t,n.substr(0,c-1),r)+l:o+l)):n==null?o:+n},rn=function(e,t,n){var r=_(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=b(s.vars.inherit)&&s.parent;a.immediateRender=b(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new bi(t[0],a,t[i+1])},an=function(e,t){return e||e===0?t(e):t},on=function(e,t,n){return n<e?e:n>t?t:n},sn=function(e,t){return!h(e)||!(t=N.exec(e))?``:t[1]},cn=function(e,t,n){return an(n,function(n){return on(e,t,n)})},ln=[].slice,un=function(e,t){return e&&y(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&y(e[0]))&&!e.nodeType&&e!==F},dn=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return h(e)&&!t||un(e,1)?(r=n).push.apply(r,fn(e)):n.push(e)})||n},fn=function(e,t,n){return o&&!t&&o.selector?o.selector(e):h(e)&&!n&&(I||!vr())?ln.call((t||L).querySelectorAll(e),0):w(e)?dn(e,n):un(e)?ln.call(e,0):e?[e]:[]},pn=function(e){return e=fn(e)[0]||ie(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return fn(t,n.querySelectorAll?n:n===e?ie(`Invalid scope`)||L.createElement(`div`):e)}},mn=function(e){return e.sort(function(){return .5-Math.random()})},hn=function(e){if(g(e))return e;var t=y(e)?e:{each:e},n=Er(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,c=isNaN(r)||o,l=t.axis,u=r,d=r;return h(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!o&&c&&(u=r[0],d=r[1]),function(e,o,p){var m=(p||t).length,h=a[m],g,_,v,y,b,x,S,C,w;if(!h){if(!(w=t.grid===`auto`?0:(t.grid||[1,s])[1])){for(S=-s;S<(S=p[w++].getBoundingClientRect().left)&&w<m;);w<m&&w--}for(h=a[m]=[],g=c?Math.min(w,m)*u-.5:r%w,_=w===s?0:c?m*d/w-.5:r/w|0,S=0,C=s,x=0;x<m;x++)v=x%w-g,y=_-(x/w|0),h[x]=b=l?Math.abs(l===`y`?y:v):f(v*v+y*y),b>S&&(S=b),b<C&&(C=b);r===`random`&&mn(h),h.max=S-C,h.min=C,h.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(w>m?m-1:l?l===`y`?m/w:w:Math.max(w,m/w))||0)*(r===`edges`?-1:1),h.b=m<0?i-m:i,h.u=sn(t.amount||t.each)||0,n=n&&m<0?Tr(n):n}return m=(h[e]-h.min)/h.max||0,H(h.b+(n?n(m):m)*h.v)+h.u}},gn=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=H(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(_(n)?0:sn(n))}},_n=function(e,t){var n=w(e),r,i;return!n&&y(e)&&(r=n=e.radius||s,e.values?(e=fn(e.values),(i=!_(e[0]))&&(r*=r)):e=gn(e.increment)),an(t,n?g(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=s,c=0,l=e.length,u,d;l--;)i?(u=e[l].x-n,d=e[l].y-a,u=u*u+d*d):u=Math.abs(e[l]-n),u<o&&(o=u,c=l);return c=!r||o<=r?e[c]:t,i||c===t||_(t)?c:c+sn(t)}:gn(e))},vn=function(e,t,n,r){return an(w(e)?!t:n===!0?!!(n=0):!r,function(){return w(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},yn=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},bn=function(e,t){return function(n){return e(parseFloat(n))+(t||sn(n))}},xn=function(e,t,n){return En(e,t,0,1,n)},Sn=function(e,t,n){return an(n,function(n){return e[~~t(n)]})},Cn=function e(t,n,r){var i=n-t;return w(t)?Sn(t,e(0,t.length),n):an(r,function(e){return(i+(e-t)%i)%i+t})},wn=function e(t,n,r){var i=n-t,a=i*2;return w(t)?Sn(t,e(0,t.length-1),n):an(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},Tn=function(e){return e.replace(T,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(E);return vn(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},En=function(e,t,n,r,i){var a=t-e,o=r-n;return an(i,function(t){return n+((t-e)/a*o||0)})},er=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=h(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(w(t)&&!w(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=tt(w(t)?[]:{},t));if(!u){for(c in n)ci.call(s,t,c,`get`,n[c]);a=function(e){return na(e,s)||(o?t.p:t)}}}return an(r,a)},tr=function(e,t,n){var r=e.labels,i=s,a,o,c;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(c=a,i=o);return c},nr=function(e,t,n){var r=e.vars,i=r[t],a=o,s=e._ctx,c,l,u;if(i)return c=r[t+`Params`],l=r.callbackScope||e,n&&de.length&&W(),s&&(o=s),u=c?i.apply(l,c):i.call(l),o=a,u},rr=function(e){return ct(e),e.scrollTrigger&&e.scrollTrigger.kill(!!a),e.progress()<1&&nr(e,`onInterrupt`),e},ir,ar=[],or=function(e){if(e){if(e=!e.name&&e.default||e,x()||e.headless){var t=e.name,n=g(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:oe,render:na,add:ci,kill:ia,modifier:ra,rawVars:0},a={targetTest:0,get:0,getSetter:Ti,aliases:{},register:0};if(vr(),e!==r){if(me[t])return;Ee(r,Ee(rt(e,i),a)),tt(r.prototype,tt(i,rt(e,a))),me[r.prop=t]=r,e.targetTest&&(_e.push(r),ue[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}ae(t,r),e.register&&e.register(xa,r,sa)}else ar.push(e)}},sr=255,cr={aqua:[0,sr,sr],lime:[0,sr,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,sr],navy:[0,0,128],white:[sr,sr,sr],olive:[128,128,0],yellow:[sr,sr,0],orange:[sr,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[sr,0,0],pink:[sr,192,203],cyan:[0,sr,sr],transparent:[sr,sr,sr,0]},lr=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*sr+.5|0},ur=function(e,t,n){var r=e?_(e)?[e>>16,e>>8&sr,e&sr]:0:cr.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),cr[e])r=cr[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&sr,r&sr,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&sr,e&sr]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(D),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=lr(s+1/3,i,a),r[1]=lr(s,i,a),r[2]=lr(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(O),n&&r.length<4&&(r[3]=1),r}else r=e.match(D)||cr.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/sr,a=r[1]/sr,o=r[2]/sr,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},dr=function(e){var t=[],n=[],r=-1;return e.split(pr).forEach(function(e){var i=e.match(k)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},fr=function(e,t,n){var r=``,i=(e+r).match(pr),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=ur(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=dr(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(pr,`1`).split(k),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(pr),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},pr=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in cr)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),mr=/hsl[a]?\(/,hr=function(e){var t=e.join(` `),n;if(pr.lastIndex=0,pr.test(t))return n=mr.test(t),e[1]=fr(e[1],n),e[0]=fr(e[0],n,dr(e[1])),!0},gr,_r=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){te&&(!I&&x()&&(F=I=window,L=F.document||{},R.gsap=xa,(F.gsapVersions||(F.gsapVersions=[])).push(xa.version),ne(ee||F.GreenSockGlobals||!F.gsap&&F||{}),ar.forEach(or)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},gr=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),gr=0,l=oe},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),vr(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),vr=function(){return!gr&&_r.wake()},yr={},br=/^[\d.\-M][\d.\-,\s]/,xr=/["']/g,Sr=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(xr,``).trim():+c,r=s.substr(o+1).trim();return t},Cr=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},wr=function(e){var t=(e+``).split(`(`),n=yr[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[Sr(t[1])]:Cr(e).split(`,`).map(we)):yr._CE&&br.test(e)?yr._CE(``,e):n},Tr=function(e){return function(t){return 1-e(1-t)}},Er=function(e,t){return e&&(g(e)?e:yr[e]||wr(e))||t},ei=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return B(e,function(e){for(var t in yr[e]=R[e]=i,yr[a=e.toLowerCase()]=n,i)yr[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=yr[e+`.`+t]=i[t]}),i},ti=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ni=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/l*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*m((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:ti(s);return a=l/a,c.config=function(n,r){return e(t,n,r)},c},ri=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:ti(r);return i.config=function(n){return e(t,n)},i};B(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;ei(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),yr.Linear.easeNone=yr.none=yr.Linear.easeIn,ei(`Elastic`,ni(`in`),ni(`out`),ni()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};ei(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),ei(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),ei(`Circ`,function(e){return-(f(1-e*e)-1)}),ei(`Sine`,function(e){return e===1?1:-p(e*u)+1}),ei(`Back`,ri(`in`),ri(`out`),ri()),yr.SteppedEase=yr.steps=R.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-c;return function(e){return((r*on(0,a,e)|0)+i)*n}}},r.ease=yr[`quad.out`],B(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return ve+=e+`,`+e+`Params,`});var ii=function(e,t){this.id=d++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:be,this.set=t?t.getSetter:Ti},ai=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Et(this,+e.duration,1,1),this.data=e.data,o&&(this._ctx=o,o.data.push(this)),gr||_r.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,Et(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(vr(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(_t(this,e),!n._dp||n.parent||vt(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&yt(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===c||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),Ce(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+pt(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+pt(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?mt(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-c?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?ht(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-c?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(on(-Math.abs(this._delay),i,n),t!==!1),gt(this),ut(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{vr(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==c,r;if(n)for(this._tTime-=c,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+c){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=H(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&yt(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(b(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ht(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=le);var t=a;return a=e,Se(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),a=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,en(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,en(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(nn(this,e),b(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,b(t)),this._dur||(this._zTime=-c),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-c:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-c,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-c)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=g(e)?e:Te,a=function(){var e=t.then;t.then=null,n&&n(),g(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){rr(this)},e}();Ee(ai.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-c,_prom:0,_ps:!1,_rts:1});var oi=function(r){t(i,r);function i(t,n){var i;return t===void 0&&(t={}),i=r.call(this,t)||this,i.labels={},i.smoothChildTiming=!!t.smoothChildTiming,i.autoRemoveChildren=!!t.autoRemoveChildren,i._sort=b(t.sortChildren),P&&yt(t.parent||P,e(i),n),t.reversed&&i.reverse(),t.paused&&i.paused(!0),t.scrollTrigger&&bt(e(i),t.scrollTrigger),i}var o=i.prototype;return o.to=function(e,t,n){return rn(0,arguments,this),this},o.from=function(e,t,n){return rn(1,arguments,this),this},o.fromTo=function(e,t,n,r){return rn(2,arguments,this),this},o.set=function(e,t,n){return t.duration=0,t.parent=this,it(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new bi(e,t,nn(this,n),1),this},o.call=function(e,t,n){return yt(this,bi.delayedCall(0,e,t),n)},o.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new bi(e,n,nn(this,i)),this},o.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,it(n).immediateRender=b(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},o.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,it(r).immediateRender=b(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},o.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,o=this._dur,s=e<=0?0:H(e),l=this._zTime<0!=e<0&&(this._initted||!o),u,d,f,p,m,h,g,_,v,y,b,x;if(this!==P&&s>i&&e>=0&&(s=i),s!==this._tTime||n||l){if(r!==this._time&&o&&(s+=this._time-r,e+=this._time-r),u=s,v=this._start,_=this._ts,h=!_,l&&(o||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(b=this._yoyo,m=o+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(m*100+e,t,n);if(u=H(s%m),s===i?(p=this._repeat,u=o):(y=H(s/m),(p=~~y)&&p===y&&(u=o,p--),u>o&&(u=o)),y=mt(this._tTime,m),!r&&this._tTime&&y!==p&&this._tTime-y*m-this._dur<=0&&(y=p),b&&p&1&&(u=o-u,x=1),p!==y&&!this._lock){var S=b&&y&1,C=S===(b&&p&1);if(p<y&&(S=!S),r=S?0:s%o?o:s,this._lock=1,this.render(r||(x?0:H(p*m)),t,!o)._lock=0,this._tTime=s,!t&&this.parent&&nr(this,`onRepeat`),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,y=p),r&&r!==this._time||h!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(o=this._dur,i=this._tDur,C&&(this._lock=2,r=S?o:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!h))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=Tt(this,H(r),H(u)))&&(s-=u-(u=g._start)),this._tTime=s,this._time=u,this._act=!!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&s&&o&&!t&&!y&&(nr(this,`onStart`),this._tTime!==s))return this;if(u>=r&&e>=0)for(d=this._first;d;){if(f=d._next,(d._act||u>=d._start)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,t,n),u!==this._time||!this._ts&&!h){g=0,f&&(s+=this._zTime=-c);break}}d=f}else{d=this._last;for(var w=e<0?e:u;d;){if(f=d._prev,(d._act||w<=d._end)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(w-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(w-d._start)*d._ts,t,n||a&&Se(d)),u!==this._time||!this._ts&&!h){g=0,f&&(s+=this._zTime=w?-c:c);break}}d=f}}if(g&&!t&&(this.pause(),g.render(u>=r?0:-c)._zTime=u>=r?1:-1,this._ts))return this._start=v,gt(this),this.render(e,t,n);this._onUpdate&&!t&&nr(this,`onUpdate`,!0),(s===i&&this._tTime>=this.totalDuration()||!s&&r)&&(v!==this._start&&Math.abs(_)===Math.abs(this._ts)||this._lock||((e||!o)&&(s===i&&this._ts>0||!s&&this._ts<0)&&ct(this,1),t||e<0&&!r||!s&&!r&&i||(nr(this,s===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom())))}return this},o.add=function(e,t){var n=this;if(_(t)||(t=nn(this,t,e)),!(e instanceof ai)){if(w(e))return e.forEach(function(e){return n.add(e,t)}),this;if(h(e))return this.addLabel(e,t);if(g(e))e=bi.delayedCall(0,e);else return this}return this===e?this:yt(this,e,t)},o.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-s);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof bi?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},o.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},o.remove=function(e){return h(e)?this.removeLabel(e):g(e)?this.killTweensOf(e):(e.parent===this&&st(this,e),e===this._recent&&(this._recent=this._last),lt(this))},o.totalTime=function(e,t){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=H(_r.time-(this._ts>0?e/this._ts:(this.totalDuration()-e)/-this._ts))),r.prototype.totalTime.call(this,e,t),this._forcing=0,this):this._tTime},o.addLabel=function(e,t){return this.labels[e]=nn(this,t),this},o.removeLabel=function(e){return delete this.labels[e],this},o.addPause=function(e,t,n){var r=bi.delayedCall(0,t||oe,n);return r.data=`isPause`,this._hasPause=1,yt(this,r,nn(this,e))},o.removePause=function(e){var t=this._first;for(e=nn(this,e);t;)t._start===e&&t.data===`isPause`&&ct(t),t=t._next},o.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)di!==r[i]&&r[i].kill(e,t);return this},o.getTweensOf=function(e,t){for(var n=[],r=fn(e),i=this._first,a=_(t),o;i;)i instanceof bi?U(i._targets,r)&&(a?(!di||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},o.tweenTo=function(e,t){t||={};var n=this,r=nn(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,l=i.immediateRender,u,d=bi.to(n,Ee({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||c,onStart:function(){if(n.pause(),!u){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());d._dur!==e&&Et(d,e,0,1).render(d._time,!0,!0),u=1}o&&o.apply(d,s||[])}},t));return l?d.render(0):d},o.tweenFromTo=function(e,t,n){return this.tweenTo(t,Ee({startAt:{time:nn(this,e)}},n))},o.recent=function(){return this._recent},o.nextLabel=function(e){return e===void 0&&(e=this._time),tr(this,nn(this,e))},o.previousLabel=function(e){return e===void 0&&(e=this._time),tr(this,nn(this,e),1)},o.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+c)},o.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=H(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return lt(this)},o.invalidate=function(e){var t=this._first;for(this._lock=0;t;)t.invalidate(e),t=t._next;return r.prototype.invalidate.call(this,e)},o.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),lt(this)},o.totalDuration=function(e){var t=0,n=this,r=n._last,i=s,a,o,c;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(c=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,yt(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!c&&!n._dp||c&&c.smoothChildTiming)&&(n._start+=H(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;Et(n,n===P&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},i.updateRoot=function(e){if(P._ts&&(Ce(P,ht(e,P)),pe=_r.frame),_r.frame>=ge){ge+=n.autoSleep||120;var t=P._first;if((!t||!t._ts)&&n.autoSleep&&_r._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||_r.sleep()}}},i}(ai);Ee(oi.prototype,{_lock:0,_hasPause:0,_forcing:0});var si=function(e,t,n,r,i,a,o){var s=new sa(this._pt,e,t,0,1,ta,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=Tn(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(A)||[];u=A.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?xe(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=A.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(j.test(r)||g)&&(s.e=0),this._pt=s,s},ci=function(e,t,r,i,a,o,s,c,l,u){g(i)&&(i=i(a||0,e,o));var d=e[t],f=r===`get`?g(d)?l?e[t.indexOf(`set`)||!g(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](l):e[t]():d:r,p=g(d)?l?Ci:Si:xi,m;if(h(i)&&(~i.indexOf(`random(`)&&(i=Tn(i)),i.charAt(1)===`=`&&((m=xe(f,i)+(sn(f)||0))||m===0)&&(i=m)),!u||f!==i||fi)return!isNaN(f*i)&&i!==``?(m=new sa(this._pt,e,t,+f||0,i-(f||0),typeof d==`boolean`?ea:Ei,0,p),l&&(m.fp=l),s&&m.modifier(s,this,e),this._pt=m):(!d&&!(t in e)&&re(t,i),si.call(this,e,t,f,i,p,c||n.stringFilter,l))},li=function(e,t,n,r,i){if(g(e)&&(e=_i(e,i,t,n,r)),!y(e)||e.style&&e.nodeType||w(e)||C(e))return h(e)?_i(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=_i(e[o],i,t,n,r);return a},ui=function(e,t,n,r,i,a){var o,s,c,l;if(me[e]&&(o=new me[e]).init(i,o.rawVars?t[e]:li(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new sa(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==ir))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},di,fi,pi=function e(t,n,o){var l=t.vars,u=l.ease,d=l.startAt,f=l.immediateRender,p=l.lazy,m=l.onUpdate,h=l.runBackwards,g=l.yoyoEase,_=l.keyframes,v=l.autoRevert,y=t._dur,x=t._startAt,S=t._targets,C=t.parent,w=C&&C.data===`nested`?C.vars.targets:S,T=t._overwrite===`auto`&&!i,E=t.timeline,D=l.easeReverse||g,O,k,A,j,M,N,F,I,L,R,ee,te,ne;if(!E||_&&u||(u=`none`),t._ease=Er(u,r.ease),t._rEase=D&&(Er(D)||t._ease),t._from=!E&&!!l.runBackwards,t._from&&(t.ratio=1),!E||_&&!l.stagger){if(I=S[0]?z(S[0]).harness:0,te=I&&l[I.prop],O=rt(l,ue),x&&(x._zTime<0&&x.progress(1),n<0&&h&&f&&!v?x.render(-1,!0):x.revert(h&&y?ce:se),x._lazy=0),d){if(ct(t._startAt=bi.set(S,Ee({data:`isStart`,overwrite:!1,parent:C,immediateRender:!0,lazy:!x&&b(p),startAt:null,delay:0,onUpdate:m&&function(){return nr(t,`onUpdate`)},stagger:0},d))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a||!f&&!v)&&t._startAt.revert(ce),f&&y&&n<=0&&o<=0){n&&(t._zTime=n);return}}else if(h&&y&&!x){if(n&&(f=!1),A=Ee({overwrite:!1,data:`isFromStart`,lazy:f&&!x&&b(p),immediateRender:f,stagger:0,parent:C},O),te&&(A[I.prop]=te),ct(t._startAt=bi.set(S,A)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a?t._startAt.revert(ce):t._startAt.render(-1,!0)),t._zTime=n,!f)e(t._startAt,c,c);else if(!n)return}for(t._pt=t._ptCache=0,p=y&&b(p)||p&&!y,k=0;k<S.length;k++){if(M=S[k],F=M._gsap||ye(S)[k]._gsap,t._ptLookup[k]=R={},fe[F.id]&&de.length&&W(),ee=w===S?k:w.indexOf(M),I&&(L=new I).init(M,te||O,t,ee,w)!==!1&&(t._pt=j=new sa(t._pt,M,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(e){R[e]=j}),L.priority&&(N=1)),!I||te)for(A in O)me[A]&&(L=ui(A,O,t,ee,M,w))?L.priority&&(N=1):R[A]=j=ci.call(t,M,A,`get`,O[A],ee,w,0,l.stringFilter);t._op&&t._op[k]&&t.kill(M,t._op[k]),T&&t._pt&&(di=t,P.killTweensOf(M,R,t.globalTime(n)),ne=!t.parent,di=0),t._pt&&p&&(fe[F.id]=1)}N&&oa(t),t._onInit&&t._onInit(t)}t._onUpdate=m,t._initted=(!t._op||t._pt)&&!ne,_&&n<=0&&E.render(s,!0,!0)},mi=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return fi=1,e.vars[t]=`+=0`,pi(e,o),fi=0,s?ie(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=V(n)+sn(u.e)),u.b&&(u.b=l.s+sn(u.b))},hi=function(e,t){var n=e[0]?z(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=tt({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},gi=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(w(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},_i=function(e,t,n,r,i){return g(e)?e.call(t,n,r,i):h(e)&&~e.indexOf(`random(`)?Tn(e):e},vi=ve+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,yi={};B(vi+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return yi[e]=1}),vi=vi.split(`,`);var bi=function(r){t(o,r);function o(t,a,o,s){var l;typeof a==`number`&&(o.duration=a,a=o,o=null),l=r.call(this,s?a:it(a))||this;var u=l.vars,d=u.duration,f=u.delay,p=u.immediateRender,m=u.stagger,h=u.overwrite,g=u.keyframes,v=u.defaults,x=u.scrollTrigger,T=a.parent||P,E=(w(t)||C(t)?_(t[0]):`length`in a)?[t]:fn(t),D,O,k,A,j,M,N,F;if(l._targets=E.length?ye(E):ie(`GSAP target `+t+` not found. https://gsap.com`,!n.nullTargetWarn)||[],l._ptLookup=[],l._overwrite=h,g||m||S(d)||S(f)){a=l.vars;var I=a.easeReverse||a.yoyoEase;if((D=l.timeline=new oi({data:`nested`,defaults:v||{},targets:T&&T.data===`nested`?T.vars.targets:E})).kill(),D.parent=D._dp=e(l),D._start=0,m||S(d)||S(f)){if(A=E.length,N=m&&hn(m),y(m))for(j in m)~vi.indexOf(j)&&(F||={},F[j]=m[j]);for(O=0;O<A;O++)k=rt(a,yi),k.stagger=0,I&&(k.easeReverse=I),F&&tt(k,F),M=E[O],k.duration=+_i(d,e(l),O,M,E),k.delay=(+_i(f,e(l),O,M,E)||0)-l._delay,!m&&A===1&&k.delay&&(l._delay=f=k.delay,l._start+=f,k.delay=0),D.to(M,k,N?N(O,M,E):0),D._ease=yr.none;D.duration()?d=f=0:l.timeline=0}else if(g){it(Ee(D.vars.defaults,{ease:`none`})),D._ease=Er(g.ease||a.ease||`none`);var L=0,R,ee,te;if(w(g))g.forEach(function(e){return D.to(E,e,`>`)}),D.duration();else{for(j in k={},g)j===`ease`||j===`easeEach`||gi(j,g[j],k,g.easeEach);for(j in k)for(R=k[j].sort(function(e,t){return e.t-t.t}),O=L=0;O<R.length;O++)ee=R[O],te={ease:ee.e,duration:(ee.t-(O?R[O-1].t:0))/100*d},te[j]=ee.v,D.to(E,te,L),L+=te.duration;D.duration()<d&&D.to({},{duration:d-D.duration()})}}d||l.duration(d=D.duration())}else l.timeline=0;return h===!0&&!i&&(di=e(l),P.killTweensOf(E),di=0),yt(T,e(l),o),a.reversed&&l.reverse(),a.paused&&l.paused(!0),(p||!d&&!g&&l._start===H(T._time)&&b(p)&&ft(e(l))&&T.data!==`nested`)&&(l._tTime=-c,l.render(Math.max(0,-f)||0)),x&&bt(e(l),x),l}var s=o.prototype;return s.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-c&&!o?i:e<c?0:e,l,u,d,f,p,m,h,g;if(!a)wt(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(l=s,g=this.timeline,this._repeat){if(f=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(f*100+e,t,n);if(l=H(s%f),s===i?(d=this._repeat,l=a):(p=H(s/f),(d=~~p)&&d===p?(l=a,d--):l>a&&(l=a)),(m=this._yoyo&&d&1)&&(l=a-l),p=mt(this._tTime,f),l===r&&!n&&this._initted&&d===p)return this._tTime=s,this;d!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&l!==f&&this._initted&&(this._lock=n=1,this.render(H(f*d),!0).invalidate()._lock=0)}if(!this._initted){if(xt(this,o?e:l,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&d!==p))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var _=l<r;if(_!==this._inv){var v=_?r:a-r;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=v?(_?-1:1)/v:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((l-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(l/a);if(this._from&&(this.ratio=h=1-h),this._tTime=s,this._time=l,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!p&&(nr(this,`onStart`),this._tTime!==s))return this;for(u=this._pt;u;)u.r(h,u.d),u=u._next;g&&g.render(e<0?e:g._dur*g._ease(l/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&dt(this,e,t,n),nr(this,`onUpdate`)),this._repeat&&d!==p&&this.vars.onRepeat&&!t&&this.parent&&nr(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&dt(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&ct(this,1),!t&&(!o||r)&&(s||r||m)&&(nr(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},s.targets=function(){return this._targets},s.invalidate=function(e){return e&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(e),r.prototype.invalidate.call(this,e)},s.resetTo=function(e,t,n,r,i){gr||_r.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||pi(this,a),o=this._ease(a/this._dur),mi(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(_t(this,0),this.parent||ot(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},s.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?rr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!a),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,di&&di.vars.overwrite!==!0)._first||rr(this),this.parent&&n!==this.timeline.totalDuration()&&Et(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?fn(e):r,o=this._ptLookup,s=this._pt,c,l,u,d,f,p,m;if((!t||t===`all`)&&at(r,i))return t===`all`&&(this._pt=0),rr(this);for(c=this._op=this._op||[],t!==`all`&&(h(t)&&(f={},B(t,function(e){return f[e]=1}),t=f),t=hi(r,t)),m=r.length;m--;)if(~i.indexOf(r[m]))for(f in l=o[m],t===`all`?(c[m]=t,d=l,u={}):(u=c[m]=c[m]||{},d=t),d)(p=l&&l[f])&&(`kill`in p.d&&p.d.kill(f)!==!0||st(this,p,`_pt`),delete l[f]),u!==`all`&&(u[f]=1);return this._initted&&!this._pt&&s&&rr(this),this},o.to=function(e,t){return new o(e,t,arguments[2])},o.from=function(e,t){return rn(1,arguments)},o.delayedCall=function(e,t,n,r){return new o(t,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:t,onReverseComplete:t,onCompleteParams:n,onReverseCompleteParams:n,callbackScope:r})},o.fromTo=function(e,t,n){return rn(2,arguments)},o.set=function(e,t){return t.duration=0,t.repeatDelay||(t.repeat=0),new o(e,t)},o.killTweensOf=function(e,t,n){return P.killTweensOf(e,t,n)},o}(ai);Ee(bi.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),B(`staggerTo,staggerFrom,staggerFromTo`,function(e){bi[e]=function(){var t=new oi,n=ln.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var xi=function(e,t,n){return e[t]=n},Si=function(e,t,n){return e[t](n)},Ci=function(e,t,n,r){return e[t](r.fp,n)},wi=function(e,t,n){return e.setAttribute(t,n)},Ti=function(e,t){return g(e[t])?Si:v(e[t])&&e.setAttribute?wi:xi},Ei=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ea=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},ta=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},na=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},ra=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},ia=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?st(this,t,`_pt`):t.dep||(n=1),t=r;return!n},aa=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},oa=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},sa=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||Ei,this.d=o||this,this.set=s||xi,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=aa,this.m=e,this.mt=n,this.tween=t},e}();B(ve+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return ue[e]=1}),R.TweenMax=R.TweenLite=bi,R.TimelineLite=R.TimelineMax=oi,P=new oi({sortChildren:!1,defaults:r,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),n.stringFilter=hr;var ca=[],la={},ua=[],da=0,fa=0,pa=function(e){return(la[e]||ua).map(function(e){return e()})},ma=function(){var e=Date.now(),t=[];e-da>2&&(pa(`matchMediaInit`),ca.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=F.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),pa(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),da=e,pa(`matchMedia`))},ha=function(){function e(e,t){this.selector=t&&pn(t),this.data=[],this._r=[],this.isReverted=!1,this.id=fa++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){g(e)&&(n=t,t=e,e=g);var r=this,i=function(){var e=o,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=pn(n)),o=r,a=t.apply(r,arguments),g(a)&&r._r.push(a),o=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===g?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=o;o=null,e(this),o=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof bi&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof oi?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof bi)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=ca.length;r--;)ca[r].id===this.id&&ca.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(ma):e.removeEventListener(`change`,ma)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),ga=function(){function e(e){this.contexts=[],this.scope=e,o&&o.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){y(e)||(e={matches:e});var r=new ha(0,n||this.scope),i=r.conditions={},a,s,c;for(s in o&&!r.selector&&(r.selector=o.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)s===`all`?c=1:(a=F.matchMedia(e[s]))&&(ca.indexOf(r)<0&&ca.push(r),(i[s]=a.matches)&&(c=1),a.addListener?a.addListener(ma):a.addEventListener(`change`,ma),(r._mqs||=[]).push(a));return c&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),_a={registerPlugin:function(){[...arguments].forEach(function(e){return or(e)})},timeline:function(e){return new oi(e)},getTweensOf:function(e,t){return P.getTweensOf(e,t)},getProperty:function(e,t,n,r){h(e)&&(e=fn(e)[0]);var i=z(e||{}).get,a=n?Te:we;return n===`native`&&(n=``),e&&(t?a((me[t]&&me[t].get||i)(e,t,n,r)):function(t,n,r){return a((me[t]&&me[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=fn(e)).length>1){var r=e.map(function(e){return xa.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=me[t],o=z(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;ir._pt=0,r.init(e,n?t+n:t,ir,0,[e]),r.render(1,r),ir._pt&&na(1,ir)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=xa.to(e,Ee((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return P.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Er(e.ease,r.ease)),nt(r,e||{})},config:function(e){return nt(n,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!me[e]&&!R[e]&&ie(t+` effect requires `+e+` plugin.`)}),he[t]=function(e,t,r){return n(fn(e),Ee(t||{},i),r)},a&&(oi.prototype[t]=function(e,n,r){return this.add(he[t](e,y(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){yr[e]=Er(t)},parseEase:function(e,t){return arguments.length?Er(e,t):yr},getById:function(e){return P.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new oi(e),r,i;for(n.smoothChildTiming=b(e.smoothChildTiming),P.remove(n),n._dp=0,n._time=n._tTime=P._time,r=P._first;r;)i=r._next,(t||!(!r._dur&&r instanceof bi&&r.vars.onComplete===r._targets[0]))&&yt(n,r,r._start-r._delay),r=i;return yt(P,n,0),n},context:function(e,t){return e?new ha(e,t):o},matchMedia:function(e){return new ga(e)},matchMediaRefresh:function(){return ca.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ma()},addEventListener:function(e,t){var n=la[e]||(la[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=la[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Cn,wrapYoyo:wn,distribute:hn,random:vn,snap:_n,normalize:xn,getUnit:sn,clamp:cn,splitColor:ur,toArray:fn,selector:pn,mapRange:En,pipe:yn,unitize:bn,interpolate:er,shuffle:mn},install:ne,effects:he,ticker:_r,updateRoot:oi.updateRoot,plugins:me,globalTimeline:P,core:{PropTween:sa,globals:ae,Tween:bi,Timeline:oi,Animation:ai,getCache:z,_removeLinkedListItem:st,reverting:function(){return a},context:function(e){return e&&o&&(o.data.push(e),e._ctx=o),o},suppressOverwrites:function(e){return i=e}}};B(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return _a[e]=bi[e]}),_r.add(oi.updateRoot),ir=_a.to({},{duration:0});var va=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ya=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=va(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},ba=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(h(n)&&(r={},B(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}ya(e,n)}}}},xa=_a.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)a?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ba(`roundProps`,gn),ba(`modifiers`),ba(`snap`,_n))||_a;bi.version=oi.version=xa.version=`3.15.1`,te=1,x()&&vr(),yr.Power0,yr.Power1,yr.Power2,yr.Power3,yr.Power4,yr.Linear,yr.Quad,yr.Cubic,yr.Quart,yr.Quint,yr.Strong,yr.Elastic,yr.Back,yr.SteppedEase,yr.Bounce,yr.Sine,yr.Expo,yr.Circ;var Sa,Ca,wa,Ta,Ea,eo,to,no=function(){return typeof window<`u`},ro={},io=180/Math.PI,ao=Math.PI/180,oo=Math.atan2,so=1e8,co=/([A-Z])/g,lo=/(left|right|width|margin|padding|x)/i,uo=/[\s,\(]\S/,fo={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},po=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mo=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ho=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},go=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},_o=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},vo=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},yo=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},bo=function(e,t,n){return e.style[t]=n},xo=function(e,t,n){return e.style.setProperty(t,n)},So=function(e,t,n){return e._gsap[t]=n},Co=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},wo=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},To=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},Eo=`transform`,es=Eo+`Origin`,ts=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in ro&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=fo[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=bs(i,e)}):this.tfm[t]=o.x?o[t]:bs(i,t),t===es&&(this.tfm.zOrigin=o.zOrigin);else return fo.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(Eo)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(es,n,``)),t=Eo}(a||n)&&this.props.push(t,n,a[t])},ns=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},rs=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(co,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=to())&&i.isStart||n[Eo]||(ns(n),r.zOrigin&&n[es]&&(n[es]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},is=function(e,t){var n={target:e,props:[],revert:rs,save:ts};return e._gsap||xa.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},as,os=function(e,t){var n=Ca.createElementNS?Ca.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):Ca.createElement(e);return n&&n.style?n:Ca.createElement(e)},ss=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(co,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,ls(n)||n,1)||``},cs=`O,Moz,ms,Ms,Webkit`.split(`,`),ls=function(e,t,n){var r=(t||Ea).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(cs[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?cs[i]:``)+e},us=function(){no()&&window.document&&(Sa=window,Ca=Sa.document,wa=Ca.documentElement,Ea=os(`div`)||{style:{}},os(`div`),Eo=ls(Eo),es=Eo+`Origin`,Ea.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,as=!!ls(`perspective`),to=xa.core.reverting,Ta=1)},ds=function(e){var t=e.ownerSVGElement,n=os(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),wa.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),wa.removeChild(n),i},fs=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},ps=function(e){var t,n;try{t=e.getBBox()}catch{t=ds(e),n=1}return t&&(t.width||t.height)||n||(t=ds(e)),t&&!t.width&&!t.x&&!t.y?{x:+fs(e,[`x`,`cx`,`x1`])||0,y:+fs(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},ms=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!ps(e))},hs=function(e,t){if(t){var n=e.style,r;t in ro&&t!==es&&(t=Eo),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(co,`-$1`).toLowerCase())):n.removeAttribute(t)}},gs=function(e,t,n,r,i,a){var o=new sa(e._pt,t,n,0,1,a?yo:vo);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},_s={deg:1,rad:1,turn:1},vs={grid:1,flex:1},ys=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=Ea.style,c=lo.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||_s[i]||_s[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&ms(t),(f||o===`%`)&&(ro[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],V(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==Ca&&m.appendChild||(m=Ca.body),(h=m._gsap)&&f&&h.width&&c&&h.time===_r.time&&!h.uncache)return V(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:hs(t,n)}else(f||o===`%`)&&!vs[ss(m,`display`)]&&(s.position=ss(t,`position`)),m===t&&(s.position=`static`),m.appendChild(Ea),p=Ea[u],m.removeChild(Ea),s.position=`absolute`;return c&&f&&(h=z(m),h.time=_r.time,h.width=m[u]),V(d?p*a/100:p&&a?100/p*a:0)},bs=function(e,t,n,r){var i;return Ta||us(),t in fo&&t!==`transform`&&~(t=fo[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),ro[t]&&t!==`transform`?(i=ac(e,r),i=t===`transformOrigin`?i.svg?i.origin:oc(ss(e,es))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=Ts[t]&&Ts[t](e,t,n)||ss(e,t)||be(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?ys(e,t,i,n)+n:i},xs=function(e,t,r,i){if(!r||r===`none`){var a=ls(t,e,1),o=a&&ss(e,a,1);o&&o!==r?(t=a,r=o):t===`borderColor`&&(r=ss(e,`borderTopColor`))}var s=new sa(this._pt,e.style,t,0,1,ta),c=0,l=0,u,d,f,p,m,h,g,_,v,y,b;if(s.b=r,s.e=i,r+=``,(i+=``).substring(0,6)===`var(--`&&(i=ss(e,i.substring(4,i.indexOf(`)`)))),i===`auto`&&(h=e.style[t],e.style[t]=i,i=ss(e,t)||i,h?e.style[t]=h:hs(e,t)),u=[r,i],hr(u),r=u[0],i=u[1],f=r.match(k)||[],(i.match(k)||[]).length){for(;d=k.exec(i);)g=d[0],v=i.substring(c,d.index),m?m=(m+1)%5:(v.substr(-5)===`rgba(`||v.substr(-5)===`hsla(`)&&(m=1),g!==(h=f[l++]||``)&&(p=parseFloat(h)||0,b=h.substr((p+``).length),g.charAt(1)===`=`&&(g=xe(p,g)+b),_=parseFloat(g),y=g.substr((_+``).length),c=k.lastIndex-y.length,y||(y=y||n.units[t]||b,c===i.length&&(i+=y,s.e+=y)),b!==y&&(p=ys(e,t,h,y)||0),s._pt={_next:s._pt,p:v||l===1?v:`,`,s:p,c:_-p,m:m&&m<4||t===`zIndex`?Math.round:0});s.c=c<i.length?i.substring(c,i.length):``}else s.r=t===`display`&&i===`none`?yo:vo;return j.test(i)&&(s.e=0),this._pt=s,s},Ss={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},Cs=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=Ss[n]||n,t[1]=Ss[r]||r,t.join(` `)},ws=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],ro[o]&&(s=1,o=o===`transformOrigin`?es:Eo),hs(n,o);s&&(hs(n,Eo),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,ac(n,1),a.uncache=1,ns(r)))}},Ts={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new sa(e._pt,t,n,0,0,ws);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},Es=[1,0,0,1,0,0],ec={},tc=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},nc=function(e){var t=ss(e,Eo);return tc(t)?Es:t.substr(7).match(O).map(V)},rc=function(e,t){var n=e._gsap||z(e),r=e.style,i=nc(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?Es:i):(i===Es&&!e.offsetParent&&e!==wa&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,wa.appendChild(e)),i=nc(e),s?r.display=s:hs(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):wa.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},ic=function(e,t,n,r,i,a){var o=e._gsap,s=i||rc(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==Es&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=ps(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[es]=`0px 0px`,a&&(gs(a,o,`xOrigin`,c,y),gs(a,o,`yOrigin`,l,b),gs(a,o,`xOffset`,u,o.xOffset),gs(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},ac=function(e,t){var r=e._gsap||new ii(e);if(`x`in r&&!t&&!r.uncache)return r;var i=e.style,a=r.scaleX<0,o=getComputedStyle(e),s=ss(e,es)||`0`,c=l=u=p=m=h=g=_=v=0,l,u,d=f=1,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,ee;return r.svg=!!(e.getCTM&&ms(e)),o.translate&&((o.translate!==`none`||o.scale!==`none`||o.rotate!==`none`)&&(i[Eo]=(o.translate===`none`?``:`translate3d(`+(o.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(o.rotate===`none`?``:`rotate(`+o.rotate+`) `)+(o.scale===`none`?``:`scale(`+o.scale.split(` `).join(`,`)+`) `)+(o[Eo]===`none`?``:o[Eo])),i.scale=i.rotate=i.translate=`none`),x=rc(e,r.svg),r.svg&&(r.uncache?(M=e.getBBox(),s=r.xOrigin-M.x+`px `+(r.yOrigin-M.y)+`px`,j=``):j=!t&&e.getAttribute(`data-svg-origin`),ic(e,j||s,!!j||r.originIsAbsolute,r.smooth!==!1,x)),y=r.xOrigin||0,b=r.yOrigin||0,x!==Es&&(T=x[0],E=x[1],D=x[2],O=x[3],c=k=x[4],l=A=x[5],x.length===6?(d=Math.sqrt(T*T+E*E),f=Math.sqrt(O*O+D*D),p=T||E?oo(E,T)*io:0,(g=D||O?oo(D,O)*io+p:0)&&(f*=Math.abs(Math.cos(g*ao))),r.svg&&(c-=y-(y*T+b*D),l-=b-(y*E+b*O))):(ee=x[6],L=x[7],P=x[8],F=x[9],I=x[10],R=x[11],c=x[12],l=x[13],u=x[14],S=oo(ee,I),m=S*io,S&&(C=Math.cos(-S),w=Math.sin(-S),j=k*C+P*w,M=A*C+F*w,N=ee*C+I*w,P=k*-w+P*C,F=A*-w+F*C,I=ee*-w+I*C,R=L*-w+R*C,k=j,A=M,ee=N),S=oo(-D,I),h=S*io,S&&(C=Math.cos(-S),w=Math.sin(-S),j=T*C-P*w,M=E*C-F*w,N=D*C-I*w,R=O*w+R*C,T=j,E=M,D=N),S=oo(E,T),p=S*io,S&&(C=Math.cos(S),w=Math.sin(S),j=T*C+E*w,M=k*C+A*w,E=E*C-T*w,A=A*C-k*w,T=j,k=M),m&&Math.abs(m)+Math.abs(p)>359.9&&(m=p=0,h=180-h),d=V(Math.sqrt(T*T+E*E+D*D)),f=V(Math.sqrt(A*A+ee*ee)),S=oo(k,A),g=Math.abs(S)>2e-4?S*io:0,v=R?1/(R<0?-R:R):0),r.svg&&(j=e.getAttribute(`transform`),r.forceCSS=e.setAttribute(`transform`,``)||!tc(ss(e,Eo)),j&&e.setAttribute(`transform`,j))),Math.abs(g)>90&&Math.abs(g)<270&&(a?(d*=-1,g+=p<=0?180:-180,p+=p<=0?180:-180):(f*=-1,g+=g<=0?180:-180)),t||=r.uncache,r.x=c-((r.xPercent=c&&(!t&&r.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*r.xPercent/100:0)+`px`,r.y=l-((r.yPercent=l&&(!t&&r.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-l)?-50:0)))?e.offsetHeight*r.yPercent/100:0)+`px`,r.z=u+`px`,r.scaleX=V(d),r.scaleY=V(f),r.rotation=V(p)+`deg`,r.rotationX=V(m)+`deg`,r.rotationY=V(h)+`deg`,r.skewX=g+`deg`,r.skewY=_+`deg`,r.transformPerspective=v+`px`,(r.zOrigin=parseFloat(s.split(` `)[2])||!t&&r.zOrigin||0)&&(i[es]=oc(s)),r.xOffset=r.yOffset=0,r.force3D=n.force3D,r.renderTransform=r.svg?pc:as?fc:cc,r.uncache=0,r},oc=function(e){return(e=e.split(` `))[0]+` `+e[1]},sc=function(e,t,n){var r=sn(t);return V(parseFloat(t)+parseFloat(ys(e,`x`,n+`px`,r)))+r},cc=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,fc(e,t)},lc=`0deg`,uc=`0px`,dc=`) `,fc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==lc||l!==lc)){var x=parseFloat(l)*ao,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*ao,w=Math.cos(x),a=sc(_,a,S*w*-v),o=sc(_,o,-Math.sin(x)*-v),s=sc(_,s,C*w*-v+v)}h!==uc&&(y+=`perspective(`+h+dc),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==uc||o!==uc||s!==uc)&&(y+=s!==uc||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+dc),c!==lc&&(y+=`rotate(`+c+dc),l!==lc&&(y+=`rotateY(`+l+dc),u!==lc&&(y+=`rotateX(`+u+dc),(d!==lc||f!==lc)&&(y+=`skew(`+d+`, `+f+dc),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+dc),_.style[Eo]=y||`translate(0, 0)`},pc=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=ao,c*=ao,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=ao,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=V(b),x=V(x),S=V(S),C=V(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=ys(f,`x`,a,`px`),y=ys(f,`y`,o,`px`)),(p||m||h||g)&&(v=V(v+p-(p*b+m*S)+h),y=V(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=V(v+r/100*w.width),y=V(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[Eo]=w)},mc=function(e,t,n,r,i){var a=h(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?io:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*so)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*so)%360-~~(o/360)*360)),e._pt=l=new sa(e._pt,t,n,r,o,mo),l.e=s,l.u=`deg`,e._props.push(n),l},hc=function(e,t){for(var n in t)e[n]=t[n];return e},gc=function(e,t,n){var r=hc({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[Eo]=t,a=ac(n,1),hs(n,Eo),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[Eo],i[Eo]=t,a=ac(n,1),i[Eo]=s),ro)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=sn(s),f=sn(c),l=d===f?parseFloat(s):ys(n,o,s,f),u=parseFloat(c),e._pt=new sa(e._pt,a,o,l,u-l,po),e._pt.u=f||0,e._props.push(o));hc(a,r)};B(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});Ts[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return bs(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var _c={name:`css`,register:us,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,r,i,a){var o=this._props,s=e.style,c=r.vars.startAt,l,u,d,f,p,m,g,_,v,y,b,x,S,C,w,T,E;for(g in Ta||us(),this.styles=this.styles||is(e),T=this.styles.props,this.tween=r,t)if(g!==`autoRound`&&(u=t[g],!(me[g]&&ui(g,t,r,i,e,a)))){if(p=typeof u,m=Ts[g],p===`function`&&(u=u.call(r,i,e,a),p=typeof u),p===`string`&&~u.indexOf(`random(`)&&(u=Tn(u)),m)m(this,e,g,u,r)&&(w=1);else if(g.substr(0,2)===`--`)l=(getComputedStyle(e).getPropertyValue(g)+``).trim(),u+=``,pr.lastIndex=0,pr.test(l)||(_=sn(l),(v=sn(u))?_!==v&&(l=ys(e,g,l,v)+v):_&&(u+=_)),this.add(s,`setProperty`,l,u,i,a,0,0,g),o.push(g),T.push(g,0,s[g]);else if(p!==`undefined`){if(c&&g in c?(l=typeof c[g]==`function`?c[g].call(r,i,e,a):c[g],h(l)&&~l.indexOf(`random(`)&&(l=Tn(l)),sn(l+``)||l===`auto`||(l+=n.units[g]||sn(bs(e,g))||``),(l+``).charAt(1)===`=`&&(l=bs(e,g))):l=bs(e,g),f=parseFloat(l),(y=p===`string`&&u.charAt(1)===`=`&&u.substr(0,2))&&(u=u.substr(2)),d=parseFloat(u),g in fo&&(g===`autoAlpha`&&(f===1&&bs(e,`visibility`)===`hidden`&&d&&(f=0),T.push(`visibility`,0,s.visibility),gs(this,s,`visibility`,f?`inherit`:`hidden`,d?`inherit`:`hidden`,!d)),g!==`scale`&&g!==`transform`&&~(g=fo[g]).indexOf(`,`)&&(g=g.split(`,`)[0])),b=g in ro){if(this.styles.save(g),E=u,p===`string`&&u.substring(0,6)===`var(--`){if((u=ss(e,u.substring(4,u.indexOf(`)`)))).substring(0,5)===`calc(`){var D=e.style.perspective;e.style.perspective=u,u=ss(e,`perspective`),D?e.style.perspective=D:hs(e,`perspective`)}d=parseFloat(u)}if(x||((S=e._gsap).renderTransform&&!t.parseTransform||ac(e,t.parseTransform),C=t.smoothOrigin!==!1&&S.smooth,x=this._pt=new sa(this._pt,s,Eo,0,1,S.renderTransform,S,0,-1),x.dep=1),g===`scale`)this._pt=new sa(this._pt,S,`scaleY`,S.scaleY,(y?xe(S.scaleY,y+d):d)-S.scaleY||0,po),this._pt.u=0,o.push(`scaleY`,g),g+=`X`;else if(g===`transformOrigin`){T.push(es,0,s[es]),u=Cs(u),S.svg?ic(e,u,0,C,0,this):((v=parseFloat(u.split(` `)[2])||0)!==S.zOrigin&&gs(this,S,`zOrigin`,S.zOrigin,v),gs(this,s,g,oc(l),oc(u)));continue}else if(g===`svgOrigin`){ic(e,u,1,C,0,this);continue}else if(g in ec){mc(this,S,g,f,y?xe(f,y+u):u);continue}else if(g===`smoothOrigin`){gs(this,S,`smooth`,S.smooth,u);continue}else if(g===`force3D`){S[g]=u;continue}else if(g===`transform`){gc(this,u,e);continue}}else g in s||(g=ls(g)||g);if(b||(d||d===0)&&(f||f===0)&&!uo.test(u)&&g in s)_=(l+``).substr((f+``).length),d||=0,v=sn(u)||(g in n.units?n.units[g]:_),_!==v&&(f=ys(e,g,l,v)),this._pt=new sa(this._pt,b?S:s,g,f,(y?xe(f,y+d):d)-f,!b&&(v===`px`||g===`zIndex`)&&t.autoRound!==!1?_o:po),this._pt.u=v||0,b&&E!==u?(this._pt.b=l,this._pt.e=E,this._pt.r=go):_!==v&&v!==`%`&&(this._pt.b=l,this._pt.r=ho);else if(g in s)xs.call(this,e,g,l,y?y+u:u);else if(g in e)this.add(e,g,l||e[g],y?y+u:u,i,a);else if(g!==`parseTransform`){re(g,u);continue}b||(g in s?T.push(g,0,s[g]):typeof e[g]==`function`?T.push(g,2,e[g]()):T.push(g,1,l||e[g])),o.push(g)}}w&&oa(this)},render:function(e,t){if(t.tween._time||!to())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:bs,aliases:fo,getSetter:function(e,t,n){var r=fo[t];return r&&r.indexOf(`,`)<0&&(t=r),t in ro&&t!==es&&(e._gsap.x||bs(e,`x`))?n&&eo===n?t===`scale`?Co:So:(eo=n||{})&&(t===`scale`?wo:To):e.style&&!v(e.style[t])?bo:~t.indexOf(`-`)?xo:Ti(e,t)},core:{_removeProperty:hs,_getMatrix:rc}};xa.utils.checkPrefix=ls,xa.core.getStyleSaver=is,(function(e,t,r,i){var a=B(e+`,`+t+`,`+r,function(e){ro[e]=1});B(t,function(e){n.units[e]=`deg`,ec[e]=1}),fo[a[13]]=e+`,`+t,B(i,function(e){var t=e.split(`:`);fo[t[1]]=a[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),B(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){n.units[e]=`px`}),xa.registerPlugin(_c);var vc=xa.registerPlugin(_c)||xa;vc.core.Tween;var yc=1e3,bc=1001,xc=1002,Sc=1003,Cc=1004,wc=1005,Tc=1006,Ec=1007,el=1008,tl=1009,nl=1010,rl=1011,il=1012,al=1013,ol=1014,sl=1015,cl=1016,ll=1017,ul=1018,dl=1020,fl=35902,pl=35899,ml=1021,hl=1022,gl=1023,_l=1026,vl=1027,yl=1028,bl=1029,xl=1030,Sl=1031,Cl=1033,wl=33776,Tl=33777,El=33778,eu=33779,tu=35840,nu=35841,ru=35842,iu=35843,au=36196,ou=37492,su=37496,cu=37488,lu=37489,uu=37490,du=37491,fu=37808,pu=37809,mu=37810,hu=37811,gu=37812,_u=37813,vu=37814,yu=37815,bu=37816,xu=37817,Su=37818,Cu=37819,wu=37820,Tu=37821,Eu=36492,ed=36494,td=36495,nd=36283,rd=36284,id=36285,ad=36286,od=2300,sd=2301,cd=2302,ld=2303,ud=2400,dd=2401,fd=2402,pd=3200,md=`srgb`,hd=`srgb-linear`,gd=`linear`,_d=`srgb`,vd=7680,yd=35044,bd=`300 es`,xd=2e3;function Sd(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Cd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wd(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Td(){let e=wd(`canvas`);return e.style.display=`block`,e}var Ed={};function ef(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tf(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=tf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=tf(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nf(...e){let t=e.join(` `);t in Ed||(Ed[t]=!0,G(...e))}function rf(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var af={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},of=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sf=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cf=Math.PI/180,lf=180/Math.PI;function uf(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sf[e&255]+sf[e>>8&255]+sf[e>>16&255]+sf[e>>24&255]+`-`+sf[t&255]+sf[t>>8&255]+`-`+sf[t>>16&15|64]+sf[t>>24&255]+`-`+sf[n&63|128]+sf[n>>8&255]+`-`+sf[n>>16&255]+sf[n>>24&255]+sf[r&255]+sf[r>>8&255]+sf[r>>16&255]+sf[r>>24&255]).toLowerCase()}function q(e,t,n){return Math.max(t,Math.min(n,e))}function df(e,t){return(e%t+t)%t}function ff(e,t,n){return(1-n)*e+n*t}function pf(e){return 2**Math.floor(Math.log2(e))}function mf(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hf(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gf(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mf(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var J=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_f=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(q(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vf.copy(this).projectOnVector(e),this.sub(vf)}reflect(e){return this.sub(vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new Y,yf=new _f,X=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nf(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bf.makeScale(e,t)),this}rotate(e){return nf(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bf.makeRotation(-e)),this}translate(e,t){return nf(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bf=new X,xf=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cf=function(){let e={enabled:!0,workingColorSpace:hd,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wf(e.r),e.g=wf(e.g),e.b=wf(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tf(e.r),e.g=Tf(e.g),e.b=Tf(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gd:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hd]:{primaries:t,whitePoint:r,transfer:gd,toXYZ:xf,fromXYZ:Sf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:md},outputColorSpaceConfig:{drawingBufferColorSpace:md}},[md]:{primaries:t,whitePoint:r,transfer:_d,toXYZ:xf,fromXYZ:Sf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:md}}}),e}();function wf(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tf(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ef,ep=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ef===void 0&&(Ef=wd(`canvas`)),Ef.width=e.width,Ef.height=e.height;let t=Ef.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ef}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wd(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wf(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wf(t[e]/255)*255):t[e]=wf(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tp=0,np=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=uf(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rp(r[t].image)):e.push(rp(r[t]))}else e=rp(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rp(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ep.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var ip=0,ap=new Y,op=class e extends of{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bc,i=bc,a=Tc,o=el,s=gl,c=tl,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=uf(),this.name=``,this.source=new np(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ap).x}get height(){return this.source.getSize(ap).y}get depth(){return this.source.getSize(ap).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yc:e.x-=Math.floor(e.x);break;case bc:e.x=e.x<0?0:1;break;case xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yc:e.y-=Math.floor(e.y);break;case bc:e.y=e.y<0?0:1;break;case xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};op.DEFAULT_IMAGE=null,op.DEFAULT_MAPPING=300,op.DEFAULT_ANISOTROPY=1;var sp=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=q(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this.w=q(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this.w=q(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cp=class extends of{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tc,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sp(0,0,e,t),this.scissorTest=!1,this.viewport=new sp(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new op({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tc,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new np(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lp=class extends cp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},up=class extends op{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sc,this.minFilter=Sc,this.wrapR=bc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dp=class extends op{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sc,this.minFilter=Sc,this.wrapR=bc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fp=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pp.setFromMatrixColumn(e,0).length(),i=1/pp.setFromMatrixColumn(e,1).length(),a=1/pp.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hp,e,gp)}lookAt(e,t,n){let r=this.elements;return yp.subVectors(e,t),yp.lengthSq()===0&&(yp.z=1),yp.normalize(),_p.crossVectors(n,yp),_p.lengthSq()===0&&(Math.abs(n.z)===1?yp.x+=1e-4:yp.z+=1e-4,yp.normalize(),_p.crossVectors(n,yp)),_p.normalize(),vp.crossVectors(yp,_p),r[0]=_p.x,r[4]=vp.x,r[8]=yp.x,r[1]=_p.y,r[5]=vp.y,r[9]=yp.y,r[2]=_p.z,r[6]=vp.z,r[10]=yp.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pp.set(r[0],r[1],r[2]).length(),o=pp.set(r[4],r[5],r[6]).length(),s=pp.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mp.copy(this);let c=1/a,l=1/o,u=1/s;return mp.elements[0]*=c,mp.elements[1]*=c,mp.elements[2]*=c,mp.elements[4]*=l,mp.elements[5]*=l,mp.elements[6]*=l,mp.elements[8]*=u,mp.elements[9]*=u,mp.elements[10]*=u,t.setFromRotationMatrix(mp),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xd,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xd,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pp=new Y,mp=new fp,hp=new Y(0,0,0),gp=new Y(1,1,1),_p=new Y,vp=new Y,yp=new Y,bp=new fp,xp=new _f,Sp=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-q(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(q(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xp.setFromEuler(this),this.setFromQuaternion(xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sp.DEFAULT_ORDER=`XYZ`;var Cp=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wp=0,Tp=new Y,Ep=new _f,em=new fp,tm=new Y,nm=new Y,rm=new Y,im=new _f,am=new Y(1,0,0),om=new Y(0,1,0),sm=new Y(0,0,1),cm={type:`added`},lm={type:`removed`},um={type:`childadded`,child:null},dm={type:`childremoved`,child:null},fm=!0,pm=!0,mm=class e extends of{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=uf(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new Sp,r=new _f,i=new Y(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fp},normalMatrix:{value:new X}}),this.matrix=new fp,this.matrixWorld=new fp,this.matrixAutoUpdate=fm,this.matrixWorldAutoUpdate=pm,this.matrixWorldNeedsUpdate=!1,this.layers=new Cp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ep.setFromAxisAngle(e,t),this.quaternion.multiply(Ep),this}rotateOnWorldAxis(e,t){return Ep.setFromAxisAngle(e,t),this.quaternion.premultiply(Ep),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(om,e)}rotateZ(e){return this.rotateOnAxis(sm,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(om,e)}translateZ(e){return this.translateOnAxis(sm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(em.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?tm.copy(e):tm.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),nm.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?em.lookAt(nm,tm,this.up):em.lookAt(tm,nm,this.up),this.quaternion.setFromRotationMatrix(em),r&&(em.extractRotation(r.matrixWorld),Ep.setFromRotationMatrix(em),this.quaternion.premultiply(Ep.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(K(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cm),um.child=e,this.dispatchEvent(um),um.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),dm.child=e,this.dispatchEvent(dm),dm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),em.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),em.multiply(e.parent.matrixWorld)),e.applyMatrix4(em),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cm),um.child=e,this.dispatchEvent(um),um.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nm,e,rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nm,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nf(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nf(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pm=e}};mm.DEFAULT_UP=new Y(0,1,0);var hm=class extends mm{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gm={type:`move`},_m=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hm,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hm,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hm,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hm;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vm={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ym={h:0,s:0,l:0},bm={h:0,s:0,l:0};function xm(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=md){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cf.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cf.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cf.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cf.workingColorSpace){if(e=df(e,1),t=q(t,0,1),n=q(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xm(i,r,e+1/3),this.g=xm(i,r,e),this.b=xm(i,r,e-1/3)}return Cf.colorSpaceToWorking(this,r),this}setStyle(e,t=md){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=md){let n=vm[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wf(e.r),this.g=wf(e.g),this.b=wf(e.b),this}copyLinearToSRGB(e){return this.r=Tf(e.r),this.g=Tf(e.g),this.b=Tf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=md){return Cf.workingToColorSpace(Sm.copy(this),e),Math.round(q(Sm.r*255,0,255))*65536+Math.round(q(Sm.g*255,0,255))*256+Math.round(q(Sm.b*255,0,255))}getHexString(e=md){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cf.workingColorSpace){Cf.workingToColorSpace(Sm.copy(this),t);let n=Sm.r,r=Sm.g,i=Sm.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cf.workingColorSpace){return Cf.workingToColorSpace(Sm.copy(this),t),e.r=Sm.r,e.g=Sm.g,e.b=Sm.b,e}getStyle(e=md){Cf.workingToColorSpace(Sm.copy(this),e);let t=Sm.r,n=Sm.g,r=Sm.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ym),this.setHSL(ym.h+e,ym.s+t,ym.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ym),e.getHSL(bm),ym.s===0&&(ym.h=bm.h),bm.s===0&&(bm.h=ym.h);let n=ff(ym.h,bm.h,t),r=ff(ym.s,bm.s,t),i=ff(ym.l,bm.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sm=new Z;Z.NAMES=vm;var Cm=class extends mm{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sp,this.environmentIntensity=1,this.environmentRotation=new Sp,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wm=new Y,Tm=new Y,Em=new Y,eh=new Y,th=new Y,nh=new Y,rh=new Y,ih=new Y,ah=new Y,oh=new Y,sh=new sp,ch=new sp,lh=new sp,uh=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wm.subVectors(e,t),r.cross(wm);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wm.subVectors(r,t),Tm.subVectors(n,t),Em.subVectors(e,t);let a=wm.dot(wm),o=wm.dot(Tm),s=wm.dot(Em),c=Tm.dot(Tm),l=Tm.dot(Em),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,eh)!==null&&eh.x>=0&&eh.y>=0&&eh.x+eh.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,eh)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,eh.x),s.addScaledVector(a,eh.y),s.addScaledVector(o,eh.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sh.setScalar(0),ch.setScalar(0),lh.setScalar(0),sh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sh,i.x),a.addScaledVector(ch,i.y),a.addScaledVector(lh,i.z),a}static isFrontFacing(e,t,n,r){return wm.subVectors(n,t),Tm.subVectors(e,t),wm.cross(Tm).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wm.subVectors(this.c,this.b),Tm.subVectors(this.a,this.b),wm.cross(Tm).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;th.subVectors(r,n),nh.subVectors(i,n),ih.subVectors(e,n);let s=th.dot(ih),c=nh.dot(ih);if(s<=0&&c<=0)return t.copy(n);ah.subVectors(e,r);let l=th.dot(ah),u=nh.dot(ah);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(th,a);oh.subVectors(e,i);let f=th.dot(oh),p=nh.dot(oh);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nh,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rh.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rh,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(th,a).addScaledVector(nh,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dh=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ph.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ph.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ph.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ph):ph.fromBufferAttribute(r,t),ph.applyMatrix4(e.matrixWorld),this.expandByPoint(ph);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),mh.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),mh.copy(e.boundingBox)),mh.applyMatrix4(e.matrixWorld),this.union(mh)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ph),ph.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xh),Sh.subVectors(this.max,xh),hh.subVectors(e.a,xh),gh.subVectors(e.b,xh),_h.subVectors(e.c,xh),!Eh(Th,hh,gh,_h,Sh)))return!1;vh.subVectors(gh,hh),yh.subVectors(_h,gh),bh.subVectors(hh,_h);let t=[0,-vh.z,vh.y,0,-yh.z,yh.y,0,-bh.z,bh.y,vh.z,0,-vh.x,yh.z,0,-yh.x,bh.z,0,-bh.x,-vh.y,vh.x,0,-yh.y,yh.x,0,-bh.y,bh.x,0];return Eh(t,hh,gh,_h,Sh)?(Ch.crossVectors(vh,yh),t=[Ch.x,Ch.y,Ch.z],Eh(t,hh,gh,_h,Sh)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ph).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ph).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fh[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fh[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fh[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fh[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fh[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fh[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fh[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fh[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fh)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fh=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ph=new Y,mh=new dh,hh=new Y,gh=new Y,_h=new Y,vh=new Y,yh=new Y,bh=new Y,xh=new Y,Sh=new Y,Ch=new Y,wh=new Y,Th=[1,0,0,0,1,0,0,0,1];function Eh(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wh.fromArray(e,a);let o=i.x*Math.abs(wh.x)+i.y*Math.abs(wh.y)+i.z*Math.abs(wh.z),s=t.dot(wh),c=n.dot(wh),l=r.dot(wh);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eg=new Y,tg=new J,ng=0,rg=class extends of{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ng++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yd,this.updateRanges=[],this.gpuType=sl,this.version=0,this._normalizationScale=e===void 0?void 0:mf(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tg.fromBufferAttribute(this,t),tg.applyMatrix3(e),this.setXY(t,tg.x,tg.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eg.fromBufferAttribute(this,t),eg.applyMatrix3(e),this.setXYZ(t,eg.x,eg.y,eg.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eg.fromBufferAttribute(this,t),eg.applyMatrix4(e),this.setXYZ(t,eg.x,eg.y,eg.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eg.fromBufferAttribute(this,t),eg.applyNormalMatrix(e),this.setXYZ(t,eg.x,eg.y,eg.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eg.fromBufferAttribute(this,t),eg.transformDirection(e),this.setXYZ(t,eg.x,eg.y,eg.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hf(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gf(e,this.array):Math.round(e*t)}},ig=class extends rg{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ag=class extends rg{constructor(e,t,n){super(new Uint32Array(e),t,n)}},og=class extends rg{constructor(e,t,n){super(new Float32Array(e),t,n)}},sg=new dh,cg=new Y,lg=new Y,ug=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sg.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cg.subVectors(e,this.center);let t=cg.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cg,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lg.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cg.copy(e.center).add(lg)),this.expandByPoint(cg.copy(e.center).sub(lg))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dg=0,fg=new fp,pg=new mm,mg=new Y,hg=new dh,gg=new dh,_g=new Y,vg=new Y,yg=new Y,bg=class e extends of{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=uf(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Sd(e)?ag:ig)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new X().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fg.makeRotationFromQuaternion(e),this.applyMatrix4(fg),this}rotateX(e){return fg.makeRotationX(e),this.applyMatrix4(fg),this}rotateY(e){return fg.makeRotationY(e),this.applyMatrix4(fg),this}rotateZ(e){return fg.makeRotationZ(e),this.applyMatrix4(fg),this}translate(e,t,n){return fg.makeTranslation(e,t,n),this.applyMatrix4(fg),this}scale(e,t,n){return fg.makeScale(e,t,n),this.applyMatrix4(fg),this}lookAt(e){return pg.lookAt(e),pg.updateMatrix(),this.applyMatrix4(pg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mg).negate(),this.translate(mg.x,mg.y,mg.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new og(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hg.setFromBufferAttribute(n),this.morphTargetsRelative?(vg.addVectors(this.boundingBox.min,hg.min),yg.addVectors(this.boundingBox.max,hg.max),this.boundingBox.expandByPoint(vg),this.boundingBox.expandByPoint(yg)):(this.boundingBox.expandByPoint(hg.min),this.boundingBox.expandByPoint(hg.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ug);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(hg.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gg.setFromBufferAttribute(n),this.morphTargetsRelative?(vg.addVectors(hg.min,gg.min),yg.addVectors(hg.max,gg.max),hg.expandByPoint(vg),hg.expandByPoint(yg)):(hg.expandByPoint(gg.min),hg.expandByPoint(gg.max))}hg.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_g.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_g));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_g.fromBufferAttribute(a,t),o&&(mg.fromBufferAttribute(e,t),_g.add(mg)),r=Math.max(r,n.distanceToSquared(_g))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rg(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new J,p=new J,m=new J,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rg(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_g.fromBufferAttribute(e,t),_g.normalize(),e.setXYZ(t,_g.x,_g.y,_g.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rg(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xg=new Y,Sg=new Y,Cg=new X,wg=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xg.subVectors(n,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xg),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cg.getNormalMatrix(e),r=this.coplanarPoint(xg).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tg=0,Eg=class extends of{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=uf(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vd,this.stencilZFail=vd,this.stencilZPass=vd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wg().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},e_=new Y,t_=new Y,n_=new Y,r_=new Y,i_=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,e_)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=e_.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(e_.copy(this.origin).addScaledVector(this.direction,t),e_.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){t_.copy(e).add(t).multiplyScalar(.5),n_.copy(t).sub(e).normalize(),r_.copy(this.origin).sub(t_);let i=e.distanceTo(t)*.5,a=-this.direction.dot(n_),o=r_.dot(this.direction),s=-r_.dot(n_),c=r_.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(t_).addScaledVector(n_,d),f}intersectSphere(e,t){if(e.radius<0)return null;e_.subVectors(e.center,this.origin);let n=e_.dot(this.direction),r=e_.dot(e_)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,e_)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,re=M-F*N,ie=ne*te-re*ee,ae=L*re-R*ne,oe=ee*R-te*L;if(r){if(ie<0||ae<0||oe<0)return null}else if((ie<0||ae<0||oe<0)&&(ie>0||ae>0||oe>0))return null;let se=ie+ae+oe;if(se===0)return null;let ce=I*(ie*D+ae*A+oe*N);return(se>0?ce<0:ce>0)?null:this.at(ce/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},a_=class extends Eg{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sp,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},o_=new fp,s_=new i_,c_=new ug,l_=new Y,u_=new Y,d_=new Y,f_=new Y,p_=new Y,m_=new Y,h_=new Y,g_=new J,__=new J,v_=new J,y_=new sp,b_=new sp,x_=new Y,S_=new Y,C_=class extends mm{constructor(e=new bg,t=new a_){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){b_.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(y_.fromBufferAttribute(a[e],t),o?b_.addScaledVector(y_,r):b_.addScaledVector(y_.sub(n),r))}n.add(b_)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),c_.copy(n.boundingSphere),c_.applyMatrix4(i),s_.copy(e.ray).recast(e.near),c_.containsPoint(s_.origin)===!1&&(s_.intersectSphere(c_,l_)===null||s_.origin.distanceToSquared(l_)>(e.far-e.near)**2)||(o_.copy(i).invert(),s_.copy(e.ray).applyMatrix4(o_),(n.boundingBox===null||s_.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,s_)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=T_(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=T_(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=T_(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=T_(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function w_(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;S_.copy(s),S_.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(S_);return c<n.near||c>n.far?null:{distance:c,point:S_.clone(),object:e}}function T_(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,u_),e.getVertexAttribute(`position`,c,d_),e.getVertexAttribute(`position`,l,f_);let u=w_(e,t,n,r,u_,d_,f_,x_);if(u){let t=new Y;uh.getBarycoord(x_,u_,d_,f_,t),i&&(e.getVertexAttribute(`uv`,s,g_),e.getVertexAttribute(`uv`,c,__),e.getVertexAttribute(`uv`,l,v_),u.uv=new J().addScaledVector(g_,t.x).addScaledVector(__,t.y).addScaledVector(v_,t.z)),a&&(e.getVertexAttribute(`uv1`,s,g_),e.getVertexAttribute(`uv1`,c,__),e.getVertexAttribute(`uv1`,l,v_),u.uv1=new J().addScaledVector(g_,t.x).addScaledVector(__,t.y).addScaledVector(v_,t.z)),o&&(e.getVertexAttribute(`normal`,s,p_),e.getVertexAttribute(`normal`,c,m_),e.getVertexAttribute(`normal`,l,h_),u.normal=new Y().addScaledVector(p_,t.x).addScaledVector(m_,t.y).addScaledVector(h_,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Y,materialIndex:0};uh.getNormal(u_,d_,f_,n.normal),u.face=n,u.barycoord=t}return u}var E_=class extends op{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sc,l=Sc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},e1=new ug,t1=new J(.5,.5),n1=new Y,r1=class{constructor(e=new wg,t=new wg,n=new wg,r=new wg,i=new wg,a=new wg){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xd,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),e1.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),e1.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(e1)}intersectsSprite(e){return e1.center.set(0,0,0),e1.radius=.7071067811865476+t1.distanceTo(e.center),e1.applyMatrix4(e.matrixWorld),this.intersectsSphere(e1)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(n1.x=r.normal.x>0?e.max.x:e.min.x,n1.y=r.normal.y>0?e.max.y:e.min.y,n1.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(n1)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},i1=new fp,a1=class e{constructor(){this.coordinateSystem=xd,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];i1.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new r1),n[e].setFromProjectionMatrix(i1,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new r1),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},o1=class extends op{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Sc,this.minFilter=Sc,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new np(Object.assign({},e.image)),this}},s1=class extends op{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},c1=class extends op{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},l1=class extends op{constructor(e,t,n=ol,r,i,a,o=Sc,s=Sc,c,l=_l,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new np(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},u1=class extends l1{constructor(e,t=ol,n=301,r,i,a=Sc,o=Sc,s,c=_l){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},d1=class extends op{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},f1=class e extends bg{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new og(c,3)),this.setAttribute(`normal`,new og(l,3)),this.setAttribute(`uv`,new og(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},p1=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new J:new Y);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new fp;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(q(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(q(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},m1=class extends p1{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new J){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},h1=class extends m1{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function g1(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _1=new Y,v1=new Y,y1=new g1,b1=new g1,x1=new g1,S1=class extends p1{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(v1.subVectors(r[0],r[1]).add(r[0]),c=v1);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_1.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_1),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),y1.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),b1.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),x1.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(y1.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),b1.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),x1.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(y1.calc(s),b1.calc(s),x1.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C1(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function w1(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function T1(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var E1=class extends p1{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(T1(e,r.x,i.x,a.x,o.x),T1(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},e0=class extends p1{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(T1(e,r.x,i.x,a.x,o.x),T1(e,r.y,i.y,a.y,o.y),T1(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},t0=class extends p1{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},n0=class extends p1{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},r0=class extends p1{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(w1(e,r.x,i.x,a.x),w1(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},i0=class extends p1{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(w1(e,r.x,i.x,a.x),w1(e,r.y,i.y,a.y),w1(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},a0=class extends p1{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new J){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(C1(o,s.x,c.x,l.x,u.x),C1(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}},o0=Object.freeze({__proto__:null,ArcCurve:h1,CatmullRomCurve3:S1,CubicBezierCurve:E1,CubicBezierCurve3:e0,EllipseCurve:m1,LineCurve:t0,LineCurve3:n0,QuadraticBezierCurve:r0,QuadraticBezierCurve3:i0,SplineCurve:a0}),s0=class extends p1{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new o0[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new o0[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},c0=class extends s0{constructor(e){super(),this.type=`Path`,this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new t0(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new r0(this.currentPoint.clone(),new J(e,t),new J(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new E1(this.currentPoint.clone(),new J(e,t),new J(n,r),new J(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new a0([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new m1(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},l0=class extends c0{constructor(e){super(e),this.uuid=uf(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new c0().fromJSON(n))}return this}};function u0(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=d0(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=v0(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return p0(a,o,n,s,c,l,0),o}function d0(e,t,n,r,i){let a;if(i===hv(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=fv(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=fv(i/r|0,e[i],e[i+1],a);return a&&iv(a,a.next)&&(pv(a),a=a.next),a}function f0(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(iv(n,n.next)||rv(n.prev,n,n.next)===0)){if(pv(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function p0(e,t,n,r,i,a,o){if(!e)return;!o&&a&&C0(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?h0(e,r,i,a):m0(e))t.push(c.i,e.i,l.i),pv(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=g0(f0(e),t),p0(e,t,n,r,i,a,2)):o===2&&_0(e,t,n,r,i,a):p0(f0(e),t,n,r,i,a,1);break}}}function m0(e){let t=e.prev,n=e,r=e.next;if(rv(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&tv(i,s,a,c,o,l,m.x,m.y)&&rv(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h0(e,t,n,r){let i=e.prev,a=e,o=e.next;if(rv(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=T0(p,m,t,n,r),v=T0(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tv(s,u,c,d,l,f,y.x,y.y)&&rv(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tv(s,u,c,d,l,f,b.x,b.y)&&rv(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tv(s,u,c,d,l,f,y.x,y.y)&&rv(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tv(s,u,c,d,l,f,b.x,b.y)&&rv(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function g0(e,t){let n=e;do{let r=n.prev,i=n.next.next;!iv(r,i)&&av(r,n,n.next,i)&&lv(r,i)&&lv(i,r)&&(t.push(r.i,n.i,i.i),pv(n),pv(n.next),n=e=i),n=n.next}while(n!==e);return f0(n)}function _0(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nv(o,e)){let s=dv(o,e);o=f0(o,o.next),s=f0(s,s.next),p0(o,t,n,r,i,a,0),p0(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function v0(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=d0(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(E0(o))}i.sort(y0);for(let e=0;e<i.length;e++)n=b0(i[e],n);return n}function y0(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function b0(e,t){let n=x0(e,t);if(!n)return t;let r=dv(n,e);return f0(r,r.next),f0(n,n.next)}function x0(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(iv(e,n))return n;do{if(iv(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ev(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lv(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&S0(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function S0(e,t){return rv(e.prev,e,t.prev)<0&&rv(t.next,e,e.next)<0}function C0(e,t,n,r){let i=e;do i.z===0&&(i.z=T0(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,w0(i)}function w0(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function T0(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function E0(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ev(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function tv(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ev(e,t,n,r,i,a,o,s)}function nv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!cv(e,t)&&(lv(e,t)&&lv(t,e)&&uv(e,t)&&(rv(e.prev,e,t.prev)||rv(e,t.prev,t))||iv(e,t)&&rv(e.prev,e,e.next)>0&&rv(t.prev,t,t.next)>0)}function rv(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function iv(e,t){return e.x===t.x&&e.y===t.y}function av(e,t,n,r){let i=sv(rv(e,t,n)),a=sv(rv(e,t,r)),o=sv(rv(n,r,e)),s=sv(rv(n,r,t));return!!(i!==a&&o!==s||i===0&&ov(e,n,t)||a===0&&ov(e,r,t)||o===0&&ov(n,e,r)||s===0&&ov(n,t,r))}function ov(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function sv(e){return e>0?1:e<0?-1:0}function cv(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&av(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function lv(e,t){return rv(e.prev,e,e.next)<0?rv(e,t,e.next)>=0&&rv(e,e.prev,t)>=0:rv(e,t,e.prev)<0||rv(e,e.next,t)<0}function uv(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function dv(e,t){let n=mv(e.i,e.x,e.y),r=mv(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function fv(e,t,n,r){let i=mv(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function pv(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mv(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var gv=class{static triangulate(e,t,n=2){return u0(e,t,n)}},_v=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];vv(e),yv(n,e);let a=e.length;t.forEach(vv);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,yv(n,t[e]);let o=gv.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function vv(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function yv(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var bv=class e extends bg{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new og(p,3)),this.setAttribute(`normal`,new og(m,3)),this.setAttribute(`uv`,new og(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xv=class e extends bg{constructor(e=new l0([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new og(r,3)),this.setAttribute(`normal`,new og(i,3)),this.setAttribute(`uv`,new og(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;_v.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];_v.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=_v.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Sv(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Sv(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}function Cv(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tv(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tv(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wv(e){let t={};for(let n=0;n<e.length;n++){let r=Cv(e[n]);for(let e in r)t[e]=r[e]}return t}function Tv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ev(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ey(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cf.workingColorSpace}var ty={clone:Cv,merge:wv},ny=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,iy=class extends Eg{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ny,this.fragmentShader=ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cv(e.uniforms),this.uniformsGroups=Ev(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sp().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fp().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ay=class extends iy{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},oy=class extends Eg{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sy=class extends Eg{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cy(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ly(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var uy=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},dy=class extends uy{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dd:i=e,o=2*t-n;break;case fd:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dd:a=e,s=2*n-t;break;case fd:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fy=class extends uy{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},py=class extends uy{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},my=class extends uy{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_y(n,t,g,y,r);i[p]=hy(x,o,_,b,m)}return i}};function hy(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function gy(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _y(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=hy(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=gy(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var vy=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=cy(t,this.TimeBufferType),this.values=cy(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cy(e.times,Array),values:cy(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ly(e.settings)&&(n.settings={inTangents:cy(e.settings.inTangents,Array),outTangents:cy(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new py(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new my(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case od:t=this.InterpolantFactoryMethodDiscrete;break;case sd:t=this.InterpolantFactoryMethodLinear;break;case cd:t=this.InterpolantFactoryMethodSmooth;break;case ld:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return od;case this.InterpolantFactoryMethodLinear:return sd;case this.InterpolantFactoryMethodSmooth:return cd;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ly(this.settings)&&(yy(this.settings.inTangents,e),yy(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ly(this.settings)&&(by(this.settings.inTangents,e),by(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Cd(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cd,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ly(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yy(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function by(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}vy.prototype.ValueTypeName=``,vy.prototype.TimeBufferType=Float32Array,vy.prototype.ValueBufferType=Float32Array,vy.prototype.DefaultInterpolation=sd;var xy=class extends vy{constructor(e,t,n){super(e,t,n)}};xy.prototype.ValueTypeName=`bool`,xy.prototype.ValueBufferType=Array,xy.prototype.DefaultInterpolation=od,xy.prototype.InterpolantFactoryMethodLinear=void 0,xy.prototype.InterpolantFactoryMethodSmooth=void 0;var Sy=class extends vy{constructor(e,t,n,r){super(e,t,n,r)}};Sy.prototype.ValueTypeName=`color`;var Cy=class extends vy{constructor(e,t,n,r){super(e,t,n,r)}};Cy.prototype.ValueTypeName=`number`;var wy=class extends uy{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_f.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ty=class extends vy{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wy(this.times,this.values,this.getValueSize(),e)}};Ty.prototype.ValueTypeName=`quaternion`,Ty.prototype.InterpolantFactoryMethodSmooth=void 0;var Ey=class extends vy{constructor(e,t,n){super(e,t,n)}};Ey.prototype.ValueTypeName=`string`,Ey.prototype.ValueBufferType=Array,Ey.prototype.DefaultInterpolation=od,Ey.prototype.InterpolantFactoryMethodLinear=void 0,Ey.prototype.InterpolantFactoryMethodSmooth=void 0;var e2=class extends vy{constructor(e,t,n,r){super(e,t,n,r)}};e2.prototype.ValueTypeName=`vector`;var t2=new Y,n2=new _f,r2=new Y,i2=class extends mm{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fp,this.projectionMatrix=new fp,this.projectionMatrixInverse=new fp,this.coordinateSystem=xd,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(t2,n2,r2),r2.x===1&&r2.y===1&&r2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(t2,n2,r2.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(t2,n2,r2),r2.x===1&&r2.y===1&&r2.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(t2,n2,r2.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},a2=new Y,o2=new J,s2=new J,c2=class extends i2{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lf*2*Math.atan(Math.tan(cf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){a2.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(a2.x,a2.y).multiplyScalar(-e/a2.z),a2.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(a2.x,a2.y).multiplyScalar(-e/a2.z)}getViewSize(e,t){return this.getViewBounds(e,o2,s2),t.subVectors(s2,o2)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},l2=class extends i2{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},u2=-90,d2=1,f2=class extends mm{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new c2(u2,d2,e,t);r.layers=this.layers,this.add(r);let i=new c2(u2,d2,e,t);i.layers=this.layers,this.add(i);let a=new c2(u2,d2,e,t);a.layers=this.layers,this.add(a);let o=new c2(u2,d2,e,t);o.layers=this.layers,this.add(o);let s=new c2(u2,d2,e,t);s.layers=this.layers,this.add(s);let c=new c2(u2,d2,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},p2=class extends c2{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},m2=RegExp(`[\\[\\]\\.:\\/]`,`g`),h2=`[^\\[\\]\\.:\\/]`,g2=`((?:WC+[\\/:])*)`.replace(`WC`,h2),_2=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,h2),v2=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,h2),y2=RegExp(`^`+g2+`([^\\[\\]:\\/]+)?`+_2+v2+`$`),b2=[`material`,`materials`,`bones`,`map`],x2=[`__proto__`,`constructor`,`prototype`],S2=class{constructor(e,t,n){let r=n||C2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},C2=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(m2,``)}static parseTrackName(e){let t=y2.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);b2.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(x2.includes(r)||x2.includes(n.objectIndex)||x2.includes(i)||x2.includes(a)){K(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){K(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){K(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};C2.Composite=S2,C2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},C2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},C2.prototype.GetterByBindingType=[C2.prototype._getValue_direct,C2.prototype._getValue_array,C2.prototype._getValue_arrayElement,C2.prototype._getValue_toArray],C2.prototype.SetterByBindingTypeAndVersioning=[[C2.prototype._setValue_direct,C2.prototype._setValue_direct_setNeedsUpdate,C2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[C2.prototype._setValue_array,C2.prototype._setValue_array_setNeedsUpdate,C2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[C2.prototype._setValue_arrayElement,C2.prototype._setValue_arrayElement_setNeedsUpdate,C2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[C2.prototype._setValue_fromArray,C2.prototype._setValue_fromArray_setNeedsUpdate,C2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var w2=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function T2(e){Math.abs(e)>65504&&G(`DataUtils.toHalfFloat(): Value out of range.`),e=q(e,-65504,65504),w2.floatView[0]=e;let t=w2.uint32View[0],n=t>>23&511;return w2.baseTable[n]+((t&8388607)>>w2.shiftTable[n])}function E2(e){let t=e>>10;return w2.uint32View[0]=w2.mantissaTable[w2.offsetTable[t]+(e&1023)]+w2.exponentTable[t],w2.floatView[0]}var e4=class{static toHalfFloat(e){return T2(e)}static fromHalfFloat(e){return E2(e)}};function t4(e,t,n,r){let i=n4(r);switch(n){case ml:return e*t;case yl:case bl:return e*t/i.components*i.byteLength;case xl:case Sl:return e*t*2/i.components*i.byteLength;case hl:return e*t*3/i.components*i.byteLength;case gl:case Cl:return e*t*4/i.components*i.byteLength;case wl:case Tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case El:case eu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nu:case iu:return Math.max(e,16)*Math.max(t,8)/4;case tu:case ru:return Math.max(e,8)*Math.max(t,8)/2;case au:case ou:case cu:case lu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case su:case uu:case du:case fu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pu:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case mu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _u:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vu:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yu:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xu:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Su:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Eu:case ed:case td:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nd:case rd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case id:case ad:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function n4(e){switch(e){case tl:case nl:return{byteLength:1,components:1};case il:case rl:case cl:return{byteLength:2,components:1};case ll:case ul:return{byteLength:2,components:4};case ol:case al:case sl:return{byteLength:4,components:1};case fl:case pl:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function r4(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function i4(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},a4=class extends lp{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new s1(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new f1(5,5,5),i=new iy({name:`CubemapFromEquirect`,uniforms:Cv(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new C_(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Tc),new f2(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},o4=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new f2(1,10,null),this._boxMesh=new C_(new f1(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=u4(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l4(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u4(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l4(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function s4(e,t,n){return new a4(e,{minFilter:el,generateMipmaps:t,type:cl,colorSpace:hd,depthBuffer:n})}function c4(e,t,n){return new iy({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function l4(e){return c4(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function u4(e){return c4(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d4=256,f4=256,p4=512,m4=class{constructor(e){this._cubeMapGenerator=new o4(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pf(6/i),16),d4),o=Math.min(2*a,f4),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=s4(a,!1,!1),n.texture.minFilter=Tc);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h4());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pf(n),f4),p4);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=s4(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function h4(){return c4(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var $={common:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new Z(0xffffff)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},g4={basic:{uniforms:wv([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:wv([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:wv([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:wv([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:wv([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Z(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:wv([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:wv([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:wv([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:wv([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:wv([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:wv([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:wv([$.common,$.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:wv([$.lights,$.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};g4.physical={uniforms:wv([g4.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new X},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var _4={r:0,b:0,g:0},v4=new fp,y4=new X;y4.set(-1,0,0,0,1,0,0,0,1);function b4(e,t,n,r,i,a){let o=new Z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new m4(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(_4,ey(e)),n.buffers.color.setClear(_4.r,_4.g,_4.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new C_(new f1(1,1,1),new iy({name:`BackgroundCubeMaterial`,uniforms:Cv(g4.backgroundCube.uniforms),vertexShader:g4.backgroundCube.vertexShader,fragmentShader:g4.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(v4.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(y4),l.material.toneMapped=Cf.getTransfer(i.colorSpace)!==_d,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new C_(new bv(2,2),new iy({name:`BackgroundMaterial`,uniforms:Cv(g4.background.uniforms),vertexShader:g4.background.vertexShader,fragmentShader:g4.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cf.getTransfer(i.colorSpace)!==_d,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function x4(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function S4(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function C4(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(G(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function w4(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wg,s=new X,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var T4=256,E4=3,e3=20,t3=256,n3=16,r3=3,i3=new Y,a3=new Z,o3=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new o4(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=i3}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(a3));let h=new f2(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(T4,pf(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?T4:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=s4(e,!1,!1),n=Math.log2(e)-E4;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=s4(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s3(),this._integrationMaterial=c3());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/n3);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-r3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(t3*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l3());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function s3(){return c4(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t3}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c3(){return c4(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n3}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l3(){return c4(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function u3(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new a4(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new o3(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new o3(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function d3(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nf(`WebGLRenderer: `+e+` extension not supported.`),t}}}function f3(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ag:ig)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function p3(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function m3(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}}}function h3(e,t,n){let r=new WeakMap,i=new sp;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new up(h,p,m,u);g.type=sl,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g3(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _3={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function v3(e,t,n,r,i,a){let o=new lp(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bg;u.setAttribute(`position`,new og([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new og([0,2,0,0,2,0],2));let d=new ay({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new C_(u,d),p=new l2(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new lp(t,n,{type:cl,depthBuffer:!1,stencilBuffer:!1}),c=new lp(t,n,{type:cl,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new l1(t,n),a===!0&&(l.format=vl,l.type=dl)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cf.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_3[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var y3=new op,b3=new l1(1,1),x3=new u1(1),S3=new up,C3=new dp,w3=new s1,T3=[],E3=[],e6=new Float32Array(16),t6=new Float32Array(9),n6=new Float32Array(4);function r6(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T3[i];if(a===void 0&&(a=new Float32Array(i),T3[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i6(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a6(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o6(e,t){let n=E3[t];n===void 0&&(n=new Int32Array(t),E3[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i6(n,t))return;e.uniform2fv(this.addr,t),a6(n,t)}}function l6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i6(n,t))return;e.uniform3fv(this.addr,t),a6(n,t)}}function u6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i6(n,t))return;e.uniform4fv(this.addr,t),a6(n,t)}}function d6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i6(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a6(n,t)}else{if(i6(n,r))return;n6.set(r),e.uniformMatrix2fv(this.addr,!1,n6),a6(n,r)}}function f6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i6(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a6(n,t)}else{if(i6(n,r))return;t6.set(r),e.uniformMatrix3fv(this.addr,!1,t6),a6(n,r)}}function p6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i6(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a6(n,t)}else{if(i6(n,r))return;e6.set(r),e.uniformMatrix4fv(this.addr,!1,e6),a6(n,r)}}function m6(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i6(n,t))return;e.uniform2iv(this.addr,t),a6(n,t)}}function g6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i6(n,t))return;e.uniform3iv(this.addr,t),a6(n,t)}}function _6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i6(n,t))return;e.uniform4iv(this.addr,t),a6(n,t)}}function v6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i6(n,t))return;e.uniform2uiv(this.addr,t),a6(n,t)}}function b6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i6(n,t))return;e.uniform3uiv(this.addr,t),a6(n,t)}}function x6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i6(n,t))return;e.uniform4uiv(this.addr,t),a6(n,t)}}function S6(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C6(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S6(b3):y3,n.setTexture2D(t||a,i)}function w6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C3,i)}function T6(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S6(x3):w3,n.setTextureCube(t||a,i)}function E6(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S3,i)}function eb(e){switch(e){case 5126:return s6;case 35664:return c6;case 35665:return l6;case 35666:return u6;case 35674:return d6;case 35675:return f6;case 35676:return p6;case 5124:case 35670:return m6;case 35667:case 35671:return h6;case 35668:case 35672:return g6;case 35669:case 35673:return _6;case 5125:return v6;case 36294:return y6;case 36295:return b6;case 36296:return x6;case 35678:case 36198:case 36298:case 36306:case 35682:return C6;case 35679:case 36299:case 36307:return w6;case 35680:case 36300:case 36308:case 36293:return T6;case 36289:case 36303:case 36311:case 36292:return E6}}function tb(e,t){e.uniform1fv(this.addr,t)}function nb(e,t){let n=r6(t,this.size,2);e.uniform2fv(this.addr,n)}function rb(e,t){let n=r6(t,this.size,3);e.uniform3fv(this.addr,n)}function ib(e,t){let n=r6(t,this.size,4);e.uniform4fv(this.addr,n)}function ab(e,t){let n=r6(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ob(e,t){let n=r6(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sb(e,t){let n=r6(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function cb(e,t){e.uniform1iv(this.addr,t)}function lb(e,t){e.uniform2iv(this.addr,t)}function ub(e,t){e.uniform3iv(this.addr,t)}function db(e,t){e.uniform4iv(this.addr,t)}function fb(e,t){e.uniform1uiv(this.addr,t)}function pb(e,t){e.uniform2uiv(this.addr,t)}function mb(e,t){e.uniform3uiv(this.addr,t)}function hb(e,t){e.uniform4uiv(this.addr,t)}function gb(e,t,n){let r=this.cache,i=t.length,a=o6(n,i),o;i6(r,a)||(e.uniform1iv(this.addr,a),a6(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S6(b3):y3;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function _b(e,t,n){let r=this.cache,i=t.length,a=o6(n,i);i6(r,a)||(e.uniform1iv(this.addr,a),a6(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C3,a[e])}function vb(e,t,n){let r=this.cache,i=t.length,a=o6(n,i),o;i6(r,a)||(e.uniform1iv(this.addr,a),a6(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S6(x3):w3;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function yb(e,t,n){let r=this.cache,i=t.length,a=o6(n,i);i6(r,a)||(e.uniform1iv(this.addr,a),a6(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S3,a[e])}function bb(e){switch(e){case 5126:return tb;case 35664:return nb;case 35665:return rb;case 35666:return ib;case 35674:return ab;case 35675:return ob;case 35676:return sb;case 5124:case 35670:return cb;case 35667:case 35671:return lb;case 35668:case 35672:return ub;case 35669:case 35673:return db;case 5125:return fb;case 36294:return pb;case 36295:return mb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return yb}}var xb=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eb(t.type)}},Sb=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bb(t.type)}},Cb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},wb=/(\w+)(\])?(\[|\.)?/g;function Tb(e,t){e.seq.push(t),e.map[t.id]=t}function Eb(e,t,n){let r=e.name,i=r.length;for(wb.lastIndex=0;;){let a=wb.exec(r),o=wb.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Tb(n,l===void 0?new xb(s,e,t):new Sb(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Cb(s),Tb(n,e)),n=e}}}var e8=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Eb(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function t8(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var n8=37297,r8=0;function i8(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var a8=new X;function o8(e){Cf._getMatrix(a8,Cf.workingColorSpace,e);let t=`mat3( ${a8.elements.map(e=>e.toFixed(4))} )`;switch(Cf.getTransfer(e)){case gd:return[t,`LinearTransferOETF`];case _d:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function s8(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+i8(e.getShaderSource(t),r)}return i}var c8={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},l8=new Y;function u8(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function d8(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function f8(e){return e!==``}function p8(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function m8(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h8=/^[ \t]*#include +<([\w\d./]+)>/gm;function g8(e){return e.replace(h8,_8)}function _8(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return g8(n)}var v8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y8(e){return e.replace(v8,b8)}function b8(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function x8(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var S8={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},C8={302:`ENVMAP_MODE_REFRACTION`},w8={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function T8(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return S8[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:C8[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:w8[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(f8).join(`
`),p=u8(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f8).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(f8).join(`
`)).length>0&&(g+=`
`)):(h=[x8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(f8).join(`
`),g=[x8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=c8[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=o8(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cf.getLuminanceCoefficients(l8),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${l8.x.toFixed(4)}, ${l8.y.toFixed(4)}, ${l8.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(f8).join(`
`)),o=g8(o),o=p8(o,n),o=m8(o,n),s=g8(s),s=p8(s,n),s=m8(s,n),o=y8(o),s=y8(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=t8(i,i.VERTEX_SHADER,v),x=t8(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=s8(i,b,`vertex`),n=s8(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new e8(i,m),w=d8(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,n8)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=r8++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var E8=0,ex=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tx(e),t.set(e,n)),n}},tx=class{constructor(e){this.id=E8++,this.code=e,this.usedTimes=0}};function nx(e,t,n,r,i,a){let o=new Cp,s=new ex,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=g4[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,re=!!i.normalMap,ie=!!i.displacementMap,ae=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,z=ue&&!!i.diffuseRoughnessMap,be=pe&&!!i.iridescenceMap,B=pe&&!!i.iridescenceThicknessMap,V=me&&!!i.sheenColorMap,H=me&&!!i.sheenRoughnessMap,xe=!!i.specularMap,U=!!i.specularColorMap,W=!!i.specularIntensityMap,Se=he&&!!i.transmissionMap,Ce=he&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let rt=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,it={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Cf.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?rt.length-1:null,envMapSize:R?rt[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:re,displacementMap:ie,emissiveMap:ae,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,packedNormalMap:re&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:z,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:B,sheen:me,sheenColorMap:V,sheenRoughnessMap:H,specularMap:xe,specularColorMap:U,specularIntensityMap:W,transmission:he,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:re&&p(i.normalMap.channel),displacementMapUv:ie&&p(i.displacementMap.channel),emissiveMapUv:ae&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:B&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:V&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:U&&p(i.specularColorMap.channel),specularIntensityMapUv:W&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(re||ce),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&Cf.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ae&&i.emissiveMap.isVideoTexture===!0&&Cf.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=g4[t];n=ty.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new T8(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function rx(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ix(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ax(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ox(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ix),r.length>1&&r.sort(t||ax),i.length>1&&i.sort(t||ax)}}}function sx(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ox,e.set(t,[i])):n>=r.length?(i=new ox,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function cx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new Z};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new Z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new Z,groundColor:new Z};break;case`RectAreaLight`:n={color:new Z,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function lx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ux=0;function dx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fx(e){let t=new cx,n=lx(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Y,a=new fp,o=new fp;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(dx);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ux++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function px(e){let t=new fx(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function mx(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new px(e),t.set(n,[a])):r>=i.length?(a=new px(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_x=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],vx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],yx=new fp,bx=new Y,xx=new Y;function Sx(e,t,n){let r=new r1,i=new J,a=new J,o=new sp,s=new oy,c=new sy,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new iy({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:hx,fragmentShader:gx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new bg;m.setAttribute(`position`,new rg(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new C_(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new lp(i.x,i.y,{format:xl,type:cl,minFilter:Tc,magFilter:Tc,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new l1(i.x,i.y,sl),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_l,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sc,d.map.depthTexture.magFilter=Sc}else l.isPointLight?(d.map=new a4(i.x),d.map.depthTexture=new u1(i.x,ol)):(d.map=new lp(i.x,i.y),d.map.depthTexture=new l1(i.x,i.y,ol)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_l,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Tc,d.map.depthTexture.magFilter=Tc):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Sc,d.map.depthTexture.magFilter=Sc);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bx.setFromMatrixPosition(l.matrixWorld),e.position.copy(bx),xx.copy(e.position),xx.add(_x[t]),e.up.copy(vx[t]),e.lookAt(xx),e.updateMatrixWorld(),n.makeTranslation(-bx.x,-bx.y,-bx.z),yx.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(yx,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new lp(i.x,i.y,{format:xl,type:cl}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cx(e,t){let n=new function(){let t=!1,n=new sp,r=null,i=new sp(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=af[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new sp().fromArray(F),R=new sp().fromArray(I);function ee(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),se(!1),ce(1),ne(e.CULL_FACE),oe(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function re(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ie={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ie[103]=e.MIN,ie[104]=e.MAX;let ae={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(re(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ie[n],ie[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ae[r],ae[i],ae[o],ae[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ce(t){t===0?re(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function le(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:re,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?re(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),le(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:ce,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:le,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Z(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function wx(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wd(`canvas`)}function v(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gd:Cf.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[yc]:e.REPEAT,[bc]:e.CLAMP_TO_EDGE,[xc]:e.MIRRORED_REPEAT},ee={[Sc]:e.NEAREST,[Cc]:e.NEAREST_MIPMAP_NEAREST,[wc]:e.NEAREST_MIPMAP_LINEAR,[Tc]:e.LINEAR,[Ec]:e.LINEAR_MIPMAP_NEAREST,[el]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&nf(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Sc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Cc:Sc),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Cf.getPrimaries(Cf.workingColorSpace),r=o.colorSpace===``?null:Cf.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=he(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vl,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ae(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=t4(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=t4(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=ge(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=ge(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Cf.getPrimaries(Cf.workingColorSpace),r=o.colorSpace===``?null:Cf.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vl,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cf.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=me,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Tx(e,t){return{convert:function(n,r=``){let i,a=Cf.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e5=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,t5=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new d1(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new iy({vertexShader:Ex,fragmentShader:e5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new C_(new bv(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n5=class extends of{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new t5,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=null,T=new c2;T.viewport=new sp;let E=new c2;E.viewport=new sp;let D=[T,E],O=new p2,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _m,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _m,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _m,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vl:_l,a=_.stencil?dl:ol);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new lp(d.textureWidth,d.textureHeight,{format:gl,type:tl,depthTexture:new l1(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new lp(f.framebufferWidth,f.framebufferHeight,{format:gl,type:tl,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lf*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,L=new r4;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new c2,o.layers.enable(n),o.viewport=new sp,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new d1,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},r5=new fp,i5=new X;i5.set(-1,0,0,0,1,0,0,0,1);function a5(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(r5.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(i5),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ey(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function o5(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var s5=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),c5=null;function l5(){return c5===null&&(c5=new E_(s5,16,16,xl,cl),c5.name=`DFG_LUT`,c5.minFilter=Tc,c5.magFilter=Tc,c5.wrapS=bc,c5.wrapT=bc,c5.generateMipmaps=!1,c5.needsUpdate=!0),c5}var u5=class{constructor(e={}){let{canvas:t=Td(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tl}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Cl,Sl,bl]),g=new Set([tl,ol,il,dl,ll,ul]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=md;let j=0,M=0,N=null,P=-1,F=null,I=new sp,L=new sp,R=null,ee=new Z(0),te=0,ne=t.width,re=t.height,ie=1,ae=null,oe=null,se=new sp(0,0,ne,re),ce=new sp(0,0,ne,re),le=!1,ue=new r1,de=new a1,fe=!1,pe=!1,me=new fp,he=new Y,ge=new sp,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?ie:1}let z=n;function be(e,n){return t.getContext(e,n)}let B,V,H,xe,U,W,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),z===null){let t=`webgl2`;if((z=be(t,e))===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),K(`WebGLRenderer: `+e.message),e}function ft(){B=new d3(z),B.init(),lt=new Tx(z,B),V=new C4(z,B,e,lt),H=new Cx(z,B),V.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),A=z.createFramebuffer(),xe=new m3(z),U=new rx,W=new wx(z,B,H,U,V,lt,xe),Se=new u3(T),Ce=new i4(z),ut=new x4(z,Ce),we=new f3(z,Ce,xe,ut),Te=new g3(z,we,Ce,ut,xe),ot=new h3(z,V,W),rt=new w4(U),Ee=new nx(T,Se,B,V,ut,rt),et=new a5(T,U),tt=new sx,nt=new mx(B),at=new b4(T,Se,H,Te,p,s),it=new Sx(T,Te,V),dt=new o5(z,xe,V,H),st=new S4(z,B,xe),ct=new p3(z,B,xe),xe.programs=Ee.programs,T.capabilities=V,T.extensions=B,T.properties=U,T.renderLists=tt,T.shadowMap=it,T.state=H,T.info=xe}m!==1009&&(w=new v3(m,t.width,t.height,o,r,i));let pt=new n5(T,z);this.xr=pt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=B.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=B.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(e){e!==void 0&&e!==ie&&(ie=e,this.setSize(ne,re,!1))},this.getSize=function(e){return e.set(ne,re)},this.setSize=function(e,n,r=!0){pt.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,re=n,t.width=Math.floor(e*ie),t.height=Math.floor(n*ie),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*ie,re*ie).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,re=n,ie=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(se)},this.setViewport=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),H.viewport(I.copy(se).multiplyScalar(ye()).round())},this.getScissor=function(e){return e.copy(ce)},this.setScissor=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),H.scissor(L.copy(ce).multiplyScalar(ye()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(e){H.setScissorTest(le=e)},this.setOpaqueSort=function(e){ae=e},this.setTransparentSort=function(e){oe=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,z.clearBufferuiv(z.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,z.clearBufferiv(z.COLOR,0,v))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),w!==null&&w.dispose(),at.dispose(),tt.dispose(),nt.dispose(),W.dispose(),U.dispose(),Se.dispose(),Te.dispose(),we.dispose(),ut.dispose(),dt.dispose(),Ee.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,bt),pt.removeEventListener(`sessionend`,xt),St.stop()};function mt(e){e.preventDefault(),ef(`WebGLRenderer: Context Lost.`),E=!0}function ht(){ef(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;ft(),xe.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function gt(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ee.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=sn(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=we.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=Ce.get(c),(g=ct).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*ye()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(B.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&rt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nn(e,t,r),e.side=0,e.needsUpdate=!0,nn(e,t,r),e.side=2):nn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=nt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,(fe=rt.init(this.clippingPlanes,pe))===!0&&rt.setGlobalState(this.clippingPlanes,t),D!==null&&it.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}B.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){St.stop()}function xt(){St.start()}let St=new r4;St.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){yt=e,pt.setAnimationLoop(e),e===null?St.stop():St.start()},pt.addEventListener(`sessionstart`,bt),pt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=nt.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?de.setFromArrayCamera(t):ue.setFromProjectionMatrix(me,xd,t.reversedDepth),pe=this.localClippingEnabled,fe=rt.init(this.clippingPlanes,pe),b=tt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,T.sortObjects)}Ct(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ae,oe),(ve=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&at.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),fe===!0&&rt.beginShadows();let i=x.state.shadowsArray;if(it.render(i,e,t),fe===!0&&rt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);ve&&at.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),ve&&at.render(e),wt(b,e,t)}N!==null&&M===0&&(W.updateMultisampleRenderTarget(N),W.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ut.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),fe===!0&&rt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?de:ue;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&rt.setGlobalState(T.clippingPlanes,n),r&&H.viewport(I.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=B.has(`EXT_color_buffer_half_float`)||B.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new lp(1,1,{generateMipmaps:!0,type:e?cl:tl,minFilter:el,samples:Math.max(4,V.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cf.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ee),(te=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ve&&at.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&rt.setGlobalState(T.clippingPlanes,r),Et(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),B.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,en(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ee,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&en(o,t,n,s,l,c)}}function en(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nn(e,t,n){t.isScene!==!0&&(t=_e);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return on(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=rt.uniform),on(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rn(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function an(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=e8.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function on(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function sn(e,t,n,r,i){t.isScene!==!0&&(t=_e),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Cf.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(fe===!0&&(pe===!0||e!==F)){let t=e===F&&r.id===P;rt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==rt.numPlanes||v.numIntersection!==rt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?rn(r,t,i,s,h):nn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(z,`projectionMatrix`,e.projectionMatrix),A.setValue(z,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(z,he.setFromMatrixPosition(e.matrixWorld)),V.logarithmicDepthBuffer&&A.setValue(z,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(z,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(z,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&A.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&A.setValue(z,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&A.setValue(z,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(z,i,`bindMatrix`),A.setOptional(z,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(z,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(z,i,`batchingTexture`),A.setValue(z,`batchingTexture`,i._matricesTexture,W),A.setOptional(z,i,`batchingIdTexture`),A.setValue(z,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(z,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(z,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&ot.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(z,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=l5()),O){if(A.setValue(z,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&cn(j,k),a&&r.fog===!0&&et.refreshFogUniforms(j,a),et.refreshMaterialUniforms(j,r,ie,re,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}e8.upload(z,an(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(e8.upload(z,an(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(z,`center`,i.center),A.setValue(z,`modelViewMatrix`,i.modelViewMatrix),A.setValue(z,`normalMatrix`,i.normalMatrix),A.setValue(z,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,w),dt.bind(n,w)}}return w}function cn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,H.viewport(I),H.scissor(L),H.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(se).multiplyScalar(ie).round(),L.copy(ce).multiplyScalar(ie).round(),R=le;if(n!==0&&(r=O),H.bindFramebuffer(z.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(I),H.scissor(L),H.setScissorTest(R),i){let r=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ln(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=V.textureFormatReadable(e.format),t.__typeReadable=V.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(z.READ_FRAMEBUFFER);H.bindFramebuffer(z.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=ln(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{H.bindFramebuffer(z.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(z.READ_FRAMEBUFFER);H.bindFramebuffer(z.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let f=ln(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,lt.convert(u),lt.convert(d),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(z.READ_FRAMEBUFFER,o);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rf(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,p),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(p),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=z.TEXTURE_2D),H.activeTexture(z.TEXTURE0),H.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(z.UNPACK_ROW_LENGTH),b=H.getParameter(z.UNPACK_IMAGE_HEIGHT),x=H.getParameter(z.UNPACK_SKIP_PIXELS),S=H.getParameter(z.UNPACK_SKIP_ROWS),C=H.getParameter(z.UNPACK_SKIP_IMAGES);H.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(z.UNPACK_SKIP_PIXELS,l),H.pixelStorei(z.UNPACK_SKIP_ROWS,u),H.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.DEPTH_BUFFER_BIT,z.NEAREST);H.bindFramebuffer(z.READ_FRAMEBUFFER,null),H.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(z.READ_FRAMEBUFFER,k),H.bindFramebuffer(z.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,z.COLOR_BUFFER_BIT,z.NEAREST);H.bindFramebuffer(z.READ_FRAMEBUFFER,null),H.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(z.UNPACK_ROW_LENGTH,y),H.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(z.UNPACK_SKIP_PIXELS,x),H.pixelStorei(z.UNPACK_SKIP_ROWS,S),H.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&z.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xd}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cf._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cf._getUnpackColorSpace()}},d5={unit:`seconds, intro time`,videoOffset:.9,duration:32,beats:[{id:`panels`,start:0,end:2.3,cuts:[.03,.15,.27,.38,.56,.74,.89,1.03,1.18,1.32,1.46,1.61,1.75,1.89,2.04],pageMoves:[.03,.27,.38,.56,1.03,1.18,1.32,1.75,2.04],becomesScene:[2.38,2.88]},{id:`layers`,start:2.3,end:9.75,scenes:[2.3,3.98,5.11,6.61,7.6,8.89],colourTakesOver:[2.77,4.51,5.71,7.13,8.03,9.77],secondShapeInOrangeRed:5.75,lastTextBy:10.8},{id:`streaks`,start:9.75,end:12.4,stretchStarts:10.4,fullStretch:11.2,wallColours:11.5,bandsGone:12.4},{id:`walls`,start:11.9,end:16.8,wallEntries:[11.55,11.95,13.85,15.5],rightWallLights:15.95,riseStarts:14.4},{id:`reveal`,start:16.8,end:19.3,eyePassesWallTops:16.8,firstLetterReadable:18.2,lettersClear:18.9},{id:`word`,start:19.3,end:22.6,wordReadable:19.75,fastestCamera:20.5},{id:`settle`,start:22.6,end:25.3},{id:`hold`,start:25.3,end:28.6},{id:`fade`,start:28.6,end:32,blackAt:29.5,musicFrom:29.3,musicGone:31.3}],letterImages:{crossfade:.16,floors:{Q:[19.4,20.45,21.5],E:[19.2,20.2,21.2],S:[19.95,21,21.95],A:[20.35,21.35],B:[20.7,21.75]},walls:{Q:[19.65,21.6],E:[20.05,21.85],S:[20.6,22.05],A:[20.85,21.9],B:[21.1,22.15]},leavesPictures:{S:22.4,E:22.5,A:22.55,Q:22.65,B:22.7},darkTakes:.8,metalLights:[17.2,23.5],qRedBy:23.3,settlesFrom:23.2,settledBy:24.8},unbrokenCamera:[11.55,28.6]},f5=58.7,p5=[[11,44.6,7.85,.35,-18,0],[12.8,45.1,6.1,.36,-15,0],[14,45.25,4.9,.42,-13,0],[15.2,44.95,3.3,.62,-12,1.5],[16.2,44.35,1.65,1.25,-12.5,5],[16.8,44.5,.3,2.05,-15,10],[17.4,44.95,-1.7,3.4,-19.5,16.5],[18.1,45.3,-4.7,6.8,-24,24],[18.8,44.25,-9.21,12.5,-25,31.5],[19.5,40.83,-15.3,20.86,-21.5,39.5],[20.5,34.54,-25.43,37.67,-12,49],[21.4,34.25,-30.02,55.25,-5.5,57],[22.4,36.1,-29.87,71.46,-2,64],[23.5,38.57,-26.35,84.2,-.4,70],[24.7,40.47,-21.89,92.97,0,74.5],[26,41.5,-19.53,97.28,0,76.5],[28.6,41.62,-17.52,99.92,0,78]];function m5(e,t){let n=e.length,r=new Float64Array(n),i=new Float64Array(n);for(let a=1;a<n-1;a++){let n=e[a]-e[a-1],o=e[a+1]-e[a],s=3*((t[a]-t[a-1])/n*o+(t[a+1]-t[a])/o*n),c=2*(n+o)-o*i[a-1];i[a]=n/c,r[a]=(s-o*r[a-1])/c}for(let e=n-2;e>0;e--)r[e]-=i[e]*r[e+1];return r}var h5=p5.map(e=>e[0]),g5=[1,2,3,4,5].map(e=>{let t=p5.map(t=>e===3?Math.log(t[e]):t[e]);return{values:t,slopes:m5(h5,t)}});function _5({values:e,slopes:t},n,r,i){let a=r*r,o=a*r;return(2*o-3*a+1)*e[n]+(o-2*a+r)*i*t[n]+(3*a-2*o)*e[n+1]+(o-a)*i*t[n+1]}function v5(e,t={}){let n=h5.length-1,r=Math.min(Math.max(e,h5[0]),h5[n]),i=0;for(;i<n-1&&r>=h5[i+1];)i++;let a=h5[i+1]-h5[i],o=(r-h5[i])/a;return t.x=_5(g5[0],i,o,a),t.y=_5(g5[1],i,o,a),t.h=Math.exp(_5(g5[2],i,o,a)),t.heading=_5(g5[3],i,o,a),t.tilt=_5(g5[4],i,o,a),t}var y5=(e,t,n)=>Math.min(Math.max(e,t),n),b5=(e,t,n)=>{let r=y5((n-e)/(t-e),0,1);return r*r*(3-2*r)},x5=(e,t,n)=>e+(t-e)*n,S5=Math.PI/180;function C5(e){let t=Math.tan(f5*S5/2);return e<1?t*e**.65:t}function w5(e){return Math.atan(C5(e)/e)*2/S5}function T5(e,t,n){if(t>=1||e.h<=2)return;let r=(C5(1)/C5(t)-1)*b5(16.8,19.6,n),[i,a]=[e.heading*S5,e.tilt*S5],o=(e.h-2)/Math.sin(a)*r;e.x-=Math.sin(i)*Math.cos(a)*o,e.y-=Math.cos(i)*Math.cos(a)*o,e.h+=Math.sin(a)*o}function E5(e,t={}){let n=v5(e),r=b5(11,12.4,e),i=b5(2,9,n.h);return t.side=x5(x5(25,150,r),15,i),t.up=x5(x5(15,32,r),13,i),t.down=Math.min(x5(x5(15,48,r),13,i),86-n.tilt),t}var e7=([e,t,n],[r,i,a],o)=>{let[s,c]=[Math.sin(o),Math.cos(o)],l=(e*r+t*i+n*a)*(1-c);return[e*c+(i*n-a*t)*s+r*l,t*c+(a*e-r*n)*s+i*l,n*c+(r*t-i*e)*s+a*l]};function t7(e,t,n){let[r,i]=[e.heading*S5,e.tilt*S5],a=[Math.sin(r)*Math.cos(i),Math.cos(r)*Math.cos(i),-Math.sin(i)],o=[Math.sin(r)*Math.sin(i),Math.cos(r)*Math.sin(i),Math.cos(i)],s=[Math.cos(r),-Math.sin(r),0],c=b5(15,50,e.tilt),l=[o[0]*c,o[1]*c,1+(o[2]-1)*c],u=Math.hypot(...l),d=l.map(e=>e/u);[a,o,s]=[a,o,s].map(e=>e7(e,d,-t*S5)),[a,o]=[a,o].map(e=>e7(e,s,-n*S5)),e.heading=Math.atan2(a[0],a[1])/S5,e.tilt=-Math.asin(y5(a[2],-1,1))/S5,e.roll=Math.atan2(s[2],o[2])/S5}function n7(e,t,n,r={}){return v5(e,r),r.roll=0,T5(r,t,e),(n.side||n.down)&&t7(r,n.side,n.down),r}var r7=.6,i7=8,a7=40,o7=e=>new Promise(t=>{setTimeout(t,e*1e3)}),s7={panels:{paper:`#E6C8A0`,ink:`#160A08`,gutter:`#F7EBDD`,orange:`#D9793A`,warmRed:`#B8452F`,darkRed:`#5E0A18`,hotLight:`#FFF8EE`},layers:{crimson:`#C4163A`,violetBlue:`#5A35B8`,orangeRed:`#C95038`,brightBlue:`#355CD0`,deepBlue:`#1B1390`,magentaRed:`#CB2A6E`},streaks:{magenta:`#DB379F`,violet:`#8430A6`,blue:`#4E82D0`,paleCyan:`#A9D8EA`,clearingRed:`#C4324A`},walls:{space:`#020203`,slabTop:`#0B0C0E`,floor:`#050506`,frame:`#1A1C20`,label:`#E9ECF0`},logo:{background:`#08090B`,letter:`#C9CDD2`,edgeLight:`#F4F6FA`,qGlow:`#A3121F`,hotLight:`#FFF2E0`,crimson:`#E3203C`},controls:{text:`#F4F6FA`,behind:`#020203`,active:`#C4163A`},placeholders:[{main:`#B8322A`,second:`#2B0A10`,third:`#FF6FAE`,label:`#FFF1DC`},{main:`#3A2AD0`,second:`#0A0734`,third:`#FFD447`,label:`#FFFFFF`},{main:`#1F5BE0`,second:`#0B1C6B`,third:`#8FE3F5`,label:`#FFFFFF`},{main:`#F0521E`,second:`#7A1408`,third:`#FFC65A`,label:`#FFF4E2`},{main:`#7B32D6`,second:`#2A0B63`,third:`#F06BD0`,label:`#FFFFFF`},{main:`#F5B51B`,second:`#8C3B06`,third:`#FFF0B8`,label:`#2A1002`},{main:`#E02466`,second:`#5C0628`,third:`#FFB3C4`,label:`#FFFFFF`},{main:`#16A383`,second:`#053B3D`,third:`#B9F2C4`,label:`#FFFFFF`}]},c7={space:`#050505`,controlsText:`#C8C8C8`,controls:`#1A1A1A`},[l7,u7,d7]=[`panels`,`streaks`,`reveal`].map(e=>d5.beats.find(t=>t.id===e)),{leavesPictures:f7,qRedBy:p7}=d5.letterImages,m7=Math.PI/180,h7=1/48,g7=.07,_7=.009,v7=.55,y7=.7,b7=.05,x7=[512,256,128,64,32,16],S7=512,C7=e=>Math.min(Math.max(e,0),1),w7=(e,t,n)=>{let r=C7((n-e)/(t-e));return r*r*(3-2*r)},T7=[[12,3],[14.4,3],[16.2,4],[16.8,7],[18.1,14]];function E7(e){let t=T7.findIndex(([t])=>t>e);if(t===0)return T7[0][1];if(t<0)return T7.at(-1)[1];let[[n,r],[i,a]]=[T7[t-1],T7[t]];return r+(a-r)*w7(n,i,e)}var e9=`
  out vec2 vAt;
  void main() { vAt = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`,t9=`
  precision highp float;
  precision highp int;
  in vec2 vAt;
  layout(location = 0) out vec4 result;
  uniform sampler2D uPicture;
  
  vec3 toLight(vec3 c) { return c * c; }
  vec3 toScreen(vec3 c) { return sqrt(c); }
`,n9=`
  ${t9}
  uniform vec2 uStep;
  uniform float uMetal;
  void main() {
    vec3 sum = vec3(0.);
    for (int y = 0; y < 4; y++) for (int x = 0; x < 4; x++) {
      vec3 c = toLight(texture(uPicture, vAt + (vec2(x, y) - 1.5) * .25 * uStep).rgb);
      float most = max(c.r, max(c.g, c.b)), least = min(c.r, min(c.g, c.b));
      float strong = (most - least) / max(most, .001);
      sum += c * (smoothstep(.03, .5, most) * mix(.16, 1., strong * strong) + uMetal * smoothstep(.68, .92, least));
    }
    result = vec4(sum / 16., 1.);
  }
`,r9=`
  ${t9}
  uniform vec2 uStep; 
  void main() {
    result = vec4((texture(uPicture, vAt + uStep * vec2(-1, -1)).rgb + texture(uPicture, vAt + uStep * vec2(1, -1)).rgb
      + texture(uPicture, vAt + uStep * vec2(-1, 1)).rgb + texture(uPicture, vAt + uStep).rgb) / 4., 1.);
  }
`,i9=`
  ${t9}
  uniform vec2 uStep; 
  void main() {
    vec3 sum = vec3(0.);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) sum += texture(uPicture, vAt + vec2(x, y) * uStep).rgb * float((2 - abs(x)) * (2 - abs(y)));
    result = vec4(sum / 16., 1.);
  }
`,a9=`
  ${t9}
  uniform sampler2D uGlowing, uDistance, uSpecks;
  uniform mat4 uOpens, uCloses; 
  uniform vec2 uReach; 
  uniform float uAspect, uMoving, uFocus, uSoft, uGlow, uGrain, uMoment, uShift, uTall;
  uniform int uSamples;

  float distanceAt(vec2 at) { float z = texture(uDistance, at).r; return z > 0. ? z : 900.; }
  
  float softAt(float z) { return min(max(abs(1. / z - 1. / uFocus) - .08, 0.) * uSoft, ${.006.toFixed(4)}); }
  vec2 seenFrom(mat4 view, vec3 point) { vec4 p = view * vec4(point, 1.); return p.xy / p.w * .5 + .5; }

  
  vec3 exposed() {
    float z = distanceAt(vAt);
    vec3 point = vec3((vAt * 2. - 1.) * uReach, -1.) * z;
    vec2 path = (seenFrom(uCloses, point) - seenFrom(uOpens, point)) * vec2(uAspect, 1.);
    float far = length(path);
    path *= min(far, ${g7.toFixed(3)}) / max(far, .00001);
    far = min(far, ${g7.toFixed(3)});
    float soft = softAt(z);
    if (far + soft < .0004) return toLight(texture(uPicture, vAt).rgb);
    
    
    float shift = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uShift * 5.588, vec2(.06711056, .00583715))));
    vec3 sum = vec3(0.);
    float total = 0.;
    
    int most = min(uSamples, 5 + int((far + soft * 2.) * uTall * .35));
    for (int i = 0; i < most; i++) {
      float n = float(i) + .5;
      float round_ = sqrt(n / float(most)) * soft, angle = (n + shift * 6.) * 2.3999632;
      vec2 off = path * (fract(n * .6180340 + shift) - .5) + vec2(cos(angle), sin(angle)) * round_;
      vec2 at = vAt + off / vec2(uAspect, 1.);
      
      float weight = 1.;
      if (soft > 0.) {
        float there = distanceAt(at);
        if (there < z * .85) weight = clamp((softAt(there) + far) / (round_ + .0001), .02, 1.);
      }
      sum += toLight(texture(uPicture, at).rgb) * weight;
      total += weight;
    }
    return sum / total;
  }

  void main() {
    vec3 c = uMoving > 0. ? exposed() : toLight(texture(uPicture, vAt).rgb);
    vec3 glow = texture(uGlowing, vAt).rgb * uGlow;
    c = 1. - (1. - c) * (1. - min(glow, 1.));
    c = toScreen(c);
    if (uGrain > 0.) {
      
      vec2 p = vAt * vec2(uAspect, 1.) * ${(1500/S7).toFixed(3)} + fract(uMoment * vec2(.3713, .6177));
      float light = dot(c, vec3(.2126, .7152, .0722));
      c += (texture(uSpecks, p).r - .5) * uGrain * (.22 + 2.6 * sqrt(light) * (1. - light));
    }
    result = vec4(c, 1.);
  }
`;function o9(){let e=11,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/2**32,n=Float32Array.from({length:S7**2},()=>t()+t()-1),r=(e,t)=>n[(t+S7)%S7*S7+(e+S7)%S7],i=new Uint8Array(S7**2);for(let e=0;e<S7;e++)for(let t=0;t<S7;t++){let n=r(t,e)*.6+(r(t-1,e)+r(t+1,e)+r(t,e-1)+r(t,e+1))*.22;i[e*S7+t]=Math.min(Math.max(128+n*110,0),255)}let a=new E_(i,S7,S7,yl);return a.wrapS=a.wrapT=yc,a.magFilter=a.minFilter=Tc,a.needsUpdate=!0,a}var s9={letters:[{char:`B`,word:`BASEQ`,parts:[{outer:[[.4832,10],[.4832,0],[5.1946,0],[5.2847,6e-4],[5.3737,.0025],[5.4617,.0057],[5.5487,.0102],[5.6345,.0159],[5.7194,.0229],[5.8032,.0311],[5.8859,.0406],[5.9676,.0514],[6.0482,.0635],[6.1278,.0768],[6.2064,.0914],[6.2839,.1073],[6.3603,.1245],[6.4357,.1429],[6.5101,.1626],[6.5834,.1835],[6.6556,.2057],[6.7268,.2292],[6.797,.254],[6.8661,.28],[6.9341,.3073],[7.0012,.3359],[7.0671,.3658],[7.1319,.3967],[7.1955,.4286],[7.2578,.4615],[7.3188,.4953],[7.3786,.5301],[7.4371,.5659],[7.4943,.6025],[7.5503,.6402],[7.6051,.6788],[7.6586,.7184],[7.7108,.7589],[7.7617,.8003],[7.8115,.8428],[7.8599,.8861],[7.9071,.9305],[7.953,.9758],[7.9977,1.022],[8.0411,1.0692],[8.0833,1.1174],[8.1242,1.1665],[8.1638,1.2165],[8.2022,1.2676],[8.2393,1.3195],[8.2752,1.3725],[8.3097,1.4262],[8.3427,1.4805],[8.3743,1.5355],[8.4044,1.5911],[8.433,1.6473],[8.4602,1.7041],[8.4858,1.7615],[8.5101,1.8195],[8.5328,1.8782],[8.5541,1.9375],[8.5739,1.9974],[8.5923,2.0579],[8.6092,2.119],[8.6246,2.1808],[8.6385,2.2431],[8.651,2.3061],[8.662,2.3697],[8.6716,2.4339],[8.6796,2.4988],[8.6862,2.5642],[8.6914,2.6303],[8.6951,2.697],[8.6973,2.7643],[8.698,2.8322],[8.6974,2.8906],[8.6958,2.9484],[8.6931,3.0056],[8.6893,3.0622],[8.6844,3.1181],[8.6785,3.1734],[8.6714,3.2282],[8.6633,3.2823],[8.6541,3.3357],[8.6438,3.3886],[8.6324,3.4408],[8.62,3.4924],[8.6064,3.5435],[8.5918,3.5938],[8.5761,3.6436],[8.5593,3.6928],[8.5414,3.7413],[8.5224,3.7892],[8.5024,3.8365],[8.4813,3.8832],[8.459,3.9293],[8.4358,3.9747],[8.4114,4.0195],[8.3859,4.0638],[8.3595,4.1073],[8.3324,4.15],[8.3045,4.1919],[8.2759,4.233],[8.2466,4.2734],[8.2164,4.3129],[8.1856,4.3517],[8.154,4.3896],[8.1216,4.4268],[8.0886,4.4632],[8.0547,4.4988],[8.0201,4.5336],[7.9848,4.5676],[7.9487,4.6008],[7.9119,4.6332],[7.8743,4.6648],[7.836,4.6956],[7.797,4.7257],[7.7572,4.7549],[7.7166,4.7834],[7.6753,4.811],[7.6333,4.8379],[7.5905,4.864],[7.547,4.8893],[7.5029,4.9137],[7.4584,4.9371],[7.4134,4.9596],[7.3681,4.9811],[7.3224,5.0016],[7.2762,5.0212],[7.2297,5.0398],[7.1827,5.0574],[7.1353,5.0741],[7.0876,5.0898],[7.0394,5.1045],[6.9908,5.1183],[6.9418,5.1311],[6.8924,5.1429],[6.8425,5.1538],[6.7923,5.1637],[6.7417,5.1726],[6.6906,5.1806],[6.6392,5.1876],[6.5873,5.1936],[6.5351,5.1987],[6.4824,5.2028],[6.4293,5.2059],[6.3758,5.2081],[6.3758,5.3154],[6.4242,5.3253],[6.4721,5.3358],[6.5195,5.3469],[6.5663,5.3588],[6.6126,5.3713],[6.6583,5.3844],[6.7036,5.3983],[6.7483,5.4128],[6.7925,5.4279],[6.8362,5.4437],[6.8794,5.4602],[6.922,5.4773],[6.9641,5.4952],[7.0057,5.5136],[7.0467,5.5328],[7.0872,5.5526],[7.1273,5.573],[7.1667,5.5942],[7.2057,5.616],[7.2441,5.6384],[7.282,5.6615],[7.3194,5.6853],[7.3563,5.7098],[7.3926,5.7349],[7.4284,5.7606],[7.4634,5.7868],[7.4979,5.8136],[7.5316,5.8409],[7.5647,5.8687],[7.5971,5.897],[7.6289,5.9259],[7.66,5.9553],[7.6904,5.9852],[7.7201,6.0156],[7.7492,6.0465],[7.7777,6.078],[7.8055,6.11],[7.8326,6.1425],[7.859,6.1756],[7.8848,6.2092],[7.9099,6.2433],[7.9344,6.2779],[7.9581,6.313],[7.9813,6.3487],[8.0037,6.3849],[8.0255,6.4216],[8.0466,6.4589],[8.0671,6.4966],[8.0868,6.5348],[8.1057,6.5734],[8.1237,6.6122],[8.1409,6.6514],[8.1573,6.6909],[8.1728,6.7307],[8.1875,6.7709],[8.2013,6.8113],[8.2143,6.8521],[8.2265,6.8933],[8.2378,6.9347],[8.2483,6.9765],[8.258,7.0186],[8.2668,7.0611],[8.2747,7.1038],[8.2819,7.1469],[8.2882,7.1903],[8.2936,7.2341],[8.2982,7.2781],[8.302,7.3225],[8.3049,7.3672],[8.307,7.4123],[8.3083,7.4577],[8.3087,7.5034],[8.308,7.5662],[8.306,7.6284],[8.3025,7.6899],[8.2977,7.7507],[8.2915,7.8108],[8.284,7.8702],[8.275,7.9289],[8.2647,7.987],[8.253,8.0443],[8.24,8.101],[8.2255,8.157],[8.2097,8.2122],[8.1925,8.2669],[8.174,8.3208],[8.154,8.374],[8.1327,8.4265],[8.1101,8.4784],[8.086,8.5296],[8.0606,8.5801],[8.0337,8.6298],[8.0056,8.679],[7.976,8.7274],[7.9451,8.7751],[7.9128,8.8221],[7.8791,8.8684],[7.8441,8.9138],[7.8078,8.9583],[7.7701,9.002],[7.7312,9.0447],[7.6909,9.0866],[7.6492,9.1276],[7.6063,9.1678],[7.562,9.2071],[7.5164,9.2455],[7.4694,9.283],[7.4211,9.3196],[7.3715,9.3554],[7.3206,9.3903],[7.2684,9.4243],[7.2148,9.4575],[7.1599,9.4898],[7.1036,9.5212],[7.046,9.5517],[6.9871,9.5814],[6.9269,9.6102],[6.8654,9.6381],[6.8025,9.6651],[6.7383,9.6913],[6.6727,9.7165],[6.606,9.7406],[6.538,9.7636],[6.4687,9.7856],[6.3981,9.8065],[6.3263,9.8263],[6.2533,9.8451],[6.179,9.8628],[6.1034,9.8794],[6.0266,9.8949],[5.9485,9.9094],[5.8691,9.9228],[5.7885,9.9351],[5.7067,9.9464],[5.6235,9.9566],[5.5391,9.9657],[5.4535,9.9737],[5.3666,9.9807],[5.2785,9.9866],[5.189,9.9914],[5.0984,9.9952],[5.0064,9.9979],[4.9132,9.9995],[4.8188,10]],holes:[[[3.1946,2.1611],[3.1946,4.2819],[4.5101,4.2819],[4.544,4.2817],[4.5775,4.281],[4.6107,4.2799],[4.6435,4.2783],[4.6758,4.2763],[4.7078,4.2739],[4.7395,4.271],[4.7707,4.2677],[4.8015,4.2639],[4.832,4.2597],[4.8621,4.2551],[4.8918,4.25],[4.9211,4.2445],[4.95,4.2385],[4.9786,4.2321],[5.0067,4.2252],[5.0345,4.2179],[5.0619,4.2102],[5.0889,4.202],[5.1155,4.1933],[5.1417,4.1842],[5.1676,4.1747],[5.193,4.1648],[5.2181,4.1544],[5.2428,4.1435],[5.2669,4.1323],[5.2906,4.1206],[5.3139,4.1086],[5.3366,4.0961],[5.3589,4.0833],[5.3806,4.07],[5.4019,4.0563],[5.4228,4.0422],[5.4431,4.0277],[5.463,4.0128],[5.4824,3.9975],[5.5013,3.9818],[5.5197,3.9656],[5.5377,3.9491],[5.5552,3.9321],[5.5722,3.9148],[5.5887,3.897],[5.6048,3.8789],[5.6203,3.8603],[5.6354,3.8413],[5.6501,3.8219],[5.6642,3.8021],[5.6779,3.7819],[5.691,3.7613],[5.7036,3.7403],[5.7156,3.7189],[5.7271,3.6971],[5.738,3.675],[5.7483,3.6525],[5.7581,3.6296],[5.7673,3.6063],[5.776,3.5826],[5.7841,3.5585],[5.7917,3.5341],[5.7987,3.5092],[5.8051,3.484],[5.811,3.4584],[5.8163,3.4324],[5.821,3.406],[5.8252,3.3793],[5.8289,3.3521],[5.8319,3.3246],[5.8345,3.2967],[5.8364,3.2684],[5.8378,3.2397],[5.8386,3.2107],[5.8389,3.1812],[5.8383,3.1402],[5.8365,3.1001],[5.8335,3.0607],[5.8293,3.0222],[5.8239,2.9845],[5.8173,2.9476],[5.8095,2.9115],[5.8005,2.8762],[5.7903,2.8418],[5.7789,2.8081],[5.7663,2.7753],[5.7525,2.7433],[5.7375,2.7121],[5.7213,2.6817],[5.7039,2.6522],[5.6853,2.6234],[5.6655,2.5955],[5.6445,2.5684],[5.6223,2.5421],[5.5989,2.5166],[5.5743,2.4919],[5.5485,2.4681],[5.5215,2.445],[5.4933,2.4228],[5.4639,2.4015],[5.4334,2.381],[5.4017,2.3615],[5.3688,2.3428],[5.3349,2.3251],[5.2997,2.3083],[5.2634,2.2924],[5.226,2.2774],[5.1873,2.2633],[5.1476,2.2501],[5.1067,2.2379],[5.0646,2.2265],[5.0214,2.2161],[4.977,2.2065],[4.9315,2.1979],[4.8848,2.1902],[4.837,2.1833],[4.788,2.1774],[4.7378,2.1724],[4.6865,2.1683],[4.6341,2.1652],[4.5805,2.1629],[4.5257,2.1615],[4.4698,2.1611]],[[3.1946,5.9597],[3.1946,7.8658],[4.349,7.8658],[4.3906,7.8653],[4.4317,7.864],[4.4722,7.8619],[4.512,7.8589],[4.5513,7.855],[4.59,7.8503],[4.6281,7.8446],[4.6655,7.8382],[4.7024,7.8309],[4.7387,7.8227],[4.7745,7.8136],[4.8096,7.8037],[4.8441,7.7929],[4.878,7.7813],[4.9113,7.7688],[4.9441,7.7554],[4.9762,7.7412],[5.0078,7.7261],[5.0387,7.7101],[5.0691,7.6933],[5.0988,7.6757],[5.128,7.6571],[5.1566,7.6377],[5.1846,7.6174],[5.2117,7.5964],[5.2376,7.5746],[5.2624,7.5521],[5.2861,7.5289],[5.3086,7.505],[5.3299,7.4803],[5.3501,7.4549],[5.3691,7.4288],[5.387,7.402],[5.4037,7.3744],[5.4193,7.3461],[5.4337,7.3171],[5.447,7.2874],[5.4591,7.2569],[5.4701,7.2258],[5.4799,7.1939],[5.4885,7.1613],[5.496,7.1279],[5.5024,7.0939],[5.5076,7.0591],[5.5116,7.0236],[5.5145,6.9874],[5.5162,6.9504],[5.5168,6.9128],[5.5165,6.8872],[5.5157,6.862],[5.5144,6.8371],[5.5125,6.8125],[5.5101,6.7883],[5.5071,6.7645],[5.5036,6.7409],[5.4996,6.7177],[5.4951,6.6949],[5.49,6.6724],[5.4844,6.6502],[5.4782,6.6284],[5.4715,6.6069],[5.4643,6.5857],[5.4565,6.5649],[5.4482,6.5444],[5.4393,6.5242],[5.4299,6.5044],[5.42,6.4849],[5.4096,6.4658],[5.3986,6.447],[5.3871,6.4285],[5.375,6.4104],[5.3624,6.3926],[5.3493,6.3752],[5.3359,6.3581],[5.322,6.3413],[5.3077,6.3249],[5.293,6.3089],[5.2779,6.2932],[5.2624,6.2779],[5.2465,6.2629],[5.2301,6.2482],[5.2134,6.2339],[5.1962,6.22],[5.1787,6.2064],[5.1607,6.1931],[5.1424,6.1802],[5.1236,6.1677],[5.1044,6.1555],[5.0848,6.1436],[5.0648,6.1321],[5.0444,6.121],[5.0236,6.1102],[5.0024,6.0997],[4.9807,6.0896],[4.9587,6.0799],[4.9362,6.0705],[4.9134,6.0614],[4.8904,6.0528],[4.867,6.0445],[4.8433,6.0366],[4.8193,6.0291],[4.7951,6.022],[4.7705,6.0153],[4.7457,6.0089],[4.7206,6.003],[4.6952,5.9974],[4.6695,5.9922],[4.6435,5.9874],[4.6172,5.983],[4.5906,5.979],[4.5637,5.9753],[4.5365,5.972],[4.5091,5.9692],[4.4813,5.9667],[4.4533,5.9645],[4.425,5.9628],[4.3963,5.9615],[4.3674,5.9605],[4.3382,5.9599],[4.3087,5.9597]]]}]},{char:`A`,word:`BASEQ`,parts:[{outer:[[12.5123,1.9195],[15.8099,1.9195],[16.3893,0],[19.3154,0],[16.0134,10],[12.3087,10],[9.0067,0],[11.9329,0]],holes:[[[15.1981,3.9463],[13.1241,3.9463],[14.1208,7.2483],[14.2013,7.2483]]]}]},{char:`S`,word:`BASEQ`,parts:[{outer:[[24.0134,-.1208],[24.1185,-.1202],[24.2223,-.1183],[24.3249,-.1152],[24.4262,-.1109],[24.5262,-.1054],[24.625,-.0986],[24.7225,-.0905],[24.8188,-.0813],[24.9138,-.0708],[25.0076,-.0591],[25.1,-.0461],[25.1913,-.0319],[25.2812,-.0164],[25.37,2e-4],[25.4574,.0181],[25.5436,.0373],[25.6286,.0577],[25.7122,.0793],[25.7947,.1021],[25.8758,.1262],[25.9557,.1515],[26.0344,.1781],[26.1118,.2059],[26.1879,.2349],[26.2627,.2651],[26.336,.2965],[26.4079,.329],[26.4783,.3627],[26.5472,.3975],[26.6147,.4335],[26.6808,.4707],[26.7453,.5089],[26.8085,.5484],[26.8701,.589],[26.9303,.6308],[26.9891,.6737],[27.0464,.7177],[27.1022,.7629],[27.1566,.8093],[27.2095,.8568],[27.261,.9055],[27.311,.9553],[27.3596,1.0063],[27.4067,1.0584],[27.4523,1.1117],[27.4965,1.1662],[27.5393,1.2218],[27.5805,1.2785],[27.6202,1.3364],[27.6583,1.3953],[27.6946,1.4552],[27.7292,1.5161],[27.7622,1.5781],[27.7934,1.6411],[27.823,1.7052],[27.8509,1.7703],[27.877,1.8365],[27.9015,1.9036],[27.9244,1.9719],[27.9455,2.0411],[27.9649,2.1114],[27.9826,2.1827],[27.9987,2.2551],[28.013,2.3285],[28.0257,2.4029],[28.0367,2.4784],[28.046,2.5549],[28.0536,2.6325],[28.0595,2.711],[28.0637,2.7907],[28.0663,2.8713],[28.0671,2.953],[28.0668,3.0004],[28.0659,3.0475],[28.0643,3.0943],[28.0622,3.1408],[28.0594,3.1869],[28.056,3.2328],[28.052,3.2784],[28.0474,3.3236],[28.0421,3.3686],[28.0362,3.4133],[28.0298,3.4576],[28.0227,3.5017],[28.0149,3.5454],[28.0066,3.5889],[27.9976,3.632],[27.9881,3.6749],[27.9779,3.7174],[27.9671,3.7596],[27.9556,3.8016],[27.9436,3.8432],[27.9309,3.8845],[27.9177,3.9256],[27.9038,3.9663],[27.8893,4.0067],[27.8741,4.0468],[27.8582,4.0866],[27.8417,4.126],[27.8244,4.1651],[27.8064,4.2038],[27.7878,4.2422],[27.7684,4.2803],[27.7483,4.318],[27.7276,4.3554],[27.7061,4.3925],[27.6839,4.4292],[27.6611,4.4656],[27.6375,4.5016],[27.6133,4.5374],[27.5883,4.5727],[27.5626,4.6078],[27.5363,4.6424],[27.5092,4.6768],[27.4815,4.7108],[27.453,4.7445],[27.4239,4.7778],[27.394,4.8108],[27.3635,4.8435],[27.3322,4.8758],[27.3002,4.9078],[27.2675,4.9395],[27.2341,4.9708],[27.1999,5.0018],[27.1649,5.0324],[27.1292,5.0627],[27.0927,5.0927],[27.0556,5.1223],[27.0176,5.1516],[26.9789,5.1805],[26.9395,5.2091],[26.8993,5.2374],[26.8584,5.2654],[26.8167,5.2929],[26.7743,5.3202],[26.7312,5.3471],[26.6873,5.3737],[26.6426,5.4],[26.5972,5.4259],[26.5511,5.4514],[26.5042,5.4767],[26.4566,5.5016],[26.4082,5.5261],[26.3591,5.5503],[26.3092,5.5742],[26.2585,5.5976],[26.207,5.6207],[26.1546,5.6434],[26.1015,5.6656],[26.0476,5.6875],[25.9929,5.709],[25.9374,5.7301],[25.881,5.7507],[25.8239,5.771],[25.766,5.7909],[25.7072,5.8104],[25.6477,5.8295],[25.5873,5.8482],[25.5262,5.8665],[25.4642,5.8844],[25.4014,5.9019],[25.3379,5.919],[25.2735,5.9358],[25.2083,5.9521],[25.1424,5.968],[25.0756,5.9835],[25.008,5.9987],[24.9396,6.0134],[24.1208,6.1879],[24.082,6.1964],[24.0437,6.2049],[24.006,6.2136],[23.969,6.2223],[23.9325,6.2312],[23.8966,6.2401],[23.8613,6.2492],[23.8266,6.2584],[23.7925,6.2677],[23.759,6.2771],[23.7261,6.2865],[23.6938,6.2961],[23.6621,6.3058],[23.6309,6.3156],[23.6004,6.3256],[23.5705,6.3356],[23.5411,6.3457],[23.5124,6.3559],[23.4842,6.3662],[23.4567,6.3767],[23.4297,6.3872],[23.4033,6.3979],[23.3775,6.4086],[23.3523,6.4195],[23.3277,6.4305],[23.3037,6.4416],[23.2802,6.4529],[23.2573,6.4644],[23.2349,6.476],[23.2131,6.4878],[23.1918,6.4998],[23.1711,6.5119],[23.151,6.5242],[23.1314,6.5367],[23.1124,6.5493],[23.094,6.5621],[23.0761,6.575],[23.0587,6.5881],[23.0419,6.6014],[23.0257,6.6148],[23.0101,6.6284],[22.995,6.6422],[22.9804,6.6561],[22.9664,6.6702],[22.953,6.6845],[22.9402,6.6989],[22.9279,6.7134],[22.9161,6.7282],[22.9049,6.7431],[22.8941,6.7582],[22.8839,6.7735],[22.8741,6.7891],[22.8648,6.8048],[22.8559,6.8207],[22.8476,6.8368],[22.8397,6.8531],[22.8323,6.8696],[22.8253,6.8863],[22.8189,6.9032],[22.8129,6.9203],[22.8074,6.9376],[22.8024,6.9551],[22.7979,6.9728],[22.7938,6.9907],[22.7902,7.0088],[22.7871,7.0271],[22.7845,7.0455],[22.7823,7.0642],[22.7807,7.0831],[22.7795,7.1022],[22.7788,7.1215],[22.7785,7.1409],[22.7787,7.1593],[22.7794,7.1775],[22.7805,7.1956],[22.7821,7.2135],[22.7841,7.2312],[22.7865,7.2487],[22.7894,7.2661],[22.7927,7.2834],[22.7965,7.3004],[22.8007,7.3173],[22.8053,7.3341],[22.8104,7.3507],[22.8159,7.3671],[22.8219,7.3833],[22.8283,7.3994],[22.8352,7.4154],[22.8425,7.4311],[22.8503,7.4467],[22.8584,7.4622],[22.8671,7.4774],[22.8762,7.4926],[22.8857,7.5075],[22.8956,7.5223],[22.906,7.5369],[22.9169,7.5513],[22.9283,7.5655],[22.9401,7.5793],[22.9525,7.5929],[22.9653,7.6063],[22.9786,7.6193],[22.9924,7.6321],[23.0067,7.6447],[23.0215,7.6569],[23.0368,7.6689],[23.0525,7.6807],[23.0688,7.6921],[23.0855,7.7033],[23.1028,7.7142],[23.1205,7.7249],[23.1387,7.7353],[23.1574,7.7454],[23.1766,7.7552],[23.1963,7.7648],[23.2164,7.7741],[23.2371,7.7832],[23.2582,7.792],[23.2799,7.8005],[23.302,7.8087],[23.3246,7.8167],[23.3478,7.8243],[23.3714,7.8315],[23.3956,7.8385],[23.4203,7.845],[23.4455,7.8513],[23.4712,7.8572],[23.4974,7.8628],[23.5241,7.868],[23.5514,7.8729],[23.5791,7.8775],[23.6074,7.8817],[23.6362,7.8856],[23.6655,7.8891],[23.6953,7.8924],[23.7256,7.8952],[23.7564,7.8978],[23.7878,7.9],[23.8196,7.9018],[23.852,7.9033],[23.8849,7.9045],[23.9183,7.9054],[23.9522,7.9059],[23.9866,7.906],[24.0408,7.9056],[24.0939,7.9042],[24.1458,7.9018],[24.1966,7.8985],[24.2462,7.8942],[24.2947,7.8891],[24.342,7.8829],[24.3881,7.8758],[24.4331,7.8678],[24.477,7.8589],[24.5197,7.8489],[24.5612,7.8381],[24.6016,7.8263],[24.6409,7.8135],[24.679,7.7999],[24.7159,7.7852],[24.7517,7.7697],[24.7863,7.7531],[24.8198,7.7357],[24.8521,7.7173],[24.8832,7.6979],[24.9132,7.6776],[24.9421,7.6564],[24.9698,7.6342],[24.9964,7.6112],[25.022,7.5874],[25.0466,7.5629],[25.0702,7.5376],[25.0928,7.5115],[25.1143,7.4847],[25.1348,7.4571],[25.1544,7.4288],[25.1729,7.3997],[25.1904,7.3698],[25.2068,7.3392],[25.2223,7.3079],[25.2368,7.2758],[25.2502,7.2429],[25.2626,7.2093],[25.274,7.1749],[25.2844,7.1397],[25.2938,7.1038],[25.3022,7.0672],[25.3096,7.0297],[25.3159,6.9916],[25.3212,6.9526],[25.3256,6.9129],[25.3289,6.8725],[27.9329,6.8725],[27.9315,6.9537],[27.9285,7.0341],[27.9238,7.1136],[27.9175,7.1923],[27.9096,7.2701],[27.9,7.3471],[27.8887,7.4232],[27.8758,7.4985],[27.8613,7.5729],[27.8451,7.6465],[27.8273,7.7192],[27.8079,7.7911],[27.7868,7.8621],[27.7641,7.9323],[27.7397,8.0016],[27.7136,8.0701],[27.686,8.1377],[27.6567,8.2045],[27.6257,8.2704],[27.5931,8.3355],[27.5589,8.3997],[27.523,8.4631],[27.4855,8.5256],[27.4463,8.5872],[27.4056,8.6479],[27.3635,8.7074],[27.3201,8.7658],[27.2752,8.8231],[27.2289,8.8792],[27.1812,8.9341],[27.1321,8.988],[27.0817,9.0406],[27.0298,9.0922],[26.9765,9.1426],[26.9218,9.1918],[26.8658,9.2399],[26.8083,9.2869],[26.7494,9.3327],[26.6892,9.3774],[26.6275,9.421],[26.5645,9.4634],[26.5,9.5046],[26.4341,9.5447],[26.3669,9.5837],[26.2982,9.6215],[26.2282,9.6582],[26.1567,9.6938],[26.0839,9.7282],[26.0098,9.7613],[25.9345,9.793],[25.8581,9.8234],[25.7805,9.8523],[25.7017,9.8797],[25.6219,9.9058],[25.5408,9.9305],[25.4586,9.9538],[25.3753,9.9756],[25.2908,9.9961],[25.2051,10.0151],[25.1183,10.0327],[25.0303,10.0489],[24.9412,10.0637],[24.8509,10.0771],[24.7595,10.0891],[24.6669,10.0997],[24.5732,10.1089],[24.4783,10.1166],[24.3823,10.1229],[24.2851,10.1279],[24.1867,10.1314],[24.0872,10.1335],[23.9866,10.1342],[23.8881,10.1335],[23.7905,10.1315],[23.6939,10.128],[23.5983,10.1231],[23.5037,10.1169],[23.41,10.1093],[23.3173,10.1003],[23.2256,10.0899],[23.1348,10.0781],[23.045,10.0649],[22.9562,10.0503],[22.8683,10.0344],[22.7814,10.0171],[22.6954,9.9983],[22.6105,9.9782],[22.5265,9.9567],[22.4434,9.9339],[22.3614,9.9096],[22.2803,9.884],[22.2001,9.8569],[22.121,9.8285],[22.0428,9.7987],[21.9655,9.7675],[21.8893,9.7349],[21.8142,9.7011],[21.7404,9.6662],[21.668,9.6301],[21.597,9.593],[21.5274,9.5548],[21.4591,9.5155],[21.3922,9.4751],[21.3266,9.4336],[21.2624,9.391],[21.1996,9.3474],[21.1381,9.3026],[21.078,9.2567],[21.0193,9.2097],[20.9619,9.1617],[20.9059,9.1125],[20.8512,9.0623],[20.7979,9.0109],[20.746,8.9585],[20.6955,8.9049],[20.6463,8.8503],[20.5984,8.7946],[20.5519,8.7377],[20.5068,8.6798],[20.4631,8.6208],[20.4209,8.5608],[20.3805,8.5],[20.342,8.4384],[20.3052,8.3759],[20.2702,8.3126],[20.237,8.2485],[20.2056,8.1836],[20.176,8.1178],[20.1482,8.0512],[20.1222,7.9838],[20.0979,7.9156],[20.0755,7.8465],[20.0549,7.7766],[20.036,7.7058],[20.019,7.6343],[20.0037,7.5619],[19.9903,7.4887],[19.9786,7.4146],[19.9687,7.3398],[19.9607,7.2641],[19.9544,7.1876],[19.9499,7.1102],[19.9472,7.032],[19.9463,6.953],[19.9476,6.856],[19.9516,6.7607],[19.9582,6.6671],[19.9675,6.5752],[19.9794,6.4851],[19.9939,6.3966],[20.0111,6.3099],[20.0309,6.2248],[20.0534,6.1415],[20.0786,6.0599],[20.1063,5.98],[20.1367,5.9018],[20.1698,5.8254],[20.2055,5.7506],[20.2439,5.6776],[20.2849,5.6063],[20.3285,5.5367],[20.3748,5.4688],[20.4237,5.4026],[20.4753,5.3381],[20.5295,5.2753],[20.5864,5.2143],[20.6459,5.1549],[20.7081,5.0973],[20.7725,5.0412],[20.8389,4.9866],[20.9072,4.9333],[20.9775,4.8813],[21.0498,4.8308],[21.124,4.7817],[21.2001,4.7339],[21.2782,4.6875],[21.3582,4.6426],[21.4401,4.599],[21.524,4.5568],[21.6099,4.5159],[21.6977,4.4765],[21.7874,4.4385],[21.8791,4.4018],[21.9728,4.3665],[22.0684,4.3326],[22.1659,4.3001],[22.2654,4.269],[22.3668,4.2393],[22.4702,4.2109],[22.5755,4.184],[22.6827,4.1584],[22.7919,4.1342],[23.7987,3.9195],[23.8447,3.9099],[23.8899,3.9003],[23.9344,3.8905],[23.978,3.8807],[24.0209,3.8708],[24.0629,3.8607],[24.1042,3.8506],[24.1447,3.8404],[24.1844,3.8301],[24.2232,3.8197],[24.2613,3.8092],[24.2987,3.7987],[24.3352,3.788],[24.3709,3.7772],[24.4058,3.7664],[24.44,3.7554],[24.4733,3.7444],[24.5059,3.7332],[24.5376,3.722],[24.5686,3.7107],[24.5988,3.6992],[24.6282,3.6877],[24.6568,3.6761],[24.6846,3.6644],[24.7116,3.6526],[24.7381,3.6407],[24.7639,3.6287],[24.7891,3.6166],[24.8136,3.6044],[24.8375,3.5921],[24.8607,3.5796],[24.8833,3.5671],[24.9053,3.5545],[24.9266,3.5417],[24.9472,3.5289],[24.9673,3.5159],[24.9867,3.5029],[25.0054,3.4897],[25.0235,3.4765],[25.041,3.4631],[25.0578,3.4496],[25.074,3.436],[25.0896,3.4223],[25.1045,3.4086],[25.1188,3.3947],[25.1324,3.3807],[25.1454,3.3666],[25.1577,3.3523],[25.1695,3.338],[25.1808,3.3234],[25.1915,3.3087],[25.2018,3.2937],[25.2116,3.2786],[25.2208,3.2632],[25.2296,3.2477],[25.2379,3.2319],[25.2456,3.216],[25.2529,3.1998],[25.2597,3.1835],[25.2659,3.1669],[25.2717,3.1502],[25.277,3.1333],[25.2817,3.1161],[25.286,3.0988],[25.2897,3.0813],[25.293,3.0635],[25.2958,3.0456],[25.298,3.0275],[25.2998,3.0092],[25.301,2.9907],[25.3018,2.9719],[25.302,2.953],[25.3018,2.9324],[25.301,2.912],[25.2997,2.8918],[25.2978,2.8718],[25.2955,2.852],[25.2926,2.8324],[25.2892,2.813],[25.2852,2.7938],[25.2808,2.7748],[25.2758,2.756],[25.2703,2.7374],[25.2643,2.719],[25.2577,2.7007],[25.2506,2.6827],[25.243,2.6649],[25.2349,2.6473],[25.2262,2.6299],[25.2171,2.6126],[25.2074,2.5956],[25.1971,2.5788],[25.1864,2.5621],[25.1751,2.5457],[25.1633,2.5295],[25.151,2.5134],[25.1382,2.4976],[25.1248,2.4821],[25.111,2.4669],[25.0967,2.452],[25.0818,2.4374],[25.0665,2.423],[25.0506,2.409],[25.0343,2.3952],[25.0175,2.3818],[25.0001,2.3686],[24.9823,2.3557],[24.9639,2.3431],[24.9451,2.3308],[24.9257,2.3188],[24.9059,2.3071],[24.8855,2.2957],[24.8647,2.2845],[24.8433,2.2737],[24.8215,2.2631],[24.7991,2.2529],[24.7763,2.2429],[24.7529,2.2332],[24.7291,2.2239],[24.7047,2.2148],[24.6798,2.206],[24.6545,2.1976],[24.6287,2.1896],[24.6023,2.182],[24.5755,2.1747],[24.5482,2.1678],[24.5204,2.1613],[24.4922,2.1551],[24.4634,2.1493],[24.4341,2.1439],[24.4044,2.1389],[24.3742,2.1342],[24.3434,2.1299],[24.3122,2.126],[24.2805,2.1225],[24.2483,2.1193],[24.2156,2.1165],[24.1825,2.1141],[24.1488,2.112],[24.1147,2.1104],[24.08,2.1091],[24.0449,2.1081],[24.0093,2.1076],[23.9732,2.1074],[23.9298,2.1077],[23.887,2.1085],[23.8446,2.1099],[23.8029,2.1119],[23.7616,2.1144],[23.7208,2.1174],[23.6806,2.1211],[23.6409,2.1253],[23.6018,2.13],[23.5631,2.1353],[23.525,2.1412],[23.4874,2.1477],[23.4503,2.1546],[23.4138,2.1622],[23.3778,2.1703],[23.3423,2.179],[23.3073,2.1882],[23.2729,2.198],[23.2389,2.2083],[23.2055,2.2192],[23.1727,2.2307],[23.1403,2.2427],[23.1085,2.2553],[23.0772,2.2685],[23.0464,2.2821],[23.0163,2.2964],[22.9867,2.3111],[22.9577,2.3264],[22.9293,2.3423],[22.9014,2.3586],[22.8742,2.3755],[22.8475,2.393],[22.8214,2.411],[22.7959,2.4295],[22.771,2.4485],[22.7466,2.4681],[22.7229,2.4882],[22.6997,2.5089],[22.6771,2.5301],[22.6551,2.5518],[22.6337,2.5741],[22.6128,2.5969],[22.5926,2.6202],[22.5729,2.6441],[22.5538,2.6685],[22.5353,2.6935],[22.5173,2.7189],[22.5,2.745],[22.4833,2.7715],[22.4671,2.7985],[22.4516,2.826],[22.4367,2.854],[22.4224,2.8825],[22.4088,2.9115],[22.3957,2.941],[22.3833,2.9709],[22.3715,3.0014],[22.3603,3.0323],[22.3497,3.0637],[22.3398,3.0956],[22.3304,3.128],[22.3217,3.1609],[22.3136,3.1943],[22.3061,3.2282],[22.2992,3.2625],[22.293,3.2974],[22.2874,3.3327],[22.2823,3.3686],[22.2779,3.4049],[22.2742,3.4417],[22.271,3.479],[22.2685,3.5168],[19.6913,3.5168],[19.6928,3.413],[19.6961,3.3107],[19.7012,3.21],[19.7082,3.1109],[19.7171,3.0134],[19.7278,2.9174],[19.7403,2.8229],[19.7547,2.7301],[19.7709,2.6387],[19.7889,2.549],[19.8088,2.4608],[19.8305,2.3742],[19.8541,2.2891],[19.8795,2.2056],[19.9068,2.1236],[19.9359,2.0433],[19.9668,1.9644],[19.9996,1.8872],[20.0342,1.8115],[20.0707,1.7373],[20.109,1.6647],[20.1491,1.5937],[20.1911,1.5243],[20.2349,1.4564],[20.2804,1.39],[20.3274,1.3251],[20.3759,1.2616],[20.4259,1.1996],[20.4774,1.139],[20.5304,1.0799],[20.5849,1.0223],[20.6409,.9661],[20.6985,.9113],[20.7575,.8581],[20.818,.8062],[20.88,.7559],[20.9436,.707],[21.0086,.6595],[21.0751,.6135],[21.1432,.569],[21.2127,.5259],[21.2838,.4843],[21.3563,.4441],[21.4304,.4054],[21.5059,.3681],[21.583,.3323],[21.6615,.298],[21.7416,.2651],[21.823,.2336],[21.9056,.2035],[21.9893,.1747],[22.0741,.1472],[22.1601,.1211],[22.2473,.0963],[22.3356,.0728],[22.4251,.0507],[22.5157,.0299],[22.6075,.0105],[22.7004,-.0076],[22.7945,-.0243],[22.8897,-.0397],[22.9861,-.0538],[23.0836,-.0665],[23.1823,-.0779],[23.2822,-.088],[23.3832,-.0967],[23.4853,-.1041],[23.5886,-.1101],[23.6931,-.1148],[23.7987,-.1181],[23.9055,-.1201]],holes:[]}]},{char:`E`,word:`BASEQ`,parts:[{outer:[[28.7785,0],[35.9597,0],[35.9597,2.1879],[31.4899,2.1879],[31.4899,3.9866],[35.6107,3.9866],[35.6107,6.1208],[31.4899,6.1208],[31.4899,7.8121],[35.9866,7.8121],[35.9866,10],[28.7785,10]],holes:[]}]},{char:`Q`,word:`BASEQ`,parts:[{outer:[[46.7114,-.7383],[45.1912,1.0981],[45.2024,1.1083],[45.276,1.1795],[45.3481,1.2526],[45.4186,1.3277],[45.4875,1.4047],[45.5548,1.4836],[45.6206,1.5644],[45.6848,1.6472],[45.7474,1.732],[45.8084,1.8186],[45.8679,1.9072],[45.9258,1.9977],[45.9822,2.0902],[46.0369,2.1846],[46.0898,2.2808],[46.1404,2.3789],[46.1887,2.4788],[46.2348,2.5804],[46.2787,2.6839],[46.3203,2.7892],[46.3596,2.8963],[46.3967,3.0052],[46.4316,3.1159],[46.4642,3.2284],[46.4945,3.3428],[46.5227,3.4589],[46.5485,3.5768],[46.5721,3.6966],[46.5935,3.8181],[46.6126,3.9415],[46.6295,4.0666],[46.6441,4.1936],[46.6565,4.3224],[46.6666,4.4529],[46.6744,4.5853],[46.6801,4.7195],[46.6834,4.8555],[46.6846,4.9933],[46.6834,5.1316],[46.6801,5.2682],[46.6744,5.4029],[46.6666,5.5358],[46.6565,5.6669],[46.6441,5.7961],[46.6295,5.9236],[46.6126,6.0492],[46.5935,6.173],[46.5721,6.295],[46.5485,6.4152],[46.5227,6.5336],[46.4945,6.6501],[46.4642,6.7648],[46.4316,6.8777],[46.3967,6.9888],[46.3596,7.0981],[46.3203,7.2055],[46.2787,7.3112],[46.2348,7.415],[46.1887,7.517],[46.1404,7.6172],[46.0898,7.7155],[46.0369,7.8121],[45.9822,7.9067],[45.9258,7.9995],[45.8679,8.0902],[45.8084,8.1791],[45.7474,8.2659],[45.6848,8.3509],[45.6206,8.4339],[45.5548,8.5149],[45.4875,8.594],[45.4186,8.6712],[45.3481,8.7464],[45.276,8.8196],[45.2024,8.8909],[45.1272,8.9603],[45.0504,9.0277],[44.972,9.0932],[44.8921,9.1567],[44.8106,9.2183],[44.7275,9.278],[44.6429,9.3357],[44.5567,9.3914],[44.4689,9.4452],[44.3795,9.4971],[44.2886,9.547],[44.1964,9.5949],[44.1033,9.6408],[44.0093,9.6846],[43.9144,9.7264],[43.8186,9.7662],[43.7219,9.8039],[43.6243,9.8396],[43.5257,9.8732],[43.4263,9.9048],[43.3259,9.9344],[43.2247,9.9619],[43.1225,9.9874],[43.0194,10.0109],[42.9154,10.0323],[42.8105,10.0516],[42.7047,10.069],[42.598,10.0843],[42.4904,10.0975],[42.3818,10.1087],[42.2724,10.1179],[42.162,10.1251],[42.0508,10.1302],[41.9386,10.1332],[41.8255,10.1342],[41.7124,10.1332],[41.6002,10.1302],[41.4889,10.1251],[41.3785,10.1179],[41.269,10.1087],[41.1604,10.0975],[41.0527,10.0843],[40.9459,10.069],[40.84,10.0516],[40.735,10.0323],[40.6309,10.0109],[40.5277,9.9874],[40.4254,9.9619],[40.3239,9.9344],[40.2234,9.9048],[40.1238,9.8732],[40.0251,9.8396],[39.9272,9.8039],[39.8303,9.7662],[39.7342,9.7264],[39.6391,9.6846],[39.5449,9.6408],[39.4515,9.5949],[39.3591,9.547],[39.2679,9.4971],[39.1782,9.4452],[39.0902,9.3914],[39.0038,9.3357],[38.919,9.278],[38.8358,9.2183],[38.7542,9.1567],[38.6741,9.0932],[38.5957,9.0277],[38.5189,8.9603],[38.4436,8.8909],[38.37,8.8196],[38.2979,8.7464],[38.2275,8.6712],[38.1586,8.594],[38.0913,8.5149],[38.0257,8.4339],[37.9616,8.3509],[37.8991,8.2659],[37.8383,8.1791],[37.779,8.0902],[37.7213,7.9995],[37.6652,7.9067],[37.6107,7.8121],[37.5582,7.7155],[37.5078,7.6172],[37.4597,7.517],[37.4139,7.415],[37.3702,7.3112],[37.3289,7.2055],[37.2897,7.0981],[37.2528,6.9888],[37.2181,6.8777],[37.1857,6.7648],[37.1555,6.6501],[37.1275,6.5336],[37.1018,6.4152],[37.0783,6.295],[37.057,6.173],[37.038,6.0492],[37.0213,5.9236],[37.0067,5.7961],[36.9944,5.6669],[36.9843,5.5358],[36.9765,5.4029],[36.9709,5.2682],[36.9676,5.1316],[36.9664,4.9933],[36.9676,4.856],[36.9709,4.7206],[36.9765,4.5869],[36.9843,4.455],[36.9944,4.3249],[37.0067,4.1965],[37.0213,4.07],[37.038,3.9452],[37.057,3.8222],[37.0783,3.701],[37.1018,3.5816],[37.1275,3.4639],[37.1555,3.3481],[37.1857,3.234],[37.2181,3.1217],[37.2528,3.0112],[37.2897,2.9025],[37.3289,2.7955],[37.3702,2.6903],[37.4139,2.587],[37.4597,2.4854],[37.5078,2.3856],[37.5582,2.2875],[37.6107,2.1913],[37.6652,2.0969],[37.7213,2.0044],[37.779,1.9139],[37.8383,1.8252],[37.8991,1.7385],[37.9616,1.6537],[38.0257,1.5709],[38.0913,1.4899],[38.1586,1.4109],[38.2275,1.3338],[38.2979,1.2587],[38.37,1.1854],[38.4436,1.1141],[38.5189,1.0447],[38.5957,.9772],[38.6741,.9116],[38.7542,.848],[38.8358,.7863],[38.919,.7265],[39.0038,.6686],[39.0902,.6127],[39.1782,.5587],[39.2679,.5066],[39.3591,.4564],[39.4515,.4082],[39.5449,.362],[39.6391,.318],[39.7342,.2759],[39.8303,.2359],[39.9272,.198],[40.0251,.1621],[40.1238,.1283],[40.2234,.0965],[40.3239,.0667],[40.4254,.0391],[40.5277,.0134],[40.6309,-.0102],[40.735,-.0317],[40.84,-.0512],[40.9459,-.0686],[41.0527,-.084],[41.1604,-.0973],[41.269,-.1086],[41.3785,-.1178],[41.4889,-.125],[41.6002,-.1301],[41.7124,-.1332],[41.8255,-.1342],[41.9386,-.1332],[42.0508,-.1302],[42.162,-.1251],[42.2724,-.1179],[42.3818,-.1087],[42.4904,-.0975],[42.598,-.0843],[42.7047,-.069],[42.8105,-.0516],[42.9154,-.0323],[43.0194,-.0109],[43.1225,.0126],[43.2247,.0381],[43.3259,.0656],[43.4263,.0952],[43.5257,.1268],[43.5532,.1361],[44.3087,-.7383]],holes:[[[42.9799,3.7047],[40.8725,3.7047],[41.9917,2.2332],[41.9916,2.2332],[41.937,2.2304],[41.8816,2.2287],[41.8255,2.2282],[41.7699,2.2287],[41.7151,2.2304],[41.661,2.2332],[41.6077,2.237],[41.555,2.242],[41.5031,2.2481],[41.452,2.2553],[41.4016,2.2636],[41.3519,2.273],[41.3029,2.2835],[41.2547,2.2952],[41.2072,2.3079],[41.1605,2.3217],[41.1144,2.3367],[41.0692,2.3527],[41.0246,2.3699],[40.9808,2.3881],[40.9377,2.4075],[40.8954,2.428],[40.8537,2.4496],[40.8129,2.4723],[40.7727,2.4961],[40.7333,2.521],[40.6946,2.547],[40.6567,2.5741],[40.6195,2.6022],[40.5832,2.6313],[40.5475,2.6615],[40.5127,2.6928],[40.4786,2.725],[40.4453,2.7583],[40.4128,2.7927],[40.381,2.8281],[40.35,2.8645],[40.3197,2.9019],[40.2903,2.9404],[40.2616,2.98],[40.2336,3.0205],[40.2065,3.0621],[40.1801,3.1048],[40.1545,3.1484],[40.1296,3.1932],[40.1055,3.2389],[40.0822,3.2857],[40.0597,3.3335],[40.0379,3.3824],[40.0169,3.4323],[39.9966,3.4832],[39.9772,3.5352],[39.9586,3.588],[39.9408,3.6419],[39.9238,3.6967],[39.9077,3.7524],[39.8924,3.8091],[39.8779,3.8668],[39.8643,3.9254],[39.8515,3.985],[39.8395,4.0455],[39.8283,4.107],[39.818,4.1695],[39.8084,4.2329],[39.7998,4.2972],[39.7919,4.3625],[39.7849,4.4288],[39.7787,4.496],[39.7733,4.5642],[39.7687,4.6333],[39.765,4.7034],[39.7621,4.7744],[39.76,4.8464],[39.7588,4.9194],[39.7584,4.9933],[39.7588,5.0677],[39.76,5.1412],[39.7621,5.2138],[39.765,5.2853],[39.7687,5.3559],[39.7733,5.4255],[39.7787,5.4942],[39.7849,5.5619],[39.7919,5.6286],[39.7998,5.6944],[39.8084,5.7592],[39.818,5.823],[39.8283,5.8858],[39.8395,5.9477],[39.8515,6.0087],[39.8643,6.0686],[39.8779,6.1276],[39.8924,6.1856],[39.9077,6.2427],[39.9238,6.2988],[39.9408,6.3539],[39.9586,6.408],[39.9772,6.4612],[39.9966,6.5134],[40.0169,6.5646],[40.0379,6.6148],[40.0597,6.6639],[40.0822,6.712],[40.1055,6.759],[40.1296,6.8049],[40.1545,6.8499],[40.1801,6.8937],[40.2065,6.9366],[40.2336,6.9783],[40.2616,7.0191],[40.2903,7.0587],[40.3197,7.0974],[40.35,7.1349],[40.381,7.1715],[40.4128,7.2069],[40.4453,7.2414],[40.4786,7.2747],[40.5127,7.3071],[40.5475,7.3384],[40.5832,7.3686],[40.6195,7.3978],[40.6567,7.4259],[40.6946,7.453],[40.7333,7.479],[40.7727,7.5039],[40.8129,7.5277],[40.8537,7.5504],[40.8954,7.572],[40.9377,7.5925],[40.9808,7.6119],[41.0246,7.6301],[41.0692,7.6473],[41.1144,7.6633],[41.1605,7.6783],[41.2072,7.6921],[41.2547,7.7048],[41.3029,7.7165],[41.3519,7.727],[41.4016,7.7364],[41.452,7.7447],[41.5031,7.7519],[41.555,7.758],[41.6077,7.763],[41.661,7.7668],[41.7151,7.7696],[41.7699,7.7713],[41.8255,7.7718],[41.8816,7.7713],[41.937,7.7696],[41.9916,7.7668],[42.0454,7.763],[42.0985,7.758],[42.1508,7.7519],[42.2024,7.7447],[42.2532,7.7364],[42.3032,7.727],[42.3525,7.7165],[42.401,7.7048],[42.4488,7.6921],[42.4958,7.6783],[42.5421,7.6633],[42.5876,7.6473],[42.6324,7.6301],[42.6764,7.6119],[42.7196,7.5925],[42.7621,7.572],[42.8038,7.5504],[42.8447,7.5277],[42.885,7.5039],[42.9244,7.479],[42.9631,7.453],[43.001,7.4259],[43.0381,7.3978],[43.0745,7.3686],[43.1101,7.3384],[43.1449,7.3071],[43.1789,7.2747],[43.2121,7.2414],[43.2446,7.2069],[43.2763,7.1715],[43.3072,7.1349],[43.3373,7.0974],[43.3666,7.0587],[43.3952,7.0191],[43.4229,6.9783],[43.4499,6.9366],[43.4761,6.8937],[43.5016,6.8499],[43.5262,6.8049],[43.5501,6.759],[43.5732,6.712],[43.5955,6.6639],[43.617,6.6148],[43.6378,6.5646],[43.6577,6.5134],[43.6769,6.4612],[43.6952,6.408],[43.7128,6.3539],[43.7295,6.2988],[43.7454,6.2427],[43.7605,6.1856],[43.7748,6.1276],[43.7882,6.0686],[43.8009,6.0087],[43.8127,5.9477],[43.8237,5.8858],[43.8339,5.823],[43.8433,5.7592],[43.8518,5.6944],[43.8596,5.6286],[43.8665,5.5619],[43.8726,5.4942],[43.8779,5.4255],[43.8824,5.3559],[43.8861,5.2853],[43.8889,5.2138],[43.891,5.1412],[43.8922,5.0677],[43.8926,4.9933],[43.8922,4.9194],[43.891,4.8464],[43.8889,4.7744],[43.8861,4.7034],[43.8824,4.6333],[43.8779,4.5642],[43.8726,4.496],[43.8665,4.4288],[43.8596,4.3625],[43.8518,4.2972],[43.8433,4.2329],[43.8339,4.1695],[43.8237,4.107],[43.8127,4.0455],[43.8009,3.985],[43.7882,3.9254],[43.7748,3.8668],[43.7605,3.8091],[43.7454,3.7524],[43.7295,3.6967],[43.7128,3.6419],[43.6952,3.588],[43.6769,3.5352],[43.6577,3.4832],[43.6378,3.4323],[43.617,3.3824],[43.5955,3.3335],[43.5732,3.2857],[43.5501,3.2389],[43.5262,3.1932],[43.5016,3.1484],[43.4761,3.1048],[43.4698,3.0944]]]}]},{char:`L`,word:`LABS`,parts:[{outer:[[51.396,10],[51.396,0],[58.1477,0],[58.1477,2.1879],[54.1074,2.1879],[54.1074,10]],holes:[]}]},{char:`A`,word:`LABS`,parts:[{outer:[[61.5168,0],[62.0962,1.9195],[65.3938,1.9195],[65.9732,0],[68.8993,0],[65.5973,10],[61.8926,10],[58.5906,0]],holes:[[[63.7852,7.2483],[64.782,3.9463],[62.708,3.9463],[63.7047,7.2483]]]}]},{char:`B`,word:`LABS`,parts:[{outer:[[73.8658,10],[69.5302,10],[69.5302,0],[74.2416,0],[74.3317,6e-4],[74.4207,.0025],[74.5087,.0057],[74.5956,.0102],[74.6815,.0159],[74.7664,.0229],[74.8501,.0311],[74.9329,.0406],[75.0146,.0514],[75.0952,.0635],[75.1748,.0768],[75.2534,.0914],[75.3309,.1073],[75.4073,.1245],[75.4827,.1429],[75.557,.1626],[75.6303,.1835],[75.7026,.2057],[75.7738,.2292],[75.844,.254],[75.9131,.28],[75.9811,.3073],[76.0481,.3359],[76.1141,.3658],[76.1789,.3967],[76.2424,.4286],[76.3047,.4615],[76.3658,.4953],[76.4255,.5301],[76.4841,.5659],[76.5413,.6025],[76.5973,.6402],[76.6521,.6788],[76.7055,.7184],[76.7578,.7589],[76.8087,.8003],[76.8584,.8428],[76.9069,.8861],[76.9541,.9305],[77,.9758],[77.0447,1.022],[77.0881,1.0692],[77.1302,1.1174],[77.1711,1.1665],[77.2108,1.2165],[77.2492,1.2676],[77.2863,1.3195],[77.3221,1.3725],[77.3566,1.4262],[77.3897,1.4805],[77.4212,1.5355],[77.4513,1.5911],[77.48,1.6473],[77.5071,1.7041],[77.5328,1.7615],[77.557,1.8195],[77.5798,1.8782],[77.6011,1.9375],[77.6209,1.9974],[77.6393,2.0579],[77.6561,2.119],[77.6716,2.1808],[77.6855,2.2431],[77.698,2.3061],[77.709,2.3697],[77.7185,2.4339],[77.7266,2.4988],[77.7332,2.5642],[77.7384,2.6303],[77.742,2.697],[77.7442,2.7643],[77.745,2.8322],[77.7444,2.8906],[77.7428,2.9484],[77.7401,3.0056],[77.7363,3.0622],[77.7314,3.1181],[77.7255,3.1734],[77.7184,3.2282],[77.7103,3.2823],[77.7011,3.3357],[77.6908,3.3886],[77.6794,3.4408],[77.6669,3.4924],[77.6534,3.5435],[77.6388,3.5938],[77.6231,3.6436],[77.6063,3.6928],[77.5884,3.7413],[77.5694,3.7892],[77.5494,3.8365],[77.5282,3.8832],[77.506,3.9293],[77.4827,3.9747],[77.4584,4.0195],[77.4329,4.0638],[77.4065,4.1073],[77.3794,4.15],[77.3515,4.1919],[77.3229,4.233],[77.2935,4.2734],[77.2634,4.3129],[77.2326,4.3517],[77.201,4.3896],[77.1686,4.4268],[77.1355,4.4632],[77.1017,4.4988],[77.0671,4.5336],[77.0318,4.5676],[76.9957,4.6008],[76.9589,4.6332],[76.9213,4.6648],[76.883,4.6956],[76.844,4.7257],[76.8042,4.7549],[76.7636,4.7834],[76.7223,4.811],[76.6803,4.8379],[76.6375,4.864],[76.594,4.8893],[76.5499,4.9137],[76.5053,4.9371],[76.4604,4.9596],[76.4151,4.9811],[76.3693,5.0016],[76.3232,5.0212],[76.2766,5.0398],[76.2297,5.0574],[76.1823,5.0741],[76.1345,5.0898],[76.0863,5.1045],[76.0378,5.1183],[75.9888,5.1311],[75.9393,5.1429],[75.8895,5.1538],[75.8393,5.1637],[75.7887,5.1726],[75.7376,5.1806],[75.6862,5.1876],[75.6343,5.1936],[75.5821,5.1987],[75.5294,5.2028],[75.4763,5.2059],[75.4228,5.2081],[75.4228,5.3154],[75.4712,5.3253],[75.5191,5.3358],[75.5664,5.3469],[75.6133,5.3588],[75.6596,5.3713],[75.7053,5.3844],[75.7506,5.3983],[75.7953,5.4128],[75.8395,5.4279],[75.8832,5.4437],[75.9263,5.4602],[75.969,5.4773],[76.0111,5.4952],[76.0526,5.5136],[76.0937,5.5328],[76.1342,5.5526],[76.1742,5.573],[76.2137,5.5942],[76.2527,5.616],[76.2911,5.6384],[76.329,5.6615],[76.3664,5.6853],[76.4033,5.7098],[76.4396,5.7349],[76.4753,5.7606],[76.5104,5.7868],[76.5448,5.8136],[76.5786,5.8409],[76.6117,5.8687],[76.6441,5.897],[76.6758,5.9259],[76.7069,5.9553],[76.7374,5.9852],[76.7671,6.0156],[76.7962,6.0465],[76.8247,6.078],[76.8524,6.11],[76.8795,6.1425],[76.906,6.1756],[76.9318,6.2092],[76.9569,6.2433],[76.9813,6.2779],[77.0051,6.313],[77.0282,6.3487],[77.0507,6.3849],[77.0725,6.4216],[77.0936,6.4589],[77.1141,6.4966],[77.1338,6.5348],[77.1527,6.5734],[77.1707,6.6122],[77.1879,6.6514],[77.2043,6.6909],[77.2198,6.7307],[77.2345,6.7709],[77.2483,6.8113],[77.2613,6.8521],[77.2735,6.8933],[77.2848,6.9347],[77.2953,6.9765],[77.3049,7.0186],[77.3138,7.0611],[77.3217,7.1038],[77.3289,7.1469],[77.3352,7.1903],[77.3406,7.2341],[77.3452,7.2781],[77.349,7.3225],[77.3519,7.3672],[77.354,7.4123],[77.3553,7.4577],[77.3557,7.5034],[77.355,7.5662],[77.353,7.6284],[77.3495,7.6899],[77.3447,7.7507],[77.3385,7.8108],[77.331,7.8702],[77.322,7.9289],[77.3117,7.987],[77.3,8.0443],[77.287,8.101],[77.2725,8.157],[77.2567,8.2122],[77.2395,8.2669],[77.221,8.3208],[77.201,8.374],[77.1797,8.4265],[77.157,8.4784],[77.133,8.5296],[77.1075,8.5801],[77.0807,8.6298],[77.0525,8.679],[77.023,8.7274],[76.992,8.7751],[76.9597,8.8221],[76.9261,8.8684],[76.8911,8.9138],[76.8548,8.9583],[76.8171,9.002],[76.7781,9.0447],[76.7378,9.0866],[76.6962,9.1276],[76.6532,9.1678],[76.609,9.2071],[76.5633,9.2455],[76.5164,9.283],[76.4681,9.3196],[76.4185,9.3554],[76.3676,9.3903],[76.3153,9.4243],[76.2617,9.4575],[76.2068,9.4898],[76.1506,9.5212],[76.093,9.5517],[76.0341,9.5814],[75.9739,9.6102],[75.9123,9.6381],[75.8494,9.6651],[75.7852,9.6913],[75.7197,9.7165],[75.653,9.7406],[75.5849,9.7636],[75.5157,9.7856],[75.4451,9.8065],[75.3733,9.8263],[75.3003,9.8451],[75.226,9.8628],[75.1504,9.8794],[75.0735,9.8949],[74.9955,9.9094],[74.9161,9.9228],[74.8355,9.9351],[74.7536,9.9464],[74.6705,9.9566],[74.5861,9.9657],[74.5005,9.9737],[74.4136,9.9807],[74.3254,9.9866],[74.236,9.9914],[74.1453,9.9952],[74.0534,9.9979],[73.9602,9.9995]],holes:[[[73.5168,2.1611],[72.2416,2.1611],[72.2416,4.2819],[73.557,4.2819],[73.591,4.2817],[73.6245,4.281],[73.6577,4.2799],[73.6904,4.2783],[73.7228,4.2763],[73.7548,4.2739],[73.7864,4.271],[73.8177,4.2677],[73.8485,4.2639],[73.879,4.2597],[73.9091,4.2551],[73.9388,4.25],[73.9681,4.2445],[73.997,4.2385],[74.0255,4.2321],[74.0537,4.2252],[74.0815,4.2179],[74.1089,4.2102],[74.1359,4.202],[74.1625,4.1933],[74.1887,4.1842],[74.2146,4.1747],[74.24,4.1648],[74.2651,4.1544],[74.2897,4.1435],[74.3139,4.1323],[74.3376,4.1206],[74.3608,4.1086],[74.3836,4.0961],[74.4058,4.0833],[74.4276,4.07],[74.4489,4.0563],[74.4697,4.0422],[74.4901,4.0277],[74.51,4.0128],[74.5294,3.9975],[74.5483,3.9818],[74.5667,3.9656],[74.5847,3.9491],[74.6022,3.9321],[74.6192,3.9148],[74.6357,3.897],[74.6517,3.8789],[74.6673,3.8603],[74.6824,3.8413],[74.697,3.8219],[74.7112,3.8021],[74.7248,3.7819],[74.738,3.7613],[74.7506,3.7403],[74.7626,3.7189],[74.774,3.6971],[74.785,3.675],[74.7953,3.6525],[74.8051,3.6296],[74.8143,3.6063],[74.823,3.5826],[74.8311,3.5585],[74.8386,3.5341],[74.8456,3.5092],[74.8521,3.484],[74.8579,3.4584],[74.8633,3.4324],[74.868,3.406],[74.8722,3.3793],[74.8758,3.3521],[74.8789,3.3246],[74.8814,3.2967],[74.8834,3.2684],[74.8848,3.2397],[74.8856,3.2107],[74.8859,3.1812],[74.8853,3.1402],[74.8835,3.1001],[74.8805,3.0607],[74.8763,3.0222],[74.8709,2.9845],[74.8643,2.9476],[74.8565,2.9115],[74.8475,2.8762],[74.8373,2.8418],[74.8259,2.8081],[74.8133,2.7753],[74.7995,2.7433],[74.7845,2.7121],[74.7683,2.6817],[74.7509,2.6522],[74.7323,2.6234],[74.7125,2.5955],[74.6915,2.5684],[74.6693,2.5421],[74.6459,2.5166],[74.6213,2.4919],[74.5955,2.4681],[74.5685,2.445],[74.5403,2.4228],[74.5109,2.4015],[74.4804,2.381],[74.4487,2.3615],[74.4158,2.3428],[74.3818,2.3251],[74.3467,2.3083],[74.3104,2.2924],[74.2729,2.2774],[74.2343,2.2633],[74.1946,2.2501],[74.1536,2.2379],[74.1116,2.2265],[74.0684,2.2161],[74.024,2.2065],[73.9785,2.1979],[73.9318,2.1902],[73.8839,2.1833],[73.8349,2.1774],[73.7848,2.1724],[73.7335,2.1683],[73.6811,2.1652],[73.6274,2.1629],[73.5727,2.1615]],[[73.3557,5.9597],[72.2416,5.9597],[72.2416,7.8658],[73.396,7.8658],[73.4376,7.8653],[73.4787,7.864],[73.5191,7.8619],[73.559,7.8589],[73.5983,7.855],[73.637,7.8503],[73.675,7.8446],[73.7125,7.8382],[73.7494,7.8309],[73.7857,7.8227],[73.8214,7.8136],[73.8565,7.8037],[73.8911,7.7929],[73.925,7.7813],[73.9583,7.7688],[73.9911,7.7554],[74.0232,7.7412],[74.0547,7.7261],[74.0857,7.7101],[74.1161,7.6933],[74.1458,7.6757],[74.175,7.6571],[74.2036,7.6377],[74.2315,7.6174],[74.2587,7.5964],[74.2846,7.5746],[74.3094,7.5521],[74.3331,7.5289],[74.3555,7.505],[74.3769,7.4803],[74.3971,7.4549],[74.4161,7.4288],[74.434,7.402],[74.4507,7.3744],[74.4663,7.3461],[74.4807,7.3171],[74.494,7.2874],[74.5061,7.2569],[74.517,7.2258],[74.5268,7.1939],[74.5355,7.1613],[74.543,7.1279],[74.5493,7.0939],[74.5545,7.0591],[74.5586,7.0236],[74.5615,6.9874],[74.5632,6.9504],[74.5638,6.9128],[74.5635,6.8872],[74.5627,6.862],[74.5613,6.8371],[74.5595,6.8125],[74.5571,6.7883],[74.5541,6.7645],[74.5506,6.7409],[74.5466,6.7177],[74.5421,6.6949],[74.537,6.6724],[74.5313,6.6502],[74.5252,6.6284],[74.5185,6.6069],[74.5112,6.5857],[74.5035,6.5649],[74.4952,6.5444],[74.4863,6.5242],[74.4769,6.5044],[74.467,6.4849],[74.4566,6.4658],[74.4456,6.447],[74.4341,6.4285],[74.422,6.4104],[74.4094,6.3926],[74.3963,6.3752],[74.3829,6.3581],[74.369,6.3413],[74.3547,6.3249],[74.34,6.3089],[74.3249,6.2932],[74.3094,6.2779],[74.2934,6.2629],[74.2771,6.2482],[74.2604,6.2339],[74.2432,6.22],[74.2257,6.2064],[74.2077,6.1931],[74.1893,6.1802],[74.1706,6.1677],[74.1514,6.1555],[74.1318,6.1436],[74.1118,6.1321],[74.0914,6.121],[74.0706,6.1102],[74.0493,6.0997],[74.0277,6.0896],[74.0057,6.0799],[73.9832,6.0705],[73.9604,6.0614],[73.9373,6.0528],[73.914,6.0445],[73.8903,6.0366],[73.8663,6.0291],[73.8421,6.022],[73.8175,6.0153],[73.7927,6.0089],[73.7676,6.003],[73.7421,5.9974],[73.7164,5.9922],[73.6904,5.9874],[73.6641,5.983],[73.6376,5.979],[73.6107,5.9753],[73.5835,5.972],[73.5561,5.9692],[73.5283,5.9667],[73.5003,5.9645],[73.4719,5.9628],[73.4433,5.9615],[73.4144,5.9605],[73.3852,5.9599]]]}]},{char:`S`,word:`LABS`,parts:[{outer:[[82.3485,-.1201],[82.4564,-.1208],[82.5615,-.1202],[82.6653,-.1183],[82.7678,-.1152],[82.8691,-.1109],[82.9692,-.1054],[83.068,-.0986],[83.1655,-.0905],[83.2617,-.0813],[83.3568,-.0708],[83.4505,-.0591],[83.543,-.0461],[83.6342,-.0319],[83.7242,-.0164],[83.8129,2e-4],[83.9004,.0181],[83.9866,.0373],[84.0715,.0577],[84.1552,.0793],[84.2376,.1021],[84.3188,.1262],[84.3987,.1515],[84.4773,.1781],[84.5547,.2059],[84.6309,.2349],[84.7056,.2651],[84.779,.2965],[84.8508,.329],[84.9212,.3627],[84.9902,.3975],[85.0577,.4335],[85.1237,.4707],[85.1883,.5089],[85.2514,.5484],[85.3131,.589],[85.3733,.6308],[85.432,.6737],[85.4893,.7177],[85.5452,.7629],[85.5996,.8093],[85.6525,.8568],[85.704,.9055],[85.754,.9553],[85.8025,1.0063],[85.8496,1.0584],[85.8953,1.1117],[85.9395,1.1662],[85.9822,1.2218],[86.0235,1.2785],[86.0632,1.3364],[86.1012,1.3953],[86.1375,1.4552],[86.1722,1.5161],[86.2051,1.5781],[86.2364,1.6411],[86.2659,1.7052],[86.2938,1.7703],[86.32,1.8365],[86.3445,1.9036],[86.3673,1.9719],[86.3884,2.0411],[86.4079,2.1114],[86.4256,2.1827],[86.4416,2.2551],[86.456,2.3285],[86.4687,2.4029],[86.4797,2.4784],[86.4889,2.5549],[86.4966,2.6325],[86.5025,2.711],[86.5067,2.7907],[86.5092,2.8713],[86.5101,2.953],[86.5098,3.0004],[86.5088,3.0475],[86.5073,3.0943],[86.5051,3.1408],[86.5023,3.1869],[86.499,3.2328],[86.4949,3.2784],[86.4903,3.3236],[86.4851,3.3686],[86.4792,3.4133],[86.4727,3.4576],[86.4656,3.5017],[86.4579,3.5454],[86.4495,3.5889],[86.4406,3.632],[86.431,3.6749],[86.4208,3.7174],[86.41,3.7596],[86.3986,3.8016],[86.3866,3.8432],[86.3739,3.8845],[86.3606,3.9256],[86.3467,3.9663],[86.3322,4.0067],[86.317,4.0468],[86.3012,4.0866],[86.2846,4.126],[86.2673,4.1651],[86.2494,4.2038],[86.2307,4.2422],[86.2113,4.2803],[86.1913,4.318],[86.1705,4.3554],[86.149,4.3925],[86.1269,4.4292],[86.104,4.4656],[86.0805,4.5016],[86.0562,4.5374],[86.0312,4.5727],[86.0056,4.6078],[85.9792,4.6424],[85.9522,4.6768],[85.9244,4.7108],[85.896,4.7445],[85.8668,4.7778],[85.837,4.8108],[85.8064,4.8435],[85.7752,4.8758],[85.7432,4.9078],[85.7105,4.9395],[85.677,4.9708],[85.6428,5.0018],[85.6078,5.0324],[85.5721,5.0627],[85.5357,5.0927],[85.4985,5.1223],[85.4606,5.1516],[85.4219,5.1805],[85.3825,5.2091],[85.3423,5.2374],[85.3014,5.2654],[85.2597,5.2929],[85.2173,5.3202],[85.1741,5.3471],[85.1302,5.3737],[85.0856,5.4],[85.0402,5.4259],[84.994,5.4514],[84.9471,5.4767],[84.8995,5.5016],[84.8511,5.5261],[84.802,5.5503],[84.7521,5.5742],[84.7014,5.5976],[84.6499,5.6207],[84.5976,5.6434],[84.5445,5.6656],[84.4906,5.6875],[84.4358,5.709],[84.3803,5.7301],[84.324,5.7507],[84.2668,5.771],[84.2089,5.7909],[84.1502,5.8104],[84.0906,5.8295],[84.0303,5.8482],[83.9691,5.8665],[83.9072,5.8844],[83.8444,5.9019],[83.7808,5.919],[83.7165,5.9358],[83.6513,5.9521],[83.5853,5.968],[83.5185,5.9835],[83.4509,5.9987],[83.3826,6.0134],[82.5638,6.1879],[82.5249,6.1964],[82.4866,6.2049],[82.449,6.2136],[82.4119,6.2223],[82.3754,6.2312],[82.3396,6.2401],[82.3043,6.2492],[82.2696,6.2584],[82.2355,6.2677],[82.202,6.2771],[82.1691,6.2865],[82.1367,6.2961],[82.105,6.3058],[82.0739,6.3156],[82.0434,6.3256],[82.0134,6.3356],[81.9841,6.3457],[81.9553,6.3559],[81.9272,6.3662],[81.8996,6.3767],[81.8726,6.3872],[81.8463,6.3979],[81.8205,6.4086],[81.7953,6.4195],[81.7707,6.4305],[81.7466,6.4416],[81.7232,6.4529],[81.7002,6.4644],[81.6779,6.476],[81.656,6.4878],[81.6348,6.4998],[81.6141,6.5119],[81.594,6.5242],[81.5744,6.5367],[81.5554,6.5493],[81.5369,6.5621],[81.519,6.575],[81.5017,6.5881],[81.4849,6.6014],[81.4687,6.6148],[81.453,6.6284],[81.4379,6.6422],[81.4234,6.6561],[81.4094,6.6702],[81.396,6.6845],[81.3831,6.6989],[81.3708,6.7134],[81.3591,6.7282],[81.3478,6.7431],[81.3371,6.7582],[81.3268,6.7735],[81.317,6.7891],[81.3077,6.8048],[81.2989,6.8207],[81.2905,6.8368],[81.2826,6.8531],[81.2752,6.8696],[81.2683,6.8863],[81.2618,6.9032],[81.2559,6.9203],[81.2504,6.9376],[81.2454,6.9551],[81.2408,6.9728],[81.2368,6.9907],[81.2332,7.0088],[81.2301,7.0271],[81.2274,7.0455],[81.2253,7.0642],[81.2236,7.0831],[81.2224,7.1022],[81.2217,7.1215],[81.2215,7.1409],[81.2217,7.1593],[81.2224,7.1775],[81.2235,7.1956],[81.225,7.2135],[81.227,7.2312],[81.2294,7.2487],[81.2323,7.2661],[81.2356,7.2834],[81.2394,7.3004],[81.2436,7.3173],[81.2483,7.3341],[81.2534,7.3507],[81.2589,7.3671],[81.2649,7.3833],[81.2713,7.3994],[81.2782,7.4154],[81.2855,7.4311],[81.2932,7.4467],[81.3014,7.4622],[81.31,7.4774],[81.3191,7.4926],[81.3286,7.5075],[81.3386,7.5223],[81.349,7.5369],[81.3599,7.5513],[81.3712,7.5655],[81.3831,7.5793],[81.3954,7.5929],[81.4082,7.6063],[81.4216,7.6193],[81.4354,7.6321],[81.4497,7.6447],[81.4645,7.6569],[81.4797,7.6689],[81.4955,7.6807],[81.5117,7.6921],[81.5285,7.7033],[81.5457,7.7142],[81.5634,7.7249],[81.5817,7.7353],[81.6004,7.7454],[81.6195,7.7552],[81.6392,7.7648],[81.6594,7.7741],[81.6801,7.7832],[81.7012,7.792],[81.7228,7.8005],[81.745,7.8087],[81.7676,7.8167],[81.7907,7.8243],[81.8144,7.8315],[81.8386,7.8385],[81.8632,7.845],[81.8884,7.8513],[81.9141,7.8572],[81.9403,7.8628],[81.9671,7.868],[81.9943,7.8729],[82.0221,7.8775],[82.0503,7.8817],[82.0791,7.8856],[82.1084,7.8891],[82.1382,7.8924],[82.1685,7.8952],[82.1994,7.8978],[82.2307,7.9],[82.2626,7.9018],[82.2949,7.9033],[82.3278,7.9045],[82.3612,7.9054],[82.3951,7.9059],[82.4295,7.906],[82.4838,7.9056],[82.5368,7.9042],[82.5888,7.9018],[82.6395,7.8985],[82.6892,7.8942],[82.7376,7.8891],[82.7849,7.8829],[82.8311,7.8758],[82.8761,7.8678],[82.92,7.8589],[82.9627,7.8489],[83.0042,7.8381],[83.0446,7.8263],[83.0838,7.8135],[83.1219,7.7999],[83.1588,7.7852],[83.1946,7.7697],[83.2292,7.7531],[83.2627,7.7357],[83.295,7.7173],[83.3262,7.6979],[83.3562,7.6776],[83.385,7.6564],[83.4128,7.6342],[83.4394,7.6112],[83.465,7.5874],[83.4896,7.5629],[83.5131,7.5376],[83.5357,7.5115],[83.5573,7.4847],[83.5778,7.4571],[83.5973,7.4288],[83.6158,7.3997],[83.6333,7.3698],[83.6498,7.3392],[83.6653,7.3079],[83.6797,7.2758],[83.6932,7.2429],[83.7056,7.2093],[83.717,7.1749],[83.7274,7.1397],[83.7368,7.1038],[83.7452,7.0672],[83.7525,7.0297],[83.7589,6.9916],[83.7642,6.9526],[83.7685,6.9129],[83.7718,6.8725],[86.3758,6.8725],[86.3745,6.9537],[86.3714,7.0341],[86.3668,7.1136],[86.3605,7.1923],[86.3525,7.2701],[86.3429,7.3471],[86.3317,7.4232],[86.3188,7.4985],[86.3043,7.5729],[86.2881,7.6465],[86.2703,7.7192],[86.2508,7.7911],[86.2297,7.8621],[86.207,7.9323],[86.1826,8.0016],[86.1566,8.0701],[86.1289,8.1377],[86.0996,8.2045],[86.0687,8.2704],[86.0361,8.3355],[86.0018,8.3997],[85.966,8.4631],[85.9284,8.5256],[85.8893,8.5872],[85.8486,8.6479],[85.8065,8.7074],[85.763,8.7658],[85.7181,8.8231],[85.6718,8.8792],[85.6242,8.9341],[85.5751,8.988],[85.5246,9.0406],[85.4727,9.0922],[85.4195,9.1426],[85.3648,9.1918],[85.3087,9.2399],[85.2513,9.2869],[85.1924,9.3327],[85.1321,9.3774],[85.0705,9.421],[85.0074,9.4634],[84.943,9.5046],[84.8771,9.5447],[84.8098,9.5837],[84.7412,9.6215],[84.6711,9.6582],[84.5997,9.6938],[84.5268,9.7282],[84.4527,9.7613],[84.3774,9.793],[84.301,9.8234],[84.2234,9.8523],[84.1447,9.8797],[84.0648,9.9058],[83.9838,9.9305],[83.9016,9.9538],[83.8182,9.9756],[83.7337,9.9961],[83.6481,10.0151],[83.5612,10.0327],[83.4733,10.0489],[83.3842,10.0637],[83.2939,10.0771],[83.2025,10.0891],[83.1099,10.0997],[83.0161,10.1089],[82.9213,10.1166],[82.8252,10.1229],[82.728,10.1279],[82.6297,10.1314],[82.5302,10.1335],[82.4295,10.1342],[82.331,10.1335],[82.2335,10.1315],[82.1369,10.128],[82.0413,10.1231],[81.9467,10.1169],[81.853,10.1093],[81.7603,10.1003],[81.6685,10.0899],[81.5778,10.0781],[81.488,10.0649],[81.3991,10.0503],[81.3112,10.0344],[81.2243,10.0171],[81.1384,9.9983],[81.0534,9.9782],[80.9694,9.9567],[80.8864,9.9339],[80.8043,9.9096],[80.7232,9.884],[80.6431,9.8569],[80.5639,9.8285],[80.4857,9.7987],[80.4085,9.7675],[80.3322,9.7349],[80.2571,9.7011],[80.1834,9.6662],[80.111,9.6301],[80.04,9.593],[79.9703,9.5548],[79.9021,9.5155],[79.8351,9.4751],[79.7696,9.4336],[79.7054,9.391],[79.6425,9.3474],[79.5811,9.3026],[79.521,9.2567],[79.4622,9.2097],[79.4049,9.1617],[79.3488,9.1125],[79.2942,9.0623],[79.2409,9.0109],[79.189,8.9585],[79.1384,8.9049],[79.0892,8.8503],[79.0414,8.7946],[78.9949,8.7377],[78.9498,8.6798],[78.906,8.6208],[78.8639,8.5608],[78.8235,8.5],[78.7849,8.4384],[78.7481,8.3759],[78.7131,8.3126],[78.6799,8.2485],[78.6485,8.1836],[78.6189,8.1178],[78.5911,8.0512],[78.5651,7.9838],[78.5409,7.9156],[78.5185,7.8465],[78.4978,7.7766],[78.479,7.7058],[78.4619,7.6343],[78.4467,7.5619],[78.4332,7.4887],[78.4216,7.4146],[78.4117,7.3398],[78.4036,7.2641],[78.3973,7.1876],[78.3929,7.1102],[78.3902,7.032],[78.3893,6.953],[78.3906,6.856],[78.3946,6.7607],[78.4012,6.6671],[78.4104,6.5752],[78.4223,6.4851],[78.4369,6.3966],[78.4541,6.3099],[78.4739,6.2248],[78.4964,6.1415],[78.5215,6.0599],[78.5493,5.98],[78.5797,5.9018],[78.6128,5.8254],[78.6485,5.7506],[78.6868,5.6776],[78.7278,5.6063],[78.7715,5.5367],[78.8177,5.4688],[78.8667,5.4026],[78.9183,5.3381],[78.9725,5.2753],[79.0293,5.2143],[79.0889,5.1549],[79.151,5.0973],[79.2155,5.0412],[79.2819,4.9866],[79.3502,4.9333],[79.4205,4.8813],[79.4927,4.8308],[79.5669,4.7817],[79.643,4.7339],[79.7211,4.6875],[79.8011,4.6426],[79.8831,4.599],[79.967,4.5568],[80.0529,4.5159],[80.1407,4.4765],[80.2304,4.4385],[80.3221,4.4018],[80.4157,4.3665],[80.5113,4.3326],[80.6089,4.3001],[80.7083,4.269],[80.8098,4.2393],[80.9131,4.2109],[81.0184,4.184],[81.1257,4.1584],[81.2349,4.1342],[82.2416,3.9195],[82.2876,3.9099],[82.3329,3.9003],[82.3773,3.8905],[82.421,3.8807],[82.4638,3.8708],[82.5059,3.8607],[82.5471,3.8506],[82.5876,3.8404],[82.6273,3.8301],[82.6662,3.8197],[82.7043,3.8092],[82.7416,3.7987],[82.7781,3.788],[82.8139,3.7772],[82.8488,3.7664],[82.8829,3.7554],[82.9163,3.7444],[82.9488,3.7332],[82.9806,3.722],[83.0116,3.7107],[83.0417,3.6992],[83.0711,3.6877],[83.0997,3.6761],[83.1275,3.6644],[83.1546,3.6526],[83.181,3.6407],[83.2068,3.6287],[83.232,3.6166],[83.2565,3.6044],[83.2804,3.5921],[83.3037,3.5796],[83.3262,3.5671],[83.3482,3.5545],[83.3695,3.5417],[83.3902,3.5289],[83.4102,3.5159],[83.4296,3.5029],[83.4484,3.4897],[83.4665,3.4765],[83.484,3.4631],[83.5008,3.4496],[83.517,3.436],[83.5325,3.4223],[83.5474,3.4086],[83.5617,3.3947],[83.5753,3.3807],[83.5883,3.3666],[83.6007,3.3523],[83.6124,3.338],[83.6237,3.3234],[83.6345,3.3087],[83.6448,3.2937],[83.6545,3.2786],[83.6638,3.2632],[83.6726,3.2477],[83.6808,3.2319],[83.6886,3.216],[83.6959,3.1998],[83.7026,3.1835],[83.7089,3.1669],[83.7147,3.1502],[83.7199,3.1333],[83.7247,3.1161],[83.7289,3.0988],[83.7327,3.0813],[83.7359,3.0635],[83.7387,3.0456],[83.741,3.0275],[83.7427,3.0092],[83.744,2.9907],[83.7447,2.9719],[83.745,2.953],[83.7447,2.9324],[83.7439,2.912],[83.7426,2.8918],[83.7408,2.8718],[83.7384,2.852],[83.7355,2.8324],[83.7321,2.813],[83.7282,2.7938],[83.7237,2.7748],[83.7188,2.756],[83.7132,2.7374],[83.7072,2.719],[83.7007,2.7007],[83.6936,2.6827],[83.686,2.6649],[83.6779,2.6473],[83.6692,2.6299],[83.66,2.6126],[83.6503,2.5956],[83.6401,2.5788],[83.6294,2.5621],[83.6181,2.5457],[83.6063,2.5295],[83.594,2.5134],[83.5811,2.4976],[83.5678,2.4821],[83.554,2.4669],[83.5396,2.452],[83.5248,2.4374],[83.5094,2.423],[83.4936,2.409],[83.4773,2.3952],[83.4604,2.3818],[83.4431,2.3686],[83.4252,2.3557],[83.4069,2.3431],[83.388,2.3308],[83.3687,2.3188],[83.3488,2.3071],[83.3285,2.2957],[83.3076,2.2845],[83.2863,2.2737],[83.2644,2.2631],[83.2421,2.2529],[83.2192,2.2429],[83.1959,2.2332],[83.172,2.2239],[83.1477,2.2148],[83.1228,2.206],[83.0975,2.1976],[83.0716,2.1896],[83.0453,2.182],[83.0185,2.1747],[82.9912,2.1678],[82.9634,2.1613],[82.9351,2.1551],[82.9064,2.1493],[82.8771,2.1439],[82.8474,2.1389],[82.8171,2.1342],[82.7864,2.1299],[82.7552,2.126],[82.7235,2.1225],[82.6913,2.1193],[82.6586,2.1165],[82.6254,2.1141],[82.5918,2.112],[82.5576,2.1104],[82.523,2.1091],[82.4878,2.1081],[82.4522,2.1076],[82.4161,2.1074],[82.3727,2.1077],[82.3299,2.1085],[82.2876,2.1099],[82.2458,2.1119],[82.2045,2.1144],[82.1638,2.1174],[82.1236,2.1211],[82.0839,2.1253],[82.0447,2.13],[82.0061,2.1353],[81.968,2.1412],[81.9304,2.1477],[81.8933,2.1546],[81.8568,2.1622],[81.8207,2.1703],[81.7852,2.179],[81.7503,2.1882],[81.7158,2.198],[81.6819,2.2083],[81.6485,2.2192],[81.6156,2.2307],[81.5833,2.2427],[81.5514,2.2553],[81.5201,2.2685],[81.4894,2.2821],[81.4592,2.2964],[81.4296,2.3111],[81.4006,2.3264],[81.3722,2.3423],[81.3444,2.3586],[81.3171,2.3755],[81.2905,2.393],[81.2644,2.411],[81.2389,2.4295],[81.2139,2.4485],[81.1896,2.4681],[81.1658,2.4882],[81.1427,2.5089],[81.1201,2.5301],[81.0981,2.5518],[81.0766,2.5741],[81.0558,2.5969],[81.0355,2.6202],[81.0158,2.6441],[80.9967,2.6685],[80.9782,2.6935],[80.9603,2.7189],[80.943,2.745],[80.9262,2.7715],[80.9101,2.7985],[80.8946,2.826],[80.8797,2.854],[80.8654,2.8825],[80.8517,2.9115],[80.8387,2.941],[80.8262,2.9709],[80.8144,3.0014],[80.8032,3.0323],[80.7927,3.0637],[80.7827,3.0956],[80.7734,3.128],[80.7647,3.1609],[80.7566,3.1943],[80.7491,3.2282],[80.7422,3.2625],[80.7359,3.2974],[80.7303,3.3327],[80.7253,3.3686],[80.7209,3.4049],[80.7171,3.4417],[80.714,3.479],[80.7114,3.5168],[78.1342,3.5168],[78.1357,3.413],[78.139,3.3107],[78.1442,3.21],[78.1512,3.1109],[78.16,3.0134],[78.1707,2.9174],[78.1832,2.8229],[78.1976,2.7301],[78.2138,2.6387],[78.2319,2.549],[78.2518,2.4608],[78.2735,2.3742],[78.2971,2.2891],[78.3225,2.2056],[78.3497,2.1236],[78.3788,2.0433],[78.4098,1.9644],[78.4425,1.8872],[78.4772,1.8115],[78.5136,1.7373],[78.5519,1.6647],[78.592,1.5937],[78.634,1.5243],[78.6779,1.4564],[78.7233,1.39],[78.7703,1.3251],[78.8188,1.2616],[78.8688,1.1996],[78.9204,1.139],[78.9734,1.0799],[79.0279,1.0223],[79.0839,.9661],[79.1414,.9113],[79.2004,.8581],[79.261,.8062],[79.323,.7559],[79.3865,.707],[79.4516,.6595],[79.5181,.6135],[79.5861,.569],[79.6557,.5259],[79.7267,.4843],[79.7993,.4441],[79.8733,.4054],[79.9489,.3681],[80.0259,.3323],[80.1045,.298],[80.1846,.2651],[80.266,.2336],[80.3485,.2035],[80.4322,.1747],[80.5171,.1472],[80.6031,.1211],[80.6902,.0963],[80.7785,.0728],[80.868,.0507],[80.9586,.0299],[81.0504,.0105],[81.1433,-.0076],[81.2374,-.0243],[81.3327,-.0397],[81.429,-.0538],[81.5266,-.0665],[81.6253,-.0779],[81.7251,-.088],[81.8261,-.0967],[81.9283,-.1041],[82.0316,-.1101],[82.1361,-.1148],[82.2417,-.1181]],holes:[]}]}]},c9=new URL(`losers-bar.jpg`,import.meta.url).href,l9={scenes:[`losers-bar`,`project-05`,`project-04`,`project-03`,`my-installer`,`project-07`],projects:[{id:`losers-bar`,label:`PROJECT 01`,name:`Loser's Bar`,description:null,sceneImages:[2,1,3],images:[{src:`assets/projects/losers-bar.jpg`,crop:[.03,.08,.94,.88]},{src:`assets/projects/losers-bar.jpg`,crop:[.12,.16,.72,.46]},{src:`assets/projects/losers-bar.jpg`,crop:[.556,.56,.198,.32]}],logo:`assets/projects/losers-bar.jpg`},{id:`my-installer`,label:`PROJECT 02`,letterLabel:`MY INSTALLER`,name:null,description:null,images:[],logo:null},{id:`project-03`,label:`PROJECT 03`,name:null,description:null,images:[],logo:null},{id:`project-04`,label:`PROJECT 04`,name:null,description:null,images:[],logo:null},{id:`project-05`,label:`PROJECT 05`,name:null,description:null,images:[],logo:null},{id:`project-06`,label:`PROJECT 06`,name:null,description:null,images:[],logo:null},{id:`project-07`,label:`PROJECT 07`,name:null,description:null,images:[],logo:null},{id:`project-08`,label:`PROJECT 08`,name:null,description:null,images:[],logo:null}]},u9=Math.PI*2;function d9(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var f9=(e,t,n)=>`#${new Z(e).lerp(new Z(t),n).getHexString()}`;function p9(e,t,n,r){let i=d9(r),a={r:i,fill(r){e.fillStyle=r,e.fillRect(0,0,t,n)},fade(t,r){let i=e.createLinearGradient(0,0,0,n);i.addColorStop(0,t),i.addColorStop(1,r),a.fill(i)},shape(r,i){e.fillStyle=i,e.beginPath(),r.forEach(([r,i])=>e.lineTo(t/2+r*n,i*n)),e.closePath(),e.fill()},curve(r,i){let a=r.map(([e,r])=>[t/2+e*n,r*n]),o=(e,t)=>[(e[0]+t[0])/2,(e[1]+t[1])/2];e.fillStyle=i,e.beginPath(),e.moveTo(...o(a.at(-1),a[0])),a.forEach((t,n)=>e.quadraticCurveTo(...t,...o(t,a[(n+1)%a.length]))),e.closePath(),e.fill()},disc(r,i,a,o){e.fillStyle=o,e.beginPath(),e.arc(t/2+r*n,i*n,a*n,0,u9),e.fill()},line(r,i,a){e.strokeStyle=a,e.lineWidth=i*n,e.lineJoin=e.lineCap=`round`,e.beginPath(),r.forEach(([r,i])=>e.lineTo(t/2+r*n,i*n)),e.stroke()},box(r,i,a,o,s,c=0){e.save(),e.translate(t/2+r*n,i*n),e.rotate(c),e.fillStyle=s,e.fillRect(0,0,a*n,o*n),e.restore()},ridge(e,t,n,r,o=1){let s=[[-1,1.1]];for(let n=0;n<=r;n++)s.push([-1+2*n/r,e-t*(n%2?1:.25)*(1-o*.6*i())]);s.push([1,1.1]),a.shape(s,n)},rays(e,t,n,r,i=.45,o=0){for(let s=0;s<n;s++){let c=o+s/n*u9,l=c+i*u9/n;a.shape([[e,t],[e+Math.cos(c)*3,t+Math.sin(c)*3],[e+Math.cos(l)*3,t+Math.sin(l)*3]],r)}},hatch(r,o,s,c,l,u,d,f){e.save(),e.beginPath(),e.rect(t/2+r*n,o*n,s*n,c*n),e.clip();for(let e=-2;e<3;e+=u){let[t,n]=[Math.cos(l),Math.sin(l)],s=(i()-.5)*u*.5;a.line([[r-n*(e+s)-t*3,o+t*(e+s)-n*3],[r-n*(e+s)+t*3,o+t*(e+s)+n*3]],d*(.5+i()),f)}e.restore()},specks(e,t,n){for(let r=0;r<e;r++)a.disc(-.95+i()*1.9,i(),t*i()*i(),n)},gear(e,t,n,r,i,o){let s=[];for(let i=0;i<r*4;i++){let a=i/(r*4)*u9,o=n*(i%4<2?1:.8);s.push([e+Math.cos(a)*o,t+Math.sin(a)*o])}a.shape(s,i),a.disc(e,t,n*.52,o)}};return a}var m9=[[0,-1],[.3,-.62],[.72,-.24],[.86,.14],[.7,.44],[.4,.5],[.12,.32],[.16,.66],[.34,.92],[-.34,.92],[-.16,.66],[-.12,.32],[-.4,.5],[-.7,.44],[-.86,.14],[-.72,-.24],[-.3,-.62]],h9=(e,t,n,r)=>e.map(([e,i])=>[t+e*r,n+i*r]),g9=(e,t,n=11)=>{e.fill(t.second);for(let r=0;r<n;r++)for(let i=-5;i<6;i++)e.box(i*.22+r%2*.11,r/n+.006,.206,1/n-.014,f9(t.main,t.second,e.r()*.55))},_9=[[(e,t)=>{g9(e,t,15),e.box(-.62,.3,.5,.7,t.second),e.box(-.57,.36,.4,.64,f9(t.third,t.label,.5)),e.hatch(-.57,.36,.4,.64,1.1,.05,.008,t.main),e.box(.05,.38,.62,.36,t.second),e.box(.09,.42,.54,.28,t.third),e.line([[-.7,.2],[-.35,.1],[0,.2],[.35,.1],[.7,.2]],.035,t.third),e.shape([[-.95,.9],[.95,.84],[.95,1.1],[-.95,1.1]],t.second)},(e,t)=>{e.fill(t.second),e.rays(0,.5,18,t.main),e.shape([[-.38,.06],[.3,-.02],[.42,.94],[-.28,1.02]],t.label),e.shape(h9(m9,.02,.5,.3),t.main),e.hatch(-.3,.52,.65,.4,.8,.045,.006,t.second)},(e,t)=>{g9(e,t,7),e.line([[-.95,.75],[-.5,.25],[-.1,.8],[.35,.2],[.95,.7]],.13,t.second),e.line([[-.95,.75],[-.5,.25],[-.1,.8],[.35,.2],[.95,.7]],.07,t.third),e.line([[-.95,.75],[-.5,.25],[-.1,.8],[.35,.2],[.95,.7]],.02,t.label)}],[(e,t)=>{e.fade(t.second,t.main),e.rays(0,.5,20,f9(t.main,t.second,.6)),e.box(-.56,.12,1.12,.72,t.second),e.box(-.53,.25,1.06,.56,f9(t.main,t.label,.18)),[0,1,2].forEach(n=>e.disc(-.47+n*.07,.185,.02,n?t.main:t.third)),e.shape([[-.09,.3],[.09,.3],[.09,.46],[.2,.46],[0,.64],[-.2,.46],[-.09,.46]],t.third),e.box(-.42,.7,.84,.055,t.second),e.box(-.41,.71,.56,.035,t.third),e.ridge(1.02,.14,t.second,24)},(e,t)=>{e.fill(t.main),e.hatch(-.95,0,1.9,1,.7,.07,.022,t.second);let n=[[-.17,-.05],[.17,-.05],[.17,.36],[.42,.36],[0,.76],[-.42,.36],[-.17,.36]];e.shape(n.map(([e,t])=>[e+.04,t+.04]),t.second),e.shape(n,t.third),e.line([[-.6,.66],[-.6,.9],[.6,.9],[.6,.66]],.1,t.second),e.line([[-.6,.64],[-.6,.88],[.6,.88],[.6,.64]],.06,t.label)},(e,t)=>{e.fill(t.second);for(let n=0;n<17;n++){let r=-.92+n*.115,i=.15+e.r()*.7,a=n%2?0:1,o=(e.r()-.5)*.3;e.line([[r,a],[r,i],[r+o,i+(a?-1:1)*Math.abs(o)]],.024,n%4==1?t.third:t.main),e.disc(r+o,i+(a?-1:1)*Math.abs(o),.04,n%4==1?t.third:t.label)}e.box(-.24,.3,.48,.4,t.main),e.box(-.17,.37,.34,.26,t.third)}],[(e,t)=>{e.fill(t.main),e.rays(.35,.3,26,t.second,.5),e.disc(.35,.3,.17,t.third),e.ridge(.74,.36,f9(t.main,t.third,.45),9),e.ridge(.88,.3,t.second,7),e.shape([[-.46,.62],[-.3,.26],[-.2,.5],[-.28,.46],[-.33,.56],[-.39,.5]],t.label),e.hatch(-.95,.72,1.9,.3,.5,.045,.007,t.third)},(e,t)=>{e.fill(t.second),e.rays(0,1.05,24,t.main,.55),e.shape([[0,-.02],[.16,.22],[.18,.66],[-.18,.66],[-.16,.22]],t.label),e.shape([[.18,.44],[.36,.74],[.18,.7]],t.third),e.shape([[-.18,.44],[-.36,.74],[-.18,.7]],t.third),e.disc(0,.32,.075,t.second),e.disc(0,.32,.05,t.third),e.shape([[-.13,.68],[.13,.68],[.05,.96],[0,.84],[-.05,1.02]],t.third),e.hatch(.02,.2,.17,.46,1.2,.03,.006,t.second)},(e,t)=>{e.fill(t.main),e.rays(-.5,.9,30,t.second,.5),e.disc(-.5,.9,.3,t.third),e.rays(.7,.1,40,t.third,.12)}],[(e,t)=>{e.fade(t.third,t.main),e.disc(-.3,.42,.25,t.label),e.shape([[-1,.62],[-.72,.6],[-.66,.34],[-.44,.34],[-.38,.64],[.1,.68],[.18,.24],[.56,.24],[.64,.62],[1,.64],[1,1.1],[-1,1.1]],f9(t.main,t.second,.45)),e.hatch(.18,.26,.4,.4,1.45,.045,.012,t.second),e.shape([[-1,.84],[0,.74],[1,.9],[1,1.1],[-1,1.1]],t.second)},(e,t)=>{e.fill(t.third),e.hatch(-.95,0,1.9,1,.3,.06,.016,t.main),e.gear(-.1,.52,.5,12,t.second,t.main),e.gear(.62,.16,.3,9,t.main,t.second),e.disc(-.1,.52,.12,t.second),e.hatch(-.4,.3,.6,.45,2.2,.05,.008,t.third)},(e,t)=>{e.fill(t.main);for(let n=-4;n<7;n++)e.shape([[n*.36,0],[n*.36+.18,0],[n*.36-.42,1],[n*.36-.6,1]],n%2?t.second:t.third);e.box(-.95,.4,1.9,.2,t.second);for(let n=-4;n<5;n++)e.disc(n*.22,.5,.06,t.main),e.box(n*.22-.045,.49,.09,.02,t.second)}],[(e,t)=>{e.fade(t.second,t.main),e.specks(170,.012,t.label),e.disc(.2,.42,.3,t.third),e.disc(.29,.47,.25,f9(t.third,t.second,.45)),e.line([[-.42,.62],[.2,.44],[.82,.2]],.045,t.label),e.line([[-.36,.67],[.24,.49],[.84,.26]],.02,t.main),e.ridge(.98,.34,t.second,15),e.hatch(-.95,.75,1.9,.3,1.2,.05,.007,t.main)},(e,t)=>{e.fill(t.second),[[.62,t.main],[.5,t.second],[.45,f9(t.main,t.third,.4)],[.33,t.second],[.27,t.third],[.15,t.second]].forEach(([t,n])=>e.disc(0,.5,t,n));for(let n=0;n<6;n++){let r=n/6*u9;e.line([[Math.cos(r)*.27,.5+Math.sin(r)*.27],[Math.cos(r+1.1)*.5,.5+Math.sin(r+1.1)*.5]],.02,t.second)}e.disc(-.13,.36,.07,t.label)},(e,t)=>{for(let n=16;n>0;n--)e.disc(-.2+n*.03,.7-n*.02,n*.095,[t.main,t.second,t.third,t.second][n%4])}],[(e,t)=>{e.fade(t.main,t.third),e.disc(.1,.36,.24,t.label),e.shape([[-.75,.82],[-.2,.2],[.35,.82]],t.second),e.shape([[-.2,.2],[.35,.82],[.02,.82]],f9(t.second,t.main,.45)),e.shape([[.2,.84],[.58,.42],[.96,.84]],t.second),e.shape([[.58,.42],[.96,.84],[.72,.84]],f9(t.second,t.main,.45)),e.shape([[-1,.86],[0,.78],[1,.84],[1,1.1],[-1,1.1]],t.main),e.hatch(-.95,.8,1.9,.2,.08,.035,.007,t.second)},(e,t)=>{e.fill(t.second),e.rays(0,.5,20,t.main,.5);let n=[[.16,-.04],[-.32,.54],[-.03,.54],[-.2,1.04],[.36,.4],[.06,.4],[.34,-.04]];e.shape(n.map(([e,t])=>[e+.05,t+.03]),t.second),e.shape(n,t.third)},(e,t)=>{e.fill(t.main);for(let n=0;n<9;n++)for(let r=-8;r<9;r++)e.disc(r*.125+n%2*.0625,.03+n*.12,.062*(1.15-n*.1),t.second);e.disc(.4,.75,.3,t.second),e.disc(.38,.73,.27,t.third),e.disc(.38,.73,.18,t.main)}],[(e,t)=>{e.fade(f9(t.main,t.second,.35),t.third),[[.02,.27,.09],[.1,.2,.12],[.24,.14,.15],[.44,.1,.18],[.7,.07,.22]].forEach(([n,r,i])=>e.disc(n,r,i,t.second)),[[.08,.17,.07],[.22,.1,.1],[.42,.05,.12]].forEach(([n,r,i])=>e.disc(n,r,i,f9(t.second,t.main,.5))),e.shape([[-1,.98],[-.62,.8],[-.13,.34],[.13,.34],[.62,.8],[1,.98],[1,1.1],[-1,1.1]],t.second),e.shape([[.13,.34],[.62,.8],[1,.98],[.3,.98],[.1,.6]],f9(t.second,t.main,.4)),e.curve([[-.15,.32],[.15,.32],[.16,.5],[.34,.72],[.4,1.02],[.22,1],[.12,.68],[.03,.62],[.04,.84],[-.04,.9],[-.07,.62],[-.18,.76],[-.3,1.04],[-.42,.98],[-.24,.64],[-.15,.5]],t.third),e.curve([[-.1,.33],[.1,.33],[.1,.5],[.24,.72],[.28,.9],[.1,.62],[0,.55],[-.12,.62],[-.28,.86],[-.17,.6],[-.1,.48]],t.label),e.hatch(-.6,.62,.45,.4,.8,.05,.007,t.main)},(e,t)=>{e.fill(t.second),e.hatch(-.95,0,1.9,1,1.3,.08,.02,t.main),e.curve([[.06,-.12],[.1,.16],[.42,.3],[.5,.72],[.22,1],[-.26,1],[-.52,.7],[-.4,.28],[-.24,.5],[-.2,.18]],t.main),e.curve([[.06,.22],[.1,.46],[.3,.56],[.3,.84],[.1,.98],[-.18,.98],[-.32,.76],[-.2,.52],[-.08,.66]],t.third),e.curve([[.04,.52],[.14,.78],[.04,.95],[-.12,.94],[-.14,.76]],t.label)},(e,t)=>{e.fill(t.main);for(let n=-1;n<9;n++)e.shape([[-.95,n*.2],[0,n*.2-.32],[.95,n*.2],[.95,n*.2+.1],[0,n*.2-.22],[-.95,n*.2+.1]],n%3?t.second:t.third)}],[(e,t)=>{e.fade(t.third,t.main),e.disc(-.45,.28,.15,t.label),e.ridge(.66,.22,f9(t.main,t.third,.3),8),e.ridge(.82,.3,f9(t.main,t.second,.55),26,.7),e.shape([[.05,.62],[.13,.62],[.02,.76],[.36,1.05],[-.42,1.05],[-.1,.78]],t.third),e.ridge(1.12,.36,t.second,14,.9)},(e,t)=>{e.fill(t.main),e.hatch(-.95,0,1.9,1,2.3,.09,.02,t.second),e.shape([[-.62,.94],[-.5,.46],[-.18,.14],[.6,-.02],[.5,.48],[.14,.8]],t.second),e.shape([[-.54,.88],[-.44,.48],[-.15,.2],[.53,.05],[.43,.46],[.1,.73]],t.third),e.line([[-.75,1.02],[.5,.08]],.04,t.second),[[-.32,.7],[-.12,.55],[.08,.4],[.27,.25]].forEach(([n,r])=>e.line([[n-.02,r-.24],[n,r],[n+.24,r+.02]],.02,t.second))},(e,t)=>{for(let n=0;n<9;n++){let r=[];for(let e=-1;e<=1.01;e+=.04)r.push([e,-.05+n*.13+.085*Math.sin(e*4+n*.9)]);e.shape([...r,[1,1.1],[-1,1.1]],[t.second,t.third,t.main][n%3])}}]];function v9(e,t,n,r,i,a){let o=p9(e,t,n,r*10+i+1);_9[r%_9.length][i%3](o,a),e.globalAlpha=.5,o.specks(260,.007,a.second),o.specks(140,.006,a.label),e.globalAlpha=1}var y9=16/9,b9=[1600,900],x9=[1024,1024],S9=.5,C9=Object.assign({"/assets/projects/losers-bar.jpg":c9});async function w9(e){if(!e)return null;let{src:t,crop:n}=typeof e==`string`?{src:e}:e,r=C9[`/${String(t).replace(/^\.?\//,``)}`];if(!r)return console.warn(`projects.json: there is no file at "${t}". Showing a placeholder instead.`),null;try{let e=new Image;return await new Promise((t,n)=>{e.onload=t,e.onerror=n,e.src=r}),{image:e,crop:Array.isArray(n)&&n.length===4?n:[0,0,1,1]}}catch{return console.warn(`projects.json: "${t}" could not be opened. Use a JPG, PNG or WebP. Showing a placeholder instead.`),null}}function T9(e,t,n,r,[i,a,o,s]){let[c,l]=[r.naturalWidth,r.naturalHeight],u=Math.max(s*l,o*c*n/t);u=Math.min(u,l,c*n/t);let d=u*t/n,f=Math.min(Math.max((i+o/2)*c-d/2,0),c-d),p=Math.min(Math.max((a+s/2)*l-u/2,0),l-u),m=n/u;e.filter=m>1.5?`blur(${m*.55}px)`:`none`,e.drawImage(r,f,p,d,u,0,0,t,n),e.filter=`none`}var E9=(e,t)=>Math.abs(new Z(e).getHSL({}).l-new Z(t).getHSL({}).l);function eS([e,t],n,r,i=4){let a=document.createElement(`canvas`);a.width=e,a.height=t;let o=a.getContext(`2d`,{willReadFrequently:!0});o.imageSmoothingQuality=`high`;let s=e*t*i,c=new Uint8Array(s*n.length);n.forEach((n,a)=>{r(o,e,t,n);let l=o.getImageData(0,0,e,t).data;if(i===4)c.set(l,a*s);else for(let n=0;n<e*t;n++)c[a*s+n*2]=l[n*4],c[a*s+n*2+1]=l[n*4+1]});let l=new up(c,e,t,n.length);return l.format=i===4?gl:xl,l.type=tl,l.colorSpace=i===4?md:``,l.minFilter=el,l.magFilter=Tc,l.generateMipmaps=!0,l.unpackAlignment=i===4?4:1,l.needsUpdate=!0,l}function tS(e,t,n,r){e.globalCompositeOperation=`source-over`,e.fillStyle=`black`,e.fillRect(0,0,t,n),e.globalCompositeOperation=`lighter`,e.textAlign=`center`,e.lineJoin=`round`,e.lineWidth=n*.045;let i=r.lastIndexOf(` `),a=i<0?[[r,.42,.7]]:[[r.slice(0,i),.17,.46],[r.slice(i+1),.42,.8]];for(let[r,i,o]of a){e.font=`900 ${n}px "Inter Tight", sans-serif`;let a=Math.min(i*n,n*n*.9/e.measureText(r).width);e.font=`900 ${a}px "Inter Tight", sans-serif`;let s=n*o-(i*n-a)*.3;e.strokeStyle=`lime`,e.strokeText(r,t/2,s),e.fillStyle=`red`,e.fillText(r,t/2,s)}}var nS=.6,rS={left:-1.2,right:48.4,bottom:-1.75,top:11.75},iS=700,aS=9.5,oS=3,sS=Math.cos(30*Math.PI/180),cS=[`B`,`A`,`S`,`E`,`Q`],lS={outer:[[0,4],[2.4,3],[5.5,1],[8.6,2],[11.6,0],[15.1,4],[18.6,5],[22.1,3],[25.6,1],[29,2],[32.4,0]],island:[[0,6],[2.1,5],[4,4],[7.8,3],[11.5,5],[15.2,1]]},uS=s9.letters.filter(e=>e.word===`BASEQ`),dS=s9.letters.filter(e=>e.word===`LABS`).flatMap(e=>e.parts),fS=e=>[e.outer,...e.holes],pS=e=>e.parts.flatMap(fS),mS=e=>pS(e).map(e=>[...e].reverse()),{left:hS,right:gS,bottom:_S,top:vS}=rS,yS=[[hS,_S],[gS,_S],[gS,vS],[hS,vS]],bS=(e,t=[])=>{let n=new l0;return n.setFromPoints(e.map(([e,t])=>({x:e,y:t}))),n.holes=t.map(e=>new c0().setFromPoints(e.map(([e,t])=>({x:e,y:t})))),n},xS=(e,t)=>new xv(e,1).rotateX(-Math.PI/2).translate(0,t,0);function SS(e,t){let n=new bg;for(let[t,[r,i]]of Object.entries(e))n.setAttribute(t,new og(r,i));return n.setIndex(t),n}function CS(e){let t=e.length,n=0;return{edges:e.map((r,i)=>{let a=e[(i+1)%t],o=Math.hypot(a[0]-r[0],a[1]-r[1]),s={a:r,b:a,length:o,from:n,to:n+o,nx:-(a[1]-r[1])/o,ny:(a[0]-r[0])/o};return n+=o,s}),length:n}}var wS=(e,t)=>e.nx*t.nx+e.ny*t.ny<sS;function TS(e,t,n=!1){if(!n&&wS(e,t))return[e.nx,e.ny];let r=e.nx+t.nx,i=e.ny+t.ny,a=Math.hypot(r,i)||1;return[r/a,i/a]}function ES({edges:e,length:t}){let n=e.filter((t,n)=>wS(t,e[(n+e.length-1)%e.length])).map(e=>e.from),r=(e,n)=>(n+1<e.length?e[n+1]:e[0]+t)-e[n],i=n.filter((e,t)=>r(n,t)>=oS);i.length||(i=[n[0]??0]);let a=[];return i.forEach((e,n)=>{let o=r(i,n),s=Math.max(1,Math.round(o/aS));for(let n=0;n<s;n++)a.push([(e+o*n/s)%t,0])}),a.sort((e,t)=>e[0]-t[0]).map(([e],t)=>[e,t])}function eC(e,t,n){let r=v5(20);return e.reduce((e,i)=>{let a=(((i.from+i.to)/2-t.start)%n+n)%n;if(a>t.width)return e;let[o,s]=[r.x-(i.a[0]+i.b[0])/2,r.y-(i.a[1]+i.b[1])/2];return e+ +(Math.abs(a-t.width/2)<1.6)*i.length*Math.max(0,(i.nx*o+i.ny*s)/Math.hypot(o,s))},0)}function tC(){let[e,t,n,r,i,a,o]=[[],[],[],[],[],[],[]];for(let s of uS){let c=s.parts.flatMap(e=>[e.outer,...e.holes]).map((e,t)=>{let n=CS(e),{edges:r,length:i}=n,a=s.char===`Q`?lS[t?`island`:`outer`]:ES(n).map(([e,n])=>[e,n+t]),o=a.map(([e,t],n)=>({start:e,slot:t,width:(n+1<a.length?a[n+1][0]:a[0][0]+i)-e}));for(let e of o)e.labelled=s.char===`Q`&&e.slot<3,e.prominence=eC(r,e,i);return{edges:r,length:i,starts:a,screens:o}});if(s.char!==`Q`){let e=c.flatMap(e=>e.screens).sort((e,t)=>t.prominence-e.prominence);e[0].labelled=!0,s.char===`E`&&(e.find(t=>t.slot%2!=e[0].slot%2).labelled=!0)}for(let{edges:l,length:u,starts:d,screens:f}of c)l.forEach((c,p)=>{let m=TS(c,l[(p+l.length-1)%l.length]),h=TS(c,l[(p+1)%l.length]),g=[c.from,...d.map(([e])=>e).filter(e=>e>c.from+1e-4&&e<c.to-1e-4),c.to];for(let l=0;l<g.length-1;l++){let d=(g[l]+g[l+1])/2,p=[...f].reverse().find(e=>e.start<=d)??f.at(-1),_=p.width/2,v=Math.min(1,_/y9),y=Math.min(1,y9/_),b=e.length/3;for(let o of[g[l],g[l+1]]){let l=(o-c.from)/c.length,d=(o<p.start-1e-4?o+u:o)-p.start;for(let o of[0,2])e.push(c.a[0]+(c.b[0]-c.a[0])*l,o,-(c.a[1]+(c.b[1]-c.a[1])*l)),t.push(m[0]+(h[0]-m[0])*l,0,-(m[1]+(h[1]-m[1])*l)),n.push(.5+(.5-d/p.width)*v,.5-(o/2-.5)*y),a.push(.5+(.5-d/p.width)*(_/y9),1-o/2,+!!p.labelled),r.push(d,p.width),i.push(cS.indexOf(s.char),p.slot)}o.push(b,b+1,b+2,b+2,b+1,b+3)}})}return SS({position:[e,3],normal:[t,3],picture:[n,2],span:[r,2],info:[i,2],tag:[a,3]},o)}function nC(e){let t=e.parts.flatMap(e=>e.outer),[n,r]=[t.map(e=>e[0]),t.map(e=>e[1])],[i,a,o,s]=[Math.min(...n),Math.max(...n),Math.min(...r),Math.max(...r)];return{x:(i+a)/2,y:(o+s)/2,size:Math.max(a-i,s-o)}}function rC(e,t){let{x:n,y:r,size:i}=nC(t),a=e.attributes.position,o=[],s=[];for(let e=0;e<a.count;e++)o.push(.5+(a.getX(e)-n)/i,.5+(a.getZ(e)+r)/i),s.push(cS.indexOf(t.char),0);return e.setAttribute(`picture`,new og(o,2)),e.setAttribute(`info`,new og(s,2)),e}function iC(e){let t=Object.keys(e[0].attributes),n=Object.fromEntries(t.map(t=>[t,[[],e[0].attributes[t].itemSize]])),r=[],i=0;for(let a of e){for(let e of t)for(let t of a.attributes[e].array)n[e][0].push(t);for(let e of a.index.array)r.push(e+i);i+=a.attributes.position.count}return SS(n,r)}function aC(e,t,n){return iC(e.map(e=>{let[r,i,a]=[[],[],[]];for(let o of e.parts.flatMap(e=>[e.outer,...e.holes])){let{edges:e}=CS(o),s=e.length,c=r.length/3;e.forEach((o,l)=>{let[u,d]=TS(o,e[(l+s-1)%s],!0),f=Math.min(t/Math.max(u*o.nx+d*o.ny,.35),t*2);r.push(o.a[0],n,-o.a[1],o.a[0]-u*f,n,-(o.a[1]-d*f)),i.push(0,t);let[p,m]=[c+l*2,c+(l+1)%s*2];a.push(p,p+1,m,m,p+1,m+1)})}return rC(SS({position:[r,3],away:[i,1]},a),e)}))}function oC(e=128,t=7){let n=uS.find(e=>e.char===`Q`),{x:r,y:i,size:a}=nC(n),o=a/2+t,{edges:s}=CS(n.parts[0].outer),c=new Float32Array(e*e);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let a=r-o+(n+.5)/e*o*2,l=i-o+(t+.5)/e*o*2,u=1/0;for(let{a:e,b:t,length:n}of s){let[r,i]=[t[0]-e[0],t[1]-e[1]],o=Math.min(Math.max(((a-e[0])*r+(l-e[1])*i)/(n*n),0),1);u=Math.min(u,Math.hypot(a-e[0]-o*r,l-e[1]-o*i))}c[t*e+n]=u}return{distances:c,size:e,x:r,y:i,half:o}}function sC(){let e=1.2,t={x:-2,y:-3,w:90,h:16},[n,r]=[t.w*12,t.h*12],i=new Float32Array(n*r).fill(e),a=new Uint8Array(n*r),o=e=>Math.min(Math.max(Math.ceil((e-t.x)*12-.5),0),n),s=e=>Math.min(Math.max(Math.ceil((e-t.y)*12-.5),0),r);for(let{edges:r}of[yS,...uS.flatMap(mS),...dS.flatMap(fS)].map(CS))for(let{a:c,b:l,length:u}of r){let[r,d]=[l[0]-c[0],l[1]-c[1]];for(let a=s(Math.min(c[1],l[1])-e);a<s(Math.max(c[1],l[1])+e);a++){let s=t.y+(a+.5)/12-c[1];for(let f=o(Math.min(c[0],l[0])-e);f<o(Math.max(c[0],l[0])+e);f++){let e=t.x+(f+.5)/12-c[0],o=Math.min(Math.max((e*r+s*d)/(u*u),0),1),l=Math.hypot(e-o*r,s-o*d);l<i[a*n+f]&&(i[a*n+f]=l)}}for(let e=s(Math.min(c[1],l[1]));e<s(Math.max(c[1],l[1]));e++){let i=o(c[0]+(t.y+(e+.5)/12-c[1])/d*r);a[e*n+i]^=+(i<n)}}for(let e=0;e<r;e++)for(let t=0,r=0;t<n;t++)(r^=a[e*n+t])||(i[e*n+t]*=-1);return{distances:i,w:n,h:r,area:t,q:nC(uS.find(e=>e.char===`Q`))}}function cC(e){let[t,n,r]=[[],[],[]];for(let i of e){let{edges:e}=CS(i);e.forEach((i,a)=>{let o=TS(i,e[(a+e.length-1)%e.length]),s=TS(i,e[(a+1)%e.length]),c=t.length/3;for(let[e,r]of[[i.a,o],[i.b,s]])for(let i of[2-nS,2])t.push(e[0],i,-e[1]),n.push(-r[0],0,r[1]);r.push(c,c+2,c+1,c+2,c+3,c+1)})}return SS({position:[t,3],normal:[n,3]},r)}function lC(){let e=iS,t=uS.flatMap(e=>e.parts);return{plateTop:xS([bS(yS,t.map(e=>e.outer)),...t.flatMap(e=>e.holes.map(e=>bS(e)))],2),plateSides:cC([yS]),ground:xS([bS([[-700,-700],[e,-700],[e,e],[-700,e]],[yS])],2-nS),walls:tC(),floors:iC(uS.map(e=>rC(xS(e.parts.map(e=>bS(e.outer,e.holes)),0),e))),edges:aC(uS,.7,2.004),labsTop:xS(dS.map(e=>bS(e.outer,e.holes)),2),labsSides:cC(dS.flatMap(fS))}}var uC=[24.9,28.3],dC=24.8,fC=.2,pC=e=>Math.min(Math.max(e,0),1),mC=(e,t,n)=>{let r=pC((n-e)/(t-e));return r*r*(3-2*r)};function hC(){let{distances:e,w:t,h:n,area:r,q:i}=sC(),a=new E_(Uint16Array.from(e,e4.toHalfFloat),t,n,yl,cl);a.magFilter=a.minFilter=Tc,a.wrapS=a.wrapT=bc,a.needsUpdate=!0;let o={uInside:{value:a},uInsideArea:{value:new sp(r.x,r.y,r.w,r.h)},uHot:{value:new Z(s7.logo.hotLight)},uCrimson:{value:new Z(s7.logo.crimson)},uQAt:{value:new J(i.x,i.y)},uSweep:{value:0},uTilt:{value:new J(1,0)},uRedLight:{value:0},uLit:{value:1}},s=v5(dC).tilt;return{uniforms:o,at(e,t){let n=pC((e-uC[0])/(uC[1]-uC[0]));o.uSweep.value=-.62+1.24*n,o.uRedLight.value=t,o.uLit.value=fC+.8*mC(...d5.letterImages.metalLights,e);let r=e<dC?(s-v5(e).tilt)*Math.PI/180:0;o.uTilt.value.set(Math.cos(r),Math.sin(r))}}}var{letterImages:gC}=d5,_C={Q:[1,2,3],E:[4,5],S:[6],A:[7],B:[8]},vC=12,yC=64,bC=8,xC=1,SC=e=>Math.min(Math.max(e,0),1),CC=(e,t,n)=>{let r=SC((n-e)/(t-e));return r*r*(3-2*r)};function wC(e,t){let n=_C[e].map(e=>t[e-1]),r=Math.max(...n.map(e=>e.length)),i=[];for(let e=0;e<r;e++)for(let t of n)i.push(t[e%t.length]);return i.slice(0,vC)}var TC=`
  precision highp float;
  precision highp int;
  precision highp sampler2DArray;
  const float SLAB = ${2 .toFixed(1)}, RAISED = ${nS.toFixed(1)};
  uniform vec3 uSilver, uRed;
  uniform float uSettled[5]; 
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  
  float brushed(vec2 p, float fine) {
    float w = fwidth(p.y * fine);
    return mix(noise(vec2(p.x * .35, p.y * fine)), .5, smoothstep(.12, .6, w));
  }
  float grainAt(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
  
  vec3 dither(vec3 c) { return c + (grainAt(gl_FragCoord.xy) - .5) / 300.; }
`,EC=`
  uniform sampler2DArray uPictures;
  uniform float uPlaylist[60];
  uniform float uCount[5];
  float layerAt(int letter, float place) {
    return uPlaylist[letter * ${vC} + int(mod(place, uCount[letter]) + .5)];
  }
  vec3 screen(vec2 uv, int letter, float slot, float shown, float bias) {
    float whole = floor(shown + .001);
    vec3 now = texture(uPictures, vec3(uv, layerAt(letter, slot + whole)), bias).rgb;
    vec3 next = texture(uPictures, vec3(uv, layerAt(letter, slot + whole + 1.)), bias).rgb;
    return mix(now, next, clamp(shown - whole, 0., 1.));
  }
`,ew=`
  in vec2 picture, info, span;
  in vec3 tag;
  in float away;
  out vec2 vPicture, vSpan;
  out vec3 vWorld, vNormal, vTag;
  out float vAway;
  flat out int vLetter;
  flat out float vSlot;
  void main() {
    vPicture = picture; vSpan = span; vNormal = normal; vAway = away; vTag = tag;
    vLetter = int(info.x + .5); vSlot = info.y;
    vWorld = position;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
  }
`,tw=`
  in vec2 vPicture, vSpan;
  in vec3 vWorld, vNormal, vTag;
  in float vAway;
  flat in int vLetter;
  flat in float vSlot;
  layout(location = 0) out vec4 result;
  #define gl_FragColor result
`,nw=`
  uniform float uShown[5];
  uniform vec3 uFrame, uEdge;
  uniform float uTime;
  uniform mediump sampler2DArray uLabels;
  uniform float uLabelOf[${yC}];
  uniform vec3 uLabelFill[${bC}], uLabelLine[${bC}];
  vec3 labelled(vec3 c, vec2 at, float layer, float strength) {
    int project = int(uLabelOf[int(layer + .5)]);
    if (project < 0) return c;
    vec2 mask = texture(uLabels, vec3(at, float(project)), -.4).rg * strength;
    return mix(mix(c, uLabelLine[project], mask.g), uLabelFill[project], mask.r);
  }
  void main() {
    float height = vWorld.y / ${2 .toFixed(1)};
    
    float zoom = .97 + .03 * sin(uTime * .35 + vSlot * 1.7);
    vec3 c = screen(.5 + (vPicture - .5) * zoom, vLetter, vSlot, uShown[vLetter], -.4);
    float shown = uShown[vLetter], whole = floor(shown + .001), part = clamp(shown - whole, 0., 1.);
    vec2 at = .5 + (vTag.xy - .5) * zoom;
    c = labelled(c, at, layerAt(vLetter, vSlot + whole), vTag.z * (1. - part));
    c = labelled(c, at, layerAt(vLetter, vSlot + whole + 1.), vTag.z * part);
    
    float gap = min(vSpan.x, vSpan.y - vSpan.x);
    c = mix(uFrame, c, smoothstep(.012, .03 + fwidth(vSpan.x), gap));
    float settled = uSettled[vLetter];
    vec3 n = normalize(vNormal);
    float lit = .5 + .5 * dot(n, normalize(vec3(.55, 0., .85)));
    vec3 metal = uSilver * (.012 + .10 * lit * lit) * (.12 + .88 * height * height); 
    if (vLetter == 4) metal = uRed * (.16 + 1.3 * (1. - height) * (1. - height) + .22 * lit) * (1. - .7 * smoothstep(.7, 1., height)); 
    c = mix(c, metal, settled);
    
    c += uEdge * smoothstep(.965, 1., height) * .35 * (1. - settled); 
    result = vec4(dither(c), .1 + .9 * height); 
    #include <colorspace_fragment>
  }
`,rw=`
  uniform float uShown[5];
  uniform vec3 uFloor;
  uniform sampler2D uReflection;
  uniform vec2 uScreen;
  uniform float uMirror;
  uniform int uSkip; 
  void main() {
    vec3 toEye = cameraPosition - vWorld;
    float distance = length(toEye);
    float down = toEye.y / distance; 

    
    
    vec3 mirror = vec3(0.);
    if (uMirror > 0.) {
      
      vec2 at = vec2(gl_FragCoord.x, uScreen.y - gl_FragCoord.y + 4.) / uScreen;
      float height = max(textureLod(uReflection, at, 3.).a - .1, 0.) / .9;
      vec2 ground = vWorld.xz - cameraPosition.xz;
      float angle = atan(ground.x, -ground.y);
      float grain = noise(vec2(angle * 70., length(ground) * .5)) * .6 + noise(vec2(angle * 190., length(ground) * .9)) * .4;
      float reach = (.001 + .16 * height) * (.6 + .8 * grain);
      float shift = grainAt(gl_FragCoord.xy) - .5; 
      float total = 0.;
      for (int i = -7; i <= 7; i++) {
        if (uSkip > 1 && i % uSkip != 0) continue;
        float k = (float(i) + shift) / 7.;
        float weight = exp(-2.2 * k * k);
        vec4 found = textureLod(uReflection, at + vec2(0., k * reach), 3.6 * height);
        mirror += found.rgb * weight;
        
        total += weight * mix(clamp(found.a * 10., .001, 1.), 1., smoothstep(.3, .7, height));
      }
      mirror *= (.62 + .76 * grain) / total;
    }
    float shine = mix(.16, .85, pow(1. - down, 1.6)) * uMirror;

    
    float glow = smoothstep(.34, .68, down);
    vec3 c = screen(vPicture, vLetter, 0., uShown[vLetter], -.4) * glow;
    c = uFloor + c + mirror * shine * (1. - .55 * glow);

    float settled = uSettled[vLetter];
    if (vLetter == 4) {
      float lines = brushed(vWorld.xz, 26.);
      float middle = length((vPicture - .5) * vec2(1., 1.05));
      c = mix(c, uRed * (.5 + .95 * smoothstep(.2, .56, middle) + .2 * (lines - .5)), settled);
    } else c = mix(c, uFloor + c * .018, settled); 
    result = vec4(dither(c), 1.);
    #include <colorspace_fragment>
  }
`,iw=`
  uniform vec3 uSlab, uSpace, uBackground;
  uniform float uEnd;
  void main() {
    float away = length(cameraPosition - vWorld);
    float lines = brushed(vWorld.xz, 9.) * .6 + brushed(vWorld.xz + 40., 31.) * .4;
    vec3 c = uSlab * (.55 + .9 * lines);
    c = mix(c, uSpace, smoothstep(4. + cameraPosition.y * .6, 26. + cameraPosition.y * 1.6, away));
    
    vec2 from = (vWorld.xz - vec2(43., -5.)) / vec2(62., 30.);
    c = mix(c, uBackground * (.55 + .75 * lines) * exp(-1.4 * dot(from, from)), uEnd);
    result = vec4(dither(c), 1.);
    #include <colorspace_fragment>
  }
`,aw=`
  uniform float uShown[5];
  uniform vec3 uEdge;
  void main() {
    float settled = uSettled[vLetter];
    vec3 own = screen(vPicture, vLetter, 0., uShown[vLetter], 6.);
    float spill = exp(-vAway * 6.5) - .0105;
    float thin = max(.03, fwidth(vAway) * 1.2);
    float line = 1. - smoothstep(thin * .4, thin, vAway);
    
    vec3 c = own * spill * .2 * (1. - settled) + uEdge * line * .12 * (1. - settled);
    result = vec4(c, 1.);
    #include <colorspace_fragment>
  }
`,ow=`
  
  uniform sampler2D uInside;
  uniform vec4 uInsideArea;
  uniform vec3 uHot, uCrimson;
  uniform vec2 uQAt;
  uniform float uSweep, uRedLight, uLit;
  uniform vec2 uTilt; 

  
  
  float lamp(float x, float at, float wide, float step_) {
    float w = sqrt(wide * wide + step_ * step_), d = (x - at) / w;
    return exp(-d * d) * wide / w;
  }
  float insideAt(vec2 p) { return texture(uInside, (p - uInsideArea.xy) / uInsideArea.zw).r; }

  
  
  
  vec3 studio(vec3 r, float red) {
    r = vec3(r.x, r.y * uTilt.x - r.z * uTilt.y, r.z * uTilt.x + r.y * uTilt.y);
    float tall = (-r.z - .225) / .045; 
    float across = r.x + tall * .03;
    float s = 1.6 * length(vec2(dFdx(across), dFdy(across)));
    float ceiling = smoothstep(.55, .85, r.y);
    float lamps = .85 * lamp(across, -.37, .06, s) + .95 * lamp(across, -.275, .026, s) + .95 * lamp(across, -.195, .030, s) + 1.15 * lamp(across, -.092, .034, s)
      + 1.35 * lamp(across, .115, .05, s) + 1.3 * lamp(across, .235, .042, s) + 1.4 * lamp(across, .365, .05, s);
    float light = .13 + lamps * (.55 + .45 * lamp(tall, .15, .8, 0.)) + .26 * smoothstep(-.3, 1.1, clamp(tall, -1.5, 1.5));
    light += .85 * lamp(across + tall * .02, uSweep, .026, s); 
    
    vec3 c = uSilver * light * mix(vec3(1.), uCrimson * 1.5 + .28, clamp(.06 + 2.1 * red, 0., .85) * (1. - smoothstep(.45, 1.05, light)));
    c += uCrimson * (.05 + .55 * red) * (1. - smoothstep(.2, .9, light));
    c = mix(c, uHot * light, smoothstep(.75, 1.25, light));
    
    float left = dot(normalize(r.xz + 1e-5), normalize(vec2(-.62, -.78)));
    float right = dot(normalize(r.xz + 1e-5), normalize(vec2(.96, -.28)));
    vec3 sides = uHot * 2.1 * smoothstep(.35, .95, left) + uSilver * .5 * smoothstep(.55, 1., right) + uCrimson * (.06 + .9 * red);
    return mix(sides, c, ceiling);
  }

  
  vec3 exposure(vec3 c) { return mix(c, .7 + .3 * (1. - exp(-(c - .7) / .3)), step(.7, c)); }

  
  vec3 metalTop(vec3 world) {
    vec2 p = vec2(world.x, -world.z);
    float near = 1. - smoothstep(8., 60., length(cameraPosition - world));
    float rim = mix(.3, .1, near); 
    float e = .08;
    vec2 slope = vec2(insideAt(p + vec2(e, 0.)) - insideAt(p - vec2(e, 0.)), insideAt(p + vec2(0., e)) - insideAt(p - vec2(0., e)));
    vec2 out_ = -slope / max(length(slope), .0001);
    float over = 1. - clamp(insideAt(p) / rim, 0., 1.);
    
    over *= over * .92 * smoothstep(1., 2.6, rim / max(length(fwidth(p)) * .7, 1e-4));
    vec3 n = vec3(out_.x * over, sqrt(1. - over * over), -out_.y * over);

    float flat_ = 1. - smoothstep(0., .22, over); 
    
    
    float lines = brushed(vec2(p.y, p.x + 40.) * vec2(.3, 1.), 3.2) * .5 + brushed(vec2(p.y + 9., p.x + 11.) * vec2(.5, 1.), 7.5) * .5 - .5;
    vec2 wave = vec2(noise(p * vec2(.33, .16) + 3.), noise(p * .21 + 19.)) - .5;
    n = normalize(n + vec3(lines * .055 + wave.x * .05, 0., wave.y * .02) * flat_);
    vec3 toEye = normalize(cameraPosition - world);
    vec3 r = reflect(-toEye, n);

    
    vec2 toQ = uQAt - p;
    float away = max(length(toQ) - 5., 0.);
    float faces = clamp(dot(n.xz, normalize(vec2(toQ.x, -toQ.y))) * 1.4, 0., 1.);
    float red = uRedLight * (.2 + faces) / (1. + .09 * away + .009 * away * away);
    vec3 c = studio(r, red) * (1. + .55 * lines * flat_);
    
    
    float bright = max(c.r, max(c.g, c.b));
    float less = smoothstep(.25, 1., bright);
    c = mix(c, vec3(dot(c, vec3(.2126, .7152, .0722))), .65 * less) * (1. - .42 * less);
    
    float fine = near * (1. - smoothstep(.015, .06, fwidth(p.x)));
    c *= 1. + fine * flat_ * (1.5 * brushed(vec2(p.y, p.x + 40.) * vec2(.25, 1.), 22.) + 1.1 * brushed(vec2(p.y + 5., p.x + 3.) * vec2(.4, 1.), 55.) - 1.3);
    
    
    float dim = uLit * mix(.35 + 1.5 * dot(c, vec3(.2126, .7152, .0722)), 1., uLit);
    return exposure(c) * mix(dim, mix(.45, 1., uLit), smoothstep(.1, .6, over));
  }

  
  vec3 metalSide(vec3 world, vec3 n, float height) {
    vec2 toQ = uQAt - vec2(world.x, -world.z);
    float away = max(length(toQ) - 5., 0.);
    float faces = clamp(dot(n.xz, normalize(vec2(toQ.x, -toQ.y))) + .15, 0., 1.);
    float lit = .5 + .5 * dot(n, normalize(vec3(-.55, 0., .85)));
    vec3 c = uSilver * uLit * (.03 + .13 * lit * lit) * (.25 + .75 * height);
    return c + uCrimson * uRedLight * .8 * faces * (.35 + .65 * height) / (1. + .10 * away + .012 * away * away);
  }

  uniform float uTop;
  void main() {
    vec3 c = uTop > .5 ? metalTop(vWorld) : metalSide(vWorld, normalize(vNormal), clamp(1. - (SLAB - vWorld.y) / RAISED, 0., 1.));
    result = vec4(dither(c), 1.);
    #include <colorspace_fragment>
  }
`,sw=`
  uniform float uHalo;
  uniform sampler2D uDistance;
  uniform vec3 uArea;
  void main() {
    vec2 at = .5 + vec2(vWorld.x - uArea.x, -vWorld.z - uArea.y) / (uArea.z * 2.);
    float away = texture(uDistance, at).r;
    float rim = min(min(at.x, 1. - at.x), min(at.y, 1. - at.y));
    result = vec4(uRed * uHalo * (.55 * exp(-away * 1.5) + .2 * exp(-away * .55)) * smoothstep(0., .4, rim), 1.);
    #include <colorspace_fragment>
  }
`,cw=`
  precision highp float;
  precision highp int;
  precision highp sampler2DArray;
  uniform sampler2D uNoise; 
  uniform float uTime, uAspect;
  uniform vec3 uInk, uPaper, uHot;
  float lum(vec3 c) { return dot(c, vec3(.2126, .7152, .0722)); }
  float tone(vec3 c) { return pow(max(lum(c), 0.), .4545); }
  mat2 turn(float a) { float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }
`,lw=`
  uniform sampler2DArray uPictures;
  float toneAt(vec2 uv, float layer, float lod) { return tone(textureLod(uPictures, vec3(uv, layer), lod).rgb); }
  float dotScreen(vec2 p, float size, float angle, float amount) {
    vec2 q = turn(angle) * p * size;
    float w = clamp(length(fwidth(q)), .001, 2.);
    float d = length(fract(q) - .5);
    return mix(smoothstep(-w, w, amount * .75 - d), amount, smoothstep(.35, .9, w));
  }
  float lines(vec2 p, float size, float angle, float width) {
    vec2 q = turn(angle) * p * size;
    float wobble = texture(uNoise, p * 1.7).r * .9;
    float w = clamp(fwidth(q.y), .001, 2.);
    float d = abs(fract(q.y + wobble) - .5) * 2.;
    return mix(smoothstep(width + w, width - w, d), width, smoothstep(.4, .9, w));
  }
  vec3 comic(vec2 uv, float layer, vec2 at, float size, float plates, out float ink) {
    vec2 foot = fwidth(uv);
    vec2 full = vec2(textureSize(uPictures, 0).xy); 
    float lod = log2(max(max(foot.x * full.x, foot.y * full.y), .01));
    float soft = max(lod + .6, 1.7 - log2(1600. / full.x));
    float rough = texture(uNoise, at * 1.3).r;
    vec2 e = vec2(.5625, 1.) * max(foot.y * 1.6, .0022) * (.75 + rough);
    float l = toneAt(uv - vec2(e.x, 0.), layer, soft), r = toneAt(uv + vec2(e.x, 0.), layer, soft);
    float u = toneAt(uv - vec2(0., e.y), layer, soft), d = toneAt(uv + vec2(0., e.y), layer, soft);
    float edge = smoothstep(.1, .24, length(vec2(r - l, d - u)));
    
    vec2 slip = vec2(.5625, .35) * plates;
    vec3 c = vec3(textureLod(uPictures, vec3(uv + slip, layer), lod).r, textureLod(uPictures, vec3(uv, layer), lod).g, textureLod(uPictures, vec3(uv - slip, layer), lod).b);
    float light = (l + r + u + d) * .25;
    
    float dots = dotScreen(at, size, .5, 1. - smoothstep(.25, .95, light));
    c *= mix(1.18, .6, dots * smoothstep(.12, .4, light));
    float shade = smoothstep(.42, .3, light);
    float hatch = max(lines(at, size * .62, .75, .34) * shade, lines(at, size * .62, -.7, .3) * smoothstep(.3, .2, light));
    ink = max(max(edge, hatch * .9), smoothstep(.2, .11, light));
    return c;
  }
`,uw=`
  layout(location = 0) out vec4 result;
  #define gl_FragColor result
`,dw=`
  uniform float uAspect;
  out vec2 vFrame;
  void main() { vFrame = vec2(position.x, position.y / uAspect); gl_Position = vec4(position.xy, 0., 1.); }
`,fw=`
  uniform vec4 uPlace;
  uniform float uTurn, uAspect;
  out vec2 vLocal, vFrame;
  void main() {
    vLocal = position.xy;
    vec2 p = position.xy * uPlace.zw;
    float s = sin(uTurn), c = cos(uTurn);
    vFrame = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + uPlace.xy;
    gl_Position = vec4(vFrame.x, vFrame.y * uAspect, 0., 1.);
  }
`,pw=`
  precision highp float;
  layout(location = 0) out vec4 result;
  in vec2 vLocal;
  float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float smoothNoise(vec2 p, vec2 period, float seed) {
    p *= period;
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6. - 15.) + 10.);
    #define AT(o) hash(mod(i + o, period) + seed)
    return mix(mix(AT(vec2(0, 0)), AT(vec2(1, 0)), f.x), mix(AT(vec2(0, 1)), AT(vec2(1, 1)), f.x), f.y);
  }
  float cloud(vec2 p, vec2 period, float seed, int steps) {
    float sum = 0., size = .5, all = 0.;
    for (int i = 0; i < steps; i++) { sum += size * smoothNoise(p, period, seed + float(i) * 17.); all += size; period *= 2.; size *= .55; }
    return sum / all;
  }
  float drops(vec2 p, float count, float seed) {
    vec2 i = floor(p * count), f = fract(p * count);
    float most = 0.;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 cell = mod(i + vec2(x, y), count) + seed;
      float chance = hash(cell + 3.1), radius = .34 * chance * chance * step(.45, chance);
      vec2 at = vec2(x, y) + .2 + .6 * vec2(hash(cell), hash(cell + 9.7));
      most = max(most, clamp(.5 + (radius - length(f - at)) * 3.2, 0., 1.) * step(.001, radius));
    }
    return most;
  }
  void main() {
    vec2 p = vLocal * .5 + .5;
    float smoke = clamp(.5 + (cloud(p, vec2(4.), 1., 7) - .5) * 2.1, 0., 1.);
    float brush = cloud(p + .02 * smoke, vec2(2., 48.), 40., 4) * .62 + cloud(p, vec2(5., 11.), 70., 4) * .38;
    vec2 bent = p + .045 * vec2(cloud(p, vec2(9.), 90., 5), cloud(p, vec2(9.), 120., 5));
    float splash = max(drops(bent, 9., 23.), max(drops(bent, 27., 37.), drops(bent, 61., 51.)));
    result = vec4(smoke, clamp(.46 + (brush - .5) * 2., 0., 1.), splash, hash(gl_FragCoord.xy + .5));
  }
`,mw=`
  uniform vec4 uPose;  
  uniform float uTurn;
  uniform vec2 uSheet; 
  vec2 onSheet(vec2 frame, vec4 pose, float angle) {
    vec2 p = (frame - vec2(0., pose.w)) / pose.z;
    float s = sin(angle), c = cos(angle);
    return vec2(c * p.x + s * p.y, -s * p.x + c * p.y) + pose.xy;
  }
`,hw=`
  uniform float uAspect, uBlur;
  ${mw}
  out vec2 vFrame;
  void main() {
    vec2 q = position.xy * (uSheet + .02 + uBlur / uPose.z) - uPose.xy;
    float s = sin(uTurn), c = cos(uTurn);
    vFrame = vec2(c * q.x - s * q.y, s * q.x + c * q.y) * uPose.z + vec2(0., uPose.w);
    gl_Position = vec4(vFrame.x, vFrame.y * uAspect, 0., 1.);
  }
`,gw=`
  ${cw}${mw}${uw}
  in vec2 vFrame;
  uniform sampler2DArray uPictures;
  uniform vec4 uCells[16];  
  uniform vec4 uPrints[16]; 
  uniform vec4 uTouch[16];  
  uniform int uCount;
  uniform float uSlope;           
  uniform vec4 uAbove[2];         
  uniform vec2 uAboveTurn;        
  uniform float uSeed, uGain, uBlur, uFront, uDeep, uPixel, uFade, uOpacity, uRim;
  uniform vec3 uGutter, uOrange, uWarmRed, uDarkRed, uCrimson;
  uniform vec2 uLight;

  const float DOTS = 84.; 

  float outside(vec2 q) { vec2 d = abs(q) - uSheet; return max(d.x, d.y); }
  float toneAt(vec2 uv, float layer, float lod) { return tone(textureLod(uPictures, vec3(uv, layer), lod).rgb); }

  
  float find(vec2 q, out int cell) {
    q.y += uSlope * q.x;
    float most = -9.;
    cell = 0;
    for (int i = 0; i < uCount; i++) {
      vec4 r = uCells[i];
      float y = q.y - (r.y + r.w) * .5;
      float d = min(min(q.x - r.x - uTouch[i].x * y, r.z + uTouch[i].y * y - q.x), min(q.y - r.y, r.w - q.y));
      if (d > most) { most = d; cell = i; }
    }
    return most;
  }
  vec2 pictureAt(vec2 q, int cell) {
    q.y += uSlope * q.x;
    vec4 r = uCells[cell], print = uPrints[cell];
    return print.zw + (q - (r.xy + r.zw) * .5) * vec2(.5, -.88889) / print.y;
  }

  
  float levelled(float t, int cell) { return clamp((t - uTouch[cell].z) / (uTouch[cell].w - uTouch[cell].z), 0., 1.) * .86 + .07; }

  
  vec3 printedIn(vec3 c, int cell) {
    float was = tone(c), t = levelled(was, cell);
    c *= pow(t / max(was, .02), 2.2);
    vec3 dark = mix(uDarkRed * .8, uDarkRed * .55, uDeep);
    vec3 middle = mix(mix(uWarmRed, uOrange, smoothstep(.22, .55, t)), uCrimson, uDeep);
    vec3 pale = mix(uPaper * 1.12, mix(uCrimson * 1.8, uPaper, .05), uDeep);
    vec3 sepia = mix(mix(dark, middle, smoothstep(.06, .42, t)), pale, smoothstep(.42, .88, t));
    vec3 own = c * mix(uPaper, uCrimson * 1.6, uDeep) * 1.1;
    return mix(own, sepia, mix(.84, .95, uDeep));
  }
  vec3 paperWhite() { return mix(uGutter * uPaper * vec3(1.12, 1.2, 1.36), mix(uCrimson * 1.5, uPaper, .05), uDeep); }

  vec3 smeared(vec2 q) {
    int cell;
    float inner = find(q, cell);
    vec3 c = printedIn(textureLod(uPictures, vec3(pictureAt(q, cell), uPrints[cell].x), 3.).rgb, cell);
    c = mix(c * .8, paperWhite(), step(inner, 0.));
    return mix(c, uInk, .55 * step(abs(inner - .003), .003));
  }

  float lineScreen(vec2 q, float angle, float width) {
    vec2 r = turn(angle) * q * DOTS * .5;
    r.y += texture(uNoise, q * 2.3 + uSeed).r * 1.5;
    float w = uPixel * DOTS * .6;
    return smoothstep(width + w, width - w, abs(fract(r.y) - .5) * 2.) * smoothstep(1.1, .5, w);
  }

  vec3 sharp(vec2 q) {
    int cell;
    float inner = find(q, cell), layer = uPrints[cell].x, size = uPrints[cell].y;
    
    vec2 hand = vec2(texture(uNoise, q * 1.9 + uSeed).r, texture(uNoise, q * 1.9 + uSeed + .37).r) - .5;
    vec2 uv = pictureAt(q + hand * .006, cell);
    vec2 full = vec2(textureSize(uPictures, 0).xy);
    float foot = uPixel * .5 / size; 
    float lod = log2(max(foot * full.x, .01));
    float soft = max(lod + .5, 1.7 - log2(1600. / full.x));
    float pressure = .55 + texture(uNoise, q * 3.1 + uSeed).r * .9;
    vec2 e = vec2(1., 1.7778) * max(foot * 1.4, .0019) * pressure;
    float l = toneAt(uv - vec2(e.x, 0.), layer, soft), r = toneAt(uv + vec2(e.x, 0.), layer, soft);
    float u = toneAt(uv - vec2(0., e.y), layer, soft), d = toneAt(uv + vec2(0., e.y), layer, soft);
    float light = levelled((l + r + u + d) * .25, cell);
    float slope = length(vec2(r - l, d - u)) * .8 / (uTouch[cell].w - uTouch[cell].z), crisp = clamp(fwidth(slope), .004, .12);
    float ink = smoothstep(.12 - crisp, .12 + crisp, slope);
    
    vec2 slip = vec2(.0011, .0008) / size * .5;
    vec3 c = vec3(textureLod(uPictures, vec3(uv + slip, layer), lod).r, textureLod(uPictures, vec3(uv, layer), lod).g, textureLod(uPictures, vec3(uv - slip, layer), lod).b);
    c = printedIn(c, cell);

    
    vec2 grid = turn(.5) * q * DOTS;
    float w = uPixel * DOTS, radius = .62 * sqrt(1. - smoothstep(.12, .92, light));
    float dots = mix(smoothstep(radius + w * .7, radius - w * .7, length(fract(grid) - .5)), 3.1416 * radius * radius, smoothstep(.45, 1., w));
    vec3 tint = mix(mix(uWarmRed, uDarkRed, smoothstep(.6, .25, light)), uDarkRed * .8, uDeep);
    c = mix(c, c * mix(vec3(1.), tint * 1.5, .8), clamp(dots, 0., 1.) * smoothstep(.02, .16, light));
    
    float shade = max(lineScreen(q, .8, .42) * smoothstep(.36, .24, light), lineScreen(q, -.65, .36) * smoothstep(.25, .16, light));
    float black = smoothstep(.17, .1, light + (pressure - 1.) * .05);
    ink = max(ink, max(shade * .92, black));
    
    float fineness = levelled(toneAt(uv, layer, max(soft - .7, 0.)), cell) - levelled(toneAt(uv, layer, soft + 2.6), cell);
    float bare = smoothstep(.07, .17, fineness);
    c = mix(c, printedIn(vec3(1.), cell), bare * .9);
    ink = max(ink * (1. - bare), smoothstep(.12, .24, -fineness));

    
    float worn = texture(uNoise, turn(.6) * q * 1.7 + uSeed).g;
    ink *= 1. - .3 * smoothstep(.62, .75, worn);
    c = mix(c, uInk, ink * .96);

    
    float rough = (texture(uNoise, q * 5. + uSeed).r - .5) * .004;
    float border = inner + rough, line = max(uPixel, .0004);
    c = mix(c, uInk, smoothstep(.0045 + line, .0045 - line, border));
    c = mix(c, paperWhite(), smoothstep(line, -line, border));
    return c;
  }

  void main() {
    vec2 p = vFrame, q = onSheet(p, uPose, uTurn);
    
    float shadow = 1.;
    for (int i = 0; i < 2; i++) if (uAboveTurn[i] < 8.) {
      vec2 v = onSheet(p, uAbove[i], uAboveTurn[i]);
      float far = outside(v);
      if (far < -.012) discard;
      shadow *= 1. - .62 * exp(-max(far, 0.) * 26.) - .2 * exp(-max(far, 0.) * 7.);
    }

    float away = outside(q) + (texture(uNoise, q * 2.6 + uSeed).r - .5) * .012, line = max(uPixel, .0004);
    float there = smoothstep(line, -line, away);
    vec3 c;
    if (uBlur > .004) {
      
      float jitter = fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) - .5;
      float sum = 0.;
      c = vec3(0.);
      for (int i = 0; i < 12; i++) {
        vec2 v = onSheet(p + vec2(0., ((float(i) + .5 + jitter) / 12. - .5) * uBlur), uPose, uTurn);
        float on = step(outside(v), 0.);
        c += smeared(v) * on;
        sum += on;
      }
      c /= max(sum, 1.);
      there = sum / 12.;
    } else {
      if (there <= 0.) discard;
      c = sharp(q);
    }
    
    there *= smoothstep(uFront - .2, uFront + .2, p.y);

    
    float age = texture(uNoise, q * .9 + uSeed).r, fibre = texture(uNoise, turn(.4) * q * vec2(1.1, 2.6) + uSeed).g;
    float pulp = texture(uNoise, p * 1.3 + uSeed).a - .5;
    vec3 stain = mix(vec3(1.), mix(uOrange * 1.1, vec3(.8), uDeep), .42 * smoothstep(.45, .9, age)) * (.92 + .16 * fibre + .1 * pulp);
    stain *= 1. - .45 * smoothstep(-.09, 0., away);

    
    if (uFade > 0.) {
      float brush = texture(uNoise, turn(.5) * p * vec2(.22, .7) + .3).g * .7 + texture(uNoise, p * .6).r * .3;
      vec3 plain = uCrimson * mix(.5, 1.25, smoothstep(.2, .8, texture(uNoise, q * .5 + .2).r));
      float gone = smoothstep(0., .34, uFade * 1.34 - brush);
      c = mix(c, plain, gone);
      shadow = mix(shadow, 1., gone);
    }
    c *= stain * uGain * shadow;

    
    vec2 off = p - uLight;
    float far2 = dot(off, off), wander = .75 + .5 * texture(uNoise, p * .35 + uTime * .05).r;
    float core = exp(-far2 * 19.), glow = exp(-far2 * 6.5) * wander, wide = exp(-far2 * 1.6);
    float hot = mix(1., .3, uDeep) * (1. - uFade);
    c = c * (.78 + (3. * core + 2.1 * glow + .4 * wide) * hot);
    c += (mix(uHot, uCrimson * 2., uDeep * .8) * core * core * .75 + mix(uOrange, uCrimson, uDeep) * (core * .5 + glow * .16)) * hot;
    
    float rim = max(abs(p.x), abs(p.y * uAspect) * .98) + (texture(uNoise, p * .5 + .4).r - .5) * .36 + (texture(uNoise, turn(.7) * p * vec2(.4, .6)).g - .5) * .07;
    c *= 1. - uRim * smoothstep(.7, 1.16, rim);
    c *= .94 + .12 * texture(uNoise, gl_FragCoord.xy / 1024. + fract(uTime * 7.13)).a;
    result = vec4(c, 1.);
    #include <colorspace_fragment>
    result *= there * uOpacity;
  }
`,_w=`
  uniform vec3 uColour, uPale;
  uniform float uSeed, uLayer, uOpacity;
`,vw=`
  ${cw}${lw}${_w}${uw}
  in vec2 vFrame;
  uniform float uScale;
  uniform vec2 uShift;
  void main() {
    vec2 p = vFrame * uScale + uShift;
    vec2 drift = vec2(uTime * .012, -uTime * .006);
    float smoke = texture(uNoise, p * .22 + uSeed * .37 + drift).r;
    float wisps = texture(uNoise, p * .55 - uSeed * .21 - drift * 1.6).r;
    float cloud = smoothstep(.3, .85, smoke * .75 + wisps * .4);
    
    vec2 uv = vec2(.5) + vec2(p.x, -p.y * 1.7778) * .42 + (wisps - .5) * .03;
    float t = tone(textureLod(uPictures, vec3(uv, uLayer), 4.6).rgb * .6 + textureLod(uPictures, vec3(uv, uLayer), 3.).rgb * .4);
    vec3 c = mix(uColour * .1, uColour * 1.15, smoothstep(.12, .8, t)) * (.12 + 1.05 * cloud);
    c += uColour * cloud * wisps * .45 + uPale * pow(cloud * wisps, 3.) * .5;
    
    float strokes = texture(uNoise, turn(.6 + uSeed) * p * vec2(.12, .3) + uSeed).g;
    c *= 1. - .7 * smoothstep(.6, .68, strokes);
    float flecks = texture(uNoise, p * .3 + uSeed * .61).b;
    c = mix(c, uColour * 1.5 + uPale * .06, smoothstep(.5, .56, flecks) * .35 * cloud);
    
    float reach = length(vFrame * vec2(.86, uAspect * .8)) + (texture(uNoise, turn(.5) * vFrame * vec2(.2, .4) + uSeed).g - .5) * .45 + (smoke - .5) * .6;
    c *= 1. - smoothstep(.5, 1.05, reach) * .97;
    
    float brush = texture(uNoise, turn(.5) * vFrame * vec2(.3, 1.) + uSeed * .3).g;
    float shown = smoothstep(0., .18, uOpacity * 1.2 - brush);
    result = vec4(c, 1.);
    #include <colorspace_fragment>
    result *= shown;
  }
`,yw=`
  ${cw}${lw}${_w}${uw}
  in vec2 vLocal, vFrame;
  uniform float uSolid, uGaps, uShadow, uCrop;
  uniform vec3 uBorn; 
  uniform vec2 uHalf; 
  void main() {
    vec2 at = vLocal * uHalf;
    
    float along = texture(uNoise, turn(.5) * vLocal * vec2(.1, .22) + uSeed * .43).g;
    float across = texture(uNoise, turn(-1.) * vLocal * vec2(.1, .22) + uSeed * .71).g;
    float blot = texture(uNoise, vLocal * .35 + uSeed * .19).r;
    vec2 inset = 1. - abs(vLocal) - vec2(along, across) * .26 - (blot - .3) * .46;
    float inside = min(inset.x, inset.y);
    float w = fwidth(vLocal.x) + .004;
    float mask = smoothstep(-w, w, inside);
    
    float dry = texture(uNoise, turn(.35) * vLocal * vec2(.22, 1.5) + uSeed).g;
    mask *= smoothstep(-.03, .05, dry - uGaps * .62 + (1. - uGaps) * .7);
    if (uBorn.z < 9.) mask *= smoothstep(.0, -.25, length(vFrame - uBorn.xy) - uBorn.z + (dry - .5) * .5 + (blot - .5) * .5);
    if (uShadow > .5) { result = vec4(uInk * .5, 1.) * mask * uOpacity; return; }

    float shape = uHalf.x / uHalf.y;
    vec2 uv = .5 + vec2(vLocal.x * min(1., shape * .5625), -vLocal.y * min(1., 1.7778 / shape)) * .5 * uCrop;
    float ink;
    vec3 c = comic(uv, uLayer, at, 105., .0024, ink);
    c *= .9 + .25 * texture(uNoise, at * 1.2).r;
    c = mix(c, uInk, ink * .92);
    c = mix(c, c * (uColour + .5) + uColour * .02, .4) * 1.12;
    
    float glint = smoothstep(.35, .8, tone(textureLod(uPictures, vec3(uv, uLayer), 2.).rgb));
    float scratch = smoothstep(.5, .62, texture(uNoise, turn(.9) * vLocal * vec2(.4, 2.4)).g);
    vec3 dark = uInk * .5 + uColour * .07 * (1. - ink) + mix(uColour, uPale, .5) * glint * (1. - ink) * .3 * scratch;
    c = mix(dark, c, uSolid);
    
    c += mix(uColour, uPale, .35) * smoothstep(.035, 0., inside) * mix(.25, .5, uSolid) * blot;
    result = vec4(c, 1.);
    #include <colorspace_fragment>
    result *= mask * uOpacity;
  }
`,bw=`
  ${cw}${_w}${uw}
  in vec2 vFrame;
  uniform float uScale;
  uniform vec2 uShift;
  void main() {
    vec2 p = vFrame * uScale + uShift;
    float edge = smoothstep(.5, 1.05, length(vFrame * vec2(.95, uAspect * .9)) + (texture(uNoise, vFrame * .3 + uSeed).r - .5) * .5);
    float drops = texture(uNoise, p * .34 + uSeed * .77).b;
    float strokes = texture(uNoise, turn(-.55 + uSeed) * p * vec2(.07, .24) + uSeed * .5).g;
    float ink = max(smoothstep(.5, .54, drops) * smoothstep(.1, .5, edge), smoothstep(.6, .64, strokes) * edge);
    float paint = smoothstep(.52, .56, texture(uNoise, p * .5 + uSeed * .33 + .4).b) * smoothstep(.25, .8, edge) * .7;
    vec3 c = mix(uInk * .5, uColour * 1.1, paint * (1. - ink));
    float a = max(ink * .95, paint) * uOpacity;
    result = vec4(c, 1.);
    #include <colorspace_fragment>
    result *= a;
  }
`,xw=`
  ${cw}${_w}${uw}
  in vec2 vLocal, vFrame;
  uniform sampler2D uText;
  uniform vec2 uGrid;  
  uniform float uTyped, uCaption;
  void main() {
    vec2 uv = vLocal * .5 + .5;
    vec4 found = texture(uText, uv);
    float a = found.a;
    vec3 c = found.rgb;
    if (uCaption < .5) {
      vec2 cell = floor(vec2(uv.x, 1. - uv.y) * uGrid);
      a *= step(cell.y * uGrid.x + cell.x + .5, uTyped);
      a *= .5 + .5 * smoothstep(.25, .5, texture(uNoise, vLocal * vec2(1.4, .6) + uSeed).r); 
      c = uPale;
    }
    result = vec4(c, 1.);
    #include <colorspace_fragment>
    result *= a * uOpacity;
  }
`,Sw=`
  ${cw}${_w}${uw}
  in vec2 vFrame;
  uniform vec4 uFlare; 
  void main() {
    vec2 p = vFrame;
    float haze = texture(uNoise, p * .3 + vec2(uTime * .03, uSeed)).r * texture(uNoise, p * .17 - vec2(uTime * .02, 0.)).r;
    vec3 c = uColour * haze * .3 * uOpacity;
    float y = p.y - uFlare.x, y2 = p.y - uFlare.z, x = p.x - uFlare.w;
    float streak = exp(-abs(y) * 120.) * exp(-abs(x) * 2.6);
    float glow = .3 * exp(-abs(y) * 14.) * exp(-x * x * 3.) + .45 * exp(-(x * x + y * y) * 60.);
    streak += .4 * exp(-abs(y2) * 150.) * exp(-abs(p.x + uFlare.w) * 3.);
    c += (uPale * .5 * streak + uColour * (streak + glow * 1.3)) * uFlare.y;
    float rim = max(abs(p.x), abs(p.y) * uAspect) + (texture(uNoise, p * .6 + .2).r - .5) * .4;
    float dark = .92 * smoothstep(.76, 1.1, rim);
    float grain = texture(uNoise, gl_FragCoord.xy / 1024. + fract(uTime * 7.13)).a;
    result = vec4(c * (1. - dark), 1.);
    #include <colorspace_fragment>
    result = vec4(result.rgb, (dark + (1. - dark) * .1 * grain) * uOpacity);
  }
`,Cw=`
  ${cw}${uw}
  in vec2 vFrame;
  uniform vec4 uBeam;  
  uniform float uTip;  
  uniform vec3 uGlow, uDeepGlow;
  void main() {
    vec2 q = turn(uBeam.x) * (vFrame - vec2(0., uBeam.y));
    float taper = mix(1.6, .35, smoothstep(-1., 1., q.x)) * uBeam.w;
    float core = exp(-pow(q.y / (.010 * taper), 2.)), glow = exp(-abs(q.y) / (.045 * taper)), halo = exp(-abs(q.y) / (.2 * taper));
    float flow = .75 + .5 * texture(uNoise, vec2(q.x * .12 - uTime * 1.4, q.y * 2.5 + .2)).g;
    float reached = smoothstep(uTip + .25, uTip - .35, q.x);
    vec3 beam = (uHot * core * 1.6 + uGlow * glow * 1.5 * flow + uDeepGlow * halo * .4) * uBeam.z * reached;
    result = vec4(beam, 1.);
    #include <colorspace_fragment>
    result.a = clamp(lum(beam) * .6, 0., 1.);
  }
`,ww=`
  vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
`,Tw=`
  ${cw}${uw}${ww}
  in vec2 vFrame;
  uniform sampler2D uSharp;
  uniform float uRows;
  void main() {
    vec2 uv = vec2(vFrame.x, vFrame.y * uAspect) * .5 + .5;
    vec3 sum = vec3(0.);
    for (int i = 0; i < 12; i++) sum += toLinear(texture(uSharp, uv + vec2(0., ((float(i) + .5) / 12. - .5) / uRows)).rgb);
    result = vec4(sum / 12., 1.);
  }
`,Ew=`
  uniform float uFlow, uBands;
  vec4 flowAt(vec2 p) {
    return vec4(
      texture(uNoise, vec2(p.x * .23 + uFlow * .10, .13 + p.y * .02)).r,
      texture(uNoise, vec2(p.x * .80 - uFlow * .60, .37 + p.y * .03 + uFlow * .05)).r,
      texture(uNoise, vec2(p.x * 2.6 + uFlow * 3.0, .71 + p.y * .05 - uFlow * .07)).r,
      texture(uNoise, vec2(p.x * 7.5 - uFlow * 13., .92 + p.y * .07 + uFlow * .10)).r);
  }
  float lightOf(vec4 f) { return smoothstep(.36, .66, dot(f, vec4(.28, .30, .26, .16))); }
  float bandOf(float light) { return .16 + 1.9 * light; }
`,eT=`
  precision highp float;
  uniform float uAspect;
  uniform sampler2D uNoise;
  ${Ew.replaceAll(`texture(uNoise,`,`textureLod(uNoise,`).replaceAll(`).r,`,`, 0.).r,`).replace(`).r);`,`, 0.).r);`)}
  out vec2 vFrame;
  flat out float vEven; 
  void main() {
    float sum = 0.;
    for (int i = 0; i < 96; i++) sum += bandOf(lightOf(flowAt(vec2((float(i) + .5) / 48. - 1., 0.))));
    vEven = 96. / sum;
    vFrame = vec2(position.x, position.y / uAspect);
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,tT=`
  ${cw}${uw}${ww}${Ew}
  in vec2 vFrame;
  flat in float vEven;
  uniform sampler2D uScene, uSceneRows, uWall, uWallRows;
  uniform vec3 uViolet, uBlue, uPaleBlue;
  uniform vec4 uBeam;
  uniform vec2 uScreen;
  uniform float uStretch, uTint, uToWall, uClear, uThin, uLevel;

  float mirrored(float y) { y = mod(y, 2.); return y > 1. ? 2. - y : y; }

  
  vec3 smear(sampler2D sharp, sampler2D rows, vec2 uv, float far, float jitter, float sideways) {
    float pixels = far * uScreen.y;
    float useRows = smoothstep(24., 70., pixels);
    float even = smoothstep(.5, 1., far);
    vec3 near = vec3(0.), wide = vec3(0.);
    if (useRows < 1.) {
      float total = 0.;
      for (int i = 0; i < 20; i++) {
        float k = (float(i) + .5 + jitter) / 10. - 1.;
        float w = max(1. - k * k, .02);
        near += toLinear(texture(sharp, vec2(uv.x, mirrored(uv.y + k * far))).rgb) * w;
        total += w;
      }
      near /= total;
    }
    if (useRows > 0.) {
      vec3 vivid = vec3(0.);
      float total = 0., most = 0.;
      
      float soft = max(log2(far * 6.), 0.) + even * sideways;
      for (int i = 0; i < 32; i++) {
        float k = (float(i) + .5 + jitter * (1. - even)) / 16. - 1.;
        float w = mix(max(1. - k * k, .02), 1., even);
        vec3 c = textureLod(rows, vec2(uv.x, mirrored(uv.y + k * far)), soft).rgb;
        wide += c * w;
        total += w;
        
        float v = w * (.01 + max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b)));
        vivid += c * v;
        most += v;
      }
      wide /= total;
      vivid /= most;
      wide = mix(wide, vivid * lum(wide) / max(lum(vivid), .0001), even * .85);
    }
    return mix(near, wide, useRows);
  }
  vec3 turnHue(vec3 c, float a) {
    vec3 grey = vec3(.57735);
    return c * cos(a) + cross(grey, c) * sin(a) + grey * dot(grey, c) * (1. - cos(a));
  }
  
  vec3 recolour(vec3 colour, float brightness) { return colour * brightness / max(lum(colour), .0001); }

  void main() {
    vec2 p = vFrame, uv = gl_FragCoord.xy / uScreen;
    float jitter = (texture(uNoise, gl_FragCoord.xy / 1024.).a - .5) * .9;
    vec4 f = flowAt(p);
    float light = lightOf(f), band = bandOf(light) * vEven;
    float hair = dot(f, vec4(.1, .3, .36, .24));
    float kind = smoothstep(.32, .68, f.y * .6 + f.z * .4), fine = smoothstep(.3, .7, f.z * .55 + f.w * .45);
    
    float sceneLight = lum(textureLod(uSceneRows, vec2(.5), 12.).rgb), wallLight = sceneLight;
    if (uToWall > 0.) wallLight = lum(textureLod(uWallRows, vec2(.5), 12.).rgb);
    float level = mix(sceneLight, wallLight, uLevel);
    float sway = (f.x - .5) * .16 + (f.y - .5) * .12;
    vec3 c = vec3(0.);

    
    float over = smoothstep(0., 1., (uToWall - mix(kind, fine, .45) * .65) / .35);
    if (over < 1.) {
      
      float beamAt = uBeam.y - tan(uBeam.x) * p.x;
      float away = abs(p.y - beamAt) * cos(uBeam.x);
      float local = smoothstep(0., 1., (uStretch * 2.9 + .24 * min(uStretch * 25., 1.) - away + (hair - .5) * min(uStretch * 6., 1.) * 1.5) / 1.5);
      float centre = clamp(beamAt * uAspect * .5 + .5, 0., 1.);
      vec2 at = vec2(uv.x + sway * local * uBands, mix(uv.y, centre, .55 * local));
      c = smear(uScene, uSceneRows, at, pow(local, 2.2), jitter, 1.2);
      
      float turned = min(uTint * 2.3 - (1. - kind) * .9, mix(.2, 1.5, kind));
      float bright = lum(c);
      
      vec3 grade = mix(uViolet, mix(uBlue, uPaleBlue, light * light * .5), smoothstep(.45, 1.3, turned));
      vec3 own = max(turnHue(c, -1.5 * max(turned, 0.)), 0.);
      c = mix(c, mix(recolour(own, bright), recolour(grade, bright), .22), local);
      c *= mix(1., band, uBands * local) * clamp(level / max(sceneLight, .001), .3, 3.);
    }
    if (over > 0.) {
      
      float clear = clamp(uClear * 1.4 - fine * .4, 0., 1.);
      vec2 at = vec2(uv.x + (f.x - .5) * .3 * pow(1. - clear, 4.), uv.y);
      vec3 wall = smear(uWall, uWallRows, at, pow(1. - clear, 4.), jitter, 2.8);
      wall *= mix(band, 1., clear);
      
      float edge = mix(.47, .60, sqrt(uThin));
      float strand = smoothstep(edge, edge + .11, dot(f, vec4(.08, .16, .36, .40))) * (1. - smoothstep(.72, 1., uThin));
      if (strand > 0.) {
        vec3 glow = vec3(0.);
        float most = 0.;
        for (int i = 0; i < 6; i++) {
          vec3 g = textureLod(uWallRows, vec2(uv.x + sway, (float(i) + .5) / 6.), 3.).rgb;
          float v = .01 + max(g.r, max(g.g, g.b)) - min(g.r, min(g.g, g.b));
          glow += g * v;
          most += v;
        }
        wall = wall * (1. - .25 * strand) + glow / most * strand * .8;
      }
      wall *= clamp(level / max(wallLight, .001), .3, 3.);
      c = mix(c, wall, over);
    }
    result = vec4(c, 1.);
    #include <colorspace_fragment>
  }
`,nT=e=>d5.beats.find(t=>t.id===e),rT=nT(`panels`),iT=nT(`layers`),aT=nT(`streaks`),oT=e=>Math.min(Math.max(e,0),1),sT=(e,t,n)=>{let r=oT((n-e)/(t-e));return r*r*(3-2*r)},cT=(e,t,n)=>e+(t-e)*n,lT=.5,uT=rT.end,dT=.066,fT=Math.PI/180,pT=.5,mT=e=>e<uT?Math.exp(lT/pT*(uT-e)):pT/(pT+lT*(e-uT)),hT=[{rows:[[1,1],[1,1.1]],heights:[1,1]},{rows:[[1.25,1],[1,1.2]],heights:[1.1,1]},{rows:[[1.2,1,1],[1,1.4]],heights:[1,1.2]},{rows:[[1,1.5],[1.2,1,1]],heights:[1.25,1]},{rows:[[1,1.2,1],[1.6,1],[1,1,1.2]],heights:[1,1.15,1]}],gT=[[5,0,0,.1,0,0,0,1.25],[-4,1,1,-1,.1,-.42,0,1.2],[7,0,2,.2,1,0,.3,1.2],[-3,1,3,-1,-.2,-.5,0,1.15],[-6,0,1,-1,-1,-.3,-.24,1.1],[4,2,4,1,0,.62,0,1.1],[-7,3,1,-1,-1,-.45,-.2,1.1],[3,2,1,1,.2,.42,0,1.05],[6,3,3,-1,1,-.4,.26,1.05],[-5,2,3,1,.1,.35,0,1],[8,4,4,.1,0,.1,0,1],[-4,3,3,.4,.2,-.1,0,1],[5,4,3,.35,0,-.1,.02,1],[-6,4,3,.4,0,-.06,0,1]],_T=e=>cT(.215,.064,sT(.6,2.05,e)),vT=e=>sT(.45,1.95,e),yT=e=>[cT(-.5,.42,sT(-.6,2.7,e))+.05*Math.sin(e*5),-.04+.13*Math.sin(e*3.4+.6)];function bT(e,t,n,r){let{data:i,width:a,height:o}=e.image,[s,c]=[32,18],l=t*a*o*4,u=(e,t)=>{let n=l+(Math.floor((t+.5)/c*o)*a+Math.floor((e+.5)/s*a))*4;return i[n]*.3+i[n+1]*.6+i[n+2]*.1},d=Array.from({length:s*c},(e,t)=>u(t%s,Math.floor(t/s))),[f,p]=[Math.round(s/n/2),Math.round(c/n/2)],m=[-1,.5,.5];for(let e=p;e<c-p;e++)for(let t=f;t<s-f;t++){let[n,i,a]=[0,0,0];for(let r=-p;r<=p;r++)for(let o=-f;o<=f;o++){let c=d[(e+r)*s+t+o];n+=c,i+=c*c,a++}let o=n/a,l=Math.sqrt(i/a-o*o)+o*.25+r()*14;l>m[0]&&(m=[l,(t+.5)/s,(e+.5)/c])}return m.slice(1)}function xT(e,t){let{data:n,width:r,height:i}=e.image,a=[];for(let e=.5;e<54;e++)for(let o=.5;o<96;o++){let s=(t*r*i+Math.floor(e/54*i)*r+Math.floor(o/96*r))*4;a.push((n[s]*.25+n[s+1]*.65+n[s+2]*.1)/255)}a.sort((e,t)=>e-t);let[o,s]=[.04,.97].map(e=>a[Math.floor(a.length*e)]);return s-o>.3?[o,s]:[Math.max((o+s)/2-.15,0),(o+s)/2+.15]}function ST(e,t){let n=t?2:3,r=Math.max(1,Math.ceil(e/(t?1.6:2.7))),i=Math.floor(r/2),a=Array(r).fill(1),o=e-r,s=a.map((e,t)=>t).sort((e,t)=>Math.abs(t-i)-Math.abs(e-i));for(;o>0;){let e=s.filter(e=>a[e]<n).sort((e,t)=>a[e]-a[t])[0]??s[0];a[e]++,o--}return{rows:a.map((e,t)=>Array.from({length:e},(n,r)=>1+(e>1?.08*((t+r)%2*2-1):0))),heights:a.map(e=>t?e===1?1.75:1:e<n?1.45:1),first:a.slice(0,i).reduce((e,t)=>e+t,0)}}function CT({pictures:e,layersOf:t,projects:n},r,i,a){let o=t.flatMap(e=>e.slice(0,3)),s=rT.cuts.map((e,n)=>t[n%t.length][n<t.length?0:1]),c=a?[.76,1.52]:[.76,.4275],l=c.map(e=>e+.07);return rT.cuts.map((t,u)=>{let d=u===rT.cuts.length-1,f=d9(u+71),p=Math.min(n.length,16),[m,h,g,_,v,y,b,x]=d?[-2.4,0,0,0,0,0,0,1]:gT[u%gT.length],S=d?ST(p,a):hT[h];a&&!d&&(S={rows:[...S.rows,...S.rows],heights:[...S.heights,...S.heights]});let C=d?.0095:.0085+.004/Math.sqrt(mT(t)),w=[],T=[],E=S.heights.reduce((e,t)=>e+t,0),D=c[1];S.rows.forEach((e,t)=>{let n=S.heights[t]/E*c[1]*2,r=e.reduce((e,t)=>e+t,0),i=-c[0],a=0;e.forEach((t,o)=>{let s=t/r*c[0]*2,l=o===e.length-1?0:(f()-.5)*(d?.16:.34);w.push(new sp(i+(o?C:0),D-n+C,i+s-(o===e.length-1?0:C),D-C)),T.push(new sp(a,l,0,1)),i+=s,a=l}),D-=n});let O=w.map((e,t)=>o[(u*7+t*4+5)%o.length]);if(d){let e=n.map((e,t)=>t).filter(e=>e!==r[0]);O=w.map((t,n)=>i(n===S.first?r[0]:e[n<S.first?n:n-1]))}else O[g]=s[u];O.forEach((t,n)=>[T[n].z,T[n].w]=xT(e,t));let k=e=>[(e.x+e.z)/2,(e.y+e.w)/2,(e.z-e.x)/2,(e.w-e.y)/2],A=mT(t),j=m*fT,M=[0,0];if(!d){let[e,t,n,r]=k(w[g]),[i,o]=[y/A,b/A];M[0]=e+_*n-(Math.cos(j)*i+Math.sin(j)*o),M[1]=t+v*r-(-Math.sin(j)*i+Math.cos(j)*o),a&&(M[1]=Math.min(Math.max(M[1],-Math.max(l[1]-2/A,0)),Math.max(l[1]-2/A,0)))}let N=w.map((t,n)=>{let[r,i,a,o]=k(t),s=Math.max(a*1.04,o*16/9*1.04)*(d?1:x),[c,l]=[Math.max(.5-a*.5/s,0),Math.max(.5-o*.8889/s,0)],u=[.5,.5];if(!d){let[c,l]=bT(e,O[n],n===g?Math.max(1.4,s*A):1.4,f),d=n===g?[Math.min(Math.max(M[0],t.x+a*.2),t.z-a*.2)-r,Math.min(Math.max(M[1],t.y+o*.2),t.w-o*.2)-i]:[0,0];u[0]=c-d[0]*.5/s,u[1]=l+d[1]*.8889/s}return new sp(O[n],s,Math.min(Math.max(u[0],.5-c),.5+c),Math.min(Math.max(u[1],.5-l),.5+l))});for(;w.length<16;)w.push(new sp),N.push(new sp),T.push(new sp);return{cut:t,turn:j,at:M,prints:N,cells:w,touch:T,size:new J(...l),count:Math.min(S.rows.flat().length,16),slope:d?0:(f()-.5)*.07,seed:u*.377%1,first:d?k(w[S.first]).slice(0,2):null,gain:[1,1]}})}var wT=[-1,1,1,-1,1,-1],TT=(e,t,n)=>{let r=wT[e%wT.length];return[{version:0,x:-r*.74,y:.13,w:.92,h:.52,near:1.5,at:t+.12,solid:[t+.12,n],turn:r*.05,tall:{x:-r*.3,y:.62,w:1.15,h:.72}},{version:1,x:r*.36,y:-.02,w:.5,h:.43,near:.27,at:t,solid:[t+.2,n+.2],turn:-r*.06,shadow:!0,tall:{x:r*.12,y:-.3,w:.98,h:.84}},e===2?{version:2,x:-.42,y:-.08,w:.42,h:.44,near:.27,at:iT.secondShapeInOrangeRed,solid:[iT.secondShapeInOrangeRed+.2,iT.secondShapeInOrangeRed+.6],turn:.08,shadow:!0,tall:{x:-.1,y:-.75,w:.8,h:.72}}:{version:2,x:-r*.2,y:-.33,w:.27,h:.2,near:.42,at:t+.3,solid:[t+.4,n+.35],turn:r*.12,tall:{x:-r*.4,y:-1.08,w:.56,h:.4}}]};function ET(e,{font:t,size:n,colour:r,spaced:i}){let a=document.createElement(`canvas`),o=a.getContext(`2d`),s=Math.max(...e.map(e=>e.length));o.font=`${n}px ${t}`;let c=i?n*.68:0;a.width=Math.ceil(i?c*s:o.measureText(e[0]).width+n*.4),a.height=Math.ceil(e.length*n*1.25),o.font=`${i?`700`:`900`} ${n}px ${t}`,o.fillStyle=r,o.textAlign=`center`,o.textBaseline=`middle`,e.forEach((e,t)=>{let r=(t+.52)*n*1.25;i?[...e].forEach((e,t)=>o.fillText(e,(t+.5)*c,r)):o.fillText(e,a.width/2,r)});let l=new c1(a);return l.colorSpace=md,l.minFilter=el,l.anisotropy=4,{texture:l,shape:a.width/a.height,grid:new J(s,e.length)}}function eE(e,t=24){let n=[``];for(let r of e.split(/\s+/)){let e=`${n.at(-1)} ${r}`.trim();e.length>t&&n.at(-1)?n.push(r):n[n.length-1]=e}return n.slice(0,4)}var tE=3.2,nE=3.5,rE=3,iE=(e,t,n)=>Math.min(Math.max(e,t),n);function aE(e,t,n,r=tE){let i=e.at-t,a=e.speed+r*i,o=Math.exp(-r*n);e.at=t+(i+a*n)*o,e.speed=(e.speed-r*a*n)*o}function oE({last:e}){let t={at:e,speed:0},n={at:0,speed:0},r={at:0,speed:0},[i,a,o]=[e,0,0],s=rE,c=null,l={},u=(e,t,n)=>Math.abs(e.at-t)<n&&Math.abs(e.speed)<n;return{get time(){return t.at},get look(){return{side:n.at,down:r.at}},start(l,u=0){c=null,Object.assign(t,{at:l,speed:u}),i=Math.min(l+u/tE,e),a=n.at,o=r.at,s=Math.min(rE,i)},straighten(){c=null;for(let e of[n,r])Object.assign(e,{at:0,speed:0});a=o=0},move(n){if(c)return;let r=i;i=iE(i+n,s,e),(i=iE(i,t.at-3,t.at+3))>rE&&(s=rE);let l=Math.exp(-Math.abs(i-r)*.9);a*=l,o*=l},turn(e,t){c||(E5(i,l),a=iE(a+e,-l.side,l.side),o=iE(o+t,-l.up,l.down))},glideTo(e){c={for:0,takes:iE(.9+Math.abs(e-t.at)*.14,.9,2.8),from:{...t},to:e,side:n.at,down:r.at}},step(s){if(c){c.for+=s;let i=Math.min(c.for/c.takes,1),{from:a,to:o,takes:l}=c,[u,d,f]=[o-a.at,a.speed*l,l],p=10*u-6*d-4*f+i*(-15*u+8*d+7*f+i*(6*u-3*d-3*f));t.at=iE(a.at+d*i+p*i**3,0,e),t.speed=0;let m=1-i*i*(3-2*i);return Object.assign(n,{at:c.side*m,speed:0}),Object.assign(r,{at:c.down*m,speed:0}),i<1?`moving`:(this.straighten(),`arrived`)}let d=t.at;aE(t,i,s);let f=nE*s;return Math.abs(t.at-d)>f&&(t.at=d+Math.sign(t.at-d)*f,t.speed=iE(t.speed,-3.5,nE)),t.at=iE(t.at,0,e),E5(t.at,l),aE(n,iE(a,-l.side,l.side),s,9),aE(r,iE(o,-l.up,l.down),s,9),u(t,i,5e-4)&&u(n,iE(a,-l.side,l.side),.005)&&u(r,iE(o,-l.up,l.down),.005)?(t.at=i,Math.abs(a)<.01&&Math.abs(o)<.01&&this.straighten(),`still`):`moving`}}}var sE=.0028,cE=3.4,lE=700,uE=[{sharpness:2,mirror:.5,skip:1,samples:24},{sharpness:1.5,mirror:1/3,skip:2,samples:14},{sharpness:1.15,mirror:.25,skip:2,samples:9},{sharpness:.85,mirror:.2,skip:3,samples:7},{sharpness:.65,mirror:1/6,skip:3,samples:5}],dE=1e3/45,fE=40,pE=900,mE=36,hE=18,gE=()=>matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height,innerWidth,innerHeight)<600,_E={filmStartsAt:3.725,hits:[[-.72,3.8],[-.39,1.9],[-.15,3.2],[-.01,2.6],[.15,4.8],[.38,2],[.74,2.5],[1.03,3.8],[1.61,2.8],[1.89,5.4],[2.36,2.4],[2.49,2.3],[2.77,3.7],[3.38,2.3],[3.64,6.2],[4.51,5.3],[5,2.4],[5.11,2.7],[5.23,2.5],[5.4,5.6],[5.72,2.4],[5.98,5.9],[6.26,8.7],[6.62,7],[6.85,2.6],[7.14,4.5],[7.32,2],[7.47,3.5],[7.77,3.6],[7.89,3.8],[8.03,2.5],[8.32,1.9],[8.6,2.6],[8.9,7.1],[9.2,4.2],[9.49,3.9],[9.78,8.9],[10.09,2.5],[10.35,4.4],[10.64,9.3],[11.51,5.1],[11.9,1.9],[12.36,3.4],[12.58,2.5],[12.96,2.4],[13.24,7.9],[13.62,2.3],[13.81,4],[14,4.1],[14.13,4.6],[14.44,2.4],[14.72,3],[15,7.7],[15.29,2.7],[15.58,3.3],[15.88,4.5],[16.18,1.9],[16.48,3.2],[16.75,7.8],[17.05,2.8],[17.33,4.1],[17.63,5],[18.5,4.6],[19.37,3.8],[20.25,5.3],[20.8,4.6],[21.01,4],[21.99,2.2],[22.55,2.5],[22.75,3.8],[23.07,2.1],[23.46,2.3],[23.73,5.6],[24.37,4.7],[24.59,3.5],[25.49,8.9],[26.05,2.9],[26.33,4.6],[26.94,3.9],[27.24,3.4],[27.54,2.4],[27.71,3.4],[27.93,3.2],[28.09,2.1],[28.6,2.1],[28.98,4.8],[29.21,2.5],[29.84,5.7]],ending:{fadesFrom:29,leavesAt:31.45,goneBy:31.95}},vE=48e3,yE=512,bE=4096,xE=36,SE=vE/yE,CE=1.8,wE=1100/vE;async function TE(e){let t=Float32Array.from({length:bE},(e,t)=>.5-.5*Math.cos(2*Math.PI*t/bE)),n=Array.from({length:37},(e,t)=>Math.round(120*(5200/120)**(t/xE)*bE/vE)),[r,i]=[Math.cos,Math.sin].map(e=>Float32Array.from({length:bE/2},(t,n)=>e(-2*Math.PI*n/bE))),[a,o]=[new Float32Array(bE),new Float32Array(bE)],s=Math.floor(e.length/yE),c=[];for(let l=0;l<s;l++){l%60==59&&await new Promise(e=>{setTimeout(e)});let s=(l+1)*yE-bE;for(let n=0;n<bE;n++)a[n]=(s+n<0?0:e[s+n])*t[n];o.fill(0);for(let e=1,t=0;e<bE;e++){let n=2048;for(;t&n;n>>=1)t^=n;t^=n,e<t&&([a[e],a[t]]=[a[t],a[e]])}for(let e=2;e<=bE;e<<=1){let[t,n]=[e>>1,bE/e];for(let s=0;s<bE;s+=e)for(let e=0;e<t;e++){let[c,l,u,d]=[r[e*n],i[e*n],s+e,s+e+t],f=a[d]*c-o[d]*l,p=a[d]*l+o[d]*c;a[d]=a[u]-f,o[d]=o[u]-p,a[u]+=f,o[u]+=p}}let u=new Float32Array(xE);for(let e=0;e<xE;e++){let t=0;for(let r=n[e];r<Math.max(n[e+1],n[e]+1);r++)t+=a[r]*a[r]+o[r]*o[r];u[e]=Math.max(Math.log(t+1e-7),-1.5)}c.push(u)}return Float32Array.from(c,(e,t)=>t<12?0:e.reduce((e,n,r)=>e+Math.max(0,n-c[t-3][r]),0)/xE)}async function EE(e){if(e.duration<=d5.duration+1)return{start:0,found:!0};let[t,n]=[e.getChannelData(0),e.getChannelData(e.numberOfChannels-1)],r=async r=>{let i=new Float32Array(Math.min(e.length,Math.round(r*vE)));for(let e=0;e<i.length;e++)i[e]=(t[e]+n[e])/2;let a=await TE(i),[o,s]=[new Float64Array(a.length+1),new Float64Array(a.length+1)];a.forEach((e,t)=>{o[t+1]=o[t]+e,s[t+1]=s[t]+e*e});let c=e=>{let t=(e+wE)*SE,n=Math.floor(t);return n<0||n+1>=a.length?null:a[n]+(a[n+1]-a[n])*(t-n)},l={start:0,clear:0};for(let t=-1;t<Math.min(r,e.duration)-25;t+=.002){let e=Math.max(Math.round(t*SE),0),n=Math.min(Math.round((t+30)*SE),a.length),r=(o[n]-o[e])/(n-e),i=Math.sqrt((s[n]-s[e])/(n-e)-r*r)+1e-9,[u,d]=[0,0];for(let[e,n]of _E.hits){let a=Math.min(n,5),o=c(t+e);o!==null&&(u+=a*Math.min((o-r)/i,4)),d+=a}u/d>l.clear&&(l={start:t,clear:u/d})}return l};for(let t of[44,600]){let{start:n,clear:i}=await r(t);if(i>CE)return{start:n,found:!0,clear:i};if(e.duration<=t)break}return{start:_E.filmStartsAt,found:!1}}var eD=.08,tD=.012,nD=6;function rD(e,t,n,r,i){let a=Math.round(eD*t/2),o=Math.round(tD*t),s=e.map(e=>e.slice(n,r)),[c,l]=[s[0].length,s[0].length-a*2],u=(c-a*2)/(i-n-a*2),d=(e,t,n)=>{let[r,i]=[0,1e-9];for(let o of s)for(let s=0;s<a;s+=n)r+=o[e+s]*o[t+s],i+=o[e+s]**2;return r/Math.sqrt(i)},f=(e,t,n,r,i)=>{let a=[-1/0,e];for(let o=Math.max(e-t,0);o<=Math.min(e+t,l);o+=n){let e=d(o,i,r);e>a[0]&&(a=[e,o])}return a[1]},p=a;for(let t=a;n+t<i;t+=a){let r=Math.min(Math.round(t*u),l),d=Math.min(p,c-a),m=f(f(r,o,nD,nD,d),nD,1,2,d);e.forEach((e,r)=>{for(let o=0;o<a&&n+t+o<i;o++){let i=.5-.5*Math.cos(Math.PI*o/a);e[n+t+o]=s[r][d+o]*(1-i)+s[r][m+o]*i}}),p=m+a}}var iD=44100,aD=.8,oD=.05,sD=10,cD=.17,lD=.08,uD=2.6,dD=[27.8,29],[fD,pD,mD,hD,gD,_D,vD]=[`panels`,`layers`,`streaks`,`walls`,`reveal`,`word`,`fade`].map(e=>d5.beats.find(t=>t.id===e)),{letterImages:yD}=d5,bD=Object.assign({}),xD={song:async()=>`song.mp3`},SD=[...Object.values(bD),...Object.values(xD)],CD=e=>440*2**(e/12),wD=CD(-43),TD=CD(-36),ED=CD(-31),eO=CD(-24),tO=CD(-19),nO=CD(-17),rO=CD(-12),iO=CD(-7),aO=CD(-5),oO=CD(-3),sO=CD(0),cO=CD(5);function*lO(e){let t=d9(42),n=e.createGain(),r=e.createDynamicsCompressor();Object.assign(r.threshold,{value:-16}),r.ratio.value=3.5,r.attack.value=.004,r.release.value=.18,n.connect(r).connect(e.destination);let i=e.createBuffer(2,iD*3,iD);for(let e=0;e<2;e++){let n=i.getChannelData(e);for(let e=0;e<n.length;e++)n[e]=t()*2-1;yield}let a=e.createConvolver(),o=e.createBuffer(2,e.sampleRate*2.6,e.sampleRate);for(let e=0;e<2;e++){let n=o.getChannelData(e),r=0;for(let e=0;e<n.length;e++)r+=(t()*2-1-r)*.32,n[e]=r*(1-e/n.length)**3.2;yield}a.buffer=o,yield;let s=e.createGain();s.gain.value=.5,s.connect(a).connect(n);let c=(t=0,r=.3)=>{let i=e.createStereoPanner(),a=e.createGain();return i.pan.value=t,a.gain.value=r,i.connect(n),i.connect(a).connect(s),i},l=(e,t)=>{e.setValueAtTime(Math.max(t[0][1],1e-4),Math.max(t[0][0],0));for(let[n,r]of t.slice(1))e.exponentialRampToValueAtTime(Math.max(r,1e-4),Math.max(n,.001))},u=(n,r,{low:a,high:o,end:s=o,peak:u=.7,gain:d,q:f=.9,pan:p=[0,0],wet:m=.4})=>{let h=e.createBufferSource(),g=e.createBiquadFilter(),_=e.createGain(),v=n+(r-n)*u;h.buffer=i,h.loop=!0,g.type=`bandpass`,g.Q.value=f,l(g.frequency,[[n,a],[v,o],[r,s]]),l(_.gain,[[n,0],[v,d],[r,0]]);let y=c(p[0],m);y.pan.setValueAtTime(p[0],Math.max(n,0)),y.pan.linearRampToValueAtTime(p[1],r),h.connect(g).connect(_).connect(y),h.start(Math.max(n,0),t()*2),h.stop(r+.05)},d=(t,{gain:n,top:r=130,low:i=42,length:a=.7,wet:o=.25})=>{let s=e.createOscillator(),u=e.createGain();l(s.frequency,[[t,r],[t+.09,i*1.25],[t+a,i]]),l(u.gain,[[t,.001],[t+.005,n],[t+a,0]]),s.connect(u).connect(c(0,o)),s.start(t),s.stop(t+a+.05)},f=(n,{gain:r,tone:a=2600,length:o=.06,pan:s=0,wet:u=.15})=>{let d=e.createBufferSource(),f=e.createBiquadFilter(),p=e.createGain();d.buffer=i,f.type=`bandpass`,f.frequency.value=a,f.Q.value=.8,l(p.gain,[[n,r],[n+o,0]]),d.connect(f).connect(p).connect(c(s,u)),d.start(n,t()*2.5,o+.05)},p=(t,n,{type:r=`sine`,spread:i=0,bright:a=0,pan:o=0,wet:s=.5}={})=>{let u=e.createGain(),d=e.createBiquadFilter(),[f,p]=[Math.max(t[0][0],0),t.at(-1)[0]];d.type=`lowpass`,Array.isArray(a)?l(d.frequency,a):d.frequency.value=a||12e3,l(u.gain,t);for(let[t,a]of i?[[-i/2,.75],[i,.35]]:[[0,1]]){let i=e.createOscillator(),o=e.createGain();i.type=r,i.frequency.value=n,i.detune.value=t,o.gain.value=a,i.connect(o).connect(d),i.start(f),i.stop(p+.05)}d.connect(u).connect(c(o,s))},m=(e,t,{gain:n,length:r=1.6,pan:i=0,wet:a=.8})=>{[[1,1],[2.76,.28],[5.4,.1]].forEach(([o,s])=>p([[e,.001],[e+.006,n*s],[e+r/Math.sqrt(o),0]],t*o,{pan:i,wet:a}))};fD.cuts.forEach((e,n)=>{let r=fD.pageMoves.includes(e);f(e,{gain:r?.5:.34,tone:1700+t()*2200,length:.05+t()*.04,pan:(t()-.5)*.9}),n%2==0&&d(e,{gain:.34,top:170,low:62,length:.17,wet:.1}),r&&u(e-.07,e+.1,{low:500,high:2600,end:900,gain:.3,pan:[-.4,.4],wet:.15})}),yield,p([[0,.02],[1.2,.09],[fD.end,.2],[fD.end+.12,0]],ED,{type:`sawtooth`,spread:9,bright:[[0,160],[fD.end,1500]]}),u(.7,pD.colourTakesOver[0]+.08,{low:250,high:3400,peak:.94,gain:.32,wet:.5});let h=[-1,1,1,-1,1,-1];for(let[e,n]of pD.scenes.entries()){let r=pD.scenes[e+1]??mD.stretchStarts,i=h[e%h.length];u(n-.28,n+.6,{low:220,high:1900+e*160,end:260,peak:.42,gain:.55,pan:[i*.9,-i*.3]}),d(n+.04,{gain:.85,length:.95}),d(pD.colourTakesOver[e],{gain:.3,top:90,low:48,length:.5});for(let e=n+.35,t=1;e<r-.12;e+=.35,t++)d(e,{gain:t%4?.13:.2,top:82,low:55,length:.16,wet:.08});let a=(r-n)*.62-.2;for(let e=0;e<a;e+=.055+t()*.035)f(n+.2+e,{gain:.05+t()*.035,tone:3e3+t()*1200,length:.022,pan:-i*.35,wet:.1});yield}d(pD.secondShapeInOrangeRed,{gain:.5,length:.6}),u(pD.secondShapeInOrangeRed-.15,pD.secondShapeInOrangeRed+.35,{low:300,high:1700,gain:.3,peak:.4,pan:[-.7,.2]});let[g,_]=[fD.end,mD.wallColours];for(let[e,t,n]of[[ED,.1,0],[eO,.06,-.3],[tO,.035,.3]])p([[g,.001],[g+.5,t],[mD.start,t],[mD.fullStretch,t*2.2],[_,0]],e,{type:`sawtooth`,spread:7,pan:n,bright:[[g,260],[5.7,480],[mD.start,420],[mD.fullStretch,3600],[_,900]]});yield,u(mD.start-.05,mD.stretchStarts+.2,{low:1500,high:5200,gain:.2,q:3,pan:[-1,.9],wet:.7}),u(mD.stretchStarts-.3,mD.wallColours+.1,{low:300,high:5600,peak:.88,gain:.6,wet:.6}),u(mD.wallColours-.1,mD.bandsGone,{low:4200,high:3e3,end:180,peak:.12,gain:.34,wet:.7}),d(mD.wallColours,{gain:.95,top:105,low:34,length:1.9,wet:.5}),yield;let v=gD.eyePassesWallTops;for(let[e,t,n]of[[ED,.2,0],[eO,.1,-.4],[nO,.05,.45],[rO,.028,-.2]])p([[mD.wallColours,.02],[mD.wallColours+.9,t],[hD.riseStarts,t*.8],[v,t*1.3],[_D.wordReadable,t*.9],[21,0]],e,{type:`triangle`,spread:6,pan:n,wet:.7,bright:[[mD.wallColours,700],[v,1400],[_D.wordReadable,3800],[21,1500]]});[sO,cO,aO,sO].forEach((e,t)=>m(hD.wallEntries[t],e,{gain:.09,pan:[0,-.5,-.3,.6][t]})),m(hD.rightWallLights,cO,{gain:.08,pan:.6}),yield,u(hD.riseStarts+.6,22.4,{low:130,high:1500,end:240,peak:(_D.fastestCamera-hD.riseStarts-.6)/(21.8-hD.riseStarts),gain:.42,q:.7,wet:.6}),d(v,{gain:.42,top:80,low:38,length:1.2,wet:.5}),[tO,rO,iO,oO].forEach((e,t)=>{let n=[v,gD.firstLetterReadable,gD.lettersClear,_D.wordReadable][t];p([[n,.001],[_D.fastestCamera,.085],[yD.settlesFrom,.05],[24.6,0]],e,{type:`sawtooth`,spread:8,pan:[-.4,.4,-.15,.2][t],wet:.8,bright:[[n,400],[_D.fastestCamera,2600],[24.6,500]]})}),d(_D.wordReadable,{gain:.8,top:110,low:36,length:1.6,wet:.5}),yield,Object.values(yD.floors).flat().forEach((e,t)=>f(e,{gain:.1,tone:4200,length:.035,pan:t*7%9/6-.7,wet:.5})),[[`S`,rO,0],[`E`,iO,.25],[`A`,aO,-.3],[`B`,sO,-.6]].forEach(([e,t,n])=>m(yD.leavesPictures[e],t,{gain:.13,length:2.6,pan:n})),d(yD.leavesPictures.Q,{gain:.6,top:74,low:36.7,length:2.2,wet:.5}),yield;for(let[e,t,n,r]of[[wD,.16,0,`triangle`],[ED,.15,0,`triangle`],[eO,.075,-.4,`triangle`],[oO/2,.05,.4,`triangle`],[rO,.035,.1,`sawtooth`],[aO,.012,-.3,`sawtooth`]])p([[21.4,.001],[yD.settledBy,t],[27.4,t*.8],[vD.musicFrom,t*.7],[vD.musicGone,0]],e,{type:r,spread:5,pan:n,wet:.8,bright:1300});d(yD.settledBy,{gain:.35,top:70,low:36.7,length:1.8,wet:.6})}async function uO(){let e=new OfflineAudioContext(2,iD*d5.duration,iD),t=()=>new Promise(e=>{setTimeout(e,12)});for(let n of lO(e))await t();let n=await e.startRendering(),r=0;for(let e=0;e<2;e++){let i=n.getChannelData(e);for(let e=0;e<i.length;e+=iD*4){for(let t=e,n=Math.min(e+iD*4,i.length);t<n;t++){let e=Math.abs(i[t]);e>r&&(r=e)}await t()}}return{track:n,volume:aD/r}}var dO=(e,t,n)=>Math.min(Math.max((e-t)/(n-t),0),1),fO=e=>Math.cos(dO(e,vD.musicFrom,vD.musicGone)*Math.PI/2)**2;function pO(e){let{fadesFrom:t,goneBy:n}=_E.ending;return 10**(-30*dO(e,t,n)**1.2/20)*dO(e,n,n-.5)}async function mO(e){let t=48e3,n=await new OfflineAudioContext(2,1,t).decodeAudioData(await(await fetch(e)).arrayBuffer()),{start:r,found:i}=await EE(n);i||console.warn(`This does not sound like the expected song, so it plays from ${r.toFixed(2)} seconds in.`);let a=i&&r>0,o=a?pO:fO,s=new AudioBuffer({numberOfChannels:2,length:Math.round(t*d5.duration),sampleRate:t}),c=Math.round(r*t);for(let e=0;e<2;e++){let[r,i]=[s.getChannelData(e),n.getChannelData(Math.min(e,n.numberOfChannels-1))];for(let e=0;e<r.length;e++)r[e]=(i[c+e]??0)*Math.min(e/(t*.008),1)}let l=[s.getChannelData(0),s.getChannelData(1)];if(a){let{fadesFrom:e,leavesAt:n,goneBy:r}=_E.ending;rD(l,t,...[e,n,r].map(e=>Math.round(e*t)))}for(let e of l)for(let n=0;n<e.length;n++)e[n]*=o(n/t);let u=0;for(let e=0;e<2;e++)for(let t of s.getChannelData(e))u=Math.max(u,Math.abs(t));return{track:s,volume:.62/Math.max(u,.01)}}function hO(e){let t=e.sampleRate,n=e.createBuffer(2,Math.round(t*3.4),t),r=d9(19),i=[[.043,.5],[.079,.42],[.131,.4],[.218,.8],[.436,.62],[.654,.36],[.872,.26]];for(let e=0;e<2;e++){let a=n.getChannelData(e),o=0;for(let e=Math.round(t*.04);e<a.length;e++){let n=e/t,i=.55*Math.exp(-n*1.1)+.06;o+=(r()*2-1-o)*i,a[e]=o*.06*Math.exp(-n*2.05)*Math.min((n-.04)/.05,1)*Math.min((3.4-n)/.4,1)}for(let[e,n]of i){let i=Math.round((e+(r()-.5)*.007)*t),o=0;for(let e=0;e<t*.02;e++)o+=(r()*2-1-o)*.4,a[i+e]+=o*n*.32*Math.exp(-e/(t*.005))}}let a=e.createGain(),o=e.createBiquadFilter(),s=e.createBiquadFilter(),c=e.createConvolver(),l=e.createGain();return o.type=`highpass`,o.frequency.value=170,s.type=`lowpass`,s.frequency.value=5200,c.normalize=!1,c.buffer=n,a.connect(o).connect(s).connect(c).connect(l),{input:a,output:l}}var gO=()=>/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,_O=()=>gE()||Math.min(screen.width,screen.height)<600,vO=()=>gO()?_O()?`iPhone`:`iPad`:_O()?`phone`:`tablet`,yO=()=>matchMedia(`(pointer: coarse)`).matches||gO(),bO=document.getElementById(`intro`);document.body.style.background=c7.space;var xO=()=>{},SO=function(e){let t=null,n=!1;function r(){let r=!n&&yO()&&innerWidth<innerHeight;if(r===t)return;let i=t===null;t=r,document.getElementById(`device`).textContent=vO(),document.body.classList.toggle(`upright`,t),i||e()}return document.getElementById(`anyway`).addEventListener(`click`,()=>{n=!0,r()}),addEventListener(`resize`,r),r(),{get upright(){return t}}}(()=>xO()),CO=()=>document.hidden||SO.upright,wO=d5.beats.find(e=>e.id===`fade`),TO=wO.start-.02,EO=`baseq-intro-seen`,ek=new URLSearchParams(``),tk={get seen(){try{return localStorage.getItem(EO)!==null}catch{return!1}},remember(){try{localStorage.setItem(EO,`1`)}catch{}}},nk=matchMedia(`(prefers-reduced-motion: reduce)`).matches,rk=!1,ik=e=>new Promise(t=>{setTimeout(t,e*1e3)}),ak=null,ok=!1,sk=function(){let e=null,t=null,n=1,r=null,i=!1,a=null,o=0,s=null,c=null,l=null;function u(){let t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=420,n.connect(t),[[ED,.055],[ED*1.004,.055],[eO,.03],[TD*2.003,.02],[nO,.012]].forEach(([t,r])=>{let i=e.createOscillator(),a=e.createGain();i.type=`triangle`,i.frequency.value=t,a.gain.value=r,i.connect(a).connect(n),i.start()});let r=e.createBufferSource(),i=e.createBuffer(1,iD*2,iD),a=d9(7),o=i.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=a()*2-1;r.buffer=i,r.loop=!0;let c=e.createBiquadFilter();c.type=`bandpass`,c.Q.value=.8;let l=e.createGain();l.gain.value=0,r.connect(c).connect(l).connect(t),r.start(),s={level:t,band:c,wind:l,quiet:null}}function d(){c={out:e.createGain(),room:e.createGain()};let t=e.createGain(),n=e.createWaveShaper();t.gain.value=.5,n.curve=Float32Array.from({length:4097},(e,t)=>{let n=(t/4096-.5)*4,r=Math.abs(n)-.8;return r<0?n:Math.sign(n)*(.8+.19*Math.tanh(r/.19))}),t.connect(n).connect(e.destination);let r=hO(e);r.output.gain.value=SD.length?cD:lD,c.out.connect(t),c.room.connect(r.input),r.output.connect(t)}let f=(t,n,r,i=0)=>t.setTargetAtTime(n,e.currentTime+i,r/3),p=()=>Math.min(e.outputLatency||e.baseLatency||0,.3);function m(t=.03){if(!a)return;let{source:n,level:r}=a;r.gain.cancelScheduledValues(e.currentTime),f(r.gain,0,t),n.stop(e.currentTime+t*3),a=null,o=0}function h(){l?.level.disconnect(),l=null}function g(r,i=r>.1){let a=e.createBufferSource(),o=e.createGain(),s=Math.max(r+p(),0);a.buffer=t,i?(o.gain.value=0,o.gain.linearRampToValueAtTime(n,e.currentTime+.015)):o.gain.value=n;let l=e.createGain(),[u,d]=dD,f=t=>e.currentTime+Math.max(t-s,0);return l.gain.setValueAtTime(1-dO(s,u,d),f(u)),s<d&&l.gain.linearRampToValueAtTime(0,f(d)),a.connect(o).connect(c.out),o.connect(l).connect(c.room),s<t.duration&&a.start(0,s),{source:a,level:o,began:e.currentTime-s}}async function _(){if(SD.length)try{({track:t,volume:n}=await mO(await SD[0]()));return}catch(e){console.warn(`This track could not be opened. Playing the built-in sound instead.`,e),SD.length=0}({track:t,volume:n}=await uO())}return{get on(){return i},get hasTrack(){return SD.length>0},prepare(){return r??=_()},async toggle(){(i=!i)?(navigator.audioSession&&(navigator.audioSession.type=`playback`),e||(e=new AudioContext({latencyHint:`interactive`}),d()),e.resume().catch(()=>{}),await(r??=_()),!s&&!SD.length&&u()):(m(.15),s&&(s.level.gain.cancelScheduledValues(e.currentTime),f(s.level.gain,0,.25),s.quiet=null))},jump(){e&&m()},peek(r){let a=performance.now();if(!i||!t||e.state!==`running`||r>=t.duration||a-(l?.at??0)<70)return;h();let{source:o,level:s}=g(r,!0);s.gain.setValueAtTime(n,e.currentTime+.09),s.gain.linearRampToValueAtTime(0,e.currentTime+.13),o.stop(e.currentTime+.14),l={level:s,at:a}},follow({film:n,over:r,waiting:c,time:l,speed:u,hidden:d}){if(!e)return;if(d){e.state===`running`&&(m(),e.suspend().catch(()=>{}));return}if(i&&e.state!==`running`){e.resume().catch(()=>{});return}if(!i||(n&&t&&l<t.duration?((o=a&&Math.abs(e.currentTime-a.began-l-p())>oD?o+1:0)>sD&&m(),a||=(h(),g(l)),a.heard=l):r&&a?.heard>=vD.blackAt||m(),!s))return;let _=n||c?0:1;if(s.quiet!==_){let t=l>=vD.blackAt,n=_&&s.quiet===0&&t?uD:0;s.quiet=_,s.level.gain.cancelScheduledValues(e.currentTime),f(s.level.gain,_,1.2,n)}if(!n){let t=Math.min(Math.abs(u)/2.5,1);s.wind.gain.setTargetAtTime(t*.16,e.currentTime,.08),s.band.frequency.setTargetAtTime(180+t*900,e.currentTime,.08)}}}}(),ck=function(e){let t=e=>document.getElementById(e),n={sound:t(`sound`),play:t(`play`),skip:t(`skip`),replay:t(`replay`),full:t(`full`)},r=t(`hint`),{style:i}=document.documentElement,a={text:s7.controls.text,behind:s7.controls.behind,letter:s7.logo.letter,q:s7.controls.active,space:c7.space};for(let[e,t]of Object.entries(a))i.setProperty(`--${e}`,t);n.sound.addEventListener(`pointerenter`,()=>e.aboutToHear(),{once:!0});let o=0;for(let[t,r]of Object.entries(n))r.addEventListener(`click`,()=>{t!==`sound`&&t!==`full`&&performance.now()-o<500||(t===`full`?l():e[t]())});let s=document.documentElement,c=()=>!!(document.fullscreenElement??document.webkitFullscreenElement);n.full.hidden=!(document.fullscreenEnabled??document.webkitFullscreenEnabled);function l(){return n.full.hidden?null:(c()?(document.exitFullscreen??document.webkitExitFullscreen).call(document):(s.requestFullscreen??s.webkitRequestFullscreen).call(s))?.then?.(()=>{if(c())return screen.orientation?.lock?.(`landscape`)}).catch(()=>{})}let u=()=>{n.full.setAttribute(`aria-pressed`,c()),n.full.querySelector(`span`).textContent=c()?`Exit full screen`:`Full screen`};for(let e of[`fullscreenchange`,`webkitfullscreenchange`])document.addEventListener(e,u);addEventListener(`keydown`,e=>{e.key.toLowerCase()!==`f`||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.matches?.(`input`)||l()});let d=``,f;return{canFill:!n.full.hidden,fill:()=>c()?null:Promise.race([l()??new Promise(()=>{}),new Promise(e=>{setTimeout(e,1500)})]),show({playing:e,finished:t,loading:r}){let i=`${e} ${t} ${r}`;if(i===d)return;d=i;let a=document.activeElement;n.play.hidden=e||t||r,n.skip.hidden=t,n.replay.hidden=!t,o=performance.now(),a?.hidden&&(t?n.replay:n.skip).focus({preventScroll:!0})},sound(e){n.sound.textContent=e?`Sound on`:`Sound off`,n.sound.setAttribute(`aria-pressed`,e)},loading(){clearTimeout(f),r.textContent=`Loading…`,r.classList.add(`shown`)},hint(e=7){let t=matchMedia(`(pointer: coarse)`).matches;r.innerHTML=`<b>Explore</b>${t?`Swipe up or down to move, sideways to look`:`Scroll to move, drag to look around`}`,r.classList.add(`shown`),clearTimeout(f),f=setTimeout(()=>r.classList.remove(`shown`),e*1e3)},hideHint(e=0){clearTimeout(f),f=setTimeout(()=>r.classList.remove(`shown`),e*1e3)}}}({async sound(){let e=sk.toggle();ck.sound(sk.on),await e},aboutToHear:()=>sk.prepare(),play:()=>ak?.play(),replay:()=>ak?.replay(),skip(){ok?dk.leave(ak.skip()):(rk=!0,dk.leave(ik(.3)),ck.loading(),ck.show({loading:!0,finished:!1,playing:!1}))}});ck.show({loading:!0,finished:!1,playing:!1});var lk,uk,dk=function({enter:e,ready:t,canFill:n,aboutToEnter:r}){let i=e=>document.getElementById(e),[a,o,s,c,l,u]=[`before`,`start`,`watch`,`here`,`notice`,`continue`].map(i),d=null,f=0,p=!1;t.catch(()=>{}),n||(s.textContent=`Watch`,c.hidden=!0);function m(e){f++,d=e,o.hidden=e!==`start`,l.hidden=e!==`notice`,a.hidden=!1,a.classList.remove(`shown`,`quick`),document.body.dataset.before=e,getComputedStyle(a.firstElementChild).opacity,a.classList.add(`shown`)}function h(){if(!d)return;f++,d=null;let e=a.contains(document.activeElement)&&document.activeElement.matches(`:focus-visible`);a.hidden=!0,delete document.body.dataset.before,e&&i(`skip`).focus({preventScroll:!0})}function g(){l.querySelector(`h2`).textContent=`Something went wrong`,i(`warning`).textContent=`The film couldn’t play on this device or connection.`,u.textContent=`Try again`,u.onclick=()=>location.reload(),m(`notice`)}async function _(e=null){u.textContent=`Continue`,m(`notice`);let n=f;u.focus({preventScroll:!0});let r=new Promise(e=>{u.onclick=e});if(await Promise.race([o7(10.6),r]),n!==f)return!1;let i=setTimeout(()=>{u.textContent=`Loading…`},300),o=await Promise.race([Promise.all([t,Promise.race([e,o7(i7)])]).then(()=>!0,()=>!1),o7(a7).then(()=>!1)]);return clearTimeout(i),n===f?o?(a.classList.remove(`shown`),await o7(1.1),n===f&&(p=!0,h(),!0)):(g(),!1):!1}return addEventListener(`keydown`,e=>{d&&e.stopImmediatePropagation()},{capture:!0}),s.addEventListener(`pointerenter`,r,{once:!0}),{get showing(){return d!==null},get warned(){return p},welcome(){m(`start`);let t=f;return new Promise(r=>{let i=n=>async()=>{if(t!==f)return;s.onclick=c.onclick=null;let{screen:i,sound:o}=e(n);a.classList.remove(`shown`),await Promise.all([o7(r7/2),i]),r(t===f&&await _(o))};s.onclick=i(n),c.onclick=i(!1)})},warn:_,fail:g,async leave(e){if(!d)return;let t=++f;a.classList.add(`quick`),a.classList.remove(`shown`),await e,t===f&&h()},close:h}}({canFill:ck.canFill,ready:new Promise((e,t)=>{lk=e,uk=t}),aboutToEnter:()=>sk.prepare(),enter:e=>{let t=e?ck.fill():null,n=sk.on?null:sk.toggle();return ck.sound(sk.on),{screen:t,sound:n}}}),fk=e=>{uk(e),rk&&dk.fail()};for(let e of[`error`,`unhandledrejection`])addEventListener(e,fk);var pk=ek.get(`t`),mk=pk===null&&!rk?dk.welcome():null,hk=function(){try{return new u5({antialias:!1,powerPreference:`high-performance`})}catch(e){throw document.body.classList.add(`no-film`),e}}(),gk=hk.domElement;bO.append(gk);var _k=`baseq-intro-lighter`,vk=!1;try{vk=sessionStorage.getItem(_k)!==null}catch{}var yk=!1;gk.addEventListener(`webglcontextlost`,()=>{if(!yk){if(yk=!0,document.hidden)document.addEventListener(`visibilitychange`,()=>location.reload(),{once:!0});else if(vk)ok&&lA.pause(),dk.fail();else{try{sessionStorage.setItem(_k,`1`)}catch{}setTimeout(()=>location.reload(),1500)}}}),bO.style.visibility=`hidden`;var bk=new c2(35,1,.05,1200);bk.rotation.order=`YXZ`;var xk=Math.PI/180,Sk={t:0},Ck={},wk={},Tk={side:0,down:0},Ek=await async function({small:e=!1}={}){let[t,n]=[b9,x9].map(t=>e?t.map(e=>Math.round(e*S9/4)*4):t),{projects:r}=l9,i=document.fonts.load(`900 100px "Inter Tight"`,r.map(e=>`${e.letterLabel??``}${e.label}`).join(``));await Promise.race([i.catch(()=>{}),new Promise(e=>{setTimeout(e,6e3)})]);let a=await Promise.all(r.map(e=>Promise.all((e.images??[]).map(w9)))),o=[],s=[],c=a.map((e,t)=>{let n=Math.max(e.length,3);return Array.from({length:n},(n,r)=>{let i=e[r];return s.push(i?-1:t),o.push(i??{index:t,version:r})-1})}),l=e=>s7.placeholders[e%s7.placeholders.length],u=(e,t,n,r)=>{r.image?T9(e,t,n,r.image,r.crop):v9(e,t,n,r.index,r.version,l(r.index))};return{projects:r,scenes:(l9.scenes??r.map(e=>e.id)).map(e=>r.findIndex(t=>t.id===e)).filter(e=>e>=0),pictures:eS(t,o,u),floors:eS(n,o,u),labels:eS(t,r.map(e=>e.letterLabel??e.label),tS,2),labelColours:r.map((e,t)=>{let{label:n,second:r,third:i}=l(t);return{fill:n,line:E9(n,r)>E9(n,i)?r:i}}),layersOf:c,labelOf:s}}({small:gE()||vk}),eA=function(e,{pictures:t,floors:n,labels:r,labelColours:i,labelOf:a,layersOf:o}){let s=new Cm;s.background=new Z(s7.walls.space);let c=cS.map(e=>wC(e,o)),l=e=>({value:new Z(e)}),u=()=>({value:new Float32Array(5)}),d=new lp(2,2,{type:cl,minFilter:el,magFilter:Tc,generateMipmaps:!0}),f=new lp(2,2,{samples:4,colorSpace:md,internalFormat:`RGBA8`,minFilter:Tc,magFilter:Tc});f.isXRRenderTarget=!0;let p=hC(),m={...p.uniforms,uPlaylist:{value:new Float32Array(c.flatMap(e=>Array.from({length:vC},(t,n)=>e[n]??0)))},uCount:{value:new Float32Array(c.map(e=>e.length))},uSettled:u(),uSilver:l(s7.logo.letter),uEdge:l(s7.logo.edgeLight),uRed:l(s7.logo.qGlow),uFrame:l(s7.walls.frame),uFloor:l(s7.walls.floor),uSlab:l(s7.walls.slabTop),uSpace:l(s7.walls.space),uBackground:l(s7.logo.background),uReflection:{value:d.texture},uScreen:{value:new J(1,1)},uMirror:{value:1},uSkip:{value:1},uTime:{value:0},uEnd:{value:0},uHalo:{value:0}},h=u(),g=u(),_=lC(),v=(e,t,n={},r={})=>{let i=new iy({glslVersion:bd,uniforms:{...m,...n},vertexShader:ew,fragmentShader:`${TC}${EC}${tw}${t}`,...r}),a=new C_(_[e],i);return a.name=e,a.frustumCulled=!1,a.matrixAutoUpdate=!1,s.add(a),a},y={blending:2,depthTest:!1,depthWrite:!1,side:2},b=oC(),x=new E_(Uint16Array.from(b.distances,e4.toHalfFloat),b.size,b.size,yl,cl);x.magFilter=x.minFilter=Tc,x.needsUpdate=!0,_.halo=new bv(b.half*2,b.half*2).rotateX(-Math.PI/2).translate(b.x,2.002,-b.y),v(`ground`,iw),v(`walls`,nw,{uPictures:{value:t},uShown:h,uLabels:{value:r},uLabelOf:{value:Float32Array.from({length:yC},(e,t)=>a[t]??-1)},uLabelFill:{value:Array.from({length:bC},(e,t)=>new Z(i[t]?.fill))},uLabelLine:{value:Array.from({length:bC},(e,t)=>new Z(i[t]?.line))}}).layers.enable(xC),v(`floors`,rw,{uPictures:{value:n},uShown:g});for(let[e,t]of[[`plateTop`,1],[`plateSides`,0],[`labsTop`,1],[`labsSides`,0]])v(e,ow,{uTop:{value:t}});let S=v(`halo`,sw,{uDistance:{value:x},uArea:{value:new Y(b.x,b.y,b.half)}},y),C=v(`edges`,aw,{uPictures:{value:n},uShown:g},y);[`ground`,`halo`,`plateTop`,`edges`].forEach((e,t)=>{s.getObjectByName(e).renderOrder=t-4});let w=new c2;w.rotation.order=`YXZ`,w.layers.set(xC);let T=new Z(0),E=new J,D=new iy({glslVersion:bd,side:2,vertexShader:`out float vFar; void main() { vec4 at = viewMatrix * vec4(position, 1.); vFar = -at.z; gl_Position = projectionMatrix * at; }`,fragmentShader:`precision highp float; in float vFar; layout(location = 0) out vec4 result; void main() { result = vec4(vFar, 0., 0., 1.); }`}),O=(e,t)=>e.reduce((e,n)=>e+SC((t-n)/gC.crossfade),0);return{async compile(t){let n=[];for(let r of[d,f])e.setRenderTarget(r),n.push(e.compileAsync(s,t));e.setRenderTarget(null),await Promise.all(n)},resize({mirror:t,skip:n}){e.getDrawingBufferSize(E),m.uScreen.value.copy(E),m.uSkip.value=n,d.setSize(Math.ceil(E.x*t),Math.ceil(E.y*t)),f.setSize(E.x,E.y)},distances(t,n){let{background:r}=s,i=[S.visible,C.visible];S.visible=C.visible=!1,s.background=null,s.overrideMaterial=D,e.setRenderTarget(n),e.setClearColor(T,0),e.clear(),e.render(s,t),e.setRenderTarget(null),s.overrideMaterial=null,s.background=r,[S.visible,C.visible]=i},render(t,n,r){if(cS.forEach((e,t)=>{h.value[t]=O(gC.walls[e],n),g.value[t]=O(gC.floors[e],n);let r=gC.leavesPictures[e],i=e===`Q`;m.uSettled.value[t]=CC(r,i?gC.qRedBy:r+gC.darkTakes,n)}),m.uTime.value=n,m.uEnd.value=CC(21.5,gC.settledBy,n),m.uHalo.value=CC(gC.leavesPictures.Q,gC.qRedBy,n),S.visible=m.uHalo.value>0,p.at(n,m.uHalo.value),C.visible=r.h>2,m.uMirror.value=1-CC(48,60,r.tilt),m.uMirror.value>0){w.position.set(t.position.x,-t.position.y,t.position.z),w.rotation.set(-t.rotation.x,t.rotation.y,-t.rotation.z),w.projectionMatrix.copy(t.projectionMatrix),w.projectionMatrixInverse.copy(t.projectionMatrixInverse);let n=s.background;s.background=null,e.setRenderTarget(d),e.setClearColor(T,0),e.clear(),e.render(s,w),s.background=n}return e.setRenderTarget(f),e.render(s,t),e.setRenderTarget(null),f.texture}}}(hk,Ek),tA=function(e,t,{upright:n=!1}={}){let{pictures:r,projects:i,scenes:a,layersOf:o,labelOf:s}=t,c=new l2(-1,1,1,-1,0,1),l=new bv(2,2),u=e=>({value:new Z(e)}),d=e=>({value:e}),f=0,p={x:0,y:0},m=e=>{if(!f||!e.tall)return e;let t={};for(let n of[`x`,`y`,`w`,`h`])t[n]=cT(e[n],e.tall[n],f);return t},h=new lp(1024,1024,{type:cl,minFilter:el,magFilter:Tc,wrapS:yc,wrapT:yc,generateMipmaps:!0,depthBuffer:!1}),g=(e,t)=>o[e][(i[e].sceneImages?.[t]??t+1)-1]??o[e][t],_={uNoise:d(h.texture),uPictures:d(r),uTime:d(0),uAspect:d(16/9),uInk:u(s7.panels.ink),uPaper:u(s7.panels.paper),uHot:u(s7.panels.hotLight),uPale:u(s7.panels.hotLight)},v=[],y=new J(2880,1620),b=new Cm,x=new Cm,S=new Cm,C=0,w=(e,t,n,r)=>{let i=new iy({glslVersion:bd,vertexShader:t,fragmentShader:n,uniforms:{..._,...r},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205}),a=new C_(l,i);return a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.renderOrder=C++,e.add(a),a};{let t=new Cm;w(t,fw,pw,{uPlace:d(new sp(0,0,1,1)),uTurn:d(0),uAspect:d(1)}),e.setRenderTarget(h),e.render(t,c),e.setRenderTarget(null)}let[T,E]=rT.becomesScene,D=[!1,!0].map(e=>CT(t,a,e=>g(e,1),e)),O=new Set,k=D[0],A=1,j=[],M=e=>k.findLastIndex(({cut:t},n)=>!n||e>=t-dT);function N(){for(let e=4;e>=0;e--){let t=w(b,hw,gw,{uPose:d(new sp),uTurn:d(0),uSheet:d(new J),uCells:d([]),uPrints:d([]),uTouch:d([]),uCount:d(0),uSlope:d(0),uAbove:d([new sp,new sp]),uAboveTurn:d(new J(9,9)),uSeed:d(0),uGain:d(1),uBlur:d(0),uFront:d(-9),uDeep:d(0),uPixel:d(0),uFade:d(0),uOpacity:d(1),uRim:d(1),uGutter:u(s7.panels.gutter),uOrange:u(s7.panels.orange),uWarmRed:u(s7.panels.warmRed),uDarkRed:u(s7.panels.darkRed),uCrimson:u(s7.layers.crimson),uLight:d(new J)});j.push(t),v.push({mesh:t,from:0,to:E,update(n,r){let i=M(n)-e;t.visible=i>=0,i>=0&&I(n,r,i)}})}}let P=(e,t)=>oT((e-t.cut+dT)/dT),F=(e,t,n)=>n.set(t.at[0],t.at[1],mT(e)*A,(1-P(e,t)**2)*.85/_.uAspect.value);function I(e,t,n,r=-1){let i=k[n],a=1/_.uAspect.value,o=r>=0?1:P(e,i);F(r>=0?Math.max(e,i.cut):e,i,t.uPose.value),t.uTurn.value=i.turn,t.uSheet.value=i.size,t.uCells.value=i.cells,t.uPrints.value=i.prints,t.uTouch.value=i.touch,t.uCount.value=i.count,t.uSlope.value=i.slope,t.uSeed.value=i.seed;let s=r>=0?r:o<1?1:1-(e-i.cut)/.014;t.uBlur.value=Math.max(s,0)*.42*a,t.uFront.value=o<1&&n?cT(1.25,-1.6,o)*a:-99,t.uGain.value=i.gain[+(s>.02)],t.uDeep.value=vT(e),t.uLight.value.set(...yT(e)),t.uPixel.value=2/(y.x*t.uPose.value.z),t.uFade.value=oT((e-T)/(E-T-.12)),t.uOpacity.value=1-sT(T+(E-T)*.35,E,e),t.uRim.value=.95*(1-.6*sT(uT-.1,uT+.3,e)),[0,1].forEach(i=>{let a=r>=0?null:k[n+1+i],o=a&&e>=a.cut;t.uAboveTurn.value.setComponent(i,o?a.turn:9),o&&F(e,a,t.uAbove.value[i])})}function L(e,t){let{first:n,turn:r}=k.at(-1),i=mT(e)*A,a=oT((e-uT)/.5);t.set((Math.cos(r)*n[0]-Math.sin(r)*n[1])*i,(Math.sin(r)*n[0]+Math.cos(r)*n[1])*i,a<1?.1+3.2*a**1.4:9)}let R=Object.values(s7.layers),ee=iT.scenes;a.slice(0,ee.length).forEach((e,t)=>{let r=ee[t],a=iT.colourTakesOver[t],o=t+1<ee.length?iT.colourTakesOver[t+1]+.35:aT.bandsGone,c=wT[t%wT.length],l={uColour:u(R[t%R.length]),uSeed:d(t*1.37+.4)},{name:f,description:h,label:_}=i[e],y=t=>g(e,t),x=e=>d(y(e)),S=t?[r+(a-r)*.3,a+.3]:[r-.9,r-.5],C=w(b,dw,vw,{...l,uLayer:x(0),uOpacity:d(0),uScale:d(1),uShift:d(new J)});v.push({mesh:C,from:S[0],to:o,update(e,n){n.uOpacity.value=sT(S[0],S[1],e),n.uScale.value=(.82+(e-r)*.075)*(t?1:function(e){let t=oT((e-uT)/(3-uT));return Math.exp(-1*((3-uT)/2*(1-t)**2+Math.max(uT-e,0)))}(e)),n.uShift.value.set(c*(.12+(e-r)*.03)-p.x*.25,.05-p.y*.25)}}),t===0&&N();let T=(e,t,n,{draw:r=()=>{},dx:i=0,dy:a=0}={})=>{let s=w(b,fw,t,{...l,uPlace:d(new sp),uTurn:d(e.turn??0),uOpacity:d(0),...n});v.push({mesh:s,from:e.at,to:o,update(t,n){let o=1/(e.near+lT*(t-e.at)),s=m(e);n.uPlace.value.set((s.x+i)*o+p.x*o,(s.y+a)*o+p.y*o,s.w*o,s.h*o),n.uHalf?.value.set(s.w,s.h),n.uOpacity.value=sT(e.at,e.at+.1,t),r(t,n)}})};TT(t,r,a).forEach((e,n)=>{let i=t===0&&e.version===1;i&&(e.solid=[r+.1,a+.05]),e.version===1&&s[y(1)]<0&&Object.assign(e,{x:c*.4,w:.7,h:.42,tall:{...e.tall,x:0,w:1.2,h:.72}});let o=()=>({uLayer:x(e.version),uSolid:d(0),uGaps:d(0),uShadow:d(0),uCrop:d(e.version===1?.94:.98),uHalf:d(new J(e.w,e.h)),uSeed:d(t*1.37+n*.53+.4),uBorn:d(new Y(0,0,9))}),l=(t,n)=>{n.uSolid.value=sT(e.solid[0],e.solid[1],t),n.uGaps.value=1-sT(e.at+.05,e.solid[1],t),i&&L(t,n.uBorn.value)};e.shadow&&T(e,yw,{...o(),uShadow:d(1)},{draw:(e,t)=>{l(e,t),t.uOpacity.value*=.55},dx:.035,dy:-.035}),T(e,yw,o(),{draw:l})});let E=w(b,dw,bw,{...l,uOpacity:d(0),uScale:d(1),uShift:d(new J)});v.push({mesh:E,from:r,to:o,update(e,n){n.uOpacity.value=sT(r,r+.25,e),n.uScale.value=.6+(e-r)*.6,n.uShift.value.set(c*.3-p.x*1.2,t*.4-p.y*1.2)}});let D=ET([f||`Project name`,h||`One-line description`].flatMap(e=>eE(e,n?18:24)),{font:`"Courier New", Courier, monospace`,size:72,colour:s7.panels.hotLight,spaced:!0}),O=Math.min(.5,D.grid.x*.026),k=((ee[t+1]??iT.lastTextBy)-r)*.62-.2,A=Math.min(1,D.grid.x*.056);if(T({x:-c*.52,y:.5,w:O,h:O/D.shape,near:1.14,at:r+.2,turn:-c*.06,tall:{x:-c*.06,y:1.52,w:A,h:A/D.shape}},xw,{uText:d(D.texture),uGrid:d(D.grid),uTyped:d(0),uCaption:d(0)},{draw:(e,t)=>{t.uTyped.value=(e-r-.2)/k*D.grid.x*D.grid.y}}),_){let e=ET([_],{font:`"Inter Tight", sans-serif`,size:150,colour:s7.walls.label}),t=.062;T({x:-c*.6,y:-.5,w:t*e.shape,h:t,near:1.12,at:r+.45,tall:{x:0,y:-1.62,w:t*1.9*e.shape,h:t*1.9}},xw,{uText:d(e.texture),uGrid:d(e.grid),uTyped:d(0),uCaption:d(1)})}});let te=new Z,ne=w(b,dw,Sw,{uColour:d(te),uSeed:d(.2),uOpacity:d(0),uFlare:d(new sp)}),re=R.map(e=>new Z(e));v.push({mesh:ne,from:rT.end-.1,to:aT.bandsGone,update(e,t){te.copy(re[0]);let n=0;iT.colourTakesOver.forEach((t,r)=>{te.lerp(re[r%re.length],sT(t-.2,t+.3,e)),n+=Math.exp(-(((e-t-.45)/.55)**2))}),t.uOpacity.value=sT(rT.end-.1,rT.end+.25,e),t.uFlare.value.set(-.24+.3*Math.sin(e*.7+1),(.16+.42*Math.min(n,1))*t.uOpacity.value,.3-.14*Math.sin(e*.9),-.5+.13*e)}});let[,ie,ae,oe]=Object.values(s7.streaks).map(e=>new Z(e)),se=d(new sp),ce=w(b,dw,Cw,{uBeam:se,uTip:d(0),uGlow:d(new Z(s7.streaks.clearingRed).lerp(new Z(s7.streaks.magenta),.4)),uDeepGlow:u(s7.streaks.clearingRed)}),le=e=>{let t=e-aT.start;return se.value.set(-(.2+.42*t-.1*t*t),.64-.95*t+.28*t*t,sT(0,.4,t)*(1+.05*Math.sin(e*37)+.04*Math.sin(e*61)),.45+1.75*t),-1.3+3.6*sT(-.15,.6,t)};v.push({mesh:ce,from:aT.start,to:aT.bandsGone,update:(e,t)=>{t.uTip.value=le(e)}});let ue=()=>({sharp:null,rows:new lp(2,96,{type:cl,minFilter:el,magFilter:Tc,generateMipmaps:!0,depthBuffer:!1})}),de=ue(),fe=ue(),pe=w(S,dw,Tw,{uSharp:d(null),uRows:d(96)}),me=w(x,eT,tT,{uScene:d(null),uSceneRows:d(de.rows.texture),uWall:d(null),uWallRows:d(fe.rows.texture),uViolet:d(ie),uBlue:d(ae),uPaleBlue:d(oe),uBeam:se,uScreen:d(new J),uFlow:d(0),uBands:d(0),uStretch:d(0),uTint:d(0),uToWall:d(0),uClear:d(0),uThin:d(0),uLevel:d(0)}),he=-1;function ge(t){pe.material.uniforms.uSharp.value=t.sharp,e.setRenderTarget(t.rows),e.render(S,c),e.setRenderTarget(null)}let _e=.12;function ve(e){let t=me.material.uniforms,{stretchStarts:n,fullStretch:r,wallColours:i,bandsGone:a}=aT,o=(t,n)=>oT((e-t)/(n-t)),s=e-n,c=.35;t.uFlow.value=s<c?s*s/(2*c):s-c/2,t.uStretch.value=o(n,r)**1.5,t.uBands.value=sT(n,n+.5,e),t.uTint.value=o(n+.25,i),t.uToWall.value=o(i-_e,i+.35),t.uClear.value=o(i-.08,a-.06),t.uThin.value=o(i,a),t.uLevel.value=sT(i-_e,a,e),le(Math.min(e,r))}function ye(e){_.uTime.value=e;for(let{mesh:t,from:n,to:r,update:i}of v)t.visible=e>=n&&e<r,t.visible&&i(e,t.material.uniforms)}function*z(){let t=k,n=new lp(160,90,{depthBuffer:!1}),r=new Uint8Array(57600),i=new Cm,[a]=j,o=a.material.uniforms;i.add(a),a.visible=!0;for(let[a,s]of t.entries()){if(k!==t)break;let l=t[a+1]?.cut??uT;e.setRenderTarget(n),[0,1].forEach(t=>{let u=t?s.cut:(s.cut+l)/2,d=_T(u)*(t?.88:1);_.uTime.value=u;for(let l=0;l<5;l++){I(u,o,a,t),e.clear(),e.render(i,c),e.readRenderTargetPixels(n,0,0,160,90,r);let l=0;for(let e=0;e<r.length;e+=4)l+=r[e]*.2126+r[e+1]*.7152+r[e+2]*.0722;let f=Math.max(l/3672e3,.01);if(Math.abs(f/d-1)<.01)break;s.gain[t]=Math.min(Math.max(s.gain[t]*d/f,.2),3.5)}}),e.setRenderTarget(null),yield}n.dispose(),b.add(a),k===t&&O.add(t)}let be=aT.wallColours-_e,B=!1,V=16/9;function H(e){_.uAspect.value=e,f=oT((1-e)/.4),k=D[+(e<1)],A=Math.min(1,1/e/(e<1?1.95:.545))}return{async prepare(t,n){await Promise.all([b,S,x].map(t=>e.compileAsync(t,c)));for(let e of[!1,!0]){let r=()=>V<1===e;for(;!O.has(D[Number(e)])&&(n||r());){H(r()?V:1/V);for(let e of z())await t()}}H(V),B=!0},ends:aT.bandsGone,resize(t){if(V=t,H(t),e.getDrawingBufferSize(y),B&&!O.has(k))for(let e of z());me.material.uniforms.uScreen.value.copy(y),de.sharp?.dispose(),de.sharp=new o1(y.x,y.y),de.sharp.minFilter=de.sharp.magFilter=Tc;for(let e of[de,fe])e.rows.setSize(Math.ceil(y.x/2),96);me.material.uniforms.uScene.value=de.sharp,he=-1},lookAround(e,t){(e!==p.x||t!==p.y)&&(Object.assign(p,{x:e,y:t}),he=-1)},render(t,n){if(t<aT.stretchStarts){ye(t),e.render(b,c);return}let r=Math.min(t,aT.fullStretch);r!==he&&(ye(r),e.render(b,c),e.copyFramebufferToTexture(de.sharp),ge(de),he=r),t>=be&&(fe.sharp=n(),me.material.uniforms.uWall.value=fe.sharp,ge(fe)),_.uTime.value=t,ve(t),e.render(x,c)}}}(hk,Ek,{upright:innerWidth<innerHeight&&!yO()}),nA=function(e,t,{strength:n=1}={}){let r=new l2(-1,1,1,-1,0,1),i=new bv(2,2),a=(t,n,a)=>{let o={uPicture:{value:null},...n},s=new C_(i,new iy({glslVersion:bd,vertexShader:e9,fragmentShader:t,uniforms:o,depthTest:!1,depthWrite:!1,blending:0,...a}));s.frustumCulled=!1;let c=new Cm;return c.add(s),{uniforms:o,draw(t){e.setRenderTarget(t),e.render(c,r)}}},o=e=>({value:e}),s=new lp(2,2,{type:cl,format:yl,minFilter:Sc,magFilter:Sc}),c=x7.map(()=>new lp(2,2,{type:cl,minFilter:Tc,magFilter:Tc,depthBuffer:!1})),l=a(n9,{uStep:o(new J),uMetal:o(0)}),u=a(r9,{uStep:o(new J)}),d=a(i9,{uStep:o(new J)},{blending:2,transparent:!0}),f=a(a9,{uGlowing:o(c[0].texture),uDistance:o(s.texture),uSpecks:o(o9()),uOpens:o(new fp),uCloses:o(new fp),uReach:o(new J),uAspect:o(1),uMoving:o(0),uFocus:o(1),uSoft:o(0),uGlow:o(0),uGrain:o(0),uMoment:o(0),uShift:o(0),uTall:o(1),uSamples:o(24)}),p=new J,m=null,h=new c2;h.rotation.order=`YXZ`;let g={};function _(e,t,n,r){n7(n,t.aspect,r,g),h.position.set(g.x,g.h,-g.y),h.rotation.set(-g.tilt*m7,-g.heading*m7,g.roll*m7),h.updateMatrixWorld(),e.copy(t.projectionMatrix).multiply(h.matrixWorldInverse).multiply(t.matrixWorld)}function v(){l.uniforms.uPicture.value=f.uniforms.uPicture.value,l.uniforms.uStep.value.set(1/c[0].width,1/c[0].height),l.draw(c[0]);for(let e=1;e<c.length;e++)u.uniforms.uPicture.value=c[e-1].texture,u.uniforms.uStep.value.set(.5/c[e].width,.5/c[e].height),u.draw(c[e]);e.autoClear=!1;for(let e=c.length-1;e>0;e--)d.uniforms.uPicture.value=c[e].texture,d.uniforms.uStep.value.set(1/c[e].width,1/c[e].height),d.draw(c[e-1]);e.autoClear=!0}return{resize({samples:t}){e.getDrawingBufferSize(p),m?.dispose(),m=new o1(p.x,p.y),m.minFilter=m.magFilter=Tc;let n=p.x/p.y;f.uniforms.uAspect.value=n,f.uniforms.uTall.value=p.y,f.uniforms.uSamples.value=t,s.setSize(Math.ceil(p.x/2),Math.ceil(p.y/2)),c.forEach((e,t)=>e.setSize(Math.max(Math.round(x7[t]*n),1),x7[t]))},render(r,i,a,o,u){let d=f.uniforms;r||e.copyFramebufferToTexture(m),d.uPicture.value=r??m;let p=w7(u7.bandsGone,u7.bandsGone+.7,a)*n,h=h7*p*Math.min(Math.abs(u),2);if(d.uSoft.value=_7*p*(1-w7(d7.eyePassesWallTops+.6,d7.lettersClear,a)),d.uMoving.value=+(h>0||d.uSoft.value>0),d.uMoving.value){t.distances(i,s),_(d.uOpens.value,i,a-h/2,o),_(d.uCloses.value,i,a+h/2,o);let e=Math.tan(i.fov*m7/2);d.uReach.value.set(e*i.aspect,e),d.uFocus.value=E7(a),d.uShift.value=Math.floor(a*60)%64}d.uGlow.value=v7*n*(.4+.6*w7(l7.end,l7.end+1.5,a))/c.length,l.uniforms.uMetal.value=y7*w7(f7.S,p7,a),d.uGlow.value>0&&v(),d.uGrain.value=b7*n*(.45+.55*w7(u7.wallColours,u7.bandsGone,a))*Math.min(Math.abs(u),1),d.uMoment.value=Math.floor(a*24)%97,f.draw(null)}}}(hk,eA,{strength:Number(ek.get(`lens`)??1)});hk.info.autoReset=!1;var rA=-1;function iA(){let{t:e}=Sk,t=ak?.look??Tk;n7(e,bk.aspect,t,Ck),bk.position.set(Ck.x,Ck.h,-Ck.y),bk.rotation.set(-Ck.tilt*xk,-Ck.heading*xk,Ck.roll*xk),e<tA.ends&&(E5(e,wk),tA.lookAround(-t.side/wk.side*.16,t.down/wk.down*.1)),hk.info.reset();let n=e>=wO.blackAt&&ak?.mode===`auto`;if(gk.style.visibility=n?`hidden`:`visible`,!n){let n=()=>eA.render(bk,e,Ck),r=e<tA.ends?tA.render(e,n):n();nA.render(r,bk,e,t,ak?.pace??1)}hk.info.render.calls,rA=e}var aA=``;function oA(){let e=bO.clientWidth,t=bO.clientHeight,n=[e,t,devicePixelRatio,sA.now.sharpness].join();n!==aA&&e&&t&&(aA=n,hk.setPixelRatio(Math.min(devicePixelRatio,sA.now.sharpness)),hk.setSize(e,t),eA.resize(sA.now),nA.resize(sA.now),tA.resize(e/t),bk.aspect=e/t,bk.fov=w5(bk.aspect),bk.updateProjectionMatrix(),rA=-1)}var sA=function(e){let t=gE()?2:0,n=0,r=[],i=0,a=!1,o=e=>[...e].sort((e,t)=>e-t)[e.length>>1],s=n=>{t=n,r=[],e()};return{get now(){return uE[t]},async measure(e){for(;await e()>hE&&t<uE.length-1;)s(t+1)},lightest(){s(uE.length-1)},rest(){n=0,r=[]},frame(e){let c=e-n;if(n=e,a||c>250||(r.push(c),r.length<fE&&(r.length<12||r.reduce((e,t)=>e+t)<pE)))return;let l=o(r.slice(Math.min(r.length>>2,8)));r=[],i&&l>i*.92&&l<mE?(a=!0,s(t-1)):l>dE&&t<uE.length-1?(i=l,s(t+1)):i=0}}}(oA);vk&&sA.lightest(),vc.ticker.lagSmoothing(0);var cA=vc.timeline({paused:!0,onComplete:()=>ak.finish(.8)});cA.to(Sk,{t:d5.duration,duration:d5.duration,ease:`none`});var lA={get time(){return cA.time()},get playing(){return!cA.paused()&&cA.progress()<1},play(){CO()?pA=!0:(cA.progress()===1&&cA.time(0),vc.ticker.tick(),cA.play())},pause(){cA.pause()},seek(e){cA.time(Math.min(Math.max(e,0),d5.duration)),Sk.t=cA.time(),rA=-1,sk.jump()}},uA=new Set;function dA(){lA.play(),fA()}ak=function({root:e,film:t,last:n,fade:r,begin:i,reached:a,changed:o,moved:s,stillOnly:c}){let l=oE({last:n}),u=`auto`,d=null,f=!1,p=c,m=0,h=!1,g=!1,_=0,v=0,y=t=>{u=t,e.parentElement.classList.toggle(`exploring`,u===`explore`&&!p),o()};function b(){t.pause(),d=null,f=!0,l.straighten(),l.start(n),_=0,g=!0,a(),y(`explore`)}async function x(e,t=0,n=.9,i=.3){h||(h=!0,await r(0,i),e(),h=!1,v=performance.now()+t*1e3,r(1,n,t))}function S(){h||performance.now()>=v||(v=0,r(1,.6))}function C(){if(S(),h||u===`explore`||p)return;if(u===`auto`&&t.time>=n){w();return}if(g=!0,u===`glide`){l.start(l.time),y(`explore`);return}let{playing:e,time:r}=t;t.pause(),(e||d===null)&&(d=r),l.start(r,+!!e),y(`explore`)}function w(e=0){e?x(b,e,2,0):x(b)}let T={skip:()=>x(b),replay:()=>x(()=>{f=!1,p=!1,d=null,l.straighten(),t.seek(0),u=`auto`,i(),y(`auto`)}),play(){h||(u===`explore`&&d!==null?(l.glideTo(d),y(`glide`)):u===`auto`&&(t.play(),o()))}},E=e=>{S(),u===`explore`&&!p&&!h&&(l.move(e),g=!0,s(`path`))},D=(e,t)=>{S(),u===`explore`&&!p&&!h&&(l.turn(e,t),g=!0,s(`look`))},O=()=>w5(e.clientWidth/e.clientHeight)/e.clientHeight;e.addEventListener(`wheel`,t=>{if(t.ctrlKey)return;t.preventDefault();let n=t.deltaY*(t.deltaMode===1?16:t.deltaMode===2?e.clientHeight:1);u!==`explore`&&Math.abs(n)>2&&(C(),m=performance.now()+lE),performance.now()>m&&E(n*sE)},{passive:!1});let k=null;e.addEventListener(`pointerdown`,t=>{t.isPrimary&&!t.button&&(C(),e.setPointerCapture(t.pointerId),e.classList.add(`dragging`),k={id:t.pointerId,x:t.clientX,y:t.clientY,does:t.pointerType===`mouse`?`look`:null,speed:0,at:t.timeStamp})}),e.addEventListener(`pointermove`,t=>{if(k?.id!==t.pointerId)return;let[n,r]=[t.clientX-k.x,t.clientY-k.y];if(!k.does){if(Math.hypot(n,r)<8)return;k.does=Math.abs(r)>Math.abs(n)?`path`:`look`}if(k.does===`look`)D(-n*O(),-r*O());else{let n=-r/e.clientHeight*cE;E(n);let i=Math.max(t.timeStamp-k.at,1)/1e3;k.speed=k.speed*.6+n/i*.4}Object.assign(k,{x:t.clientX,y:t.clientY,at:t.timeStamp})});let A=t=>{k?.id===t.pointerId&&(k.does===`path`&&t.type===`pointerup`&&t.timeStamp-k.at<60&&E(Math.min(Math.max(k.speed*.3,-1.5),1.5)),k=null,e.classList.remove(`dragging`))};e.addEventListener(`pointerup`,A),e.addEventListener(`pointercancel`,A);let j={ArrowDown:[.5],ArrowUp:[-.5],PageDown:[2],PageUp:[-2],ArrowLeft:[0,-8],ArrowRight:[0,8]};return addEventListener(`keydown`,e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches?.(`input`))return;if(e.key===`Escape`){(document.fullscreenElement??document.webkitFullscreenElement)||C();return}let[t,n]=j[e.key]??[];t!==void 0&&(u===`explore`?(e.preventDefault(),t?E(t):D(n,0)):t&&C())}),{...T,showLogo:b,finish:w,get mode(){return u},get finished(){return f},get time(){return u===`auto`?t.time:l.time},get look(){return l.look},get pace(){return u===`auto`?1:_},step(e){if(u===`auto`||!g&&u===`explore`)return!1;let n=l.time,r=l.step(e);return _=e?(l.time-n)/e:0,r===`arrived`?(t.seek(d),d=null,t.play(),y(`auto`)):g=r===`moving`,!0},reset(){l.straighten(),f=!1,d=null,p=!1,y(`auto`)}}}({root:bO,film:lA,last:TO,stillOnly:nk,async begin(){(dk.warned||await dk.warn())&&dA()},reached:()=>tk.remember(),async fade(e,t,n=0){gk.style.transition=`opacity ${t}s ${n}s`,gk.style.opacity=e,getComputedStyle(gk).opacity,await ik(t)},changed:()=>{if(!ak)return;let{mode:e,finished:t}=ak;ck.show({playing:e===`glide`||lA.playing,finished:t,loading:dk.showing}),e===`explore`&&!(nk&&t)?ck.hint():ck.hideHint()},moved:e=>{uA.add(e),uA.size===2&&ck.hideHint(1.5)}});var fA=()=>ck.show({playing:ak.mode===`glide`||lA.playing,finished:ak.finished,loading:dk.showing});window.intro={duration:d5.duration,get time(){return Sk.t},get playing(){return lA.playing},get mode(){return ak.mode},play(){dk.close(),ak.reset(),lA.play(),fA()},pause(){lA.pause(),fA()},seek(e){dk.close(),ak.reset(),lA.seek(e),sk.peek(Sk.t),iA(),fA()}};var pA=!1,mA=CO();xO=()=>{sA.rest(),CO()!==mA&&((mA=CO())?(pA=lA.playing,lA.pause(),sk.follow({hidden:!0})):pA&&(pA=!1,lA.play(),fA()))},document.addEventListener(`visibilitychange`,xO);var hA=0,gA=performance.now(),_A=gA,vA=Sk.t;addEventListener(`resize`,oA),oA();var yA=()=>new Promise(e=>{setTimeout(e)}),bA=e=>{Sk.t=e,iA()},xA=hk.getContext(),SA=()=>xA.readPixels(0,0,1,1,xA.RGBA,xA.UNSIGNED_BYTE,new Uint8Array(4));await tA.prepare(yA,yO()),await eA.compile(bk);for(let e of[27,16,12.2,11.6,11,10.2,9.5,5.9,2.64,.04])bA(e),SA(),await yA();yO()&&await sA.measure(async()=>{let e=0;for(let t of[1.5,5.9,8.95,14.2,20.4]){let n=1/0;for(let e=0;e<4;e++){let r=performance.now();bA(t+e/60),SA(),n=Math.min(n,performance.now()-r)}e=Math.max(e,n),await yA()}return e}),bA(0),SA();for(let e of[Ek.pictures,Ek.floors,Ek.labels])e.image.data=null;ok=!0;for(let e of[`error`,`unhandledrejection`])removeEventListener(e,fk);bO.style.visibility=``,_A=gA=performance.now(),vc.ticker.add(function(){let e=performance.now(),t=Math.min((e-_A)/1e3,.1);_A=e,ak.step(t)&&(Sk.t=ak.time,rA=-1),!sk.on&&lA.playing&&ak.mode===`auto`&&Sk.t>wO.blackAt+.8&&ak.finish(.01),sk.follow({film:lA.playing,over:ak.finished||cA.progress()===1,waiting:dk.showing,time:Sk.t,speed:t?(Sk.t-vA)/t:0,hidden:CO()}),vA=Sk.t,Sk.t===rA?sA.rest():(iA(),sA.frame(e)),hA++,e-gA>=500&&(Math.round(hA*1e3/(e-gA)),hA=0,gA=e)}),lk(),sk.prepare(),pk===null?rk?ak.showLogo():(fA(),mk.then(e=>{e&&dA()})):window.intro.seek(Number(pk));