import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import Screen01 from './screens/Screen01.jsx';
import Screen02 from './screens/Screen02.jsx';
import Screen03 from './screens/Screen03.jsx';
import Screen04 from './screens/Screen04.jsx';
import Screen05 from './screens/Screen05.jsx';
import Screen06 from './screens/Screen06.jsx';
import Screen07 from './screens/Screen07.jsx';
import Screen08 from './screens/Screen08.jsx';
import Screen09 from './screens/Screen09.jsx';
import Screen10 from './screens/Screen10.jsx';
import Screen11 from './screens/Screen11.jsx';
import {SCREENS} from './routes.js';
import {HOTSPOTS} from './hotspots.js';
import {THEMES, applyArtworkTheme} from './themes.js';
import {DRAMAS, EXTRA_SCREENS, BottomTabs, SideAction, Icon, Feed, Community, Group, LibraryTabs, Purchased, EpisodeList, Bills, CreatorApplication, Comments, Support, SupportBubble, Settings, FeedbackSettings} from './features.jsx';
import './styles.css';
import './features.css';

const COMPONENTS={
  '2079:2':Screen01,'2079:3':Screen02,'2079:4':Screen03,'2079:5':Screen04,
  '2079:7':Screen06,'2079:8':Screen07,'2079:9':Screen08,
  '2079:10':Screen09,'2079:11':Screen10,'2079:12':Screen11
};
const FLOW_START={main:'2079:2',error:'2079:12'};
const TAB_PAGES={'2079:2':'2079:2','2079:8':'2079:8',purchased:'2079:8',community:'community','2079:10':'2079:10'};
const ALL_SCREENS=[...SCREENS.filter(({id})=>id!=='2079:6'),...Object.entries(EXTRA_SCREENS).filter(([id])=>id!=='group').map(([id,name])=>({id,name}))];
const THEATER_OFFSET=28;
const THEATER_HOTSPOTS=HOTSPOTS['2079:6'].filter(([,box])=>box[1]>=135&&box[1]<758)
  .map(([label,[left,top,width,height],destination])=>[label,[left,top+THEATER_OFFSET,width,height],destination]);
const STORAGE_KEY='yingke-prototype-community-v1';
const EMPTY_ACTIVITY={following:{},joined:{},messages:{},comments:{},feedback:[],application:null,supportVisible:true,supportPosition:null};

function decodeArbitrary(token,prefix){
  return token.slice(prefix.length+2,-1).replaceAll('_',' ').trim();
}
function utilityStyles(className){
  const s={};const transforms=[];
  let gradientDirection=null,from=null,via=null,viaPosition=null,to=null;
  const set=(key,value)=>{if(value!==undefined&&value!==null&&value!=='')s[key]=value};
  for(const token of className.split(/\s+/)){
    if(!token)continue;
    if(token==='absolute')set('position','absolute');
    else if(token==='relative')set('position','relative');
    else if(token==='block')set('display','block');
    else if(token==='contents')set('display','contents');
    else if(token==='flex')set('display','flex');
    else if(token==='flex-none')set('flex','none');
    else if(token==='items-center')set('alignItems','center');
    else if(token==='justify-center')set('justifyContent','center');
    else if(token==='size-full'){set('width','100%');set('height','100%');}
    else if(token==='w-full')set('width','100%');
    else if(token==='max-w-none')set('maxWidth','none');
    else if(token==='inset-0'){set('top','0');set('right','0');set('bottom','0');set('left','0');}
    else if(token==='left-0')set('left','0');
    else if(token==='top-0')set('top','0');
    else if(token==='top-1/2')set('top','50%');
    else if(token==='top-3/4')set('top','75%');
    else if(token==='bottom-0')set('bottom','0');
    else if(token==='cursor-pointer')set('cursor','pointer');
    else if(token==='overflow-hidden')set('overflow','hidden');
    else if(token==='pointer-events-none')set('pointerEvents','none');
    else if(token==='text-center')set('textAlign','center');
    else if(token==='text-left')set('textAlign','left');
    else if(token==='text-right')set('textAlign','right');
    else if(token==='font-bold')set('fontWeight','700');
    else if(token==='font-normal')set('fontWeight','400');
    else if(token==='text-white')set('color','#fff');
    else if(token==='bg-white')set('backgroundColor','#fff');
    else if(token==='border')set('borderWidth','1px');
    else if(token==='border-solid')set('borderStyle','solid');
    else if(token==='object-cover')set('objectFit','cover');
    else if(token==='mask-alpha')set('maskMode','alpha');
    else if(token==='mask-intersect')set('maskComposite','intersect');
    else if(token==='mask-no-clip')set('maskClip','no-clip');
    else if(token==='mask-no-repeat')set('maskRepeat','no-repeat');
    else if(token==='rotate-180')transforms.push('rotate(180deg)');
    else if(token==='-scale-y-100')transforms.push('scaleY(-1)');
    else if(token==='bg-gradient-to-b')gradientDirection='to bottom';
    else if(token==='w-full')set('width','100%');
    else if(token==='[word-break:break-word]')set('wordBreak','break-word');
    else if(token.startsWith('inset-['))set('inset',decodeArbitrary(token,'inset'));
    else if(token.startsWith('top-['))set('top',decodeArbitrary(token,'top'));
    else if(token.startsWith('right-['))set('right',decodeArbitrary(token,'right'));
    else if(token.startsWith('bottom-['))set('bottom',decodeArbitrary(token,'bottom'));
    else if(token.startsWith('left-['))set('left',decodeArbitrary(token,'left'));
    else if(token.startsWith('w-['))set('width',decodeArbitrary(token,'w'));
    else if(token.startsWith('h-['))set('height',decodeArbitrary(token,'h'));
    else if(token.startsWith('size-[')){
      const size=decodeArbitrary(token,'size');
      set('width',size);set('height',size);
    }
    else if(token.startsWith('text-[')){
      const value=decodeArbitrary(token,'text');
      if(value.startsWith('color:'))set('color',value.slice(6));
      else if(/^(#|rgba?\(|hsla?\()/i.test(value))set('color',value);
      else set('fontSize',value);
    }
    else if(token.startsWith('leading-['))set('lineHeight',decodeArbitrary(token,'leading'));
    else if(token.startsWith('font-[')){
      const value=decodeArbitrary(token,'font').replace(/^['"]|['"]$/g,'').split(':')[0].replaceAll('_',' ');
      set('fontFamily','"'+value+'", "PingFang SC", "Microsoft YaHei", sans-serif');
    }
    else if(token.startsWith('bg-['))set('backgroundColor',decodeArbitrary(token,'bg'));
    else if(token.startsWith('border-[')){
      const value=decodeArbitrary(token,'border');
      if(/^(#|rgba?\(|hsla?\(|var\()/i.test(value))set('borderColor',value);else set('borderWidth',value);
    }
    else if(token.startsWith('rounded-['))set('borderRadius',decodeArbitrary(token,'rounded'));
    else if(token.startsWith('shadow-['))set('boxShadow',decodeArbitrary(token,'shadow'));
    else if(token.startsWith('mask-size-['))set('maskSize',decodeArbitrary(token,'mask-size'));
    else if(token.startsWith('mask-position-['))set('maskPosition',decodeArbitrary(token,'mask-position'));
    else if(token.startsWith('rotate-['))transforms.push('rotate('+decodeArbitrary(token,'rotate')+')');
    else if(token.startsWith('from-['))from=decodeArbitrary(token,'from');
    else if(token.startsWith('via-[')){
      const value=decodeArbitrary(token,'via');
      if(/^(#|rgba?\(|hsla?\(|var\()/i.test(value))via=value;else viaPosition=value;
    }
    else if(token.startsWith('to-['))to=decodeArbitrary(token,'to');
    else if(/^text-\[\d+(?:\.\d+)?px\]$/.test(token))set('fontSize',decodeArbitrary(token,'text'));
  }
  if(transforms.length)set('transform',transforms.join(' '));
  if(gradientDirection){
    const stops=[];
    if(from)stops.push(from);
    if(via)stops.push(via+(viaPosition?' '+viaPosition:''));
    if(to)stops.push(to);
    if(stops.length)set('backgroundImage','linear-gradient('+gradientDirection+', '+stops.join(', ')+')');
  }
  return s;
}
function hydrateFigmaStyles(root){
  if(!root)return;
  root.querySelectorAll('[class]').forEach(el=>{
    const styles=utilityStyles(el.getAttribute('class')||'');
    for(const [key,value] of Object.entries(styles))el.style[key]=value;
  });
}

const LIKE_POP_MS=1200;

function prefersReducedMotion(){
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function LikeControl({box, liked, onChange}){
  const [popping,setPopping]=useState(false);
  useEffect(()=>{
    if(!popping)return;
    const timer=window.setTimeout(()=>{
      setPopping(false);
      onChange(true);
    },prefersReducedMotion()?210:LIKE_POP_MS+60);
    return()=>window.clearTimeout(timer);
  },[popping,onChange]);
  function handleClick(){
    if(popping)return;
    if(liked){onChange(false);return;}
    setPopping(true);
  }
  function finishAnimation(){
    setPopping(false);
    onChange(true);
  }
  return <div className="like-control" data-popping={popping}>
    <button type="button" className="prototype-hotspot" style={hotspotStyle(box)}
      aria-label="喜欢" aria-pressed={liked} onClick={handleClick} />
    {liked&&<svg className="liked-heart" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21.4 3.4 13C-2.3 7.4 5.4.2 10.6 5.3L12 6.7l1.4-1.4C18.6.2 26.3 7.4 20.6 13Z" />
    </svg>}
    {popping&&<img className="like-sticker" src="./assets/like-sticker.webp" alt=""
      style={{'--like-pop-duration':`${LIKE_POP_MS}ms`}}
      onAnimationEnd={finishAnimation} />}
  </div>;
}

function hotspotStyle([left,top,width,height]){
  return {left,top,width,height};
}

function loadActivity(){
  try{return {...EMPTY_ACTIVITY,...JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')};}
  catch{return EMPTY_ACTIVITY;}
}

function App(){
  const initialFlow=new URLSearchParams(window.location.search).get('flow')==='error'?'error':'main';
  const [theme,setTheme]=useState(()=>{
    const requested=new URLSearchParams(window.location.search).get('theme');
    return THEMES.some(item=>item.id===requested)?requested:'rose';
  });
  const [flow,setFlow]=useState(initialFlow);
  const [screenId,setScreenId]=useState(()=>FLOW_START[initialFlow]);
  const [discoveryMode,setDiscoveryMode]=useState('recommended');
  const [stack,setStack]=useState([]);
  const [scale,setScale]=useState(1);
  const [liked,setLiked]=useState(false);
  const [followed,setFollowed]=useState(false);
  const [episode,setEpisode]=useState(1);
  const [dramaId,setDramaId]=useState(DRAMAS[0].id);
  const [feedIndex,setFeedIndex]=useState(0);
  const [communityMode,setCommunityMode]=useState('drama');
  const [group,setGroup]=useState({type:'drama',dramaId:DRAMAS[0].id});
  const [sheet,setSheet]=useState(null);
  const [activity,setActivity]=useState(loadActivity);
  const stageRef=useRef(null);
  const artworkRef=useRef(null);
  const swipeStart=useRef(null);
  const skipSwipeClick=useRef(false);
  const wheelAt=useRef(0);
  const currentName=EXTRA_SCREENS[screenId]||SCREENS.find(s=>s.id===screenId)?.name||'发现';
  const drama=screenId==='feed'?DRAMAS[feedIndex]:DRAMAS.find(item=>item.id===dramaId)??DRAMAS[0];
  const usesEpisodeList=drama.id!=='night'&&['2079:5','2079:11'].includes(screenId);
  const isPurchased=screenId==='purchased';
  const isLibrary=isPurchased||screenId==='2079:8';
  const CurrentScreen=usesEpisodeList?null:isLibrary?Screen07:COMPONENTS[screenId];
  const groupKey=`${group.type}:${group.dramaId}`;
  const commentKey=`${drama.id}:${episode}`;
  const activeTab=TAB_PAGES[screenId];
  const theaterOpen=screenId==='2079:2'&&discoveryMode==='theater';
  const pageHotspots=theaterOpen?[HOTSPOTS['2079:2'][0],...THEATER_HOTSPOTS]:HOTSPOTS[screenId];
  const isPlayer=screenId==='2079:4';
  const showRail=isPlayer||screenId==='feed';

  useEffect(()=>{
    try{localStorage.setItem(STORAGE_KEY,JSON.stringify(activity));}catch{}
  },[activity]);

  useLayoutEffect(()=>{
    const stage=stageRef.current;
    const resize=()=>setScale(Math.min(1,stage.clientWidth/403,stage.clientHeight/862));
    resize();
    const observer=new ResizeObserver(resize);
    observer.observe(stage);
    return()=>observer.disconnect();
  },[]);
  useLayoutEffect(()=>{
    hydrateFigmaStyles(artworkRef.current);
  },[screenId,theaterOpen]);
  useLayoutEffect(()=>artworkRef.current?applyArtworkTheme(artworkRef.current,theme):undefined,[screenId,theme,dramaId,theaterOpen]);

  function toggleActivity(bucket,key){
    setActivity(value=>({...value,[bucket]:{...value[bucket],[key]:!value[bucket][key]}}));
  }
  function appendActivity(bucket,key,text){
    setActivity(value=>({...value,[bucket]:{...value[bucket],[key]:[...(value[bucket][key]||[]),text]}}));
  }

  function selectTheme(next){
    setTheme(next);
    const url=new URL(window.location.href);
    if(next==='rose')url.searchParams.delete('theme');
    else url.searchParams.set('theme',next);
    window.history.replaceState(window.history.state,'',url);
  }

  function changeScreen(next,updateHistory){
    updateHistory();
    setSheet(null);
    setScreenId(next);
  }
  function openScreen(next,push=true){
    if(!COMPONENTS[next]&&!EXTRA_SCREENS[next])return;
    changeScreen(next,()=>{
      if(push&&next!==screenId)setStack(prev=>[...prev.slice(-18),screenId]);
    });
  }
  function navigateTab(next){
    if(next===screenId)return;
    changeScreen(next,()=>setStack([]));
  }
  function openDiscoveryTheater(){
    setDiscoveryMode('theater');
    openScreen('2079:2');
  }
  function openGroup(type,id){
    setGroup({type,dramaId:id});
    setCommunityMode(type);
    if(sheet==='comments')changeScreen('group',()=>setStack(prev=>[...prev.slice(-16),screenId,'community']));
    else openScreen('group');
  }
  function changeFeed(delta){
    setFeedIndex(index=>(index+delta+DRAMAS.length)%DRAMAS.length);
    setEpisode(1);
    setLiked(false);
  }
  function openFeedEpisodes(){
    setDramaId(drama.id);
    openScreen('2079:11');
  }
  function goBack(){
    const previous=stack[stack.length-1];
    changeScreen(previous||FLOW_START[flow],()=>setStack(prev=>prev.slice(0,-1)));
  }
  function selectFlow(nextFlow){
    const value=nextFlow==='error'?'error':'main';
    setFlow(value);setStack([]);openScreen(FLOW_START[value],false);
    setLiked(false);setFollowed(false);setEpisode(1);setFeedIndex(0);setDramaId(DRAMAS[0].id);setDiscoveryMode('recommended');
    const url=new URL(window.location.href);
    if(value==='error')url.searchParams.set('flow','error');else url.searchParams.delete('flow');
    window.history.replaceState({},'',url);
  }
  function activateHotspot(label,destination,selectedEpisode){
    if(destination==='back'){goBack();return;}
    if(destination==='follow'){setFollowed(value=>!value);return;}
    const selectedDrama=DRAMAS.find(item=>label.startsWith(item.title));
    if(selectedDrama)setDramaId(selectedDrama.id);
    if(label==='立即观看'||label==='开始观看')setDramaId(DRAMAS[0].id);
    if(selectedEpisode!==undefined)setEpisode(selectedEpisode);
    else if(destination==='2079:4'&&!['2079:11','2079:12'].includes(screenId))setEpisode(1);
    openScreen(destination, true);
  }
  function finishSwipe(event){
    const start=swipeStart.current;
    swipeStart.current=null;
    if(!start||start.id!==event.pointerId||sheet)return;
    const rise=start.y-event.clientY;
    const left=start.x-event.clientX;
    if(Math.abs(left)>45&&Math.abs(left)>Math.abs(rise)){
      if(screenId==='2079:2'&&left>0){skipSwipeClick.current=true;setEpisode(1);setLiked(false);openScreen('feed');}
      else if(screenId==='feed'&&left<0)goBack();
      return;
    }
    if(Math.abs(rise)<45||Math.abs(rise)<Math.abs(left))return;
    if(screenId==='feed'){changeFeed(rise>0?1:-1);return;}
    if(rise<0)return;
    if(screenId==='2079:11')openScreen('2079:5');
    if(isPlayer)setEpisode(value=>Math.min(value+1,drama.total));
  }
  function onPicker(event){
    const id=event.target.value;
    setStack([]);openScreen(id,false);
    setFlow(id==='2079:12'?'error':'main');
  }

  function renderPage(){
    if(screenId==='2079:2')return <div className="yk-discovery-composite">
      <Screen01/>
      {theaterOpen&&<div className="yk-discovery-theater-body" style={{'--theater-offset':`${THEATER_OFFSET}px`}}>
        <div className="yk-discovery-theater-art"><Screen05/></div>
      </div>}
      <div key={discoveryMode} className="yk-discovery-reveal" aria-hidden="true"/>
    </div>;
    if(CurrentScreen)return <CurrentScreen episode={episode} followed={followed} theme={theme} drama={drama} headerOnly={isPurchased}/>;
    if(usesEpisodeList)return <EpisodeList drama={drama} episode={episode} onBack={goBack}
      onWatch={number=>{setEpisode(number);openScreen('2079:4');}}/>;
    if(screenId==='feed')return <Feed drama={drama} index={feedIndex} episode={episode} onBack={goBack} onComments={()=>setSheet('comments')} onNext={()=>changeFeed(1)} onTheater={openDiscoveryTheater}/>;
    if(screenId==='community')return <Community mode={communityMode} onMode={setCommunityMode} following={activity.following} onGroup={openGroup}/>;
    if(screenId==='group')return <Group group={group} following={!!activity.following[groupKey]} joined={!!activity.joined[groupKey]} messages={activity.messages[groupKey]||[]}
      onFollow={()=>toggleActivity('following',groupKey)} onJoin={()=>toggleActivity('joined',groupKey)} onSend={text=>appendActivity('messages',groupKey,text)} onBack={goBack}/>;
    if(screenId==='bills')return <Bills onBack={goBack}/>;
    if(screenId==='settings')return <Settings onBack={goBack} onFeedback={()=>openScreen('feedback')}/>;
    if(screenId==='feedback')return <FeedbackSettings onBack={goBack} visible={activity.supportVisible}
      onToggle={()=>setActivity(value=>({...value,supportVisible:!value.supportVisible}))}
      onSupport={()=>setSheet('support')}/>;
    if(screenId==='creator')return <CreatorApplication onBack={goBack} application={activity.application} onSubmit={application=>setActivity(value=>({...value,application}))}/>;
  }

  return <div className="prototype" data-theme={theme}>
    <header className="prototype-header">
      <div className="brand-lockup">
        <span className="brand-mark">映</span>
        <span className="brand-name">映刻 <small>SHORT DRAMA</small></span>
      </div>
      <div className="theme-switch" role="group" aria-label="配色版本">
        {THEMES.map(({id,label,swatch})=>
          <button key={id} type="button" aria-pressed={theme===id}
            title={label} aria-label={label} onClick={()=>selectTheme(id)}>
            <span className="theme-swatch" style={{backgroundColor:swatch}} />
            <span className="theme-label">{label}</span>
          </button>
        )}
      </div>
      <div className="header-controls">
        <label className="sr-only" htmlFor="screen-picker">跳转页面</label>
        <select id="screen-picker" value={screenId} onChange={onPicker}>
          <optgroup label="映刻主流程">{ALL_SCREENS.filter(s=>s.id!=='2079:12'&&(s.id!=='2079:9'||screenId==='2079:9')).map(s=><option key={s.id} value={s.id}>{s.name}</option>)}{screenId==='group'&&<option value="group">粉丝群</option>}</optgroup>
          <optgroup label="播放异常状态"><option value="2079:12">11 · 播放异常</option></optgroup>
        </select>
        <button className="reset-button" type="button" onClick={()=>selectFlow(flow)} aria-label="重新开始流程" title="重新开始流程">↺</button>
      </div>
    </header>
    <main className="preview-stage" ref={stageRef}>
      <div className="stage-glow" aria-hidden="true"></div>
      <div className="device-frame" style={{transform:`translate(-50%, -50%) scale(${scale})`}}>
        <div className="screen-view" role="region" aria-label={currentName} data-liked={liked}
          data-swipe={!sheet&&(showRail||(!usesEpisodeList&&screenId==='2079:11'))} data-screen={screenId}
          onPointerDown={event=>{
            skipSwipeClick.current=false;
            if(!sheet&&(!event.target.closest('button,input,textarea')||screenId==='2079:2')){
              swipeStart.current={id:event.pointerId,x:event.clientX,y:event.clientY};
            }
          }}
          onWheel={event=>{
            if(screenId!=='feed'||sheet||Math.abs(event.deltaY)<8||performance.now()-wheelAt.current<520)return;
            wheelAt.current=performance.now();changeFeed(Math.sign(event.deltaY));
          }}
          onPointerUp={finishSwipe} onPointerCancel={()=>{swipeStart.current=null;}}>
          <div className="yk-interaction-area" inert={sheet?true:undefined} onClickCapture={event=>{
            if(skipSwipeClick.current&&event.detail>0){event.stopPropagation();skipSwipeClick.current=false;}
          }}>
          <div key={isLibrary?'artwork:library':`artwork:${screenId}`} className={CurrentScreen?'figma-artwork yk-page-enter':'yk-native-artwork yk-page-enter'} ref={artworkRef} inert={CurrentScreen?true:undefined}>
            {renderPage()}
          </div>
          {CurrentScreen&&pageHotspots?.filter(([,box])=>!activeTab||box[1]<758).map(([label,box,destination,selectedEpisode],index)=>
            destination==='like'
              ? <LikeControl key="like" box={box} liked={liked} onChange={setLiked} />
              : <button key={screenId+':'+index} type="button" className="prototype-hotspot"
                  style={hotspotStyle(box)} aria-label={label}
                  aria-pressed={destination==='follow'?followed:undefined}
                  onClick={()=>activateHotspot(label,destination,selectedEpisode)} />
          )}
          {screenId==='2079:2'&&<>
            <button className="yk-discover-category yk-discover-recommended" type="button" aria-pressed={!theaterOpen} onClick={()=>setDiscoveryMode('recommended')}>推荐</button>
            <button className="yk-discover-category yk-discover-theater" type="button" aria-pressed={theaterOpen} onClick={openDiscoveryTheater}>剧场</button>
            <button className="yk-discover-feed" type="button" onClick={()=>{setEpisode(1);setLiked(false);openScreen('feed');}}>左滑看推荐 <Icon name="next" size={15}/></button>
          </>}
          {showRail&&<SideAction label="评论" name="comment" top={388} onClick={()=>setSheet('comments')}/>}
          {screenId==='feed'&&<>
            <SideAction label="喜欢" name="heart" top={464}/>
            <LikeControl key={drama.id} box={[329,464,52,78]} liked={liked} onChange={setLiked}/>
            <SideAction label="追剧" name="bookmark" top={540} onClick={()=>openScreen('2079:8')}/>
            <SideAction label="选集" name="episodes" top={616} onClick={openFeedEpisodes}/>
          </>}
          {activeTab&&<BottomTabs active={activeTab} onNavigate={navigateTab}/>}
          {isLibrary&&<LibraryTabs purchased={isPurchased} onSwitch={navigateTab}/>}
          {isPurchased&&<Purchased onWatch={id=>{setDramaId(id);setEpisode(1);openScreen('2079:4');}}/>}
          {activity.supportVisible&&<SupportBubble key={`support:${screenId}`} position={activity.supportPosition}
            onMove={supportPosition=>setActivity(value=>({...value,supportPosition}))}
            onOpen={()=>setSheet('support')}/>}
          </div>
          {sheet==='comments'&&<Comments drama={drama} episode={episode} messages={activity.comments[commentKey]||[]} onClose={()=>setSheet(null)} onGroup={openGroup} onSend={text=>appendActivity('comments',commentKey,text)}/>}
          {sheet==='support'&&<Support onClose={()=>setSheet(null)} feedback={activity.feedback} onFeedback={text=>setActivity(value=>({...value,feedback:[...value.feedback,text]}))}/>}
        </div>
      </div>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);

