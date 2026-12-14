const app=document.querySelector('#app'),paper='#fffefd'
let page=0,trail=[],stage=0,previous=0,friend=0,reason='',timers=[]
const spaces=[[],[[0,410,400],[446,406,396]],[[0,223,213],[392,63,52],[517,171,160],[698,42,31],[792,60,50]],[[0,217,207],[376,79,68],[517,28,17],[561,127,116],[698,42,31],[792,60,50]],[[0,141,131],[203,89,78],[352,52,41],[476,66,55],[599,89,78],[698,42,31],[792,60,50]],[[0,75,65],[114,30,19],[731,37,26],[824,28,18]],[[0,75,65],[114,54,43],[194,22,11],[232,24,13],[292,23,12],[414,18,7],[644,112,101],[808,44,34]],[[0,160,150],[355,36,25],[453,38,27],[532,162,151],[773,21,10],[808,44,34]],[[0,84,74],[105,48,37],[169,43,32],[629,94,83],[799,53,43]],[[0,84,74],[105,146,135],[578,143,132],[804,48,38]],[[0,84,74],[105,102,91],[233,96,85],[495,110,99],[654,102,91],[808,44,34]],[[0,84,74],[105,53,42],[174,35,24],[626,95,84],[804,48,38]],[[0,84,74],[105,34,23],[168,20,9],[285,19,8],[700,56,45],[808,44,34]],[[0,84,74],[105,45,34],[535,43,32],[634,122,111],[808,44,34]],[[0,84,74],[105,45,34],[535,43,32],[634,122,111],[808,44,34]],[[0,82,72],[114,31,20],[182,26,15],[222,23,12],[482,20,9],[739,29,18],[824,28,18]],[[0,82,72],[102,156,145],[594,258,248]],[[0,82,72],[102,156,145],[594,258,248]],[[0,82,72],[102,217,206],[533,319,309]],[[0,82,72],[102,217,206],[533,319,309]],[[0,82,72],[114,31,20],[182,25,14],[303,31,20],[354,24,13],[744,24,13],[824,28,18]],[[0,82,72],[114,31,20],[182,25,14],[303,31,20],[354,24,13],[744,24,13],[824,28,18]],[[0,82,72],[114,31,20],[182,25,14],[303,31,20],[354,24,13],[536,21,10],[571,117,106],[744,24,13],[824,28,18]],[[0,84,74],[104,45,34],[197,27,16],[280,21,10],[314,52,41],[382,19,8],[414,61,50],[491,225,214],[798,54,44]],[[0,84,74],[104,44,33],[220,42,31],[344,52,41],[412,20,9],[476,34,23],[526,20,9],[590,42,31],[684,72,61],[808,44,34]],[[0,84,74],[104,40,29],[236,50,39],[350,55,44],[423,30,19],[466,28,17],[542,22,11],[577,29,18],[654,42,31],[709,47,36],[808,44,34]],[[0,84,74],[104,43,32],[239,38,27],[291,45,34],[495,27,16],[562,35,24],[637,35,24],[712,44,33],[808,44,34]],[[0,84,74],[104,49,38],[200,46,35],[302,20,9],[378,20,9],[454,20,9],[530,20,9],[606,150,139],[808,44,34]],[[0,82,72],[114,33,22],[184,21,10],[265,19,8],[294,18,7],[410,18,7],[497,19,8],[526,18,7],[613,19,8],[642,18,7],[661,35,24],[748,20,9],[824,28,18]],[[0,84,74],[105,48,37],[167,38,27],[226,19,8],[258,25,14],[319,21,10],[536,34,23],[616,31,20],[660,41,30],[743,25,14],[824,28,18]],[[0,84,74],[105,44,33],[323,36,25],[431,30,19],[533,29,18],[748,20,9],[824,28,18]],[[0,85,75],[105,43,32],[204,46,35],[302,38,27],[356,34,23],[464,34,23],[572,34,23],[680,88,77],[824,28,18]],[[0,84,74],[105,48,37],[169,42,31],[278,41,30],[386,39,28],[441,39,28],[497,22,11],[520,28,17],[565,22,11],[588,28,17],[630,60,49],[742,26,15],[824,28,18]],[[0,84,74],[105,40,29],[456,55,44],[527,44,33],[667,50,39],[799,53,43]],[[0,84,74],[105,58,47],[189,22,11],[225,41,30],[490,44,33],[548,33,22],[617,139,128],[808,44,34]],[[0,75,65],[114,31,20],[182,22,11],[364,38,27],[674,25,14],[824,28,18]],[[0,84,74],[105,45,34],[495,25,14],[583,21,10],[721,31,20],[804,48,38]],[[0,84,74],[105,44,33],[163,45,34],[321,37,26],[430,32,21],[534,32,21],[693,47,36],[792,60,50]],[[0,84,74],[105,47,36],[189,35,24],[349,18,7],[492,18,7],[635,217,207]],[[0,75,65],[114,31,20],[182,22,11],[360,35,24],[415,44,33],[475,23,12],[499,18,7],[533,23,12],[557,18,7],[591,23,12],[615,18,7],[649,23,12],[673,19,8],[744,24,13],[824,28,18]],[[0,84,74],[105,43,32],[162,32,21],[297,46,35],[415,44,33],[475,19,8],[581,51,40],[668,72,61],[792,60,50]],[[0,84,74],[105,40,29],[215,26,15],[717,23,12],[792,60,50]],[[0,85,75],[105,51,40],[450,34,23],[675,53,42],[780,72,62]],[[0,75,65],[114,31,20],[252,36,25],[392,32,21],[460,68,57],[544,23,12],[568,36,25],[620,23,12],[644,36,25],[696,23,12],[720,48,37],[824,28,18]],[[0,84,74],[104,42,31],[301,58,47],[373,62,51],[507,52,41],[631,125,114],[808,44,34]],[[0,84,74],[104,47,36],[279,34,23],[350,21,10],[391,32,21],[463,21,10],[485,20,9],[545,21,10],[567,20,9],[627,21,10],[649,20,9],[709,21,10],[731,25,14],[808,44,34]],[[0,84,74],[104,40,29],[178,45,34],[243,21,10],[354,20,9],[464,20,9],[574,52,41],[642,21,10],[695,61,50],[808,44,34]],[[0,84,74],[104,51,40],[169,36,25],[233,20,9],[297,20,9],[318,43,32],[375,42,31],[433,23,12],[457,43,32],[514,42,31],[572,23,12],[596,18,7],[630,23,12],[654,18,7],[688,23,12],[712,18,7],[746,23,12],[770,82,72]],[[0,84,74],[105,48,37],[169,43,32],[629,94,83],[799,53,43]],[[0,84,74],[105,48,37],[169,43,32],[629,94,83],[799,53,43]],[[0,84,74],[105,53,42],[174,35,24],[626,95,84],[804,48,38]],[[0,84,74],[105,53,42],[174,35,24],[626,95,84],[804,48,38]]]
let positionY=y=>y,baseArt
function fit(){
 if(!baseArt)return
 const style=getComputedStyle(document.body),px=k=>parseFloat(style.getPropertyValue('--'+k))||0
 const width=document.documentElement.clientWidth-px('left')-px('right')
 const height=Math.min(innerHeight,document.documentElement.clientHeight,visualViewport?.height||innerHeight)-px('top')-px('bottom')
 const backdrop=page===0?'#000000':'#ffffff'
 document.documentElement.style.background=backdrop
 document.body.style.background=backdrop
 document.querySelector('meta[name="theme-color"]').content=backdrop
 if(page===0){
  const vw=document.documentElement.clientWidth,vh=height+px('top')+px('bottom')
  const scale=Math.min(vw/393,vh/635),full=vh/scale
  const top=Math.max(12,px('top')/scale+5),bottom=Math.max(9,px('bottom')/scale+4)
  const bands=[[0,80,top],[166,185,5],[271,290,5],[376,395,5],[481,500,5],[587,625,8],[696,719,6],[836,852,bottom]]
  const budget=bands.reduce((v,[a,b,min])=>v+b-a-min,0)
  const factor=Math.min(1,(852-full)/budget),natural=852-budget*factor
  let last=0,y=0,parts=[]
  function add(end,h){parts.push([last,end,y,h]);last=end;y+=h}
  for(const [a,b,min] of bands){if(a>last)add(a,a-last);add(b,b-a-(b-a-min)*factor)}
  function point(t){let [a,b,start,h]=parts.find(([a,b])=>a<=t&&b>=t);return (start+h*(t-a)/(b-a))*full/natural}
  Object.assign(app.style,{height:full+'px',left:vw/2+'px',top:vh/2+'px',background:'#000000'})
  app.style.setProperty('--scale',scale)
  let canvas=document.createElement('canvas');canvas.width=1179;canvas.height=Math.round(full*3)
  canvas.style.cssText='width:393px;height:'+full+'px;left:0;top:0'
  baseArt.style.height=full+'px';baseArt.replaceChildren(canvas)
  const art=new Image()
  art.onload=()=>{let ctx=canvas.getContext('2d');for(let [a,b,start,h] of parts){
   let y0=Math.round(start*canvas.height/natural),y1=Math.round((start+h)*canvas.height/natural)
   ctx.drawImage(art,0,3*a,1179,3*(b-a),0,y0,1179,y1-y0)
  }}
  art.src='img/0.webp?v=hd3'
  const button=app.querySelector('button');button.style.top=point(500)+'px';button.style.height=(point(584)-point(500))+'px'
  return
 }

 const gaps=spaces[page],budget=gaps.reduce((sum,g)=>sum+g[2],0)
 const delta=Math.max(-budget,Math.min(105,393*height/width-852))
 const ratio=budget?delta/budget:0,full=852+budget*ratio
 const scale=Math.min(width/393,height/full)
 app.style.height=full+'px'
 app.style.setProperty('--scale',scale)
 app.style.left=(px('left')+width/2)+'px'
 app.style.top=(px('top')+height/2)+'px'
 function pos(y){return y+gaps.reduce((sum,[a,len,w])=>sum+Math.min(1,Math.max(0,(y-a)/len))*w*ratio,0)}
 positionY=pos
 app.style.background=page>=16&&page<=19?"black":paper
 const pieces=document.createDocumentFragment()
 function slice(a,b){
  if(b<=a)return
  let el=part('div',0,pos(a),393,b-a,'slice',pieces)
  el.style.backgroundImage='url("img/'+page+'.webp?v=hd3")'
  el.style.backgroundPosition='0 -'+a+'px'
 }
 let prev=0
 for(let [start,len] of gaps){slice(prev,start);prev=start+len}
 slice(prev,852)
 baseArt.replaceChildren(pieces);baseArt.style.height=full+'px'
 for(let e of app.children){
  if(e===baseArt)continue
  let top=e.dataset.top??parseFloat(e.style.top),h=e.dataset.h??parseFloat(e.style.height)
  e.dataset.top=top;e.dataset.h=h
  top=Number(top);h=Number(h)
  if((e.getAttribute('aria-label')||'').startsWith('상단 탭')){
   e.style.top='0px';e.style.height=Math.max(10,pos(52))+'px'
  }else{
   e.style.top=pos(top)+'px'
   e.style.height=Math.max(1,pos(top+h)-pos(top))+'px'
  }
 }
}
addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit)

function part(tag,x,y,w,h,cls='',parent=app){
 const e=document.createElement(tag);e.className=cls
 Object.assign(e.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 parent.append(e);return e
}
function img(key,x,y,w,h,parent=app){let e=part('img',x,y,w,h,'',parent);e.src='img/'+key+'.webp?v=hd3';e.alt='';return e}
function text(t,x,y,w,h,cls='paper center'){let el=part('div',x,y,w,h,cls);el.textContent=t;return el}
function later(ms,fn){timers.push(setTimeout(fn,ms))}
function go(next,replace=false){
 if(next===-1){next=trail.pop()??5;replace=true}
 if(next===0){trail=[];previous=stage=friend=0;reason='';replace=true}
 if(!replace&&next!==page)trail.push(page)
 page=next;render()
}
function timer(shared){
 let total=shared?900:300,seconds=shared?872:272,paused=false,last=Date.now(),size=shared?245:290
 let ring=part('div',shared?74:52,shared?178:269,size,size,'ring')
 let display=text('',50,shared?230:385,293,shared?74:78,'clock center')
 if(shared){display.style.fontSize='40px';text('함께 정리 중',90,315,213,28,'center').style.fontSize='14px'
 let pause=part('button',24,778,345,34,'paper center');pause.textContent='일시 정지';pause.onclick=()=>{paused=!paused;last=Date.now();pause.textContent=paused?'계속하기':'일시 정지'}}
 else text('남은 시간',94,352,205,30,'center').style.fontSize='14px'
 function tick(){let now=Date.now();if(!paused){let diff=Math.floor((now-last)/1000);seconds=Math.max(0,seconds-diff);last+=1000*diff}
 display.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
 ring.style.background='conic-gradient(#ffc500 '+seconds/total*360+'deg,#fff0d6 0)'
 if(seconds)later(200,tick)}
 tick()
}
function compare(){
 let box=part('div',0,209,393,417,'slider');box.setAttribute('role','slider');box.tabIndex=0;box.setAttribute('aria-label','정리 전후 비교')
 img('photo0',0,0,393,417,box)
 let before=part('div',0,0,204,417,'',box);before.style.overflow='hidden'
 img(8,0,-212,393,852,before)
 for(let [label,x,color] of [['Before',22,'#fff0d6'],['After',304,'#ffc500']]){let b=part('div',x,16,70,32,'tag center',box);b.textContent=label;b.style.background=color}
 let line=part('div',201,0,5,417,'handle',box),pos=204
 function set(x){pos=Math.max(0,Math.min(393,x));before.style.width=pos+'px';line.style.left=Math.max(20,Math.min(373,pos))-2.5+'px';box.setAttribute('aria-valuenow',Math.round(pos/3.93))}
 function move(e){let r=box.getBoundingClientRect();set((e.clientX-r.left)*393/r.width)}
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);move(e)}
 box.onpointermove=e=>{if(box.hasPointerCapture(e.pointerId))move(e)}
 box.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')set(pos+(e.key==='ArrowRight'?15:-15))};set(pos)
}
function home(){
 part('div',0,145,393,439,'paper')
 let room=img('a'+stage,31,243,332,332);room.className='room'
 let bubble=text('오늘은 어디부터 시작해볼까?',27,166,210,45,'bubble center')
 let s=part('button',274,157,93,64,'soto');s.setAttribute('aria-label','소토에게 정리 팁 듣기')
 let face=img('a'+[3,4,5][stage],0,0,93,64,s),tap=0,stop=0
 let tips=[['책상 한 칸만 비워볼까?','쓰레기부터 같이 줍자!','컵부터 싱크대로 가져갈까?','바닥에 있는 옷부터 갤까?','딱 세 개만 제자리에 놓자!'],['비슷한 물건끼리 모아볼까?','자주 쓰는 건 가까이 두자!','책은 한곳에 모아볼까?','남은 물건도 집을 찾아주자!','책상 위를 살짝 닦아볼까?'],['다 쓴 건 바로 제자리에!','오늘도 1분만 정리할까?','자기 전에 책상만 비워볼까?','깨끗해졌어! 같이 지켜보자!','나가기 전에 한 번 둘러볼까?']]
 let walk
 s.onclick=()=>{bubble.textContent=tips[stage][tap++%5];bubble.hidden=false;bubble.style.display='grid';face.src='img/a'+(tap%2?[6,5,4]:[3,4,5])[stage]+'.webp?v=hd3';walk?.pause();let n=tap;stop=Date.now()+3200;later(3200,()=>{if(tap===n){bubble.style.display='none';walk?.play()}})}
 function enter(){if(stop>Date.now()){later(stop-Date.now()+10,enter);return}
 bubble.style.display='none';room.dataset.top=169;room.dataset.h=385;Object.assign(room.style,{left:'4px',top:positionY(169)+'px',width:'385px',height:'385px'})
 walk=s.animate([{transform:'translate(0,0)'},{transform:'translate(-28px,-19px) scale(.91)',offset:.25},{transform:'translate(-96px,214px) scale(.66)'}],{duration:1760,easing:'ease-in-out',fill:'forwards'})
 walk.onfinish=()=>{if(!s.isConnected)return;let steps=[[0,0,0],[.14,0,0],[.22,-60,25],[.37,-60,25],[.38,-60,13],[.395,-60,25],[.49,-60,25],[.56,-18,42],[.72,-18,42],[.81,33,16],[.93,33,16],[1,0,0]]
 walk=s.animate(steps.map(([offset,x,y])=>({offset,transform:'translate('+(-96+x)+'px,'+(214+y)+'px) scale(.66)',easing:'ease-in-out'})),{duration:21850,iterations:Infinity})}}
 later(3000,enter)
}
function render(){
 timers.forEach(clearTimeout);timers=[];app.replaceChildren();let i=page
 app.dataset.page=i;let [title,buttons]=screens[i];document.title='Sortory · '+title
 baseArt=part('div',0,0,393,852);baseArt.setAttribute('role','img');baseArt.setAttribute('aria-label',title)
 if(i===5)home()
 if(i===9||i===33)timer(i===33)
 if(i===11)compare()
 if(i===13||i===14){
 part('div',0,152,393,530,'paper')
 let index=i===13?previous:stage;img('a'+index,31,184,332,332)
 let msg=i===13?(previous?'조금 정리된 방이...':'더러웠던 방이...'):stage===1?'조금 더 깔끔해졌어요!':previous===2?'깨끗한 보금자리를 유지했어요!':'모두 깨끗해졌어요!'
 let t=text(msg,12,580,369,45);t.style.cssText+=';font-size:21px;font-weight:700;letter-spacing:-1px'
 if(i===14&&previous!==stage){let old=img('a'+previous,31,184,332,332);old.animate([{opacity:1},{opacity:0}],{duration:600,easing:'ease-in-out',fill:'forwards'})}}
 if(i===25&&reason){let t=text(reason,24,311,340,28);t.style.cssText+=';justify-content:start;color:#a35b2b;font-size:16px'}
 if(i===42&&friend){let a=friend===1?['차곡차곡','매일 5분씩 비우고 있어요',27]:['포근한밤','방이 편안해지는 중',41];for(let [y,h,size,s] of [[256,45,28,a[0]],[304,31,16,a[1]],[380,33,16,'함께 정리 '+a[2]+'회']])text(s,24,y,345,h).style.cssText+=';justify-content:start;font-weight:600;font-size:'+size+'px'}
 for(let [name,x,y,w,h,d,delay] of buttons){
 if(delay){later(delay*1000,()=>go(d,true));continue}
 let b=part('button',x,y,w,h);b.setAttribute('aria-label',name.replace(/^클릭 → /,''));b.onclick=()=>{
 if(i===27&&name.startsWith('이동 · 이유'))reason=name.replace("이동 · 이유","").trim()
 if(i===31&&d===42)friend=name.includes('차곡')?1:name.includes('포근')?2:0
 if(d===-2){if(i===12)d=previous===stage?14:13;else{previous=stage;stage=Math.min(2,stage+1);d=12}}
 go(d,i===48||i===49||i===1)}}
 fit()
 for(let d of new Set(buttons.map(b=>b[5])))if(d>=0)new Image().src='img/'+d+'.webp?v=hd3'
}
addEventListener('keydown',e=>{if(e.key==='Escape')go(0);if(e.key==='Backspace'&&trail.length)go(-1)})
render()
