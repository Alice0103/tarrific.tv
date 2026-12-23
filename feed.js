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
 ['library','Open the drama app','Browse Scenelet’s stories, then open Rewards.',3],
 ['offers','Find Apps and Games','Explore Apps & games in Scenelet and choose OrbitTail.',5],
 ['offer-detail','Review the reward rules','Review the mission, viewing reward and Download Now.',6],
 ['install','Download the game','Continue to the store to install OrbitTail.',3],
 ['task','Complete the game task','Illustration · collect 100 in-game coins.',5],
 ['reward','Return and claim coins','Illustration · return to Scenelet and claim the viewing coins.',4],
 ['unlock','Keep watching','Illustration · use the reward to unlock an episode.',4]]],
 ['laptop','Desktop browser','From short drama to gameplay.',[
 ['episode','Watch in a browser','Watch a short drama and choose an episode in the browser.',3],
 ['ad','See the video ad','A display panel invites the viewer to try OrbitTail.',3],
 ['download','Visit the landing page','Download OrbitTail from the game’s website.',4],
 ['gameplay','Play the game','The viewer opens the game and starts playing.',4]]],
 ['tv','Connected TV · Concept','From TV discovery to mobile play.',[
 ['tvhome','Home screen','A sponsored banner sits above the drama recommendations.',3],
 ['download','Download on your phone','The TV ad tells viewers to search for OrbitTail in their phone’s app store.',3],
 ['gameplay','Play on your phone','After downloading, viewers open OrbitTail on their phone and start playing.',4]]]
]
let channel=0,index=0,elapsed=0,manual=false,visible=false,last=performance.now()
let webEpisode=1
function browserPlayer(advertising){
 const video=webEpisode%2?'wide-drama1':'wide-drama2'
 const episodes=Array.from({length:18},(_,i)=>'<button type="button" data-episode="'+(i+1)+'" aria-label="Play episode '+(i+1)+'" aria-pressed="'+(webEpisode===i+1)+'">'+(i+1)+'</button>').join('')
 return '<div class="browser-watch"><header><span>scenelet</span><small>Series / Episode '+webEpisode+'</small></header><div class="browser-watch-layout"><div class="browser-video">'+(advertising?landscapeGame():clip(video,'drama'))+'<span class="browser-caption">'+(advertising?'Sponsored · OrbitTail':'Episode '+webEpisode)+'</span></div><aside class="browser-episodes"><h4>Episodes</h4><small>Season 1</small><div>'+episodes+'</div></aside></div><footer>'+(advertising?'<span>OrbitTail · Catch stars. Explore the galaxy.</span><button type="button" data-visit-site>Visit website ↗</button>':'<span>Now playing · Episode '+webEpisode+'</span>')+'</footer></div>'
}
function landscapeGame(){return '<div class="orbit-landscape"><canvas aria-label="OrbitTail landscape gameplay animation"></canvas></div>'}
function downloadScreen(isTV=false){
 if(isTV)return '<div class="orbit-download ctv-mobile-cta"><div><small>ORBITTAIL · MOBILE GAME</small><h4>Get OrbitTail<br>on your phone.</h4><ol><li>Open your phone’s app store.</li><li>Search for “OrbitTail”.</li><li>Download and start playing.</li></ol></div><img src="media/fox.png" alt="OrbitTail fox companion"></div>'
 return '<div class="orbit-download"><div><small>ORBITTAIL</small><h4>Your next adventure awaits.</h4><p>Catch stars. Explore the galaxy.</p><button type="button" data-play-game>↓ Download</button></div><img src="media/fox.png" alt="OrbitTail fox companion"></div>'
}

const fox='<img class="mascot" src="media/fox.png" alt="">'
const clip=(name,cl='')=>'<video class="'+cl+'" muted playsinline loop preload="auto" src="media/'+name+'.mp4"></video>'
const panel=(title,copy,cta)=>'<div class="sheet">'+fox+'<strong>'+title+'</strong><span>'+copy+'</span><b>'+cta+'</b></div>'
function tvMoment(phase){
 if(phase==='spot')return '<div class="tv-spot" data-phase="spot">'+clip('orbit')+'<div><strong>ORBITTAIL</strong><span>Get OrbitTail on your phone</span><p>Search “OrbitTail” in your phone’s app store. Download and start playing.</p></div><small>Ad · <span id="tv-time">8</span>s</small></div>'
 const next=phase==='next'
 return '<div data-phase="'+phase+'" class="tv-episode">'+clip(next?'a2':'a1','drama')+'<span>Episode '+(next?'02':'01')+'</span><i></i></div>'
}
const dramaTitles=['After the Last Dance','Midnight Promise','The Crown Between Us','A Secret Worth Keeping','Begin Again','Moonlit Bond','Her Second Chapter','The Hidden Heir','One More Summer'];
function sceneletHeader(section,back=false){
 return '<header class="scenelet-head"><div><span class="scenelet-logo">s</span><strong>scenelet</strong></div><span>'+(back?'Game rewards':section)+'</span></header>'
}
function sceneletNav(active){
 return '<nav class="scenelet-nav" aria-label="Scenelet demo navigation">'+[['library','Discover','◈'],['offers','Rewards','✧']].map(([scene,name,icon])=>'<button type="button" data-drama-scene="'+scene+'" aria-current="'+(active===scene?'page':'false')+'"><span aria-hidden="true">'+icon+'</span>'+name+'</button>').join('')+'</nav>'
}
function dramaLibrary(){
 return '<div class="scenelet scenelet-library">'+sceneletHeader('Discover')+'<div class="scenelet-page"><div class="scenelet-intro"><small>YOUR NEXT LITTLE OBSESSION</small><h4>A story for every mood.</h4></div><div class="scenelet-tabs"><span>For you</span><span>Romance</span><span>Drama</span></div><div class="scenelet-posters">'+dramaTitles.map((title,i)=>'<div><img src="media/drama-'+i+'.webp" alt="'+title+'"><span>'+title+'</span></div>').join('')+'</div></div>'+sceneletNav('library')+'</div>'
}
function dramaRewards(){
 return '<div class="scenelet scenelet-rewards">'+sceneletHeader('Rewards')+'<div class="scenelet-page"><div class="scenelet-intro"><small>MORE STORIES, ON YOU</small><h4>A little play.<br>More to watch.</h4><p>Try a game. Earn coins for your next episode.</p></div><div class="scenelet-wallet"><span>Your balance</span><strong>0 <small>coins</small></strong><span>Ready for your next chapter</span></div><div class="scenelet-section"><h4>Apps & games</h4><span>Selected for you</span></div><button type="button" data-drama-scene="offer-detail" class="scenelet-offer"><div class="scenelet-offer-art"><img src="media/fox.png" alt="OrbitTail fox"><span>ARCADE ADVENTURE</span></div><div class="scenelet-offer-copy"><div><h4>OrbitTail</h4><span>Play a little. Explore a galaxy.</span></div><strong>+50 coins</strong><span class="scenelet-offer-link">See the task</span></div></button><p class="scenelet-footnote">Illustrated offer · Fictional app and game</p></div>'+sceneletNav('offers')+'</div>'
}
function dramaOffer(){
 return '<div class="scenelet scenelet-offer-detail">'+sceneletHeader('',true)+'<div class="scenelet-page"><button type="button" class="scenelet-back" data-drama-scene="offers">Back to rewards</button><div class="scenelet-game-title"><img src="media/fox.png" alt="OrbitTail fox"><div><small>YOUR NEXT ADVENTURE</small><h4>OrbitTail</h4><p>Collect stars. Keep exploring.</p></div></div><div class="scenelet-earn"><span>Today’s viewing reward</span><strong>+50 <small>coins</small></strong></div><h4 class="scenelet-how">Three steps to more stories</h4><ol class="scenelet-rules"><li><span>1</span><div><strong>Get the game</strong><p>Download OrbitTail from this offer.</p></div></li><li><span>2</span><div><strong>Complete the mission</strong><p>Collect 100 in-game coins.</p></div></li><li><span>3</span><div><strong>Come back for your reward</strong><p>Claim 50 viewing coins in Scenelet.</p></div></li></ol><p class="scenelet-footnote">Illustrated task and reward</p></div><div class="scenelet-bottom"><button type="button" data-drama-scene="install">Download Now</button><span>Continue to the app store</span></div></div>'
}
function dramaReward(){
 return '<div class="scenelet scenelet-claim">'+sceneletHeader('Rewards')+'<div class="scenelet-claim-body"><div class="scenelet-reward-symbol">✧</div><small>MISSION COMPLETE</small><h4>Your next chapter<br>is waiting.</h4><strong>+50 <span>coins</span></strong><p>You played. Now keep the story going.</p><button type="button" data-drama-scene="unlock">Claim reward</button><span>Illustrated reward flow</span></div></div>'
}
function dramaPlayer(video,episode,unlocked){
 return '<div class="scenelet scenelet-player">'+video+sceneletHeader('Now watching')+'<div class="scenelet-player-copy"><span>EPISODE '+episode+'</span><h4>The Hidden Heir</h4><p>A secret changes everything.</p><div class="scenelet-watch-progress"><i></i></div><small>Swipe for the next chapter</small></div>'+(unlocked?'<div class="scenelet-unlocked">Reward claimed · Episode unlocked</div>':'')+'</div>'
}

function render(){
 const [kind,,,rows]=formats[channel], [scene]=rows[index],wide=kind!=='phone',screen=$('.display')
 const mobileGameplay=kind==='tv'&&scene==='gameplay'
 $('.hardware').className='hardware '+(mobileGameplay?'phone-landscape':kind)
 $('.hardware').setAttribute('aria-label',mobileGameplay?'Landscape phone showing mobile gameplay':kind==='tv'?'Connected TV demonstration':kind==='laptop'?'Browser demonstration':'Mobile app demonstration')
 const drama=clip(['unlock','swipe','second'].includes(scene)?'a2':'a1','drama')
 let html=drama+'<span class="ep">Episode '+(['unlock','swipe','second'].includes(scene)?'02':'01')+'</span>'
 if(scene==='lock')html+= '<div class="paygate">Episode 02 · Locked<b>Earn 30 coins</b></div>'

 if(scene==='library')html=dramaLibrary()
 if(scene==='offers')html=dramaRewards()
 if(scene==='offer-detail')html=dramaOffer()
 if(scene==='install'||scene==='store')html=panel('OrbitTail','Arcade · Free',scene==='install'?'Installing…':'Get')
 if(scene==='ad'||scene==='task')html=clip('orbit')+(wide?'<div class="companion"><strong>OrbitTail</strong>Catch three stars!<b>'+(kind==='tv'?'Get OrbitTail on your phone':'Visit website ↗')+'</b></div>':'')+'<span class="ep">'+(scene==='task'?'Mission · Collect 3 stars':'Sponsored')+'</span>'
 if(scene==='task')html='<div class="ow-task">'+fox+'<strong>COIN MISSION</strong><span>Collect 100 coins</span><div class="ow-coin-field">'+Array.from({length:8},(_,i)=>'<i style="--i:'+i+'">●</i>').join('')+'</div><b><span id="ow-count">0</span> / 100</b><small>Illustrated gameplay</small></div>'
 if(scene==='reward')html=dramaReward()
 if(kind==='phone'&&['episode','swipe','unlock'].includes(scene))html=dramaPlayer(drama,scene==='episode'?'01':'02',scene==='unlock')
 if(scene==='site'||scene==='joined')html=panel('OrbitTail',scene==='site'?'Join the playtest':'You’re on the list!',scene==='site'?'Sign up':'Registration complete ✓')
 if(scene==='site')html=html.replace('<b>Sign up','<span class="maildemo">viewer@example.com</span><b>Sign up')
 if(scene==='launch')html='<div class="tv-splash"><span>Sponsored</span><strong>ORBITTAIL</strong><p>Catch stars. Explore the galaxy.</p><i></i></div>'
 if(scene==='tvhome')html='<div class="tv-menu"><header><span>scenelet</span> <em>Home</em> Series　 My List　 Search</header><div class="tv-feature"><small>Sponsored</small><strong>ORBITTAIL</strong><span>Get OrbitTail on your phone</span></div><p>Continue watching</p><div class="tv-shelf">'+['b1','a1','c1','d1'].map((n,i)=>'<div><img src="media/hero/'+n+'.jpg" alt=""><span>Episode 0'+(i+1)+'</span></div>').join('')+'</div></div>'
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
 if(event.target.closest('.ctv-mobile-cta'))return
 const dramaAction=event.target.closest('[data-drama-scene]')
 if(dramaAction){
  const next=formats[channel][3].findIndex(row=>row[0]===dramaAction.dataset.dramaScene)
  if(next!==-1){index=next;manual=false;render()}
  return
 }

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
