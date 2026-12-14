const app=document.querySelector('#app'),paper='#fffefd'
let page=0,trail=[],stage=0,previous=0,friend=0,reason='',timers=[]
function fit(){app.style.setProperty('--scale',Math.min(document.documentElement.clientWidth/393,document.documentElement.clientHeight/852))}
addEventListener('resize',fit);fit()
function part(tag,x,y,w,h,cls='',parent=app){
 const e=document.createElement(tag);e.className=cls
 Object.assign(e.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 parent.append(e);return e
}
function img(key,x,y,w,h,parent=app){let e=part('img',x,y,w,h,'',parent);e.src='img/'+key+'.webp';e.alt='';return e}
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
 s.onclick=()=>{bubble.textContent=tips[stage][tap++%5];bubble.hidden=false;bubble.style.display='grid';face.src='img/a'+(tap%2?[6,5,4]:[3,4,5])[stage]+'.webp';walk?.pause();let n=tap;stop=Date.now()+3200;later(3200,()=>{if(tap===n){bubble.style.display='none';walk?.play()}})}
 function enter(){if(stop>Date.now()){later(stop-Date.now()+10,enter);return}
 bubble.style.display='none';Object.assign(room.style,{left:'4px',top:'169px',width:'385px',height:'385px'})
 walk=s.animate([{transform:'translate(0,0)'},{transform:'translate(-28px,-19px) scale(.91)',offset:.25},{transform:'translate(-96px,214px) scale(.66)'}],{duration:1760,easing:'ease-in-out',fill:'forwards'})
 walk.onfinish=()=>{if(!s.isConnected)return;let steps=[[0,0,0],[.14,0,0],[.22,-60,25],[.37,-60,25],[.38,-60,13],[.395,-60,25],[.49,-60,25],[.56,-18,42],[.72,-18,42],[.81,33,16],[.93,33,16],[1,0,0]]
 walk=s.animate(steps.map(([offset,x,y])=>({offset,transform:'translate('+(-96+x)+'px,'+(214+y)+'px) scale(.66)',easing:'ease-in-out'})),{duration:21850,iterations:Infinity})}}
 later(3000,enter)
}
function render(){
 timers.forEach(clearTimeout);timers=[];app.replaceChildren();let i=page
 app.dataset.page=i;let [title,buttons]=screens[i];document.title='Sortory · '+title
 let base=img(i,0,0,393,852);base.alt=title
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
 for(let d of new Set(buttons.map(b=>b[5])))if(d>=0)new Image().src='img/'+d+'.webp'
}
addEventListener('keydown',e=>{if(e.key==='Escape')go(0);if(e.key==='Backspace'&&trail.length)go(-1)})
render()
