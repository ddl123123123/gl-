import React from 'react';
const imgRectangle1 = "./assets/58274fbe-e119-4657-bc7a-bc1fab1800f7.webp";
const imgAppPlayer1 = "./assets/594bc034-5775-49b4-b421-b4ae31443c0b.webp";
const imgAppPlayer = "./assets/9fe803c1-9649-4d94-8036-4cc53a838b91.svg";
const imgRectangle = "./assets/897c3139-af75-4e0a-aec5-462268ba4e9b.svg";
const imgVector = "./assets/0e1aedd0-b9fe-42b3-8766-2fb3e4239470.svg";
const imgGroup = "./assets/2ba6d471-36eb-47f9-a5d6-091714b6287b.svg";
const imgVector1 = "./assets/3cb2f2f4-d852-4100-b137-ebc88faa68d9.svg";
const imgVector2 = "./assets/a8bf8657-1f1e-4ac3-8654-8f5e6b07826f.svg";
const imgVector3 = "./assets/aa3feeb6-887e-45ca-a7b1-2fb3962d470b.svg";
const imgGroup1 = "./assets/2107d71f-55ae-4831-8120-9908fbb08c02.svg";
const imgGroup2 = "./assets/1b334734-5bd1-40e6-88a7-1309a1724e1c.svg";
const imgVector4 = "./assets/1b296927-c4de-4eb0-80a5-abfe705b12ee.svg";
const imgGroup3 = "./assets/9cba0fa1-0de6-46ac-b986-d05b6425c8ca.svg";
const imgVector5 = "./assets/da0f7990-35f7-4dca-8cf5-d20c550fac0b.svg";
const imgGroup4 = "./assets/c56e1073-fb99-4bcb-8a00-58d88a5cf2d1.svg";
const imgVector6 = "./assets/8dda7da1-f02d-475a-8c9c-1e55f29fc242.svg";
const imgGroup5 = "./assets/33ec37ea-8487-4597-a027-e00aaf942634.svg";
const imgVector7 = "./assets/66fb0f45-206a-4fd5-9d82-982e0d41feeb.svg";
const imgVector8 = "./assets/2db14bd2-f7f0-4459-950d-10791199d4be.svg";
const imgVector9 = "./assets/f75d2ea0-a302-485a-a9de-ba3a7ce8719c.svg";
const imgGroup6 = "./assets/40617234-c18e-4608-99e8-2c35a07d665e.svg";

export default function Component03({episode=1,drama}) {
  return (
    <div className="relative size-full" data-node-id="2079:4" data-name="03 · 沉浸播放">
      <div className="absolute contents inset-0" data-node-id="2079:135" data-name="app-player">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAppPlayer} />
        <div className="absolute contents inset-0" data-node-id="2079:137" data-name="Clip path group">
          <div className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[393px_852px]" data-node-id="2079:140" style={{ maskImage: `url("${imgRectangle}")` }} data-name="Rectangle">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle1} />
            </div>
          </div>
        </div>
        <img alt="" className="absolute block inset-0 max-w-none size-full object-cover" height="852" src={drama.id==='night'?imgAppPlayer1:'./assets/'+drama.image} width="393" />
        <div className="absolute inset-[0_0_87.79%_0]" data-node-id="2079:142" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector} />
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Bold'] font-bold inset-[1.76%_86.77%_96.36%_6.11%] leading-[normal] text-[13px] text-white" data-node-id="2079:143">
          9:41
        </p>
        <div className="absolute inset-[1.96%_18.41%_96.79%_78.2%]" data-node-id="2079:144" data-name="Group">
          <div className="absolute inset-[-6.25%_-5%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup} />
          </div>
        </div>
        <div className="absolute inset-[1.88%_8.65%_96.83%_84.99%]" data-node-id="2079:148" data-name="Vector">
          <div className="absolute inset-[-4.55%_-2%]">
            <img alt="" className="block max-w-none size-full" src={imgVector1} />
          </div>
        </div>
        <div className="absolute inset-[2.23%_9.67%_97.18%_85.75%]" data-node-id="2079:149" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
        </div>
        <div className="absolute inset-[2.23%_7.89%_97.18%_91.6%]" data-node-id="2079:150" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
        </div>
        <button className="absolute block cursor-pointer inset-[7.28%_92.11%_91.31%_6.36%]" data-node-id="2079:151" data-name="Group">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup1} />
          </div>
        </button>
        <button className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_SC:Bold'] font-bold inset-[6.81%_70.48%_90.96%_13.23%] leading-[0] text-[16px] text-left text-white" data-node-id="2079:153">
          <p className="leading-[normal]">{drama.title}</p>
        </button>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[10.09%_64.12%_88.26%_13.23%] leading-[normal] text-[#e4e7ec] text-[12px]" data-node-id="2079:154">
          第 {episode} 集 / 全 {drama.total} 集
        </p>
        <div className="absolute inset-[8.1%_7.12%_91.67%_88.8%]" data-node-id="2079:155" data-name="Group">
          <div className="absolute inset-[-50%_-6.25%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup2} />
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[63.97%_19.85%_33.69%_19.59%] leading-[normal] text-[17px] text-center text-white" data-node-id="2079:159">
          “{drama.line}”
        </p>
        <div className="absolute inset-[54.93%_3.56%_39.44%_84.22%]" data-node-id="2079:160" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
        </div>
        <div className="absolute inset-[56.69%_7.12%_41.2%_87.79%]" data-node-id="2079:161" data-name="Group">
          <div className="absolute inset-[-5.56%_-5%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup3} />
          </div>
        </div>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_SC:Regular'] font-normal inset-[61.62%_6.87%_36.85%_87.53%] leading-[0] text-[11px] text-center text-white" data-node-id="2079:163">
          <p className="leading-[normal]">喜欢</p>
        </a>
        <div className="absolute inset-[63.85%_3.56%_30.52%_84.22%]" data-node-id="2079:164" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
        </div>
        <div className="absolute inset-[65.61%_7.89%_32.28%_88.55%]" data-node-id="2079:165" data-name="Group">
          <div className="absolute inset-[-5.56%_-7.14%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup4} />
          </div>
        </div>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_SC:Regular'] font-normal inset-[70.54%_6.87%_27.93%_87.53%] leading-[0] text-[11px] text-center text-white" data-node-id="2079:167">
          <p className="leading-[normal]">追剧</p>
        </a>
        <a className="absolute block cursor-pointer inset-[72.77%_3.56%_21.6%_84.22%]" data-node-id="2079:168" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector6} />
        </a>
        <div className="absolute inset-[74.88%_7.38%_23.71%_88.04%]" data-node-id="2079:169" data-name="Group">
          <div className="absolute inset-[-8.33%_-5.56%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup5} />
          </div>
        </div>
        <a className="[word-break:break-word] absolute block cursor-pointer font-['Noto_Sans_SC:Regular'] font-normal inset-[79.46%_6.87%_19.01%_87.53%] leading-[0] text-[11px] text-center text-white" data-node-id="2079:174">
          <p className="leading-[normal]">选集</p>
        </a>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Bold'] font-bold inset-[80.52%_55.98%_16.9%_5.09%] leading-[normal] text-[18px] text-white" data-node-id="2079:175">
          {drama.title} · 第 {episode} 集
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[84.51%_64.38%_13.85%_5.09%] leading-[normal] text-[#d8dce4] text-[12px]" data-node-id="2079:176">
          向上滑动，进入下一集
        </p>
        <div className="absolute inset-[89.91%_5.09%_10.09%_5.09%]" data-node-id="2079:177" data-name="Vector">
          <div className="absolute inset-[-1px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector7} />
          </div>
        </div>
        <div className="absolute inset-[89.91%_60.81%_10.09%_5.09%]" data-node-id="2079:178" data-name="Vector">
          <div className="absolute inset-[-1.5px_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector8} />
          </div>
        </div>
        <div className="absolute inset-[89.44%_59.8%_9.62%_38.17%]" data-node-id="2079:179" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector9} />
        </div>
        <div className="absolute inset-[92.72%_90.33%_5.4%_6.62%]" data-node-id="2079:180" data-name="Group">
          <div className="absolute inset-[-6.25%_-8.33%]">
            <img alt="" className="block max-w-none size-full" src={imgGroup6} />
          </div>
        </div>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[93.08%_67.94%_5.28%_14.25%] leading-[normal] text-[12px] text-white" data-node-id="2079:183">
          00:48 / 02:18
        </p>
        <p className="[word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal inset-[93.08%_5.09%_5.28%_75.06%] leading-[normal] text-[12px] text-right text-white" data-node-id="2079:184">
          清晰度 · 自动
        </p>
      </div>
    </div>
  );
}
