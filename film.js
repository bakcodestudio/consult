// 상담 페이지에 첫 화면 영상(CINE)과 포트폴리오(WORKS, SITES)를 더한다.
// 앱에서 보내는 본문은 그대로 두고 화면에 그리기 직전에 끼워 넣음. 작업을 더하려면 아래 목록만 고치면 됨.
(function(){
  var NAME = '영상 제작';
  var CINE = { loop: 'film/dad-loop.mp4', poster: 'film/dad.jpg', full: 'film/dad.mp4' };
  var WORKS = [
    { h: 'film/lexus-h', v: 'film/lexus-v', tag: '의뢰 작업', kind: '광고 영상', title: 'All-New ES 광고 영상', desc: '렉서스 전시장의 의뢰로 만든 40초 광고입니다. 새벽 숲에서 노을까지, 인스타그램용 세로와 블로그용 가로를 함께 제작했습니다.', meta: ['기획 · 콘티', '영상', '음악 · 내레이션', '가로 · 세로'] }
  ];
  var SITES = [
    { img: 'film/web-jplanner', url: 'https://jplanner.co.kr', kind: '랜딩페이지', title: '제이플래너', desc: '보험설계사용 보장분석 프로그램을 소개하고 바로 받을 수 있게 만든 페이지', bg: 'linear-gradient(150deg,#26376f,#101a3d)' },
    { img: 'film/web-juslife', url: 'https://juslife.co.kr', kind: '랜딩페이지', title: '제이어스라이프 광주지사', desc: '고객 상담 신청과 설계사 지원을 한곳에서 받는 지사 소개 페이지', bg: 'linear-gradient(150deg,#2f63bd,#16346f)' }
  ];
  // 프로그램 개발: 맨 앞이 넓게 나온다. url 이 없으면 상담 신청으로 간다
  var APPS = [
    { img: 'film/app-jplanner', url: 'https://jplanner.co.kr', title: '제이플래너', sub: '보험설계사용 보장분석 프로그램', desc: '증권 정리부터 보장분석표, 고지 확인, 설계 요청까지 상담 준비를 한 프로그램에서 끝냅니다.', meta: ['보장분석표', '기존 보험 정리', '신규 제안 비교', 'PDF 리포트'], bg: 'linear-gradient(120deg,#141f47,#2d4391 75%,#4d67c4)' },
    { img: 'film/app-blog', title: '블로그 자동화 마스터', sub: '블로그 원고 작성 · 발행 프로그램', desc: '글감과 키워드를 찾고, 근거를 확인한 원고를 써서 예약 발행까지 이어 줍니다.', meta: ['키워드 분석', '발행 전 검수', '예약 발행'], bg: 'linear-gradient(150deg,#1f7a57,#0d3427)' },
    { img: 'film/app-auto', title: '오토마케터 AI', sub: 'SNS 콘텐츠 제작 · 운영 프로그램', desc: '카드뉴스와 릴스를 만들고 여러 채널에 예약하고, 상담 고객까지 한곳에서 관리합니다.', meta: ['카드뉴스 · 릴스', '여러 채널 예약', '고객 관리'], bg: 'linear-gradient(150deg,#3b6df0,#5b2fb0)' }
  ];
  // 블로그 대행: 맨 앞이 크게 나온다. n = film/blog{번호}-1.jpg … 에서 쓰는 그림 수
  var BLOG_TALK = 3; // 상담 중인 분
  var BLOGS = [
    { id: 1, n: 4, who: '김진희', role: '영업이사', org: '제이어스라이프 광주지사', url: 'https://m.blog.naver.com/wjinijjangw', desc: '얼굴과 이름이 먼저 기억되도록 대표 이미지를 하나의 연재물처럼 맞췄습니다. 보험 용어도 고객의 말로 쉽게 풀어 씁니다.' },
    { id: 2, n: 2, who: '최서영', role: '영업이사', org: '페이스본부', url: 'https://blog.naver.com/cccc4086' },
    { id: 3, n: 2, who: '박상진', role: '지점장', org: '광주지사', url: 'https://blog.naver.com/sangjin1129' },
    { id: 4, n: 2, who: '김대현', role: '본부장', org: '송파본부', url: 'https://blog.naver.com/kanehiro78' },
    { id: 5, n: 2, who: '문선혜', role: '지점장', org: '인천드림센터', url: 'https://blog.naver.com/reomam' },
    { id: 6, n: 1, who: '장지희', role: '대표', org: '엘뤼프 미라클웨이 엘스타', url: 'https://blog.naver.com/tpen' },
    { id: 7, n: 2, who: '이조화', role: '지점장', org: '삼성화재금융서비스', url: 'https://blog.naver.com/tfirst26' },
    { id: 8, n: 2, who: '허요한', role: '지점장', org: '인카금융서비스', url: 'https://blog.naver.com/heoyo1' }
  ];
  var A = '#62d0ea';
  var css = '<style>'
    // 첫 화면 영상
    + '#cine{position:relative;background:#07080b;color:#fff;height:calc(100vh - 62px);height:calc(100svh - 62px);min-height:540px;max-height:940px;overflow:hidden}'
    + '#cine .bk-cv{position:absolute;inset:0}#cine video{width:100%;height:100%;object-fit:cover;display:block}'
    + '#cine .bk-cs{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,6,9,.78),rgba(5,6,9,.28) 52%,rgba(5,6,9,0) 78%),linear-gradient(transparent 55%,rgba(5,6,9,.72))}'
    + '#cine .in{position:relative;height:100%;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:66px}'
    + '#cine .bk-ck1{font-size:13px;font-weight:800;letter-spacing:.2em;color:' + A + ';margin:0 0 18px}'
    + '#cine h2{font-size:clamp(38px,5.6vw,70px);line-height:1.16;letter-spacing:-.045em;font-weight:900;margin:0 0 18px}#cine .bk-cd{font-size:18.5px;line-height:1.65;color:rgba(255,255,255,.82);margin:0 0 32px;max-width:470px}'
    + '.bk-cb{display:flex;gap:12px;flex-wrap:wrap}.bk-cb .bk-pl{display:inline-flex;align-items:center;gap:13px;border:0;cursor:pointer;font:inherit;font-weight:800;font-size:16.5px;color:#0b0d12;background:#fff;border-radius:999px;padding:9px 26px 9px 9px;transition:transform .2s}.bk-cb .bk-pl:hover{transform:translateY(-2px)}'
    + '.bk-pl i{width:44px;height:44px;border-radius:50%;background:#0b0d12;display:grid;place-items:center}.bk-pl i:after{content:"";margin-left:3px;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent #fff}.bk-pl small{font-weight:600;color:#6b7280;font-size:14px}'
    + '.bk-cb .bk-gh{display:inline-flex;align-items:center;font-weight:800;font-size:16.5px;color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.42);border-radius:999px;padding:0 28px;min-height:62px;transition:background .2s}.bk-cb .bk-gh:hover{background:rgba(255,255,255,.12)}'
    + '#cine .bk-ct{position:absolute;right:20px;bottom:74px;text-align:right;font-size:14px;color:rgba(255,255,255,.72);line-height:1.6}#cine .bk-ct b{display:block;color:#fff;font-size:17px}'
    // 크게 보기
    + '#fbox{position:fixed;inset:0;z-index:99;background:rgba(4,5,8,.95);display:none;align-items:center;justify-content:center;padding:64px 20px 30px}#fbox.on{display:flex}#fbox video{width:min(1280px,100%);max-height:100%;aspect-ratio:16/9;background:#000;border-radius:14px}'
    + '#fbox button{position:absolute;top:14px;right:18px;border:0;background:rgba(255,255,255,.14);color:#fff;font:inherit;font-weight:700;border-radius:999px;padding:9px 18px;cursor:pointer}'
    // 포트폴리오
    + '#work{background:#0b0d12;color:#fff}#work .in{max-width:1160px}#work .bk-wh{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;margin-bottom:44px}#work .bk-wh .eb{color:' + A + '}#work h2{font-size:clamp(30px,4.2vw,50px);line-height:1.2;letter-spacing:-.045em}#work h2 em{color:' + A + ';background:none}#work .bk-wh p{margin:0 0 6px;color:#a3aab8;font-size:16.5px;max-width:330px}'
    + '.bk-wk{border-radius:28px;overflow:hidden;background:#141720;border:1px solid rgba(255,255,255,.08)}'
    + '.fv{position:relative;overflow:hidden;background:#000;aspect-ratio:16/9}.fv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.fv.on video{object-fit:contain}'
    + '.fp{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;cursor:pointer;background:linear-gradient(transparent 60%,rgba(0,0,0,.35));display:grid;place-items:center}.fv.on .fp{display:none}.fp:focus-visible{outline:3px solid ' + A + ';outline-offset:-6px}'
    + '.fp i{width:92px;height:92px;border-radius:50%;background:rgba(255,255,255,.95);display:grid;place-items:center;transition:transform .25s;box-shadow:0 18px 50px rgba(0,0,0,.35)}.fp:hover i{transform:scale(1.08)}.fp i:after{content:"";margin-left:7px;border-style:solid;border-width:15px 0 15px 26px;border-color:transparent transparent transparent #0b0d12}'
    + '.bk-wi{padding:30px 34px 34px;display:grid;grid-template-columns:1fr auto;gap:10px 40px;align-items:end}.bk-wt{display:flex;gap:8px;margin-bottom:12px}.bk-wt span{font-size:13px;font-weight:800;border-radius:999px;padding:5px 13px;background:rgba(255,255,255,.1);color:#dfe4ec}.bk-wt .cl{background:' + A + ';color:#08222a}'
    + '.bk-wi h3{margin:0 0 8px;font-size:27px;letter-spacing:-.035em;line-height:1.3}.bk-wi p{margin:0;color:#a3aab8;font-size:15.5px;max-width:560px}.bk-wm{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:auto auto;gap:7px 22px;font-size:14px;color:#c6ccd8;font-weight:600}'
    + '.bk-wg{display:grid;grid-template-columns:1fr 1fr;gap:24px}.bk-wg .bk-wk{display:flex;flex-direction:column;text-decoration:none;color:#fff;transition:transform .3s,border-color .3s}.bk-wg .bk-wk:hover{transform:translateY(-6px);border-color:rgba(98,208,234,.55)}'
    + '.bk-mk{position:relative;padding:44px 40px 0;height:350px;overflow:hidden}.bk-lap{position:relative;width:88%;border-radius:12px 12px 0 0;background:#0a0c10;padding:9px 9px 0;box-shadow:0 34px 60px -18px rgba(0,0,0,.6)}.bk-lap div{overflow:hidden;border-radius:5px 5px 0 0;height:320px;background:#fff}.bk-lap img{width:100%;height:auto;display:block;transition:transform 5.5s cubic-bezier(.35,0,.3,1)}'
    + '.bk-wk:hover .bk-lap img,.bk-wk:focus-visible .bk-lap img{transform:translateY(calc(-100% + 320px))}'
    + '.bk-pho{position:absolute;right:30px;bottom:-46px;width:27%;border-radius:24px;background:#0a0c10;padding:6px;box-shadow:0 26px 50px -10px rgba(0,0,0,.65)}.bk-pho img{width:100%;height:auto;display:block;border-radius:18px}'
    + '.bk-wg .bk-wi{grid-template-columns:1fr;padding:26px 28px 28px;flex:1;align-content:space-between}.bk-wg .bk-wi h3{font-size:23px}.bk-go2{font-weight:800;font-size:15px;color:' + A + '}'
    + '.bk-wc{margin-top:80px;border-radius:28px;padding:40px 44px;background:linear-gradient(110deg,#62d0ea,#8fe3f5);color:#08222a;display:flex;align-items:center;justify-content:space-between;gap:30px}.bk-wc h3{margin:0 0 6px;font-size:27px;letter-spacing:-.035em;line-height:1.35}.bk-wc p{margin:0;font-size:15.5px;opacity:.82}'
    + '.bk-wc div:last-child{display:flex;gap:10px;flex:none}.bk-wc a{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;font-weight:800;font-size:16px;border-radius:999px;padding:16px 26px;background:#08222a;color:#fff}.bk-wc a+a{background:rgba(255,255,255,.55);color:#08222a}'
    // 프로그램 개발
    + '.bk-ap{display:grid;grid-template-columns:1fr 1fr;gap:24px}.bk-ap a{display:flex;flex-direction:column;text-decoration:none;color:#fff;border-radius:28px;overflow:hidden;position:relative;transition:transform .3s}.bk-ap a:hover{transform:translateY(-6px)}'
    + '.bk-at{padding:36px 36px 0}.bk-at em{font-style:normal;display:block;font-size:14.5px;font-weight:700;color:rgba(255,255,255,.78);margin-bottom:6px}.bk-at h3{margin:0 0 12px;font-size:29px;letter-spacing:-.04em;line-height:1.25}.bk-at p{margin:0;font-size:15.5px;line-height:1.65;color:rgba(255,255,255,.88);max-width:440px}'
    + '.bk-tg{display:flex;flex-wrap:wrap;gap:7px;margin:18px 0 0;padding:0;list-style:none}.bk-tg li{font-size:13px;font-weight:700;border-radius:999px;padding:6px 13px;background:rgba(255,255,255,.16)}.bk-at .bk-go2{display:inline-block;margin-top:22px;color:#fff}'
    + '.bk-wn{position:relative;height:330px;margin-top:34px;overflow:hidden}.bk-wn div{position:absolute;border-radius:12px;overflow:hidden;background:#20242f;box-shadow:0 28px 60px -16px rgba(0,0,0,.6);transition:transform .7s cubic-bezier(.2,.7,.2,1)}.bk-wn div:before{content:"";display:block;height:24px;background:radial-gradient(circle at 15px 12px,#ff6159 4px,transparent 4.6px),radial-gradient(circle at 30px 12px,#ffbd2e 4px,transparent 4.6px),radial-gradient(circle at 45px 12px,#28c941 4px,transparent 4.6px),#20242f}.bk-wn img{display:block;width:100%;height:auto}'
    + '.bk-wn div:nth-child(1){left:36px;top:34px;width:88%;z-index:2}.bk-wn div:nth-child(2){left:26%;top:0;width:88%;opacity:.55}.bk-ap a:hover .bk-wn div:nth-child(1){transform:translateY(-8px)}'
    + '.bk-ap a:first-child{grid-column:1/-1;display:grid;grid-template-columns:.78fr 1.22fr;align-items:center}.bk-ap a:first-child .bk-at{padding:46px 0 46px 46px}.bk-ap a:first-child .bk-at h3{font-size:36px}.bk-ap a:first-child .bk-wn{height:440px;margin:0}.bk-ap a:first-child .bk-wn div:nth-child(1){left:60px;top:84px;width:92%}.bk-ap a:first-child .bk-wn div:nth-child(2){left:24%;top:40px;width:92%}'
    // 블로그 대행
    + '.bk-gt{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin:76px 0 24px}.bk-gt.f{margin-top:0}.bk-gt h3{margin:0;font-size:26px;letter-spacing:-.035em;line-height:1.3}.bk-gt h3 small{display:block;font-size:15px;font-weight:500;color:#a3aab8;letter-spacing:-.01em;margin-top:5px}'
    + '.bk-st{display:flex;gap:10px;flex:none}.bk-st span{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;border-radius:999px;padding:10px 18px;background:rgba(255,255,255,.08);color:#dfe4ec}.bk-st b{color:#fff;font-size:17px}.bk-st i{width:8px;height:8px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 4px rgba(61,220,132,.2)}.bk-st .t i{background:#ffc24b;box-shadow:0 0 0 4px rgba(255,194,75,.2)}'
    + '.bk-b1{display:grid;grid-template-columns:.8fr 1.2fr;align-items:center;text-decoration:none;color:#fff;background:linear-gradient(120deg,#5e3658,#a06a98 70%,#c79bc0);transition:border-color .3s}.bk-b1 .bk-bt{padding:48px 10px 48px 46px}.bk-b1 .bk-wt span{background:rgba(255,255,255,.18);color:#fff}.bk-b1 h3{margin:0 0 4px;font-size:36px;letter-spacing:-.04em;line-height:1.25}.bk-b1 h3 small{font-size:20px;font-weight:700;opacity:.85;margin-left:6px}.bk-b1 .bk-og{margin:0 0 18px;font-size:15.5px;font-weight:600;color:rgba(255,255,255,.8)}.bk-b1 p{margin:0 0 26px;font-size:16px;line-height:1.7;color:rgba(255,255,255,.9)}.bk-b1 .bk-go2{display:inline-block;background:#fff;color:#4b2946;border-radius:999px;padding:12px 22px}'
    + '.bk-fan{position:relative;height:440px;overflow:hidden}.bk-fan img{position:absolute;width:252px;height:252px;border-radius:16px;box-shadow:0 26px 50px -14px rgba(40,10,38,.6);transition:transform .7s cubic-bezier(.2,.7,.2,1)}.bk-fan img:nth-child(1){left:7%;top:94px;z-index:4;width:270px;height:270px}.bk-fan img:nth-child(2){left:39%;top:36px;z-index:3;transform:rotate(5deg)}.bk-fan img:nth-child(3){left:51%;top:196px;z-index:2;transform:rotate(-4deg)}.bk-fan img:nth-child(4){left:79%;top:92px;z-index:1;transform:rotate(7deg)}.bk-b1:hover .bk-fan img:nth-child(1){transform:translateY(-10px)}.bk-b1:hover .bk-fan img:nth-child(2){transform:translate(12px,-10px) rotate(7deg)}.bk-b1:hover .bk-fan img:nth-child(3){transform:translate(12px,8px) rotate(-6deg)}'
    + '.bk-b4{display:flex;flex-wrap:wrap;justify-content:center;gap:28px 18px;margin-top:20px}.bk-b4 a{width:calc((100% - 54px)/4)}.bk-b4 a{text-decoration:none;color:#fff;display:block}.bk-b4 .bk-ph{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:1;background:#1b1f2a}.bk-b4 .bk-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .5s}.bk-b4 .bk-ph img+img{opacity:0}.bk-b4 a:hover .bk-ph img+img{opacity:1}.bk-b4 .bk-nm{display:flex;justify-content:space-between;align-items:center;padding:15px 4px 0;font-size:18px;font-weight:800;letter-spacing:-.03em}.bk-b4 .bk-nm small{font-size:14.5px;font-weight:600;color:#c6ccd8;margin-left:5px}.bk-b4 .bk-nm i{font-style:normal;color:'+A+'}.bk-b4 .bk-og{padding:2px 4px 0;font-size:14px;color:#8d95a5}'
    + '.bk-ri{opacity:0;transform:translateY(46px)}.bk-ri.on{opacity:1;transform:none;transition:opacity .8s,transform .9s cubic-bezier(.2,.7,.2,1)}'
    + '@media (max-width:860px){#cine{height:auto;min-height:0;max-height:none}#cine .bk-cv{position:relative;aspect-ratio:16/9}#cine .bk-cs{background:linear-gradient(transparent 70%,#07080b);aspect-ratio:16/9;bottom:auto}#cine .in{height:auto;padding:22px 20px 46px}#cine .bk-ck1{font-size:11.5px;margin-bottom:12px}#cine .bk-cd{font-size:16px;margin-bottom:24px}#cine .bk-ct{display:none}.bk-cb{flex-direction:column}.bk-cb .bk-pl,.bk-cb .bk-gh{justify-content:center;min-height:58px}.bk-cb .bk-pl{padding:7px 22px 7px 7px}'
    + '#work .bk-wh{display:block;margin-bottom:28px}#work .bk-wh p{margin-top:12px;max-width:none;font-size:15.5px}.bk-wk{border-radius:22px}.fv{aspect-ratio:9/16}.fp i{width:76px;height:76px}.bk-wi,.bk-wg .bk-wi{grid-template-columns:1fr;padding:22px 22px 26px;gap:18px}.bk-wi h3,.bk-wg .bk-wi h3{font-size:21px}.bk-wi p{font-size:15px}.bk-wg{grid-template-columns:1fr;gap:18px}.bk-mk{height:250px;padding:28px 22px 0}.bk-lap div{height:230px}.bk-wk:hover .bk-lap img{transform:none}.bk-pho{right:18px}'
    + '.bk-ap,.bk-ap a:first-child{grid-template-columns:1fr;gap:18px}.bk-ap a{border-radius:22px}.bk-at,.bk-ap a:first-child .bk-at{padding:28px 24px 0}.bk-at h3,.bk-ap a:first-child .bk-at h3{font-size:25px}.bk-wn,.bk-ap a:first-child .bk-wn{height:240px;margin-top:20px}.bk-wn div:nth-child(1),.bk-ap a:first-child .bk-wn div:nth-child(1){left:24px;top:26px;width:108%}.bk-wn div:nth-child(2),.bk-ap a:first-child .bk-wn div:nth-child(2){left:22%;top:0;width:108%}.bk-gt{display:block;margin:54px 0 18px}.bk-gt h3{font-size:22px}.bk-st{margin-top:16px}.bk-b1{grid-template-columns:1fr}.bk-b1 .bk-bt{padding:30px 24px 8px}.bk-b1 h3{font-size:29px}.bk-fan{height:auto;display:flex;gap:12px;overflow-x:auto;padding:18px 24px 30px;scroll-snap-type:x proximity;scrollbar-width:none}.bk-fan::-webkit-scrollbar{display:none}.bk-fan img,.bk-fan img:nth-child(1){position:static!important;flex:none;width:220px;height:220px;transform:none!important;scroll-snap-align:center}.bk-b4{gap:24px 14px}.bk-b4 a{width:calc((100% - 14px)/2)}.bk-b4 .bk-nm{font-size:16.5px;padding-top:12px}.bk-b4 .bk-nm small{font-size:13px}.bk-b4 .bk-nm i{display:none}.bk-wc{flex-direction:column;align-items:stretch;padding:28px 24px;margin-top:54px}.bk-wc h3{font-size:22px}.bk-wc div:last-child{flex-direction:column}#fbox{padding:0}#fbox video{border-radius:0}}'
    + '@media (prefers-reduced-motion:reduce){.bk-lap img,.bk-wk,.bk-pl{transition:none!important}}'
    + '</style>';
  function cine(){
    return '<section id="cine"><div class="bk-cv"><video id="cvid" muted playsinline loop preload="auto" poster="' + CINE.poster + '" aria-hidden="true" tabindex="-1"></video></div><div class="bk-cs"></div><div class="in">'
      + '<p class="bk-ck1">BAKCODE BRAND FILM</p><h2>그 일,<br>박코드가 하겠습니다</h2><p class="bk-cd">글과 디자인, 영상과 홈페이지까지.<br>사장님은 오늘, 먼저 들어가세요.</p>'
      + '<div class="bk-cb"><button type="button" class="bk-pl" id="cplay"><i></i>영상 보기 <small>1분 25초</small></button><a class="bk-gh" href="#apply">상담 신청하기</a></div>'
      + '<div class="bk-ct"><b>「아빠의 뒷모습」</b>박코드 홍보 영상</div></div></section>'
      + '<div id="fbox" role="dialog" aria-modal="true" aria-label="아빠의 뒷모습 영상"><button type="button">닫기 ✕</button><video controls playsinline preload="none" poster="' + CINE.poster + '"></video></div>';
  }
  function blogs(){
    var img = function(b, k, alt){ return '<img src="film/blog' + b.id + '-' + k + '.jpg" alt="' + alt + '" loading="lazy">'; };
    var pics = function(b){ var o = ''; for (var k = 1; k <= b.n; k++) o += img(b, k, k === 1 ? b.who + ' ' + b.role + ' 블로그 글 대표 이미지' : ''); return o; };
    var b = BLOGS[0];
    return '<div class="bk-gt"><h3>블로그 대행<small>글과 대표 이미지까지 함께 운영하고 있습니다</small></h3><div class="bk-st"><span><i></i>진행 중 <b>' + BLOGS.length + '명</b></span><span class="t"><i></i>상담 중 <b>' + BLOG_TALK + '명</b></span></div></div>'
      + '<a class="bk-wk bk-b1 bk-ri" href="' + b.url + '" target="_blank" rel="noopener"><div class="bk-bt"><div class="bk-wt"><span>블로그 대행</span></div><h3>' + b.who + '<small>' + b.role + '</small></h3><p class="bk-og">' + b.org + '</p><p>' + b.desc + '</p><span class="bk-go2">블로그 보기 ↗</span></div><div class="bk-fan">' + pics(b) + '</div></a>'
      + '<div class="bk-b4">' + BLOGS.slice(1).map(function(b){ return '<a class="bk-ri" href="' + b.url + '" target="_blank" rel="noopener"><div class="bk-ph">' + pics(b) + '</div><div class="bk-nm"><span>' + b.who + '<small>' + b.role + '</small></span><i>↗</i></div><div class="bk-og">' + b.org + '</div></a>'; }).join('') + '</div>';
  }
  function work(){
    return '<section class="sec" id="work"><div class="in"><div class="bk-wh sec-h" style="text-align:left"><div><span class="eb">PORTFOLIO</span><h2>말보다 <em>작업</em>으로<br>보여드립니다</h2></div><p>박코드가 직접 기획하고 만든 영상, 홈페이지, 프로그램, 블로그입니다.</p></div>'
      + '<div class="bk-gt f"><h3>영상 제작</h3></div>'
      + WORKS.map(function(w, i){ return '<article class="bk-wk bk-ri"><div class="fv" data-film="' + i + '"><video playsinline preload="none"></video><button type="button" class="fp" aria-label="' + w.title + ' 재생"><i></i></button></div><div class="bk-wi"><div><div class="bk-wt"><span class="cl">' + w.tag + '</span><span>' + w.kind + '</span></div><h3>' + w.title + '</h3><p>' + w.desc + '</p></div><ul class="bk-wm">' + w.meta.map(function(m){ return '<li>' + m + '</li>'; }).join('') + '</ul></div></article>'; }).join('')
      + '<div class="bk-gt"><h3>랜딩페이지 제작</h3></div><div class="bk-wg">' + SITES.map(function(s){ return '<a class="bk-wk bk-ri" href="' + s.url + '" target="_blank" rel="noopener"><div class="bk-mk" style="background:' + s.bg + '"><div class="bk-lap"><div><img src="' + s.img + '.jpg" alt="' + s.title + ' 홈페이지 화면" loading="lazy"></div></div><div class="bk-pho"><img src="' + s.img + '-m.jpg" alt="" loading="lazy"></div></div><div class="bk-wi"><div><div class="bk-wt"><span>' + s.kind + '</span></div><h3>' + s.title + '</h3><p>' + s.desc + '</p></div><span class="bk-go2">사이트 보기 ↗</span></div></a>'; }).join('') + '</div>'
      + '<div class="bk-gt"><h3>프로그램 개발<small>필요한 업무에 맞춰 직접 설계하고 개발합니다</small></h3></div><div class="bk-ap">' + APPS.map(function(a){ return '<a class="bk-ri" ' + (a.url ? 'href="' + a.url + '" target="_blank" rel="noopener"' : 'href="#apply" data-pick="프로그램 제작"') + ' style="background:' + a.bg + '"><div class="bk-at"><em>' + a.sub + '</em><h3>' + a.title + '</h3><p>' + a.desc + '</p><ul class="bk-tg">' + a.meta.map(function(m){ return '<li>' + m + '</li>'; }).join('') + '</ul><span class="bk-go2">' + (a.url ? '사이트 보기 ↗' : '이런 프로그램 상담하기 →') + '</span></div><div class="bk-wn"><div><img src="' + a.img + '-1.jpg" alt="' + a.title + ' 실행 화면" loading="lazy"></div><div><img src="' + a.img + '-2.jpg" alt="" loading="lazy"></div></div></a>'; }).join('') + '</div>'
      + blogs()
      + '<div class="bk-wc bk-ri"><div><h3>다음 작업은 사장님 차례입니다</h3><p>영상은 촬영 없이 AI로 제작합니다. 길이와 내용에 맞춰 상담 후 안내드려요.</p></div><div><a href="#apply" data-pick="' + NAME + '">영상 제작 상담</a><a href="#apply" data-pick="랜딩페이지 제작">랜딩페이지 상담</a><a href="#apply" data-pick="프로그램 제작">프로그램 상담</a><a href="#apply" data-pick="블로그 운영 대행">블로그 상담</a></div></div></div></section>';
  }
  // 본문의 한글은 &#숫자; 로 와서 같은 모양으로 바꿔 비교
  function ent(t){ return t.replace(/[^\x00-\x7f]/g, function(c){ return '&#' + c.charCodeAt(0) + ';'; }); }
  window.bakFilm = function(html){
    if (html.indexOf('id="work"') >= 0 || html.indexOf('id="apply"') < 0 || html.indexOf('id="interest"') < 0) return html; // 견적서·후기 등 다른 화면은 그대로
    var had = html.indexOf('data-pick="' + ent(NAME) + '"') >= 0 || html.indexOf('data-pick="' + NAME + '"') >= 0;
    var at = html.search(/<section class="sec[^>]*id="(pain|for|why|process|price)"/), hero = html.indexOf('<section class="hero"');
    if (at < 0 || hero < 0) return html;
    html = html.slice(0, hero) + cine() + html.slice(hero, at) + work() + html.slice(at);
    // '이제 박코드에서 한 번에' 목록: 월 구독 문의 바로 앞에 끼움
    html = html.replace(/(<div class="gl">[\s\S]*?)(<span><i>[^<]*<\/i>[^<]*<\/span><\/div>)/, function(m, x, y){ return m.indexOf('AI ') >= 0 ? m : x + '<span><i>✓</i>AI 영상 제작</span>' + y; });
    html = html.replace('</head>', function(){ return css + '</head>'; });
    html = html.replace(/(<nav class="lk">)/, function(m){ return m + '<a href="#work">포트폴리오</a>'; });
    if (!had) { // 앱 상품표에 아직 없을 때만 상품 카드와 선택지를 더함
      html = html.replace(/(<div class="plans[^>]*>)/, function(m){ return m + '<div class="plan best"><span class="bdg">NEW</span><h3>' + NAME + '</h3> <div class="pr"><b class="ask">상담 후 안내</b></div>  <a class="pbtn" href="#apply" data-pick="' + NAME + '">이 상품으로 상담받기</a></div>'; });
      html = html.replace(/(<select name="interest"[^>]*><option value="">[^<]*<\/option>)/, function(m){ return m + '<option>' + NAME + '</option>'; });
    }
    return html;
  };
  window.bakFilmStart = function(){
    var D = document, mq = window.matchMedia('(max-width:860px)'), calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var all = function(q){ return Array.prototype.slice.call(D.querySelectorAll(q)); }, go = function(v){ var p = v.play(); if (p && p.catch) p.catch(function(){}); };
    // 멈춘 영상이 뒤에서 계속 내려받으면 다음 영상이 안 열리므로 끊어 준다
    var drop = function(v){ v.pause(); if (v.getAttribute('src')) { v.removeAttribute('src'); v.load(); } };
    var bg = D.getElementById('cvid'), box = D.getElementById('fbox');
    if (bg) {
      bg.muted = true;
      if (!calm) { bg.src = CINE.loop; go(bg); }
      var fv = box.querySelector('video'), play = D.getElementById('cplay');
      var close = function(){ drop(fv); box.classList.remove('on'); D.documentElement.style.overflow = ''; if (!calm) go(bg); play.focus(); };
      play.addEventListener('click', function(){ all('.fv video').forEach(function(v){ drop(v); v.controls = false; v.parentNode.classList.remove('on'); }); fv.src = CINE.full; box.classList.add('on'); D.documentElement.style.overflow = 'hidden'; bg.pause(); go(fv); box.querySelector('button').focus(); });
      box.querySelector('button').addEventListener('click', close);
      box.addEventListener('click', function(e){ if (e.target === box) close(); });
      D.addEventListener('keydown', function(e){ if (e.key === 'Escape' && box.classList.contains('on')) close(); });
      if (window.IntersectionObserver && !calm) new IntersectionObserver(function(en){ if (box.classList.contains('on')) return; if (en[0].isIntersecting) go(bg); else bg.pause(); }).observe(bg);
    }
    all('[data-film]').forEach(function(b0){
      var w = WORKS[b0.getAttribute('data-film')], v = b0.querySelector('video'), b = b0.querySelector('button');
      function pick(){ if (!b0.classList.contains('on')) v.poster = (mq.matches ? w.v : w.h) + '.jpg'; }
      pick(); if (mq.addEventListener) mq.addEventListener('change', pick);
      b.addEventListener('click', function(){ v.src = (mq.matches ? w.v : w.h) + '.mp4'; v.controls = true; b0.classList.add('on'); go(v); });
    });
    var ri = all('.bk-ri');
    if (!window.IntersectionObserver || calm) ri.forEach(function(e){ e.classList.add('on'); });
    else { var io = new IntersectionObserver(function(en){ en.forEach(function(x){ if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }); }, { threshold: .1 }); ri.forEach(function(e){ io.observe(e); }); }
  };
})();
