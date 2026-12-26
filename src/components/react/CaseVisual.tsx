import * as React from 'react';
import { cn } from '@/lib/utils';

export type CaseTheme = 'museum' | 'finance' | 'education' | 'wallet' | 'agriculture';

export function CaseVisual({
  theme,
  className,
}: {
  theme: CaseTheme;
  className?: string;
}) {
  return (
    <div className={cn('case-visual', `case-visual--${theme}`, className)} aria-hidden="true">
      {theme === 'agriculture' && <AgricultureVisual />}
      {theme === 'museum' && <MuseumVisual />}
      {theme === 'finance' && <FinanceVisual />}
      {theme === 'education' && <EducationVisual />}
      {theme === 'wallet' && <WalletVisual />}
    </div>
  );
}

function AgricultureVisual() {
  return (
    <>
      <div
        className="case-visual__wash"
        style={{ width: '55%', height: '55%', left: '-15%', top: '-10%', background: 'rgba(111,138,124,0.5)' }}
      />
      <div
        className="case-visual__wash"
        style={{ width: '45%', height: '45%', right: '-10%', bottom: '-10%', background: 'rgba(185,58,43,0.22)' }}
      />
      <div className="case-browser">
        <div className="case-browser__bar">
          <i />
          <i />
          <i />
          <em>全国中药材智慧植保综合服务平台</em>
        </div>
        <div className="case-browser__body">
          <div className="case-leaf">
            <span className="scan-corner scan-corner--tl" />
            <span className="scan-corner scan-corner--tr" />
            <span className="scan-corner scan-corner--bl" />
            <span className="scan-corner scan-corner--br" />
            <svg viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M100 18C154 58 181 126 148 186C128 221 88 232 61 211C21 180 28 92 100 18Z"
                fill="rgba(111,138,124,0.18)"
                stroke="#c6a46d"
                strokeOpacity="0.55"
              />
              <path d="M100 28C100 108 100 172 100 218" stroke="#c6a46d" strokeOpacity="0.5" />
              <path d="M100 78C82 78 66 92 57 110" stroke="#c6a46d" strokeOpacity="0.35" />
              <path d="M100 104C82 106 66 120 57 138" stroke="#c6a46d" strokeOpacity="0.3" />
              <path d="M100 132C82 134 68 148 60 164" stroke="#c6a46d" strokeOpacity="0.26" />
              <path d="M100 158C84 160 72 172 66 186" stroke="#c6a46d" strokeOpacity="0.22" />
              <path d="M100 78C118 78 134 92 143 110" stroke="#c6a46d" strokeOpacity="0.35" />
              <path d="M100 104C118 106 134 120 143 138" stroke="#c6a46d" strokeOpacity="0.3" />
              <path d="M100 132C118 134 132 148 140 164" stroke="#c6a46d" strokeOpacity="0.26" />
              <path d="M100 158C116 160 128 172 134 186" stroke="#c6a46d" strokeOpacity="0.22" />
              <circle cx="100" cy="28" r="3" fill="#b93a2b" />
            </svg>
          </div>
          <div className="case-result">
            <span>AI DIAGNOSIS / 识别结果</span>
            <strong>三七黑斑病</strong>
            <p>已匹配防控知识库，建议结合专家复核与田间管理方案。</p>
            <div className="case-chips">
              <i>防控方案</i>
              <i>专家复核</i>
              <i>科学用药</i>
            </div>
          </div>
        </div>
      </div>
      <div className="case-agri-meta">
        <span>
          <b>07</b> 大药材产区
        </span>
        <span>
          <b>AI</b> 智能识别
        </span>
        <span>
          <b>01</b> 站式植保服务
        </span>
      </div>
    </>
  );
}

function MuseumVisual() {
  return (
    <>
      <div
        className="case-visual__wash"
        style={{ width: '50%', height: '50%', right: '-10%', top: '-10%', background: 'rgba(198,164,109,0.28)' }}
      />
      <svg
        viewBox="0 0 420 320"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <g stroke="#c6a46d" strokeOpacity="0.32">
          <path d="M46 320V170c0-46 37-83 83-83s83 37 83 83v150" />
          <path d="M58 320V172c0-39 32-71 71-71s71 32 71 71v148" />
          <path d="M212 320V148c0-57 46-103 103-103s103 46 103 103v172" />
          <path d="M226 320V150c0-49 40-89 89-89s89 40 89 89v170" />
        </g>
        <g stroke="#c6a46d" strokeOpacity="0.16">
          <path d="M0 250h420M0 268h420M0 286h420M0 304h420" />
          <path d="M60 0v320M140 0v320M220 0v320M300 0v320M380 0v320" />
        </g>
        <circle cx="318" cy="112" r="30" fill="#b93a2b" fillOpacity="0.9" />
        <circle cx="318" cy="112" r="43" stroke="#c6a46d" strokeOpacity="0.4" />
        <circle cx="318" cy="112" r="58" stroke="#c6a46d" strokeOpacity="0.2" />
        <g stroke="#f5f0e6" strokeOpacity="0.28">
          <path d="M318 84v56M290 112h56" />
        </g>
        <path d="M60 230h90" stroke="#b93a2b" strokeOpacity="0.55" />
        <path d="M60 242h58" stroke="#c6a46d" strokeOpacity="0.3" />
      </svg>
    </>
  );
}

function FinanceVisual() {
  const gradId = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return (
    <>
      <div
        className="case-visual__wash"
        style={{ width: '55%', height: '55%', right: '-15%', bottom: '-15%', background: 'rgba(48,116,168,0.35)' }}
      />
      <svg
        viewBox="0 0 420 320"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <g stroke="#f5f0e6" strokeOpacity="0.07">
          <path d="M0 60h420M0 120h420M0 180h420M0 240h420M0 300h420" />
          <path d="M40 0v320M110 0v320M180 0v320M250 0v320M320 0v320M390 0v320" />
        </g>
        <path d="M24 250L88 226L152 238L216 186L280 198L344 132L400 108" stroke="#c6a46d" strokeWidth="1.5" />
        <path
          d="M24 250L88 226L152 238L216 186L280 198L344 132L400 108V320H24Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.18"
        />
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#6f9fc4" />
            <stop offset="1" stopColor="#6f9fc4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g fill="#c6a46d">
          <circle cx="88" cy="226" r="3.5" />
          <circle cx="216" cy="186" r="3.5" />
          <circle cx="344" cy="132" r="3.5" />
        </g>
        <circle cx="400" cy="108" r="7" fill="#b93a2b" />
        <circle cx="400" cy="108" r="16" stroke="#b93a2b" strokeOpacity="0.35" />
        <g stroke="#f5f0e6" strokeOpacity="0.18">
          <path d="M52 92h64M52 108h44" />
        </g>
      </svg>
      <div className="absolute left-6 top-6">
        <p className="font-mono text-[9px] tracking-[0.2em] text-paper/40">REAL-TIME RISK</p>
        <p className="mt-2 font-display text-4xl text-paper">99.2<span className="text-lg text-gold-2">%</span></p>
        <p className="mt-1 text-[10px] tracking-[0.12em] text-paper/45">欺诈识别准确率</p>
      </div>
    </>
  );
}

function EducationVisual() {
  return (
    <>
      <div
        className="case-visual__wash"
        style={{ width: '55%', height: '55%', left: '-15%', top: '-10%', background: 'rgba(111,138,124,0.3)' }}
      />
      <div className="absolute inset-0 grid grid-cols-2 gap-3 p-7">
        {[
          { title: '中国建筑史', meta: '直播中', live: true },
          { title: '数字人文导论', meta: '128 人在学' },
          { title: '艺术与算法', meta: '本周更新' },
          { title: '文化遗产保护', meta: '4.9 分' },
        ].map((item, i) => (
          <div
            key={item.title}
            className="relative flex flex-col justify-end border border-paper/10 bg-paper/[0.035] p-3"
            style={{ transform: `translateY(${i % 2 === 0 ? 0 : 14}px)` }}
          >
            <div className="mb-auto flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-[0.16em] text-paper/35">0{i + 1}</span>
              {item.live && (
                <span className="flex items-center gap-1 font-mono text-[8px] tracking-[0.14em] text-vermilion-2">
                  <span className="size-1.5 animate-pulse rounded-full bg-vermilion-2" />
                  LIVE
                </span>
              )}
            </div>
            <p className="mt-8 font-display text-sm leading-snug text-paper">{item.title}</p>
            <p className="mt-1 text-[9px] tracking-[0.1em] text-paper/40">{item.meta}</p>
            {i === 0 && (
              <div className="absolute right-3 top-3 flex size-7 items-center justify-center rounded-full border border-paper/20">
                <svg viewBox="0 0 24 24" className="size-3 fill-paper/70">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

function WalletVisual() {
  return (
    <>
      <div
        className="case-visual__wash"
        style={{ width: '50%', height: '50%', right: '-5%', top: '-5%', background: 'rgba(198,164,109,0.3)' }}
      />
      <svg viewBox="0 0 420 320" className="absolute inset-0 h-full w-full" fill="none">
        <g stroke="#c6a46d" strokeOpacity="0.28">
          <circle cx="310" cy="150" r="46" />
          <circle cx="310" cy="150" r="70" />
          <circle cx="310" cy="150" r="96" strokeDasharray="2 6" />
          <circle cx="310" cy="150" r="124" strokeOpacity="0.12" />
        </g>
        <circle cx="310" cy="150" r="34" fill="#b93a2b" fillOpacity="0.9" />
        <path d="M310 134v32M299 145h22M299 157h22" stroke="#f5f0e6" strokeOpacity="0.75" strokeWidth="1.2" />
        <g stroke="#f5f0e6" strokeOpacity="0.08">
          <path d="M0 80h420M0 160h420M0 240h420" />
          <path d="M80 0v320M170 0v320M260 0v320M350 0v320" />
        </g>
        <path d="M64 232h96M64 250h64" stroke="#c6a46d" strokeOpacity="0.25" />
      </svg>
      <div className="absolute left-6 top-6">
        <p className="font-mono text-[9px] tracking-[0.2em] text-paper/40">DIGITAL ASSET</p>
        <p className="mt-2 font-display text-4xl text-paper">10,000<span className="text-lg text-gold-2">+</span></p>
        <p className="mt-1 text-[10px] tracking-[0.12em] text-paper/45">每秒交易处理能力</p>
      </div>
    </>
  );
}
