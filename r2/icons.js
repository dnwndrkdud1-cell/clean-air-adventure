'use strict';
const Icons=(()=>{
const paths={
  play:'M5 2h4v2h3v2h3v2h3v2h3v4h-3v2h-3v2h-3v2H9v2H5z',
  check:'M2 11h4v3h3v2h1v-3h2v-2h2V9h2V7h2V5h4v5h-2v2h-2v2h-2v2h-2v2h-2v2H8v-2H6v-2H4v-2H2z',
  arrow:'M2 10h3V7h3V4h3V2h2v2h3v3h3v3h3v4h-7v8H9v-8H2z',
  help:'M5 7V4h3V2h9v2h2v2h2v5h-3v2h-3v3h-5v-5h3V9h3V6H9v3H5zM10 18h5v4h-5z',
  volume:'M2 8h5V6h3V4h3V2h2v20h-2v-2h-3v-2H7v-2H2z',
  mute:'M16 8h2v2h2V8h2v3h-2v2h2v3h-2v-2h-2v2h-2v-3h2v-2h-2z',
  waves:'M17 8h2v8h-2zM20 5h2v3h1v8h-1v3h-2z',
  pause:'M5 3h5v18H5zM14 3h5v18h-5z',
  reset:'M2 3h3v3h2V4h3V2h8v2h3v3h2v10h-2v3h-4v2H7v-2H4v-4h4v2h8v-2h3V8h-3V6h-5v2H8v2h4v3H2z',
  leaf:'M20 2h2v10h-2v5h-4v3H8l-4 3-2-2 4-4V9h2V7h4V5h5V3h3z',
  drop:'M10 1h4v4h2v3h2v2h2v3h1v6h-2v2h-3v2H8v-2H5v-2H3v-6h1v-3h2V8h2V5h2z',
  flower:'M8 1h8v2h2v4h4v2h2v6h-2v2h-4v4h-2v2H8v-2H6v-4H2v-2H0V9h2V7h4V3h2z',
  heart:'M2 5h2V3h6v2h4V3h6v2h2v10h-3v2h-3v3h-3v2h-2v-2H8v-3H5v-2H2z',
  shield:'M10 1h4v2h4v2h4v10h-2v3h-3v2h-3v2h-4v-2H7v-2H4v-3H2V5h4V3h4z',
  palm:'M4 13V5h3v6h1V2h3v9h1V1h3v10h1V4h3v10l2-2h2v5h-2v2h-2v2h-3v2H8v-2H6v-2H4v-2H2v-4z',
  cloud:'M2 10h3V6h4V4h7v3h3v3h3v3h2v4h-3v2H4v-2H0v-5h2z',
  talk:'M2 3h20v2h2v12h-2v2H11l-6 4v-4H2v-2H0V5h2z',
  house:'M1 10h3V8h2V6h3V4h2V2h2v2h2v2h3v2h2v2h3v3h-3v9h-6v-7h-4v7H4v-9H1z',
  cross:'M9 1h6v8h8v6h-8v8H9v-8H1V9h8z',
  moon:'M8 1h8v2h-4v3h-2v7h2v3h3v2h5v-2h2v3h-2v2h-3v2H8v-2H5v-3H2V7h3V4h3z',
  person:'M8 1h8v2h2v6h-2v2H8V9H6V3h2zM6 13h12v2h3v7H3v-7h3z',
  book:'M2 2h8v2h4V2h8v18h-8v2h-4v-2H2z'
};
const shape=(name,color='currentColor')=>'<path fill="'+color+'" d="'+paths[name]+'"/>';
const fill=(d,color)=>'<path d="'+d+'" fill="'+color+'"/>';
const icon=(name)=>{
  const navy='#244846', white='#fffbe6',green='#35a869',gold='#ffb03e';
  const person=(x,s)=>'<g transform="translate('+x+' '+(22-22*s)+') scale('+s+')">'+shape('person',navy)+fill('M8 4h8v4h-2v1h-4V8H8z','#ffcd91')+fill('M7 15h10v2h2v3H5v-3h2z',green)+'</g>';
  const special={
    drop:shape('drop',navy)+fill('M11 5h2v3h2v3h2v2h2v5h-2v2H7v-2H5v-5h2v-2h2V8h2z','#48c6ff')+fill('M7 14h3v4H7z',white),
    bloom:shape('flower',navy)+fill('M9 3h6v2h1v4h5v6h-5v4h-1v2H9v-2H8v-4H3V9h5V5h1z','#ff8671')+fill('M9 9h6v6H9z','#ffe05e'),
    leaf:shape('leaf',navy)+fill('M19 5h1v7h-2v4h-3v2H9v-2H8V9h4V7h5V6h2z','#78cd83')+fill('M7 15h3v-2h2v-2h2V9h2v3h-2v2h-2v2h-2v2H7z',navy),
    sound:shape('volume')+shape('waves'),mute:shape('volume')+shape('mute','#ae412f'),
    smoke:shape('cloud','#655879')+fill('M5 12h3V8h6v2h3v2h3v4H5z','#bcc1d9'),
    wait:shape('pause','#735b9b'),stop:shape('palm','#bd6025')+fill('M7 13h10v6H7z','#ffc159'),
    both:shape('shield','#347594')+fill('M11 5h2v8h-2zM11 15h2v2h-2z',white),
    unsure:shape('help','#716692'),
    love:shape('heart','#e85b6d')+fill('M5 6h4v3H5z',white),
    away:'<g transform="rotate(90 12 12)">'+shape('arrow','#197969')+'</g>',
    say:shape('talk','#26789b')+fill('M4 9h3v3H4zM10 9h3v3h-3zM16 9h3v3h-3z',white),
    alone:person(2,.83),adult:person(-2,.96)+person(11,.58),
    sleep:shape('moon',gold),care:shape('cross','#d95265'),home:shape('house','#c25844'),school:shape('book','#3179a2')+fill('M11 6h2v13h-2z',white)
  };
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" shape-rendering="crispEdges">'+(special[name]||shape(name))+'</svg>'
};
return icon;
})();
