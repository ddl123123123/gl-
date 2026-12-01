import React, {useEffect, useRef, useState} from 'react';

export const DRAMAS = [
  {id:'night', title:'长夜微光', creator:'微光放映室', category:'都市 · 悬疑', total:36, image:'594bc034-5775-49b4-b421-b4ae31443c0b.webp', line:'这一次，我不会再错过你。'},
  {id:'heart', title:'偏偏心动', creator:'心动企划', category:'都市 · 甜宠', total:48, image:'667a5d18-7c25-4c29-8b09-5c87dac27bbf.webp', line:'原来，心动这件事藏不住。'},
  {id:'reunion', title:'重逢时分', creator:'未完剧场', category:'情感 · 治愈', total:32, image:'e5fba190-bd4d-49aa-ac6c-e13f7e3e8a0f.webp', line:'好久不见，你还记得我吗？'},
  {id:'spring', title:'春日来信', creator:'纸飞机工作室', category:'青春 · 成长', total:24, image:'81e96e85-bc3a-4072-836a-267294ce2a9e.webp', line:'如果春天有回信，我想寄给你。'},
  {id:'wind', title:'归途有风', creator:'归途影像', category:'都市 · 励志', total:40, image:'fa8b6ff0-257e-42ca-8ca3-d99f95785475.webp', line:'无论走多远，总有一盏灯等你。'},
  {id:'sea', title:'她从海上来', creator:'潮汐放映室', category:'悬疑 · 奇遇', total:30, image:'21503659-854d-498c-b930-c275f4ef4775.webp', line:'她带来的消息，改变了一切。'},
];
export const TABS = [
  ['发现','home','2079:2'],['追剧','bookmark','2079:8'],
  ['社区','community','community'],['我的','profile','2079:10'],
];
export const EXTRA_SCREENS = {
  feed:'沉浸推荐流', community:'社区 · 粉丝群', group:'粉丝群',
  purchased:'已购买', bills:'账单', creator:'创作者入驻',
  settings:'设置', feedback:'问题与反馈',
};
export const PURCHASES = [
  {id:'YK1201001', drama:DRAMAS[0], price:'9.90', date:'12 月 1 日'},
  {id:'YK1128002', drama:DRAMAS[1], price:'6.90', date:'11 月 28 日'},
];

const icons = {
  home:'m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  bookmark:'M6 4h12v17l-6-4-6 4Z',
  heart:'M12 21 4.2 13.4c-5-4.8 2-11.7 6.5-7.1L12 7.6l1.3-1.3c4.5-4.6 11.5 2.3 6.5 7.1Z',
  community:'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3 7h.01M12 11h.01M16 11h.01',
  comment:'M20.5 11.3a8.5 8.5 0 1 0-5.4 7.9l4.2 1.7-.7-4a8.4 8.4 0 0 0 1.9-5.6ZM8 11h.01m4 0h.01m4 0h.01',
  profile:'M7.1 3.6a2.7 2.7 0 0 0 3.1.8 8.7 8.7 0 1 1-5.1 2.5m5.5 6.2a4 4 0 0 0 5.7-.9',
  support:'M4 14v-3a8 8 0 0 1 16 0v3m-16 0v2a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2Zm16 0v2a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2Zm-1 4a3 3 0 0 1-3 3h-3',
  back:'m14 5-7 7 7 7', next:'m9 5 7 7-7 7', close:'m6 6 12 12M18 6 6 18',
  theater:'M4 10h16v10H4zM4 10l-1-4 15-4 1 4-15 4Zm4-5 3 3m3-5 3 3',
  receipt:'M5 3h14v18l-3-2-4 2-4-2-3 2ZM8 8h8m-8 4h8m-8 4h4',
  creator:'M12 3l2.4 5.6 6.1.5-4.6 4 1.5 6-5.4-3.2-5.4 3.2 1.5-6-4.6-4 6.1-.5Z',
  episodes:'M4 6h16M4 12h12M4 18h9m6-5 3 3-3 3Z',
};
export function Icon({name,size=22}){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>;
}
export function BottomTabs({active,onNavigate}){
  return <nav className="yk-bottom" aria-label="底部导航">{TABS.map(([label,icon,id])=>
    <button key={id} type="button" aria-current={active===id?'page':undefined} onClick={()=>onNavigate(id)}>
      <span className="yk-tab-icon"><Icon name={icon}/></span>{label}
    </button>
  )}</nav>;
}
export function SideAction({name,label,top,onClick}){
  const Element=onClick?'button':'div';
  return <Element type={onClick?'button':undefined} className={`yk-side-action yk-side-${name}`} style={{top}} onClick={onClick} aria-hidden={onClick?undefined:true}>
    <span><Icon name={name}/></span>{label}
  </Element>;
}
export function MobileHeader({title,back,suffix}){
  return <header className="yk-mobile-header"><div className="yk-status"><span>9:41</span><span aria-hidden="true">▮▮▮ ▰</span></div>
    <div className="yk-title-row">{back&&<button className="yk-icon-button" type="button" aria-label="返回" onClick={back}><Icon name="back"/></button>}
      <h1>{title}</h1>{suffix}
    </div></header>;
}

export function SupportBubble({position,onMove,onOpen}){
  const drag=useRef(null);
  const suppressClick=useRef(false);
  const [preview,setPreview]=useState(null);
  const shown=preview??position;

  function startDrag(event){
    event.stopPropagation();
    if(event.button!==0||drag.current)return;
    suppressClick.current=false;
    const button=event.currentTarget;
    const area=button.closest('.yk-interaction-area');
    const frame=area.getBoundingClientRect();
    const bounds=button.getBoundingClientRect();
    const scale=frame.width/area.clientWidth;
    if(!scale)return;
    drag.current={
      id:event.pointerId, x:event.clientX, y:event.clientY, scale,
      left:(bounds.left-frame.left)/scale, top:(bounds.top-frame.top)/scale,
      maxLeft:area.clientWidth-button.offsetWidth-4,
      maxTop:area.clientHeight-button.offsetHeight-100,
      position:null,
    };
    button.setPointerCapture?.(event.pointerId);
  }

  function moveDrag(event){
    const session=drag.current;
    if(session?.id!==event.pointerId)return;
    event.stopPropagation();
    const dx=event.clientX-session.x;
    const dy=event.clientY-session.y;
    if(!session.position&&Math.hypot(dx,dy)<6)return;
    const clamp=(value,min,max)=>Math.round(Math.max(min,Math.min(max,value)));
    session.position={
      left:clamp(session.left+dx/session.scale,4,session.maxLeft),
      top:clamp(session.top+dy/session.scale,30,session.maxTop),
    };
    suppressClick.current=true;
    setPreview(session.position);
  }

  function finishDrag(event,commit){
    const session=drag.current;
    if(session?.id!==event.pointerId)return;
    event.stopPropagation();
    drag.current=null;
    setPreview(null);
    if(commit&&session.position)onMove(session.position);
  }

  return <button className="yk-support-fab" type="button" aria-label="客服与操作引导"
    title="点击联系客服，拖动可调整位置" data-dragging={!!preview}
    style={shown?{left:shown.left,top:shown.top,right:'auto',translate:'none'}:undefined}
    onPointerDown={startDrag} onPointerMove={moveDrag}
    onPointerUp={event=>finishDrag(event,true)} onPointerCancel={event=>finishDrag(event,false)}
    onLostPointerCapture={event=>finishDrag(event,false)}
    onClick={event=>{
      if(suppressClick.current&&event.detail!==0){suppressClick.current=false;return;}
      onOpen();
    }}>
    <Icon name="support" size={21}/>
  </button>;
}

export function Settings({onBack,onFeedback}){
  return <section className="yk-page">
    <MobileHeader title="设置" back={onBack}/>
    <button type="button" className="yk-settings-row" onClick={onFeedback}>
      <Icon name="support" size={21}/><span>问题与反馈</span><Icon name="next" size={16}/>
    </button>
  </section>;
}

export function FeedbackSettings({onBack,visible,onToggle,onSupport}){
  return <section className="yk-page">
    <MobileHeader title="问题与反馈" back={onBack}/>
    <button type="button" className="yk-settings-row" role="switch" aria-checked={visible}
      aria-label="客服悬浮气泡" onClick={onToggle}>
      <Icon name="comment" size={21}/>
      <span>客服悬浮气泡<small>开启后，可拖动气泡调整位置</small></span>
      <i className="yk-settings-toggle" aria-hidden="true"/>
    </button>
    <button type="button" className="yk-settings-row" onClick={onSupport}>
      <Icon name="support" size={21}/><span>联系客服<small>反馈问题或查看操作引导</small></span><Icon name="next" size={16}/>
    </button>
  </section>;
}
function Poster({drama,className=''}){
  return <img className={className} src={'./assets/'+drama.image} alt="" decoding="async" />;
}
export function Feed({drama,index,episode,onBack,onComments,onNext,onTheater}){
  return <section className="yk-feed">
    <MobileHeader title="沉浸推荐" back={onBack} suffix={<button type="button" className="yk-feed-theater" onClick={onTheater}>剧场 <Icon name="next" size={14}/></button>}/>
    <div className="yk-feed-position" aria-label={`第 ${index+1} 部，共 ${DRAMAS.length} 部`}>{DRAMAS.map((item,i)=><i key={item.id} data-current={i===index}/>)}</div>
    <div className="yk-feed-media" key={drama.id}><Poster drama={drama}/><p>{drama.line}</p></div>
    <div className="yk-feed-info">
      <small>{drama.category} · 第 {episode} 集</small>
      <h2>{drama.title}</h2>
      <button type="button" className="yk-feed-comment" onClick={onComments}><Icon name="comment" size={15}/> 热评 · {drama.line}</button>
      <button type="button" className="yk-feed-next" onClick={onNext}>继续刷推荐 ↓</button>
    </div>
  </section>;
}
export function Community({mode,onMode,following,onGroup}){
  const creator=mode==='creator';
  return <section className="yk-page yk-community">
    <MobileHeader title="社区"/>
    <div className="yk-community-intro"><Icon name="community" size={26}/><div><strong>找到一起追剧的人</strong><p>进群聊剧情，也能关注喜欢的创作者。</p></div></div>
    <div className="yk-segments" aria-label="粉丝群类型">
      <button type="button" aria-pressed={!creator} onClick={()=>onMode('drama')}>剧集粉丝群</button>
      <button type="button" aria-pressed={creator} onClick={()=>onMode('creator')}>创作者粉丝群</button>
    </div>
    <div className="yk-group-list">{DRAMAS.map((drama,i)=>{
      const id=`${mode}:${drama.id}`;
      return <button key={id} type="button" className="yk-group-card" onClick={()=>onGroup(mode,drama.id)}>
        <Poster drama={drama}/><span><strong>{creator?drama.creator:drama.title}</strong><small>{creator?`代表作《${drama.title}》`:`${drama.category} · ${380-i*68} 人`}</small></span>
        <em>{following[id]?'已关注':'查看群聊'}</em>
      </button>;
    })}</div>
  </section>;
}
export function Group({group,following,joined,messages,onFollow,onJoin,onSend,onBack}){
  const drama=DRAMAS.find(item=>item.id===group.dramaId)??DRAMAS[0];
  const creator=group.type==='creator';
  const name=creator?drama.creator:drama.title;
  return <section className="yk-page yk-group-page">
    <MobileHeader title="粉丝群" back={onBack}/>
    <div className="yk-group-summary"><Poster drama={drama}/><div><small>{creator?'创作者粉丝群':'剧集粉丝群'}</small><h2>{name}</h2><p>{creator?`代表作《${drama.title}》`:'聊聊剧情、伏笔和名场面'}</p></div></div>
    <div className="yk-group-actions">
      <button className="yk-secondary" type="button" aria-pressed={following} onClick={onFollow}>{following?'已关注':`关注${creator?'创作者':'剧集'}`}</button>
      <button className="yk-primary" type="button" aria-pressed={joined} onClick={onJoin}>{joined?'已加入 · 退出群聊':'加入粉丝群'}</button>
    </div>
    <h3>群聊</h3>
    <div className="yk-group-chat">
      <Message name="群公告" text="欢迎新朋友！聊到后续剧情时，请先提醒大家有剧透。"/>
      <Message name="今晚继续追" text={`《${drama.title}》哪一幕最打动你？`}/>
      {messages.map((text,i)=><Message name="我" text={text} key={i}/>)}
    </div>
    {joined?<Composer placeholder="发一条群消息" onSend={onSend}/>:<p className="yk-muted">加入群聊后即可发言</p>}
  </section>;
}
export function LibraryTabs({purchased,onSwitch}){
  return <div className="yk-library-tabs" role="group" aria-label="追剧分类">
    <button type="button" aria-pressed={!purchased} onClick={()=>onSwitch('2079:8')}>追剧</button>
    <button type="button" aria-pressed={purchased} onClick={()=>onSwitch('purchased')}>已购买</button>
  </div>;
}
export function Purchased({onWatch}){
  return <section className="yk-purchased" aria-label="已购买剧集">
    <div className="yk-group-list">{PURCHASES.map(({id,drama,date})=><button key={id} type="button" className="yk-group-card" onClick={()=>onWatch(drama.id)}>
      <Poster drama={drama}/><span><strong>{drama.title}</strong><small>{date} · 全剧已解锁</small></span><em>观看</em>
    </button>)}</div>
  </section>;
}
export function EpisodeList({drama,episode,onBack,onWatch}){
  return <section className="yk-page">
    <MobileHeader title="选集" back={onBack}/>
    <div className="yk-community-intro"><Icon name="episodes"/><div><strong>{drama.title}</strong><p>全 {drama.total} 集 · 已完结</p></div></div>
    <div className="yk-episode-grid">{Array.from({length:drama.total},(_,i)=>i+1).map(number=>
      <button type="button" key={number} className={number===episode?'yk-primary':'yk-secondary'} aria-label={`第 ${number} 集`} aria-current={number===episode?'true':undefined} onClick={()=>onWatch(number)}>{String(number).padStart(2,'0')}</button>
    )}</div>
  </section>;
}
export function Bills({onBack}){
  const [expanded,setExpanded]=useState(null);
  return <section className="yk-page">
    <MobileHeader title="账单" back={onBack}/>
    <div className="yk-community-intro"><Icon name="receipt"/><div><strong>消费记录</strong><p>查看剧集购买明细</p></div></div>
    {PURCHASES.map(({id,drama,date,price})=><div key={id} className="yk-bill">
      <button type="button" onClick={()=>setExpanded(expanded===id?null:id)} aria-expanded={expanded===id}><span><strong>{drama.title} · 全剧解锁</strong><small>{date} · 已支付</small></span><b>¥{price}</b><Icon name="next" size={15}/></button>
      {expanded===id&&<p>账单编号 {id}</p>}
    </div>)}
  </section>;
}
export function CreatorApplication({onBack,application,onSubmit}){
  const [name,setName]=useState('');
  const [contact,setContact]=useState('');
  const [work,setWork]=useState('');
  return <section className="yk-page">
    <MobileHeader title="创作者入驻" back={onBack}/>
    <div className="yk-community-intro"><Icon name="creator" size={26}/><div><strong>让更多人看到你的故事</strong><p>填写资料，提交入驻申请。</p></div></div>
    {application?<div className="yk-submitted" role="status"><strong>申请已记录</strong><p>{application.name} · 待审核</p><small>这是原型中的申请记录。</small></div>:
      <form className="yk-form" onSubmit={event=>{event.preventDefault();if(name.trim()&&contact.trim())onSubmit({name:name.trim(),contact:contact.trim(),work:work.trim()});}}>
        <label>创作者名称<input value={name} onChange={e=>setName(e.target.value)} maxLength={40} required/></label>
        <label>联系方式<input value={contact} onChange={e=>setContact(e.target.value)} maxLength={80} required placeholder="邮箱或手机号"/></label>
        <label>作品简介<textarea value={work} onChange={e=>setWork(e.target.value)} maxLength={300} placeholder="介绍一下你的作品（选填）"/></label>
        <button className="yk-primary" type="submit" disabled={!name.trim()||!contact.trim()}>提交申请</button>
      </form>}
  </section>;
}
function Message({name,text}){
  return <article className="yk-message"><span className="yk-avatar" aria-hidden="true">{name.charAt(0)}</span><div><strong>{name}</strong><p>{text}</p></div></article>;
}
export function Composer({placeholder,onSend}){
  const [draft,setDraft]=useState('');
  return <form className="yk-composer" onSubmit={e=>{e.preventDefault();if(!draft.trim())return;onSend(draft.trim());setDraft('');}}>
    <input value={draft} onChange={e=>setDraft(e.target.value)} maxLength={200} placeholder={placeholder} aria-label={placeholder}/>
    <button className="yk-primary" disabled={!draft.trim()} type="submit">发送</button>
  </form>;
}
const SHEET_EXIT_MS=400;

function Sheet({title,onClose,children}){
  const sheet=useRef(null);
  const closeTimer=useRef(null);
  const [closing,setClosing]=useState(false);
  useEffect(()=>{
    const previous=document.activeElement;
    sheet.current?.focus();
    return()=>{
      window.clearTimeout(closeTimer.current);
      if(previous?.isConnected)previous.focus();
    };
  },[]);
  function dismiss(){
    if(closeTimer.current!==null)return;
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){onClose();return;}
    setClosing(true);
    closeTimer.current=window.setTimeout(onClose,SHEET_EXIT_MS);
  }
  return <div className="yk-sheet-layer" data-closing={closing} style={{'--yk-sheet-exit':`${SHEET_EXIT_MS}ms`}}
    onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();dismiss();}}}>
    <button className="yk-sheet-backdrop" type="button" aria-label="关闭弹窗" tabIndex={-1} onClick={dismiss}/>
    <section className="yk-sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={sheet} inert={closing||undefined}>
      <header><h2>{title}</h2><button className="yk-icon-button" type="button" aria-label="关闭" onClick={dismiss}><Icon name="close"/></button></header>
      {children}
    </section>
  </div>;
}
export function Comments({drama,episode,messages,onClose,onGroup,onSend}){
  return <Sheet title="评论" onClose={onClose}>
    <div className="yk-comment-summary"><Poster drama={drama}/><div><strong>{drama.title} · 第 {episode} 集</strong><small>{drama.creator}</small></div></div>
    <div className="yk-comment-links">
      <button className="yk-secondary" type="button" onClick={()=>onGroup('drama',drama.id)}>剧集粉丝群 <Icon name="next" size={14}/></button>
      <button className="yk-secondary" type="button" onClick={()=>onGroup('creator',drama.id)}>创作者粉丝群 <Icon name="next" size={14}/></button>
    </div>
    <div className="yk-sheet-scroll">
      <Message name="今晚继续追" text={drama.line}/>
      <Message name="月亮放映机" text="这一集的细节值得再看一遍。"/>
      {messages.map((text,i)=><Message key={i} name="我" text={text}/>)}
    </div>
    <Composer placeholder="说说你的想法" onSend={onSend}/>
  </Sheet>;
}
const guidance={
  '已购买在哪？':'打开底栏「追剧」，切换到「已购买」即可查看已解锁的剧集。',
  '怎么加入粉丝群？':'打开「社区」，选择剧集或创作者粉丝群，进入后点「加入粉丝群」。',
  '在哪里申请入驻？':'打开「我的」，选择「创作者入驻」，填写资料后提交申请。',
};
export function Support({onClose,feedback,onFeedback}){
  const [answer,setAnswer]=useState('');
  return <Sheet title="映刻客服" onClose={onClose}>
    <div className="yk-sheet-scroll">
      <Message name="操作引导" text="选择一个常见问题，或在下方填写反馈。"/>
      <div className="yk-feedback-topics">{Object.keys(guidance).map(topic=><button className="yk-secondary" type="button" key={topic} onClick={()=>setAnswer(guidance[topic])}>{topic}</button>)}</div>
      {answer&&<Message name="操作引导" text={answer}/>}
      {feedback.map((text,i)=><Message name="我的反馈" text={text} key={i}/>)}
      {feedback.length>0&&<p className="yk-muted" role="status">反馈已记录在本机原型中。</p>}
    </div>
    <Composer placeholder="描述遇到的问题" onSend={onFeedback}/>
  </Sheet>;
}
