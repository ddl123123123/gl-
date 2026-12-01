import React from 'react';
const imgVector = "./assets/36423a83-82a2-4a02-a746-132e8ba8212f.webp";
const imgVector1 = "./assets/894e39a8-bdc2-4b51-b5eb-3d4ff065088d.svg";
const imgGroup = "./assets/45667eb5-1e00-436d-9d71-f323d81a4a1b.svg";
const imgVector2 = "./assets/92484f38-4aba-4537-a3ae-087ffe3beb2f.svg";
const imgVector3 = "./assets/73bc8632-9db3-4f0f-b57b-8f21ba32392c.svg";
const imgVector4 = "./assets/f615e7b1-51ed-46b9-8513-d5dff71d5ef2.svg";
const imgGroup1 = "./assets/a1e73a1e-8cc7-48ec-a727-d1552c220853.svg";
const imgGroup2 = "./assets/e5121fe9-e0ca-418e-a1b3-7582bf7afc85.svg";
const imgVector5 = "./assets/7164fc97-cbb0-46bb-9250-9ed9d183415b.svg";
const imgVector6 = "./assets/73a126f8-e65f-461a-84a7-89862231a170.svg";

const detailControls = [
  [86,20,617,63.454,46.599],
  [92,92.386,617,63.454,46.599],
  [96,164.773,617,63.454,46.599],
  [100,237,617,63.454,46.599],
  [104,309.546,617,63.454,46.599],
  [110,20,762,103.453,47.207],
  [116,135.962,762,237.038,47.207],
];

export default function Component02({followed=false,theme='rose',drama}) {
  return (
    <div className="relative size-full" data-node-id="2079:3" data-name="02 · 剧目详情">
      <div className="absolute contents inset-0" data-node-id="2079:103" data-name="app-detail">
        <div className="absolute contents inset-0" data-node-id="2079:104" data-name="Group">
          <div className="absolute inset-[0_0_53.29%_0]" data-node-id="2079:105" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full object-cover" height="398" src={drama.id==='night'?imgVector:'./assets/'+drama.image} width="393" />
          </div>
          <div className="absolute inset-[46.24%_0_0_0]" data-node-id="2079:106" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
          </div>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Bold'] font-bold inset-[1.76%_86.77%_96.36%_6.11%] leading-[normal] text-[13px] text-white" data-node-id="2079:107">
            9:41
          </p>
          <div className="absolute inset-[1.96%_18.41%_96.79%_78.2%]" data-node-id="2079:108" data-name="Group">
            <div className="absolute inset-[-6.25%_-5%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup} />
            </div>
          </div>
          <div className="absolute inset-[1.88%_8.65%_96.83%_84.99%]" data-node-id="2079:112" data-name="Vector">
            <div className="absolute inset-[-4.55%_-2%]">
              <img alt="" className="block max-w-none size-full" src={imgVector2} />
            </div>
          </div>
          <div className="absolute inset-[2.23%_9.67%_97.18%_85.75%]" data-node-id="2079:113" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
          </div>
          <div className="absolute inset-[2.23%_7.89%_97.18%_91.6%]" data-node-id="2079:114" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
          </div>
          <button className="absolute block cursor-pointer inset-[7.51%_91.09%_91.08%_7.38%]" data-node-id="2079:115" data-name="Group">
            <div className="absolute inset-[-8.33%_-16.67%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup1} />
            </div>
          </button>
          <div className="absolute inset-[7.02%_7.32%_90.83%_88.49%]" data-node-id="2079:117" data-name="Group">
            <div className="absolute inset-[-5%_-5.56%]">
              <img alt="" className="block max-w-none size-full" src={imgGroup2} />
            </div>
          </div>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Bold'] font-bold inset-[36.38%_64.38%_59.39%_5.09%] leading-[normal] text-[30px] text-white" data-node-id="2079:123">
            {drama.title}
          </p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[42.37%_49.62%_55.75%_5.09%] leading-[normal] text-[#f8e2ef] text-[13px]" data-node-id="2079:124">
            {drama.category} / 全 {drama.total} 集 / 已完结
          </p>
          <div className="absolute inset-[48.36%_75.06%_48.36%_5.09%]" data-node-id="2079:125" data-name="Vector">
            <div className="absolute inset-[-7.14%_-5.13%_-21.43%_-5.13%]">
              <img alt="" className="block max-w-none size-full" src={imgVector5} />
            </div>
          </div>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[49.3%_79.39%_49.18%_9.41%] leading-[normal] text-[11px] text-[color:var(--yk-admin-brand,#ac2065)] text-center" data-node-id="2079:126">
            编辑精选
          </p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Bold'] font-bold inset-[52.46%_38.68%_45.19%_5.09%] leading-[normal] text-[17px] text-[color:var(--yk-app-text,#201420)]" data-node-id="2079:127">
            每一束光，都藏着一个秘密。
          </p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[56.92%_28.75%_41.2%_5.09%] leading-[normal] text-[13px] text-[color:var(--yk-app-muted,#695b69)]" data-node-id="2079:128">
            {drama.id==='night'?'多年后重返故城的她，在一封未寄出的信中，':drama.line}
          </p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[59.29%_28.75%_38.83%_5.09%] leading-[normal] text-[13px] text-[color:var(--yk-app-muted,#695b69)]" data-node-id="2079:129">
            {drama.id==='night'?'发现一段被所有人遗忘的往事。当真相一点点':`由「${drama.creator}」创作`}
          </p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[61.65%_41.98%_36.47%_5.09%] leading-[normal] text-[13px] text-[color:var(--yk-app-muted,#695b69)]" data-node-id="2079:130">
            {drama.id==='night'?'浮现，守护与背叛也终于有了答案。':''}
          </p>
          <a className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_SC:Bold'] font-bold inset-[67.25%_85.24%_30.05%_5.09%] leading-[0] text-[19px] text-[color:var(--yk-app-text,#201420)]" data-node-id="2079:131">
            <p className="leading-[normal]">选集</p>
          </a>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[68.08%_5.09%_30.28%_83.97%] leading-[normal] text-[12px] text-[color:var(--yk-app-muted,#695b69)] text-right" data-node-id="2079:132">全 {drama.total} 集</p>
          <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[78.76%_50.64%_19.6%_5.09%] leading-[normal] text-[12px] text-[color:var(--yk-app-muted,#695b69)]" data-node-id="2079:133">
            连播开启 · 播完自动进入下一集
          </p>
          <a className="absolute block cursor-pointer inset-[87.32%_0_0_0]" data-node-id="2079:134" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector6} />
          </a>
          {detailControls.map(([id,left,top,width,height],index)=>{
            const style={left,top,width,height};
            if(theme==='rose'){
              return <img key={id} className="detail-control-art" alt="" src={`./assets/detail-${id}.png`} style={style} />;
            }
            const isEpisode=index<5;
            const kind=isEpisode?(index===0?'episode current':'episode'):(index===5?'follow':'play');
            const label=isEpisode?String(index+1).padStart(2,'0'):(index===5?'＋ 追剧':'▶  开始观看 · 第 1 集');
            return <span key={id} className={`detail-themed-control ${kind}`} style={style}>{label}</span>;
          })}
          {followed&&<span className="detail-followed">✓ 已追剧</span>}
        </div>
      </div>
    </div>
  );
}
