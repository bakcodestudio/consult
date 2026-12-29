// 상담 페이지에 "영상 제작" 부분을 더한다. 앱에서 보내는 본문은 그대로 두고 화면에 그리기 직전에 끼워 넣음.
// 영상을 바꾸거나 더하려면 WORKS 만 고치면 됨 (h: 가로 영상, v: 세로 영상)
(function(){
  var NAME = '영상 제작';
  var WORKS = [
    { h: 'film/lexus-h', v: 'film/lexus-v', title: '자동차 광고 영상', desc: '새벽 숲에서 노을까지, 40초 광고. 가로와 세로 두 가지로 제작했습니다.' }
  ];
  var KINDS = [
    ['광고 영상', '상품과 매장의 분위기를 살린 짧은 광고'],
    ['회사 홍보 영상', '우리 회사 이야기를 담은 브랜드 영상'],
    ['릴스 · 쇼츠 영상', '휴대폰 화면에 꽉 차는 세로 영상']
  ];
  var css = '<style>'
    + '#film{background:#0c0e13;color:#fff}#film h2 em{color:#62d0ea;background:none}#film .fl{color:#aab0bd;font-size:17px;margin:16px auto 0;max-width:600px}'
    + '.fv{position:relative;margin:0 auto;border-radius:24px;overflow:hidden;background:#000;aspect-ratio:16/9;box-shadow:0 50px 90px -40px rgba(98,208,234,.35)}'
    + '.fv video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;background:#000}.fv.on video{object-fit:contain}'
    + '.fp{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;cursor:pointer;font:inherit;color:#fff;background:linear-gradient(transparent 45%,rgba(0,0,0,.6));display:grid;place-items:center}.fv.on .fp{display:none}'
    + '.fp i{width:86px;height:86px;border-radius:50%;background:rgba(255,255,255,.94);display:grid;place-items:center;transition:transform .25s}.fp:hover i{transform:scale(1.07)}.fp:focus-visible{outline:3px solid #62d0ea;outline-offset:-6px}'
    + '.fp i:after{content:"";margin-left:7px;border-style:solid;border-width:15px 0 15px 25px;border-color:transparent transparent transparent #0c0e13}'
    + '.fp span{position:absolute;left:0;right:0;bottom:22px;font-weight:800;font-size:15.5px}'
    + '.fc{text-align:center;margin:22px 0 0}.fc b{display:block;font-size:19px;letter-spacing:-.02em}.fc span{color:#aab0bd;font-size:15px}.fv+.fc+.fv{margin-top:48px}'
    + '.fk{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:44px 0 0}.fk div{border:1px solid rgba(255,255,255,.13);background:rgba(255,255,255,.05);border-radius:18px;padding:22px}.fk b{display:block;font-size:17.5px;margin-bottom:4px}.fk span{color:#aab0bd;font-size:14.5px}'
    + '.fb{text-align:center;margin-top:36px}.fb p{margin:14px 0 0;color:#8b92a1;font-size:13px}'
    + '@media (max-width:860px){.fv{aspect-ratio:9/16;max-width:330px}.fk{grid-template-columns:1fr;gap:10px;margin-top:32px}.fk div{padding:17px 19px}#film .fl{font-size:15.5px}.fb .bp{width:100%}}'
    + '</style>';
  function section(){
    return '<section class="sec" id="film"><div class="in"><div class="sec-h"><span class="eb">FILM</span><h2>' + NAME + '도 <em>박코드</em>에서</h2><p class="fl">기획부터 음악, 내레이션, 자막까지 한 번에 완성합니다. 촬영 없이 AI로 제작해 드려요.</p></div>'
      + WORKS.map(function(w, i){ return '<div class="fv" data-film="' + i + '"><video playsinline preload="none"></video><button type="button" class="fp" aria-label="' + w.title + ' 재생"><i></i><span>영상 보기 · 소리가 나와요</span></button></div><div class="fc"><b>' + w.title + '</b><span>' + w.desc + '</span></div>'; }).join('')
      + '<div class="fk">' + KINDS.map(function(k){ return '<div><b>' + k[0] + '</b><span>' + k[1] + '</span></div>'; }).join('') + '</div>'
      + '<div class="fb"><a class="bp" href="#apply" data-pick="' + NAME + '">영상 제작 상담 신청하기 →</a><p>영상 길이와 내용에 따라 상담 후 안내드립니다.</p></div></div></section>';
  }
  // 본문의 한글은 &#숫자; 로 와서 같은 모양으로 바꿔 비교
  function ent(t){ return t.replace(/[^\x00-\x7f]/g, function(c){ return '&#' + c.charCodeAt(0) + ';'; }); }
  window.bakFilm = function(html){
    if (html.indexOf('id="film"') >= 0 || html.indexOf('id="apply"') < 0 || html.indexOf('id="interest"') < 0) return html; // 견적서·후기 등 다른 화면은 그대로
    var had = html.indexOf('data-pick="' + ent(NAME) + '"') >= 0 || html.indexOf('data-pick="' + NAME + '"') >= 0;
    var at = html.search(/<section class="sec[^>]*id="(pain|for|why|process|price)"/);
    if (at < 0) return html;
    html = html.slice(0, at) + section() + html.slice(at);
    html = html.replace('</head>', function(){ return css + '</head>'; });
    html = html.replace(/(<nav class="lk">)/, function(m){ return m + '<a href="#film">' + NAME + '</a>'; });
    if (!had) { // 앱 상품표에 아직 없을 때만 상품 카드와 선택지를 더함
      html = html.replace(/(<div class="plans[^>]*>)/, function(m){ return m + '<div class="plan best"><span class="bdg">NEW</span><h3>' + NAME + '</h3> <div class="pr"><b class="ask">상담 후 안내</b></div>  <a class="pbtn" href="#apply" data-pick="' + NAME + '">이 상품으로 상담받기</a></div>'; });
      html = html.replace(/(<select name="interest"[^>]*><option value="">[^<]*<\/option>)/, function(m){ return m + '<option>' + NAME + '</option>'; });
    }
    return html;
  };
  window.bakFilmStart = function(){
    var mq = window.matchMedia('(max-width:860px)');
    Array.prototype.forEach.call(document.querySelectorAll('[data-film]'), function(box){
      var w = WORKS[box.getAttribute('data-film')], v = box.querySelector('video'), b = box.querySelector('button');
      function pick(){ if (!box.classList.contains('on')) v.poster = (mq.matches ? w.v : w.h) + '.jpg'; }
      pick(); if (mq.addEventListener) mq.addEventListener('change', pick);
      b.addEventListener('click', function(){ v.src = (mq.matches ? w.v : w.h) + '.mp4'; v.controls = true; box.classList.add('on'); var p = v.play(); if (p && p.catch) p.catch(function(){}); });
    });
  };
})();
