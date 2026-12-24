/* ===== ذخیره و اشتراک‌گذاری فاکتور ===== */
(function(){
var card=document.createElement('div');card.className='card';
card.innerHTML='<div class="f"><b>ذخیره و اشتراک‌گذاری</b></div>'
+'<button class="btn" id="shImg">ارسال به صورت عکس</button>'
+'<button class="btn" id="shPdf">ارسال به صورت PDF</button>'
+'<button class="btn" id="shTxt">ارسال به صورت متن</button>'
+'<div class="note" id="shMsg"></div>';
var note=document.querySelector('#main .note');note.parentNode.insertBefore(card,note);

function loadImg(src){return new Promise(function(res){var im=new Image();im.onload=function(){res(im)};im.onerror=function(){res(null)};im.src=src})}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
var FONT='Vazirmatn,Tahoma,sans-serif';

async function render(){
 calc();
 var s=S.shop,items=inv.items.filter(function(x){return x.n||x.p});
 var sub=0;items.forEach(function(x){sub+=x.q*x.p});
 var d=Math.min(inv.disc,sub),total=sub-d;
 var bk=s.bank||{};
 var bl=[['شماره کارت',bk.c],['شماره حساب',bk.a],['شماره شبا',bk.s],['به نام',bk.n]].filter(function(r){return r[1]});
 var contact=[];if(s.tel)contact.push('تلفن: '+pd(s.tel));if(s.mob)contact.push('موبایل: '+pd(s.mob));var dy=contact.length?38:0;
 var W=1000,RH=48,n=items.length;
 var tableEnd=460+n*RH,totEnd=tableEnd+20+3*56;
 var bankH=bl.length?(70+bl.length*46+10):0;
 var H=totEnd+(bankH?20+bankH:0)+30+dy;
 var K=2,cv=document.createElement('canvas');cv.width=W*K;cv.height=H*K;
 var c=cv.getContext('2d');c.scale(K,K);c.direction='rtl';c.textBaseline='middle';
 function T(t,x,y,al,sz,col,bold,mw){c.font=(bold?'bold ':'')+sz+'px '+FONT;c.fillStyle=col;c.textAlign=al;if(mw)c.fillText(String(t),x,y,mw);else c.fillText(String(t),x,y)}
 c.fillStyle='#fff';c.fillRect(0,0,W,H);
 // هدر
 rr(c,20,20,960,190+dy,28);c.fillStyle='#215078';c.fill();
 var lx=880,ly=115+dy/2;
 var lim=S.logo?await loadImg(S.logo):null;
 c.save();
 if(lim){var k=Math.min(164/lim.width,164/lim.height);c.drawImage(lim,lx-lim.width*k/2,ly-lim.height*k/2,lim.width*k,lim.height*k)}
 c.restore();
 if(!lim){c.beginPath();c.arc(lx,ly,70,0,Math.PI*2);c.lineWidth=5;c.strokeStyle='#e6b800';c.stroke();T(s.l||'',lx,ly,'center',34,'#e6b800',true)}
 var ys=[60,102,140,178];
 for(var i=0;i<4;i++){if(s.t[i])T(s.t[i],790,ys[i],'right',i?21:27,'#fff',i===0,720)}
 if(dy)T(contact.join('     '),790,216,'right',21,'#fff',false,720);
 c.translate(0,dy);
 // مشتری
 rr(c,20,230,960,160,22);c.fillStyle='#f0f3f7';c.fill();
 T('نام مشتری: '+(inv.cust||'-'),960,265,'right',24,'#1d2733',false,560);
 T('شماره مشتری: '+fa(custNum()),40,265,'left',22,'#1d2733');
 T('شماره فاکتور: '+fa(inv.no),960,315,'right',24,'#1d2733');
 T('تاریخ: '+inv.date,960,362,'right',22,'#1d2733',false,900);
 // جدول
 var cols=[[620,980],[530,620],[430,530],[240,430],[20,240]];
 var hd=['عنوان','مقدار','واحد','قیمت واحد','قیمت کل'];
 c.fillStyle='#e8eef5';rr(c,20,410,960,50,0);c.fill();
 c.strokeStyle='#dde3ea';c.lineWidth=1.5;
 function line(x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
 for(var j=0;j<5;j++){T(hd[j],(cols[j][0]+cols[j][1])/2,435,'center',21,'#5b6773',true)}
 items.forEach(function(it,r){
  var y=460+r*RH,cy=y+RH/2;
  var vals=[fa(r+1)+'- '+it.n,fa(it.q),it.u,it.p?fa(it.p):'۰',fa(it.q*it.p)];
  for(var j=0;j<5;j++){
   if(j===0)T(vals[j],cols[0][1]-10,cy,'right',21,'#1d2733',false,cols[0][1]-cols[0][0]-20);
   else T(vals[j],(cols[j][0]+cols[j][1])/2,cy,'center',21,'#1d2733',false,cols[j][1]-cols[j][0]-12);
  }
  line(20,y,980,y);
 });
 line(20,tableEnd,980,tableEnd);
 cols.forEach(function(cl){line(cl[0],410,cl[0],tableEnd)});line(980,410,980,tableEnd);line(20,410,980,410);
 // جمع‌ها
 var y0=tableEnd+20;
 T('جمع آیتم‌ها',960,y0+28,'right',24,'#1d2733');T(fa(sub)+' ریال',40,y0+28,'left',24,'#1d2733');
 T('تخفیف',960,y0+84,'right',24,'#1d2733');T(fa(d)+' ریال',40,y0+84,'left',24,'#1d2733');
 line(20,y0+112,980,y0+112);
 T('مبلغ قابل پرداخت',960,y0+140,'right',28,'#1d2733',true);T(fa(total)+' ریال',40,y0+140,'left',28,'#2a7fd4',true);
 // بانک
 if(bl.length){
  var by=totEnd+20;rr(c,20,by,960,bankH,22);c.fillStyle='#f0f3f7';c.fill();
  T('اطلاعات پرداخت',960,by+35,'right',24,'#c26f00',true);
  bl.forEach(function(r,i){T(r[0]+': '+r[1],960,by+80+i*46,'right',23,'#1d2733',false,920)});
 }
 return cv;
}

function buildText(){
 calc();var s=S.shop,items=inv.items.filter(function(x){return x.n||x.p}),sub=0;
 var ex=[];if(s.tel)ex.push('تلفن: '+pd(s.tel));if(s.mob)ex.push('موبایل: '+pd(s.mob));
 var L=[s.t[0]||''].concat(ex,['فاکتور شماره '+fa(inv.no),inv.date,'مشتری: '+(inv.cust||'-'),'------------------']);
 items.forEach(function(x,i){sub+=x.q*x.p;L.push(fa(i+1)+'- '+x.n+' | '+fa(x.q)+' '+x.u+' × '+fa(x.p)+' = '+fa(x.q*x.p))});
 var d=Math.min(inv.disc,sub);
 L.push('------------------','جمع: '+fa(sub)+' ریال');
 if(d)L.push('تخفیف: '+fa(d)+' ریال');
 L.push('مبلغ قابل پرداخت: '+fa(sub-d)+' ریال');
 var b=s.bank||{};
 if(b.c||b.a||b.s||b.n){L.push('------------------');if(b.n)L.push('به نام: '+b.n);if(b.c)L.push('شماره کارت: '+b.c);if(b.a)L.push('شماره حساب: '+b.a);if(b.s)L.push('شبا: '+b.s)}
 return L.join('\n');
}

function s2u(t){var u=new Uint8Array(t.length);for(var i=0;i<t.length;i++)u[i]=t.charCodeAt(i)&255;return u}
function makePdf(jpg,w,h){
 var pw=595,ph=Math.round(595*h/w),parts=[],off=[],len=0;
 function add(x){var u=typeof x==='string'?s2u(x):x;parts.push(u);len+=u.length}
 function obj(i,b){off[i]=len;add(i+' 0 obj\n'+b+'\nendobj\n')}
 add('%PDF-1.4\n');
 obj(1,'<</Type/Catalog/Pages 2 0 R>>');
 obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
 obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw+' '+ph+']/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>');
 off[4]=len;add('4 0 obj\n<</Type/XObject/Subtype/Image/Width '+w+'/Height '+h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+jpg.length+'>>\nstream\n');add(jpg);add('\nendstream\nendobj\n');
 var cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';
 obj(5,'<</Length '+cs.length+'>>\nstream\n'+cs+'\nendstream');
 var xr=len,x='xref\n0 6\n0000000000 65535 f \n';
 for(var i=1;i<=5;i++)x+=('0000000000'+off[i]).slice(-10)+' 00000 n \n';
 x+='trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF';add(x);
 var out=new Uint8Array(len),p=0;parts.forEach(function(u){out.set(u,p);p+=u.length});return out;
}

function toBlob(cv,type,q){return new Promise(function(res){cv.toBlob(res,type,q)})}
function b64(blob){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1])};r.onerror=rej;r.readAsDataURL(blob)})}
function native(){var C=window.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.Share&&C.Plugins.Filesystem}

async function sendFile(blob,name,mime){
 if(native()){
  var P=window.Capacitor.Plugins;
  var r=await P.Filesystem.writeFile({path:name,data:await b64(blob),directory:'CACHE'});
  await P.Share.share({title:'فاکتور',url:r.uri,dialogTitle:'ارسال فاکتور'});return;
 }
 var f=new File([blob],name,{type:mime});
 if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'فاکتور'});return}
 var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();
}
async function sendText(t){
 if(native()){await window.Capacitor.Plugins.Share.share({text:t,dialogTitle:'ارسال فاکتور'});return}
 if(navigator.share){await navigator.share({text:t});return}
 await navigator.clipboard.writeText(t);document.getElementById('shMsg').textContent='متن کپی شد';
}

async function run(kind){
 var m=document.getElementById('shMsg');
 if(!inv.items.some(function(x){return x.n||x.p})){m.textContent='ابتدا کالا وارد کنید';return}
 m.textContent='در حال آماده‌سازی…';
 try{
  var name='faktor-'+inv.no;
  if(kind==='t'){await sendText(buildText())}
  else{
   var cv=await render();
   if(kind==='i'){await sendFile(await toBlob(cv,'image/png'),name+'.png','image/png')}
   else{
    var jb=await toBlob(cv,'image/jpeg',.92),u8=new Uint8Array(await jb.arrayBuffer());
    await sendFile(new Blob([makePdf(u8,cv.width,cv.height)],{type:'application/pdf'}),name+'.pdf','application/pdf');
   }
  }
  if(m.textContent==='در حال آماده‌سازی…')m.textContent='';
 }catch(e){
  m.textContent=(e&&(e.name==='AbortError'||/cancel/i.test(e.message||'')))?'':'خطا: '+((e&&e.message)||e);
 }
}
document.getElementById('shImg').onclick=function(){run('i')};
document.getElementById('shPdf').onclick=function(){run('p')};
document.getElementById('shTxt').onclick=function(){run('t')};

/* ===== پشتیبان‌گیری و بازیابی ===== */
var bkCard=document.createElement('div');bkCard.className='card';
bkCard.innerHTML='<div class="f"><b>پشتیبان‌گیری</b></div>'
+'<div class="note" style="text-align:start;margin-top:4px">همه‌ی فاکتورها و تنظیمات در یک فایل ذخیره می‌شود. آن را در تلگرام، Drive یا جای دیگری نگه دارید.</div>'
+'<button class="btn" id="bkSave">ذخیره / ارسال فایل پشتیبان</button>'
+'<button class="btn" id="bkLoad">بازیابی از فایل پشتیبان</button>'
+'<input type="file" id="bkFile" class="hide">'
+'<div class="note" id="bkMsg"></div>';
var bkBack=document.getElementById('back');bkBack.parentNode.insertBefore(bkCard,bkBack);
function bmsg(t){document.getElementById('bkMsg').textContent=t}
document.getElementById('bkSave').onclick=async function(){
 try{
  bmsg('در حال آماده‌سازی…');
  var blob=new Blob([JSON.stringify(S)],{type:'application/json'});
  await sendFile(blob,'faktor-backup-'+new Date().toISOString().slice(0,10)+'.json','application/json');
  bmsg('');
 }catch(e){bmsg((e&&(e.name==='AbortError'||/cancel/i.test(e.message||'')))?'':'خطا: '+((e&&e.message)||e))}
};
document.getElementById('bkLoad').onclick=function(){document.getElementById('bkFile').click()};
document.getElementById('bkFile').onchange=function(){
 var inp=this,f=inp.files[0];if(!f)return;
 var r=new FileReader();
 r.onload=function(){
  try{
   var o=JSON.parse(r.result);
   if(!o||!o.shop||!Array.isArray(o.hist))throw new Error('فایل پشتیبان معتبر نیست');
   if(!confirm('بازیابی '+fa(o.hist.length)+' فاکتور؟ داده‌های فعلی برنامه جایگزین می‌شود.'))return;
   if(!(o.next>0))o.next=o.hist.reduce(function(m,h){return Math.max(m,h.no||0)},0)+1;
   S=o;migrate();store();fresh();initSettings();head();fill();
   bmsg('✓ بازیابی شد ('+fa(S.hist.length)+' فاکتور)');
  }catch(e){bmsg('خطا: '+((e&&e.message)||e))}
  finally{inp.value=''}
 };
 r.onerror=function(){bmsg('خواندن فایل ممکن نشد');inp.value=''};
 r.readAsText(f);
};
})();
