(()=>{
const root=document.querySelector('#experience'), $=s=>root.querySelector(s)
const channels=[...root.querySelectorAll('.channels button')]
const formats=[
 ['phone','Mobile app','From episode to install.',[
 ['episode','Watch a short drama','The viewer reaches the end of an episode.',3],
 ['swipe','Swipe to continue','Another episode starts in the feed.',3],
 ['ad','See the in-feed ad','OrbitTail appears as a sponsored video.',8],
 ['store','Visit the app store','The viewer taps Play Free to get the game.',4]]],
 ['phone','Mobile app · Offerwall','Discover a game. Earn viewing time.',[
 ['library','Open the drama app','Browse short dramas, then open the Rewards tab.',3],
 ['offers','Find Apps and Games','Scroll through Rewards and choose a game offer.',5],
 ['offer-detail','Review the reward rules','Check the task, daily rewards and Download Now.',6],
 ['install','Download the game','Continue to the store to install OrbitTail.',3],
 ['task','Complete the game task','Illustration · collect 100 in-game coins.',5],
 ['reward','Return and claim coins','Illustration · return to Rewards and claim a daily reward.',4],
 ['unlock','Keep watching','Illustration · use the reward to unlock an episode.',4]]],
 ['laptop','Desktop browser','From short drama to gameplay.',[
 ['episode','Watch in a browser','Watch a short drama and choose an episode in the browser.',3],
 ['ad','See the video ad','A display panel invites the viewer to try OrbitTail.',3],
 ['download','Visit the landing page','Download OrbitTail from the game’s website.',4],
 ['gameplay','Play the game','The viewer opens the game and starts playing.',4]]],
 ['tv','Connected TV · Concept','From TV discovery to mobile play.',[
 ['tvhome','Home screen','A sponsored banner sits above the drama recommendations.',3],
 ['download','Play Now','The ad asks viewers to find OrbitTail in their phone’s app store.',3],
 ['gameplay','Play on your phone','After downloading, viewers open OrbitTail on their phone and start playing.',4]]]
]
let channel=0,index=0,elapsed=0,manual=false,visible=false,last=performance.now()
let webEpisode=1
function browserPlayer(advertising){
 const video=webEpisode%2?'wide-drama1':'wide-drama2'
 const episodes=Array.from({length:18},(_,i)=>'<button type="button" data-episode="'+(i+1)+'" aria-label="Play episode '+(i+1)+'" aria-pressed="'+(webEpisode===i+1)+'">'+(i+1)+'</button>').join('')
 return '<div class="browser-watch"><header><span>SHORT DRAMA</span><small>Series / Episode '+webEpisode+'</small></header><div class="browser-watch-layout"><div class="browser-video">'+(advertising?landscapeGame():clip(video,'drama'))+'<span class="browser-caption">'+(advertising?'Sponsored · OrbitTail':'Episode '+webEpisode)+'</span></div><aside class="browser-episodes"><h4>Episodes</h4><small>Season 1</small><div>'+episodes+'</div></aside></div><footer>'+(advertising?'<span>OrbitTail · Catch stars. Explore the galaxy.</span><button type="button" data-visit-site>Visit website ↗</button>':'<span>Now playing · Episode '+webEpisode+'</span>')+'</footer></div>'
}
function landscapeGame(){return '<div class="orbit-landscape"><canvas aria-label="OrbitTail landscape gameplay animation"></canvas></div>'}
function downloadScreen(isTV=false){return '<div class="orbit-download"><div><small>ORBITTAIL</small><h4>'+(isTV?'Play on your phone.':'Your next adventure awaits.')+'</h4><p>'+(isTV?'Search “OrbitTail” in your phone’s app store, then download and play.':'Catch stars. Explore the galaxy.')+'</p><button type="button" data-play-game>'+(isTV?'Play Now':'↓ Download')+'</button></div><img src="media/fox.png" alt="OrbitTail fox companion"></div>'}
const fox='<img class="mascot" src="media/fox.png" alt="">'
const clip=(name,cl='')=>'<video class="'+cl+'" muted playsinline loop preload="auto" src="media/'+name+'.mp4"></video>'
const panel=(title,copy,cta)=>'<div class="sheet">'+fox+'<strong>'+title+'</strong><span>'+copy+'</span><b>'+cta+'</b></div>'
function tvMoment(phase){
 if(phase==='spot')return '<div class="tv-spot" data-phase="spot">'+clip('orbit')+'<div><strong>ORBITTAIL</strong><span>Play Now</span><p>Search “OrbitTail” in your phone’s app store. Download and start playing.</p></div><small>Ad · <span id="tv-time">8</span>s</small></div>'
 const next=phase==='next'
 return '<div data-phase="'+phase+'" class="tv-episode">'+clip(next?'a2':'a1','drama')+'<span>Episode '+(next?'02':'01')+'</span><i></i></div>'
}
function render(){
 const [kind,,,rows]=formats[channel], [scene]=rows[index],wide=kind!=='phone',screen=$('.display')
 const mobileGameplay=kind==='tv'&&scene==='gameplay'
 $('.hardware').className='hardware '+(mobileGameplay?'phone-landscape':kind)
 $('.hardware').setAttribute('aria-label',mobileGameplay?'Landscape phone showing mobile gameplay':kind==='tv'?'Connected TV demonstration':kind==='laptop'?'Browser demonstration':'Mobile app demonstration')
 const drama=clip(['unlock','swipe','second'].includes(scene)?'a2':'a1','drama')
 let html=drama+'<span class="ep">Episode '+(['unlock','swipe','second'].includes(scene)?'02':'01')+'</span>'
 if(scene==='lock')html+= '<div class="paygate">Episode 02 · Locked<b>Earn 30 coins</b></div>'

 const nav='<div class="ow-nav"><span>⌂<small>Home</small></span><span>▷<small>For You</small></span><span>▤<small>My List</small></span><span class="'+(scene==='offers'?'selected':'')+'">★<small>Rewards</small></span><span>○<small>Profile</small></span></div>'
 if(scene==='library')html='<div class="ow-library"><header>HOT <span>NEW　 RANKING</span></header><div class="ow-posters">'+Array.from({length:9},(_,i)=>'<div><img src="media/drama-'+i+'.webp" alt=""><small>Short drama · '+(i+1)+'</small></div>').join('')+'</div>'+nav+'</div>'
 if(scene==='offers')html='<div class="ow-rewards"><h4>Rewards</h4><div class="ow-scroll"><div class="ow-daily">Daily rewards<span>★　★　★　★　★　★　★</span></div>'+[['30','Add a series to My List'],['500','Watch a full drama'],['50','Login rewards'],['30','Turn on notifications'],['15','Follow us on YouTube'],['1000','Claim Free Rewards Fast']].map(([n,t])=>'<div class="ow-row"><div><b>● '+n+'</b><span>'+t+'</span></div><i>Go</i></div>').join('')+'<div class="ow-apps"><h4>Apps and Games</h4><div><img src="media/fox.png" alt=""><span>OrbitTail<small>View offer →</small></span></div></div></div>'+nav+'</div>'
 if(scene==='offer-detail')html='<div class="ow-detail"><div class="ow-banner">'+fox+'<strong>OrbitTail</strong></div><div class="ow-detail-scroll"><div class="ow-rule"><h4>Rewards · ● 510 Total</h4><div class="ow-three"><span>↓<small>Download<br>from the drama app</small></span><span>▤<small>Collect 100<br>in-game coins</small></span><span>★<small>Claim your<br>reward</small></span></div><div class="ow-days">'+[50,50,80,60,60,60,150].map((n,i)=>'<span>+'+n+'<i>★</i><small>Day '+(i+1)+'</small></span>').join('')+'</div><b class="ow-download">Download Now</b></div><p>Catch stars and explore the galaxy with OrbitTail.</p><img class="ow-game-shot" src="case-studies/assets/orbit.jpg" alt="OrbitTail demo"><h4>More Apps and Games</h4></div><span class="ow-illustrative">Fictional game · illustrated offer</span></div>'
 if(scene==='install'||scene==='store')html=panel('OrbitTail','Arcade · Free',scene==='install'?'Installing…':'Get')
 if(scene==='ad'||scene==='task')html=clip('orbit')+(wide?'<div class="companion"><strong>OrbitTail</strong>Catch three stars!<b>'+(kind==='tv'?'Play Now · Get OrbitTail on your phone':'Visit website ↗')+'</b></div>':'')+'<span class="ep">'+(scene==='task'?'Mission · Collect 3 stars':'Sponsored')+'</span>'
 if(scene==='task')html='<div class="ow-task">'+fox+'<strong>COIN MISSION</strong><span>Collect 100 coins</span><div class="ow-coin-field">'+Array.from({length:8},(_,i)=>'<i style="--i:'+i+'">●</i>').join('')+'</div><b><span id="ow-count">0</span> / 100</b><small>Illustrated gameplay</small></div>'
 if(scene==='reward')html='<div class="sheet"><i class="gold">★</i><strong>Daily reward ready</strong><span>Day 1 · +50 coins</span><b>Claim reward</b><small>Illustrated reward flow</small></div>'
 if(scene==='unlock')html+='<div class="toast">Reward applied · Episode unlocked</div>'
 if(scene==='site'||scene==='joined')html=panel('OrbitTail',scene==='site'?'Join the playtest':'You’re on the list!',scene==='site'?'Sign up':'Registration complete ✓')
 if(scene==='site')html=html.replace('<b>Sign up','<span class="maildemo">viewer@example.com</span><b>Sign up')
 if(scene==='launch')html='<div class="tv-splash"><span>Sponsored</span><strong>ORBITTAIL</strong><p>Catch stars. Explore the galaxy.</p><i></i></div>'
 if(scene==='tvhome')html='<div class="tv-menu"><header><span>▶ DRAMA</span> <em>Home</em> Series　 My List　 Search</header><div class="tv-feature"><small>Sponsored</small><strong>ORBITTAIL</strong><span>Play Now · Get OrbitTail on your phone</span></div><p>Continue watching</p><div class="tv-shelf">'+['b1','a1','c1','d1'].map((n,i)=>'<div><img src="media/hero/'+n+'.jpg" alt=""><span>Episode 0'+(i+1)+'</span></div>').join('')+'</div></div>'
 if(scene==='break')html=tvMoment('end')
 if(kind==='laptop'&&(scene==='episode'||scene==='ad'))html=browserPlayer(scene==='ad')
 if(scene==='download')html=downloadScreen(kind==='tv')
 if(scene==='gameplay')html=landscapeGame()
 screen.innerHTML='<div class="take '+scene+'">'+html+'</div>'
 root.querySelectorAll('.sequence button').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
 elapsed=0;last=performance.now();sync()
}
function sync(){
 const run=visible&&!manual&&!document.hidden
 root.querySelectorAll('video').forEach(v=>{v.muted=true;if(run)v.play().catch(()=>{});else v.pause()})
 root.classList.toggle('frozen',!run)
 $('.toggle').textContent=manual?'▶ Play':'Ⅱ Pause'
}
function choose(n){
 channel=n;index=0;manual=false;webEpisode=1
 const [kind,name,title,rows]=formats[n]
 channels.forEach((el,i)=>el.setAttribute('aria-pressed',i===n))
 $('.hardware').className='hardware '+kind
 $('#device-name').textContent=name;$('.guide h3').textContent=title
 $('.sequence').innerHTML=rows.map(([,a,b],i)=>'<button><span>0'+(i+1)+'</span><div><strong>'+a+'</strong><small>'+b+'</small></div></button>').join('')
 root.querySelectorAll('.sequence button').forEach((el,i)=>el.onclick=()=>{index=i;manual=false;render()})
 render()
}
channels.forEach((el,i)=>el.onclick=()=>choose(i))
$('.toggle').onclick=()=>{manual=!manual;sync()}
$('.restart').onclick=()=>choose(channel)
$('.display').onclick=event=>{
 const episode=event.target.closest('[data-episode]')
 if(episode){webEpisode=Number(episode.dataset.episode);index=0;manual=false;render();return}
 if(event.target.closest('[data-visit-site]')){index=2;manual=false;render();return}
 if(event.target.closest('[data-play-game]')){index=formats[channel][3].length-1;manual=false;render();return}
 if(event.target.closest('.browser-watch'))return
 index=(index+1)%formats[channel][3].length;manual=false;render()
}
const preview=new URLSearchParams(location.search).get('preview')
choose(preview==='offerwall'?1:preview==='ctv'||preview==='ctv-qr'?3:0)
if(preview==='ctv-qr'){index=1;render();elapsed=3100;$('.take').innerHTML=tvMoment('spot');manual=true;sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(root)
document.addEventListener('visibilitychange',sync)
setInterval(()=>{
 const now=performance.now(),delta=now-last;last=now
 if(!visible||manual||document.hidden)return
 const rows=formats[channel][3]
 elapsed+=delta
 if(channel===3&&formats[channel][3][index][0]==='break'){
  const phase=elapsed<3000?'end':elapsed<11000?'spot':'next'
  if($('.take [data-phase]').dataset.phase!==phase){$('.take').innerHTML=tvMoment(phase);sync()}
  if(phase==='spot')$('#tv-time').textContent=Math.ceil((11000-elapsed)/1000)
 }
 const counter=$('#ow-count');if(counter)counter.textContent=Math.min(100,Math.floor(elapsed/35))
 if(elapsed>=rows[index][3]*1000){index=(index+1)%rows.length;render()}
},100)
})()
