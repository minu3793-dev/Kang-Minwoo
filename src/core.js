const CT={"i'm":"i am","you're":"you are","we're":"we are","they're":"they are","it's":"it is","that's":"that is","what's":"what is","there's":"there is","here's":"here is","he's":"he is","she's":"she is","where's":"where is","how's":"how is","who's":"who is","let's":"let us","can't":"can not","cannot":"can not","won't":"will not","ok":"okay","alright":"all right","its":"it is","st":"street","ave":"avenue","mr":"mister"};
const ONES="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS="_ _ twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const ORDS="zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth".split(" ");
function num(n){n=+n;if(n<20)return ONES[n];if(n<100)return TENS[Math.floor(n/10)]+(n%10?" "+ONES[n%10]:"");return String(n)}
function ord(n){n=+n;if(n<20)return ORDS[n];if(n<100){const t=Math.floor(n/10);return n%10?TENS[t]+" "+ORDS[n%10]:TENS[t].replace(/y$/,"ieth")}return String(n)}
function wt(w){
  w=w.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’‘`]/g,"'");
  const dol=/^\$\d/.test(w),pct=/\d%$/.test(w);
  w=w.replace(/[^a-z0-9':]/g,"").replace(/^'+|'+$/g,"");
  if(!w)return[];
  let out;
  if(/^\d{1,2}:\d{2}$/.test(w)){const[h,m]=w.split(":");out=[...num(h).split(" "),...(+m?num(m).split(" "):[])]}
  else{
    w=w.replace(/:/g,"");let m;
    if((m=w.match(/^(\d+)(st|nd|rd|th)$/)))out=ord(m[1]).split(" ");
    else if(/^\d+$/.test(w))out=(w.length>3||w[0]==="0"&&w.length>1)?w.split("").map(d=>ONES[+d]):num(w).split(" ");
    else if(CT[w])out=CT[w].split(" ");
    else if((m=w.match(/^(.+)n't$/)))out=[m[1],"not"];
    else if((m=w.match(/^(.+)'(ve|ll|re|d)$/)))out=[m[1],{ve:"have",ll:"will",re:"are",d:"would"}[m[2]]];
    else out=[w.replace(/'/g,"")];
  }
  if(dol)out.push("dollars");if(pct)out.push("percent");
  return out;
}
const tk=w=>w.split(/[-–—\/]/).flatMap(wt);
function lcs(a,b){
  const n=a.length,m=b.length,dp=[];for(let i=0;i<=n;i++)dp.push(new Uint16Array(m+1));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const mask=new Array(n).fill(false);let i=0,j=0;
  while(i<n&&j<m){if(a[i]===b[j]){mask[i]=true;i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
  return mask;
}
function grade(target,said){
  const words=target.split(/\s+/).filter(Boolean),T=[],own=[];
  words.forEach((w,i)=>tk(w).forEach(t=>{T.push(t);own.push(i)}));
  const Y=String(said).split(/\s+/).filter(Boolean).flatMap(tk);
  const mask=lcs(T,Y),hit=mask.filter(Boolean).length;
  const sc=T.length?Math.min(100,Math.round(100*hit/Math.max(T.length,Y.length*.8))):0;
  const ok=words.map(()=>true);own.forEach((wi,ti)=>{if(!mask[ti])ok[wi]=false});
  return{sc,words,ok};
}
