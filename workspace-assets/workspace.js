'use strict';
const $=id=>document.getElementById(id);
const fields=()=>Array.from(document.querySelectorAll('#tool-form [data-field]'));
const vals=()=>fields().map(e=>e.value);
const fmt=n=>{if(!Number.isFinite(n))throw Error('Result is outside the supported numeric range.');return Number(n.toFixed(8)).toLocaleString('en-US',{maximumFractionDigits:8});};
const num=v=>{if(!String(v).trim()||!Number.isFinite(Number(v)))throw Error('Enter valid numeric values.');return Number(v);};
const requireThat=(ok,msg)=>{if(!ok)throw Error(msg);};
const pairs=(v,count=2)=>{const r=v.trim().split(/\r?\n/).filter(x=>x.trim()).map(x=>x.split(',').map(y=>y.trim()));requireThat(r.length&&r.every(x=>x.length===count),'Use exactly '+count+' comma-separated values on each non-empty line.');return r;};
const sum=a=>a.reduce((x,y)=>x+y,0);
const download=(data,name,type='text/plain;charset=utf-8')=>{const a=document.createElement('a');const url=URL.createObjectURL(new Blob([data],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
const dateVal=v=>{requireThat(/^\d{4}-\d{2}-\d{2}$/.test(v),'Choose both dates.');return Date.parse(v+'T00:00:00Z');};
function parseCSV(s){
 s=s.replace(/^\uFEFF/,'');requireThat(s.length<=2000000,'Limit CSV input to two million characters.');
 let rows=[],row=[],field='',quoted=false,closed=false;
 function push(){row.push(field);field='';closed=false;}
 function newline(){push();rows.push(row);row=[];}
 for(let i=0;i<s.length;i++){let c=s[i];
 if(quoted){if(c==='"'){if(s[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
 if(c===','){push();continue;}
 if(c==='\r'||c==='\n'){if(c==='\r'&&s[i+1]==='\n')i++;newline();continue;}
 if(closed)throw Error('Unexpected character after closing quote.');
 if(c==='"'){requireThat(!field,'Quote must start a CSV field.');quoted=true;}else field+=c;
 }
 requireThat(!quoted,'Unclosed quoted field.');if(field||row.length||closed)newline();return rows;
}
async function compute(op,v){
 const n=i=>num(v[i]), positive=(x,msg='Enter values greater than zero.')=>requireThat(x>0,msg), nonnegative=(...x)=>requireThat(x.every(a=>a>=0),'Values must not be negative.');
 switch(op){
 case 'template-edit':return v[0];
 case 'document': {
  requireThat(v.some(x=>x.trim()),'Enter at least one field.');
  const title=$('tool-title').textContent;
  if(document.body.dataset.slug==='email') return 'To: '+v[0]+'\nSubject: '+v[1]+'\n\n'+[v[2],v[3],v[4],v[5],v[6]].filter(Boolean).join('\n\n');
  return title.toUpperCase()+'\n\n'+fields().map((e,i)=>v[i].trim()?e.dataset.label+'\n'+v[i].trim():'').filter(Boolean).join('\n\n');
 }
 case 'gpa':case 'grades':{const p=pairs(v[0]).map(r=>r.map(num));let max=op==='gpa'?n(1):100;positive(max);requireThat(p.every(([a,b])=>op==='gpa'?a>0&&b>=0&&b<=max:b>0&&a>=0&&a<=100),'Check the weights and grade scale.');const w=sum(p.map(r=>r[op==='gpa'?0:1]));return (op==='gpa'?'Weighted GPA: ':'Weighted score: ')+fmt(sum(p.map(r=>r[0]*r[1]))/w)+(op==='gpa'?' / '+fmt(max):'%')+'\nTotal weight: '+fmt(w);}
 case 'attendance':{let a=n(0),b=n(1),t=n(2);requireThat(Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>0&&a<=b&&t>=0&&t<=100,'Enter valid whole class counts and target 0–100%.');let r=a/b*100;return 'Attendance: '+fmt(r)+'%\n'+(r>=t?'Target reached.':t===100?'100% is not reachable after a missed class.':'Attend the next '+Math.ceil((t*b-100*a)/(100-t))+' classes without absence.');}
 case 'timesheet':{let p=pairs(v[0]).map(r=>r.map(num));requireThat(p.every(([h,b])=>h>=b&&b>=0&&h<=24),'Each day must be between 0 and 24 hours, with breaks no longer than work time.');return 'Net work hours: '+fmt(sum(p.map(([h,b])=>h-b)));}
 case 'invoice':{let p=pairs(v[4],3).map(([d,q,u])=>[d,num(q),num(u)]);requireThat(p.every(([d,q,u])=>d&&q>0&&u>=0),'Enter description, positive quantity and nonnegative price.');let t=n(5);nonnegative(t);let sub=sum(p.map(([d,q,u])=>q*u));return ['INVOICE / QUOTATION',v[0], 'Customer: '+v[1],'Reference: '+v[2],...p.map(([d,q,u])=>d+' — '+fmt(q)+' × '+fmt(u)+' = '+v[3]+' '+fmt(q*u)),'Subtotal: '+v[3]+' '+fmt(sub),'Tax: '+fmt(sub*t/100),'Total: '+v[3]+' '+fmt(sub*(1+t/100))].join('\n');}
 case 'percentage':return fmt(n(0))+'% of '+fmt(n(1))+' = '+fmt(n(0)*n(1)/100)+'\nRatio: '+(n(1)===0?'undefined (zero denominator)':fmt(n(0)/n(1)*100)+'%');
 case 'discount':{let p=n(0),d=n(1);requireThat(p>=0&&d>=0&&d<=100,'Use a nonnegative price and discount 0–100%.');return 'Saving: '+fmt(p*d/100)+'\nFinal price: '+fmt(p*(1-d/100));}
 case 'loan':{let p=n(0),r=n(1)/1200,m=n(2);nonnegative(p,r);requireThat(Number.isInteger(m)&&m>0&&m<=1200,'Enter 1–1200 whole months.');let payment=r?p*r/(-Math.expm1(-m*Math.log1p(r))):p/m;return 'Estimated monthly payment: '+fmt(payment)+'\nTotal paid: '+fmt(payment*m)+'\nInterest: '+fmt(payment*m-p)+'\nExcludes fees and taxes.';}
 case 'salary':{let a=n(0),h=n(1);nonnegative(a);positive(h);return 'Monthly gross: '+fmt(a/12)+'\nWeekly gross: '+fmt(a/52)+'\nHourly gross: '+fmt(a/52/h);}
 case 'overtime':{let a=n(0),b=n(1),c=n(2);nonnegative(a,b,c);return 'Overtime pay: '+fmt(a*b*c);}
 case 'date-difference':return 'Calendar days (end minus start): '+fmt((dateVal(v[1])-dateVal(v[0]))/86400000);
 case 'unit':{let m={m:1,km:1000,ft:.3048,in:.0254,mi:1609.344};return fmt(n(0)*m[v[1]]/m[v[2]])+' '+v[2];}
 case 'temperature':{let a=n(0),c=v[1]==='C'?a:v[1]==='F'?(a-32)*5/9:a-273.15;requireThat(c>=-273.150000001,'Temperature cannot be below absolute zero.');return fmt(v[2]==='C'?c:v[2]==='F'?c*9/5+32:c+273.15)+' °'+v[2];}
 case 'average':{let a=v[0].trim().split(/[,\s]+/).map(num).sort((a,b)=>a-b),l=a.length;return 'Count: '+l+'\nSum: '+fmt(sum(a))+'\nMean: '+fmt(sum(a)/l)+'\nMedian: '+fmt((a[Math.floor((l-1)/2)]+a[Math.floor(l/2)])/2)+'\nRange: '+fmt(a[l-1]-a[0]);}
 case 'interest':{let a=n(0),b=n(1),c=n(2);nonnegative(a,b,c);return 'Interest: '+fmt(a*b*c/100)+'\nTotal: '+fmt(a*(1+b*c/100));}
 case 'word-count':{let w=v[0].trim()?v[0].trim().split(/\s+/u).length:0;return 'Words: '+w+'\nCharacters (Unicode code points): '+[...v[0]].length+'\nLines: '+(v[0]?v[0].split(/\r?\n/).length:0)+'\nReading time (~200 words/min): '+fmt(w/200)+' minutes';}
 case 'uppercase':return v[0].toUpperCase();case 'lowercase':return v[0].toLowerCase();case 'title-case':return v[0].toLowerCase().replace(/(^|\s)(\p{L})/gu,(_,a,b)=>a+b.toUpperCase());
 case 'clean-lines':return [...new Set(v[0].split(/\r?\n/).map(x=>x.trim()).filter(Boolean))].join('\n');
 case 'reverse-lines':return v[0].split(/\r?\n/).reverse().join('\n');
 case 'diff':{let a=v[0].split(/\r?\n/),b=v[1].split(/\r?\n/);return Array.from({length:Math.max(a.length,b.length)},(_,i)=>a[i]===b[i]?'':('Line '+(i+1)+'\n− '+(a[i]??'(absent)')+'\n+ '+(b[i]??'(absent)'))).filter(Boolean).join('\n\n')||'Texts match.';}
 case 'json-format':return JSON.stringify(JSON.parse(v[0]),null,2)+'\n\nMinified:\n'+JSON.stringify(JSON.parse(v[0]));
 case 'base64-encode':{let a=new TextEncoder().encode(v[0]);let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.slice(i,i+8192));return btoa(s);}
 case 'base64-decode':return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(v[0]),c=>c.charCodeAt(0)));
 case 'url-encode':return encodeURIComponent(v[0]);case 'url-decode':return decodeURIComponent(v[0]);
 case 'uuid':{let c=n(0);requireThat(Number.isInteger(c)&&c>=1&&c<=100,'Enter a whole count 1–100.');return Array.from({length:c},()=>crypto.randomUUID()).join('\n');}
 case 'cidr':{let m=v[0].trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);requireThat(m&&m.slice(1,5).every(x=>Number(x)<=255)&&Number(m[5])<=32,'Use valid IPv4/CIDR, e.g. 192.168.1.10/24.');let ip=m.slice(1,5).reduce((a,b)=>a*256+Number(b),0),prefix=Number(m[5]),size=2**(32-prefix),net=Math.floor(ip/size)*size, dotted=x=>[24,16,8,0].map(s=>(x>>>s)&255).join('.');return 'Network: '+dotted(net)+'/'+prefix+'\nBroadcast / last address: '+dotted(net+size-1)+'\nSubnet mask: '+dotted(2**32-size)+'\nTotal addresses: '+fmt(size)+'\nTraditional usable host count: '+(prefix>=31?'Depends on /31 or /32 use':fmt(size-2));}
 case 'xml-check':{let x=new DOMParser().parseFromString(v[0],'application/xml');return x.querySelector('parsererror')?'Invalid XML: '+x.querySelector('parsererror').textContent:'Well-formed XML. Root element: '+x.documentElement.nodeName;}
 case 'cron':{let ranges=[[0,59],[0,23],[1,31],[1,12],[0,7]];requireThat(v.every((x,i)=>x==='*'||(/^\d+$/.test(x)&&Number(x)>=ranges[i][0]&&Number(x)<=ranges[i][1])),'Use * or a valid integer in each field.');return v.join(' ')+'\nStandard five-field cron. Runs in scheduler timezone; day-of-month/day-of-week semantics vary.';}
 case 'sha256':return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v[0])))].map(x=>x.toString(16).padStart(2,'0')).join('');
 case 'required-final':{let c=n(0),w=n(1),t=n(2);requireThat(c>=0&&c<=100&&t>=0&&t<=100&&w>0&&w<=100,'Enter percentages in 0–100; exam weight must be positive.');let x=(t-c*(1-w/100))/(w/100);return 'Required final exam score: '+fmt(Math.max(0,x))+'%'+(x>100?' (target is not achievable with this weighting)':'');}
 case 'marks-percent':{let a=n(0),b=n(1);requireThat(b>0&&a>=0&&a<=b,'Marks must be between zero and maximum.');return fmt(a/b*100)+'%';}
 case 'study-hours':{let a=n(0),b=n(1),c=n(2);requireThat(a>=0&&b>=0&&b<=7&&c>=0&&c<=24,'Check weeks, days and hours.');return 'Study hours: '+fmt(a*b*c);}
 case 'reading-plan':{let a=n(0),b=n(1);nonnegative(a);positive(b);return 'Average pages per day: '+fmt(a/b)+'\nWhole-page daily target: '+Math.ceil(a/b);}
 case 'percent-change':{let a=n(0),b=n(1);positive(a);return 'Change: '+fmt((b-a)/a*100)+'%';}
 case 'vat':case 'reverse-vat':{let a=n(0),b=n(1);nonnegative(a,b);let net=op==='vat'?a:a/(1+b/100),gross=net*(1+b/100);return 'Net: '+fmt(net)+'\nTax: '+fmt(gross-net)+'\nTotal: '+fmt(gross);}
 case 'markup':{let a=n(0),b=n(1);positive(a);positive(b);return 'Gross profit: '+fmt(b-a)+'\nMarkup: '+fmt((b-a)/a*100)+'%\nGross margin: '+fmt((b-a)/b*100)+'%';}
 case 'break-even':{let a=n(0),b=n(1),c=n(2);nonnegative(a,b,c);requireThat(b>c,'Selling price must exceed variable cost.');return 'Contribution per unit: '+fmt(b-c)+'\nBreak-even units: '+fmt(Math.ceil(a/(b-c)));}
 case 'compound-interest':{let a=n(0),b=n(1),c=n(2),d=n(3);nonnegative(a,b,c);requireThat(Number.isInteger(d)&&d>0&&d<=366,'Compounds per year must be an integer 1–366.');let x=a*Math.pow(1+b/100/d,d*c);return 'Ending amount: '+fmt(x)+'\nGrowth: '+fmt(x-a);}
 case 'savings-target':{let a=n(0),b=n(1),c=n(2);nonnegative(a,b);positive(c);return 'Remaining target: '+fmt(Math.max(0,a-b))+'\nMonthly savings: '+fmt(Math.max(0,a-b)/c);}
 case 'split-bill':{let a=n(0),b=n(1),c=n(2);nonnegative(a,b);requireThat(Number.isInteger(c)&&c>0,'Enter a positive whole number of people.');return 'Total: '+fmt(a*(1+b/100))+'\nPer person: '+fmt(a*(1+b/100)/c);}
 case 'fuel-cost':{let a=n(0),b=n(1),c=n(2);nonnegative(a,b,c);return 'Fuel litres: '+fmt(a*b/100)+'\nEstimated cost: '+fmt(a*b*c/100);}
 case 'speed':{let a=n(0),b=n(1);nonnegative(a);positive(b);return 'Average speed: '+fmt(a/b)+' km/h';}
 case 'area-rectangle':{let a=n(0),b=n(1);positive(a);positive(b);return 'Area: '+fmt(a*b)+' square units\nPerimeter: '+fmt(2*(a+b))+' units';}
 case 'area-circle':{let a=n(0);positive(a);return 'Area: '+fmt(Math.PI*a*a)+' square units\nCircumference: '+fmt(2*Math.PI*a)+' units';}
 case 'volume-box':{let a=n(0),b=n(1),c=n(2);positive(a);positive(b);positive(c);return 'Volume: '+fmt(a*b*c)+' cubic units\nSurface area: '+fmt(2*(a*b+b*c+a*c))+' square units';}
 case 'pythagorean':{let a=n(0),b=n(1);positive(a);positive(b);return 'Hypotenuse: '+fmt(Math.hypot(a,b));}
 case 'electricity':{let a=n(0),b=n(1),c=n(2),d=n(3);nonnegative(a,b,c,d);requireThat(b<=24,'Hours per day must be at most 24.');return 'Usage: '+fmt(a*b*c/1000)+' kWh\nEstimated cost: '+fmt(a*b*c*d/1000);}
 case 'data-transfer-time':{let a=n(0),b=n(1);nonnegative(a);positive(b);let s=a*8/b;return 'Ideal transfer: '+fmt(s)+' seconds ('+fmt(s/60)+' minutes)\nProtocol overhead and network conditions excluded.';}
 case 'availability':{let a=n(0),b=n(1);requireThat(a>0&&b>=0&&b<=a,'Downtime must be within total observed time.');return 'Observed availability: '+fmt((a-b)/a*100)+'%';}
 case 'storage-growth':{let a=n(0),b=n(1),c=n(2);nonnegative(a,b,c);return 'Projected storage: '+fmt(a+b*c)+' GB (linear estimate)';}
 case 'subnet-hosts':{let a=n(0);requireThat(Number.isInteger(a)&&a>=0&&a<=32,'Prefix must be a whole number 0–32.');return 'Total addresses: '+fmt(2**(32-a))+'\nConventional usable: '+(a>=31?'depends on /31 or /32 use':fmt(2**(32-a)-2));}
 case 'screen-ratio':{let a=n(0),b=n(1);requireThat(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&a>0&&b>0,'Enter positive integer dimensions.');let x=a,y=b;while(y){[x,y]=[y,x%y]}return 'Aspect ratio: '+a/x+':'+b/x;}
 case 'mass-unit':case 'area-unit':case 'volume-unit':case 'time-unit':case 'digital-unit':{let m={'mass-unit':{kg:1,g:.001,lb:.45359237,oz:.028349523125},'area-unit':{'m²':1,ha:10000,'ft²':.09290304,acre:4046.8564224},'volume-unit':{L:1,mL:.001,'US gal':3.785411784},'time-unit':{s:1,min:60,h:3600,day:86400},'digital-unit':{B:1,KB:1e3,MB:1e6,GB:1e9,TB:1e12,KiB:1024,MiB:1024**2,GiB:1024**3,TiB:1024**4}}[op];nonnegative(n(0));requireThat(Object.hasOwn(m,v[1])&&Object.hasOwn(m,v[2]),'Choose valid units.');return fmt(n(0)*m[v[1]]/m[v[2]])+' '+v[2];}
 case 'sentence-case':return v[0].toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu,(_,a,b)=>a+b.toUpperCase());
 case 'slugify':return v[0].normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
 case 'sort-lines':return v[0].split(/\r?\n/).filter(x=>x.trim()).sort((a,b)=>a.localeCompare(b)).join('\n');
 case 'number-lines':return v[0].split(/\r?\n/).map((x,i)=>(i+1)+'. '+x).join('\n');
 case 'remove-blank-lines':return v[0].split(/\r?\n/).filter(x=>x.trim()).join('\n');
 case 'normalize-space':return v[0].trim().replace(/\s+/gu,' ');
 case 'word-frequency':{let m=new Map;for(let w of v[0].toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])m.set(w,(m.get(w)||0)+1);return [...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(r=>r.join(': ')).join('\n');}
 case 'reverse-text':return [...v[0]].reverse().join('');
 case 'html-escape':return v[0].replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 case 'html-unescape':return v[0].replace(/&(amp|lt|gt|quot|apos|#39);/g,(_,c)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'"}[c]));
 case 'find-replace':requireThat(v[1].length,'Enter a nonempty find phrase.');return v[0].split(v[1]).join(v[2]);
 case 'text-repeat':{let a=n(1);requireThat(Number.isInteger(a)&&a>=1&&a<=1000&&(v[0].length+v[2].length)*a<=1e6,'Enter 1–1000 repetitions with output under one million characters.');return Array(a).fill(v[0]).join(v[2]);}
 case 'hex-encode':return [...new TextEncoder().encode(v[0])].map(x=>x.toString(16).padStart(2,'0')).join('');
 case 'hex-decode':{let a=v[0].replace(/\s/g,'');requireThat(/^(?:[0-9a-f]{2})*$/i.test(a),'Enter pairs of hex digits.');return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(a.match(/../g)||[],x=>parseInt(x,16)));}
 case 'json-keys':{let a=JSON.parse(v[0]);return Array.isArray(a)?'Array length: '+a.length:a!==null&&typeof a==='object'?Object.keys(a).join('\n'):'Primitive JSON value: '+typeof a;}
 case 'json-minify':return JSON.stringify(JSON.parse(v[0]));
 case 'sha512':return [...new Uint8Array(await crypto.subtle.digest('SHA-512',new TextEncoder().encode(v[0])))].map(x=>x.toString(16).padStart(2,'0')).join('');
 case 'url-parser':{let u=new URL(v[0]);return ['Protocol: '+u.protocol,'Hostname: '+u.hostname,'Port: '+(u.port||'(default or absent)'),'Path: '+u.pathname,'Query: '+u.search,'Fragment: '+u.hash].join('\n');}
 case 'unix-to-date':{let a=num(v[0]);return new Date(a*1000).toISOString();}
 case 'date-to-unix':{requireThat(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/.test(v[0]),'Enter an ISO timestamp with Z or UTC offset.');let a=Date.parse(v[0]);requireThat(Number.isFinite(a),'Invalid timestamp.');return String(a/1000);}
 case 'csv-json':{let r=parseCSV(v[0]);requireThat(r.length>0&&r[0].length>0,'CSV must include a header.');let h=r.shift();requireThat(h.every(x=>x.trim())&&new Set(h).size===h.length&&r.every(x=>x.length===h.length),'Use nonempty unique headers and consistent column counts.');return JSON.stringify(r.map(row=>Object.fromEntries(h.map((k,i)=>[k,row[i]]))),null,2);}
 case 'json-csv':{let a=JSON.parse(v[0]);requireThat(Array.isArray(a)&&a.length&&a.every(x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.values(x).every(y=>y===null||['string','number','boolean'].includes(typeof y))),'Enter a nonempty array of flat objects.');let h=[...new Set(a.flatMap(Object.keys))];requireThat(h.length,'Objects must have keys.');let cell=x=>{let s=String(x??'');if(/^[\s]*[=+@-]/.test(s)&&typeof x!=='number')s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};return [h.map(cell).join(','),...a.map(r=>h.map(k=>cell(Object.hasOwn(r,k)?r[k]:'')).join(','))].join('\r\n');}
 case 'color-hex':{let s=v[0].trim().replace(/^#/,'');if(/^[\da-f]{3}$/i.test(s))s=[...s].map(c=>c+c).join('');requireThat(/^[\da-f]{6}$/i.test(s),'Enter 3 or 6 hexadecimal RGB digits.');let [r,g,b]=s.match(/../g).map(x=>parseInt(x,16)),[x,y,z]=[r,g,b].map(x=>x/255),hi=Math.max(x,y,z),lo=Math.min(x,y,z),d=hi-lo,l=(hi+lo)/2,sat=d?d/(1-Math.abs(2*l-1)):0,h=d?60*(hi===x?((y-z)/d+6)%6:hi===y?(z-x)/d+2:(x-y)/d+4):0;return 'Hex: #'+s.toUpperCase()+'\nRGB: '+[r,g,b].join(', ')+'\nHSL: '+fmt(h)+'°, '+fmt(sat*100)+'%, '+fmt(l*100)+'%';}
 case 'mac-format':{let x=v[0].trim();requireThat(/^(?:[0-9a-f]{2}:){5}[0-9a-f]{2}$|^(?:[0-9a-f]{2}-){5}[0-9a-f]{2}$|^[0-9a-f]{12}$/i.test(x),'Enter a 48-bit MAC in colon, hyphen or compact notation.');return x.replace(/[:-]/g,'').toUpperCase().match(/../g).join(':');}
 case 'number-base':{let a=Number(v[1]),b=Number(v[2]),s=v[0].trim().toLowerCase();requireThat([2,8,10,16].includes(a)&&[2,8,10,16].includes(b)&&s.length>0&&s.length<=4096,'Select valid bases and enter up to 4096 digits.');let r=0n;for(let c of s){let x=parseInt(c,16);requireThat(Number.isInteger(x)&&x<a,'Digit not valid for source base.');r=r*BigInt(a)+BigInt(x);}return r.toString(b).toUpperCase();}
 case 'rgb-hex':{let a=v.map(num);requireThat(a.every(x=>Number.isInteger(x)&&x>=0&&x<=255),'RGB values must be integers 0–255.');return '#'+a.map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();}
 default:throw Error('Unsupported operation.');
 }}
function show(value){$('result').textContent=value;$('output').hidden=false;}
function start(){const form=$('tool-form');if(!form)return;const op=document.body.dataset.op;
 const error=e=>{$('error').textContent=e.message||String(e);};
 const clear=()=>$('error').textContent='';
 $('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('result').textContent);$('error').textContent='Copied.';}catch{error(Error('Clipboard unavailable. Select the result and copy manually.'));}});
 $('save').addEventListener('click',()=>download($('result').textContent,document.body.dataset.slug+'.txt'));
 $('print').addEventListener('click',()=>window.print());
 if(op==='tracker'){
  $('save').textContent='Download records (TXT)';
  const key='pmo-workspace-v1:'+document.body.dataset.slug;let rows=[], editing=-1;try{let x=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(x))rows=x.filter(r=>Array.isArray(r)&&r.every(y=>typeof y==='string'));}catch{error(Error('Local storage unavailable; do not rely on persistence.'));}
  form.addEventListener('reset',()=>{editing=-1;});
  function persist(){try{localStorage.setItem(key,JSON.stringify(rows));}catch{error(Error('Could not save locally. Export your records before closing.'));}}
  function render(){let list=$('interactive');list.replaceChildren();rows.forEach((r,i)=>{let line=document.createElement('article'),p=document.createElement('p'),edit=document.createElement('button'),del=document.createElement('button');p.textContent=r.join(' · ');edit.textContent='Edit';del.textContent='Remove';edit.type=del.type='button';edit.addEventListener('click',()=>{fields().forEach((e,j)=>e.value=r[j]||'');editing=i;fields()[0].focus();});del.addEventListener('click',()=>{rows.splice(i,1);editing=-1;form.reset();persist();render();});line.append(p,edit,del);list.append(line);});show(rows.map(r=>r.join(' | ')).join('\n')+(document.body.dataset.slug==='expenses'?'\nTotal: '+fmt(sum(rows.map(r=>Number(r[1])||0))):''));}
  form.addEventListener('submit',e=>{e.preventDefault();clear();try{let v=vals();requireThat(v[0].trim(),'Enter a name or title.');if(document.body.dataset.slug==='expenses')requireThat(num(v[1])>=0,'Enter a nonnegative amount.');if(editing>=0)rows[editing]=v;else rows.push(v);editing=-1;persist();render();form.reset();}catch(e){error(e);}});render();return;
 }
 if(op==='flashcards'){let cards=[],i=0,flipped=false;const reveal=$('secondary'),next=$('next');const draw=()=>show((i+1)+' / '+cards.length+'\n\n'+cards[i][flipped?1:0]);form.addEventListener('submit',e=>{e.preventDefault();clear();try{const candidate=vals()[0].split(/\r?\n/).filter(x=>x.trim()).map(x=>x.split('|').map(y=>y.trim()));requireThat(candidate.length&&candidate.every(c=>c.length===2&&c.every(Boolean)),'Use question | answer on each line.');cards=candidate;i=0;flipped=false;reveal.hidden=next.hidden=false;draw();}catch(e){error(e);}});reveal.addEventListener('click',()=>{flipped=!flipped;draw();});next.addEventListener('click',()=>{i=(i+1)%cards.length;flipped=false;draw();});return;}
 if(op==='timer'){let remain=0,end=0,tick=null;const pause=$('secondary'),reset=$('next');function draw(){show(Math.floor(remain/60)+':'+String(remain%60).padStart(2,'0')+(remain===0?' — complete':''));}function stop(){clearInterval(tick);tick=null;}function run(){end=Date.now()+remain*1000;tick=setInterval(()=>{remain=Math.max(0,Math.ceil((end-Date.now())/1000));draw();if(!remain)stop();},250);}form.addEventListener('submit',e=>{e.preventDefault();clear();try{let m=num(vals()[0]);requireThat(Number.isInteger(m)&&m>=1&&m<=180,'Enter 1–180 whole minutes.');stop();remain=m*60;pause.hidden=reset.hidden=false;pause.textContent='Pause';draw();run();}catch(e){error(e);}});pause.addEventListener('click',()=>{if(tick){stop();pause.textContent='Resume';}else if(remain){run();pause.textContent='Pause';}});reset.addEventListener('click',()=>{stop();remain=0;draw();});return;}
 form.addEventListener('submit',async e=>{e.preventDefault();clear();try{show(await compute(op,vals()));}catch(e){$('output').hidden=true;error(e);}});
}
if(typeof document!=='undefined'){document.addEventListener('DOMContentLoaded',()=>{start();let input=$('workspace-search');if(input)input.addEventListener('input',()=>{const q=input.value.toLowerCase().trim();let count=0;document.querySelectorAll('[data-search]').forEach(el=>{el.hidden=!el.textContent.toLowerCase().includes(q);if(!el.hidden)count++;});$('search-count').textContent=count+' matches';});});}
if(typeof module!=='undefined')module.exports={compute};
