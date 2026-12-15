{
 const spark='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/></svg>';
 const perks=[
  '<b>Engaging discussions</b> <span>and idea-sharing with like-minded folks.</span>',
  '<span>A relaxed atmosphere where</span> <b>creativity knows NO boundaries.</b>',
  '<span>Plenty of</span> <b>laughter and inspiration.</b>',
  '<b>No judgement,</b> <span>just good vibes!</span>'
 ];
 document.getElementById('perks').innerHTML=perks.map(p=>`<li>${spark}<div>${p}</div></li>`).join('');

 // the guest comments shown as screenshots on the live page, word for word
 const quotes=[
  ['Phyllis Pieri','That was so much fun! Thanks for the opportunity to have the fun of the naked truth!','Facebook',1],
  ['Lucie Rosa-Stagi','Thank you Forbes for your valuable time and wisdom.','Zoom chat',1],
  ['Mary Travers-Bober','It was so fun!! As is every mastermind just naked!! Lol','Facebook',1],
  ['Louistas Nyuyse','This was hilarious 😆 thanks 😊','Facebook',0],
  ['Nika Redding','Beautiful session','Zoom chat',0],
  ['Lauri Hebert','Thank you Forbes!!!','Zoom chat',0],
  ['Daniella Reena Platt','So fun!','Facebook',0],
  ['Maranan Soriente G-Lyn','Love this 💙💯','Facebook',0],
  ['Angelica Benavides','It was fun!','Facebook',0],
  ['Lynn Chittick','Too great','Facebook',0],
  ['Gilda Ramirez','Thanks Forbes','Zoom chat',0]
 ];
 const cols=['#ff2fa8','#9d4bff','#4f7dff','#e0732a','#1fa67a'];
 const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 document.getElementById('wall').innerHTML=quotes.map(([n,t,src,big],i)=>{
  const ini=n.split(' ').map(w=>w[0]).slice(0,2).join('');
  return `<figure class="q${big?' big':''}"><p>${esc(t)}</p><footer><i style="--c:${cols[i%cols.length]}">${esc(ini)}</i>${esc(n)}<em>${src}</em></footer></figure>`;
 }).join('');

 document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();location.href='https://levelupwithforbes.com/nakedmastermind'});
}