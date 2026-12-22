const cards = [
["Documentary","ภาพยนตร์สารคดี","Film vocabulary"],["Science fiction","นิยาย/ภาพยนตร์วิทยาศาสตร์","Film vocabulary"],["Romantic comedy","ภาพยนตร์รักโรแมนติกคอมเมดี้","Film vocabulary"],["Horror","ภาพยนตร์สยองขวัญ","Film vocabulary"],["Psychological thriller","ภาพยนตร์ระทึกขวัญเชิงจิตวิทยา","Film vocabulary"],["Animation","ภาพยนตร์แอนิเมชัน","Film vocabulary"],["Historical drama","ภาพยนตร์ดราม่าอิงประวัติศาสตร์","Film vocabulary"],["Action","ภาพยนตร์แอ็กชัน","Film vocabulary"],["Fantasy","ภาพยนตร์แฟนตาซี","Film vocabulary"],["Mystery","เรื่องลึกลับ","Film vocabulary"],["Soundtrack","เพลงประกอบ","Film vocabulary"],["Cinematography","ศิลปะการถ่ายภาพยนตร์","Film vocabulary"],["Screenplay","บทภาพยนตร์","Film vocabulary"],["Special effects","เทคนิคพิเศษ","Film vocabulary"],["Protagonist","ตัวเอก","Film vocabulary"],["Antagonist","ตัวร้าย / ฝ่ายตรงข้าม","Film vocabulary"],["Plot","โครงเรื่อง","Film vocabulary"],["Setting","ฉาก / สถานที่และเวลา","Film vocabulary"],["Costume design","การออกแบบเครื่องแต่งกาย","Film vocabulary"],["Supporting character","ตัวละครสมทบ","Film vocabulary"],["Blockbuster","ภาพยนตร์ที่ประสบความสำเร็จอย่างสูง","Film vocabulary"],["Box office hit","ภาพยนตร์ที่ทำรายได้สูง","Film vocabulary"],["Cast","นักแสดง","Film vocabulary"],["Gripping","น่าติดตาม","Film vocabulary"],["Dull","น่าเบื่อ","Film vocabulary"],["Play","ละครเวที","Film vocabulary"],["Trilogy","ไตรภาค","Film vocabulary"],
["Freedom","อิสรภาพ","Freedom & conflict"],["Autonomy","อิสรภาพในการปกครองตนเอง","Freedom & conflict"],["Emancipation","การปลดปล่อย","Freedom & conflict"],["Liberation","การปลดปล่อย","Freedom & conflict"],["Supervisor","ผู้ควบคุมดูแล","Freedom & conflict"],["Supervise","ควบคุมดูแล","Freedom & conflict"],["Invasion","การรุกราน","Freedom & conflict"],["Intrusion","การบุกรุก","Freedom & conflict"],["Incursion","การบุกรุก","Freedom & conflict"],["Entrenchment","การตั้งมั่น","Freedom & conflict"],["Transgression","การละเมิด","Freedom & conflict"],["Invading","กำลังรุกราน","Freedom & conflict"],["Wipe out","ทำลายล้าง","Freedom & conflict"],
["Universe","จักรวาล","Space & action"],["Mission","ภารกิจ","Space & action"],["Objective","วัตถุประสงค์","Space & action"],["Purpose","จุดประสงค์","Space & action"],["Target","เป้าหมาย","Space & action"],["Goal","เป้าหมาย","Space & action"],["Task","งานที่ได้รับมอบหมาย","Space & action"],["Quest","การแสวงหา","Space & action"],["Blown up","ถูกระเบิด","Space & action"],["Explode","ระเบิด","Space & action"],["Erupt","ปะทุ","Space & action"],["Explosion","การระเบิด","Space & action"],["Industrial","เกี่ยวกับอุตสาหกรรม","Space & action"],["Entire","ทั้งหมด","Space & action"],["Planets","ดาวเคราะห์","Space & action"],["Zap","ยิงด้วยพลังงาน","Space & action"],["Shoot","ยิง","Space & action"],["Ray gun","ปืนเลเซอร์","Space & action"],["Firework","ดอกไม้ไฟ","Space & action"],["Sword","ดาบ","Space & action"],["Spaceships","ยานอวกาศ","Space & action"],["Creature","สิ่งมีชีวิต","Space & action"],
["Childhood","วัยเด็ก","General vocabulary"],["Pretending","การแสร้งทำ","General vocabulary"],["Encouragement","การให้กำลังใจ","General vocabulary"],["Support","การสนับสนุน","General vocabulary"],["Light","เบา","General vocabulary"],["Massive","มหึมา","General vocabulary"],["Huge","ใหญ่โต","General vocabulary"],["Imagination","จินตนาการ","General vocabulary"],["Emotion","อารมณ์","General vocabulary"],["Look back","มองย้อนกลับไป","General vocabulary"],["Reflect","ไตร่ตรอง","General vocabulary"],["Despite","ทั้ง ๆ ที่","General vocabulary"],["Acronyms","คำย่อ","General vocabulary"],["Hospitality","การต้อนรับ","General vocabulary"],
["Bring in","นำเข้ามา","Phrasal verbs"],["Stay in","อยู่บ้าน","Phrasal verbs"],["Turn in","ส่งงาน / เข้านอน","Phrasal verbs"],["Take in","รับเข้า / ทำความเข้าใจ","Phrasal verbs"],["Give in","ยอมแพ้","Phrasal verbs"],["Pull in","ดึงเข้ามา","Phrasal verbs"],["Cut in","พูดแทรก","Phrasal verbs"],
["Have a whale of a time","สนุกมาก","Idioms"],["Pay an arm and a leg","จ่ายแพงมาก","Idioms"],["Take the world by storm","ได้รับความนิยมอย่างรวดเร็ว","Idioms"],["Go Dutch","ต่างคนต่างจ่าย","Idioms"]
];
const STORAGE_KEY='awl-style-flashcards-progress-v2';
let saved={};try{saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')}catch(error){}
let activeCategory='All',queue=[],currentId=null,sessionTotal=0,sessionKnown=0;
const $=id=>document.getElementById(id);
const categoryNames=['All',...new Set(cards.map(card=>card[2]))];
const categoryLabels={'All':'คำศัพท์ทั้งหมด','Film vocabulary':'Film vocabulary','Freedom & conflict':'Freedom & conflict','Space & action':'Space & action','General vocabulary':'General vocabulary','Phrasal verbs':'Phrasal verbs','Idioms':'Idioms'};
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(saved))}
function listForCategory(){return cards.map((card,id)=>({id,word:card[0],meaning:card[1],category:card[2]})).filter(card=>activeCategory==='All'||card.category===activeCategory)}
function shuffle(list){const result=[...list];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}return result}
function showScreen(screen){['homeScreen','studyScreen','completeScreen'].forEach(id=>$(id).classList.toggle('hidden',id!==screen))}
function renderCategories(){
 $('categoryGrid').innerHTML='';
 categoryNames.forEach((name,index)=>{
  const count=name==='All'?cards.length:cards.filter(card=>card[2]===name).length;
  const button=document.createElement('button');
  button.type='button';button.className='set-card'+(index===0?' featured':'');
  const label=name==='All'?'All vocabulary':name;
  button.innerHTML='<span class="set-number">SET '+String(index+1).padStart(2,'0')+'</span><div class="set-name"></div><div class="set-meta">'+count+' WORDS</div><span class="set-arrow">↗</span>';
  button.querySelector('.set-name').textContent=label;
  button.addEventListener('click',()=>startCategory(name));
  $('categoryGrid').appendChild(button);
 });
 $('allWordsCount').textContent=cards.length+' WORDS';
}
function startCategory(name){
 activeCategory=name;const list=listForCategory();queue=shuffle(list.filter(card=>!saved[card.id]).map(card=>card.id));
 sessionTotal=queue.length;sessionKnown=0;
 $('activeCategory').textContent=categoryLabels[name]||name;
 showScreen('studyScreen');updateProgress();showNext();
}
function updateProgress(){
 const list=listForCategory();const done=list.filter(card=>saved[card.id]).length;
 $('progressLabel').textContent=done+' / '+list.length;
 $('progressBar').style.width=(list.length?done/list.length*100:0)+'%';
 $('remainingCount').textContent=queue.length+(currentId===null?0:1);
}
function showNext(){
 if(queue.length===0){currentId=null;updateProgress();$('completeMessage').textContent='คุณทบทวนคำศัพท์ในชุด '+(categoryLabels[activeCategory]||activeCategory)+' ครบแล้ว';showScreen('completeScreen');return}
 currentId=queue.shift();const card=cards[currentId];
 $('flashcard').classList.remove('flipped');$('frontWord').textContent=card[0];$('flipHint').textContent='แตะเพื่อดูความหมาย';
 $('cardCategory').textContent=card[2].toUpperCase();$('cardIndex').textContent=String(sessionKnown+1).padStart(2,'0');
 updateProgress();
}
function flipCard(){
 if(currentId===null)return;
 const flipped=$('flashcard').classList.toggle('flipped');
 $('frontWord').textContent=flipped?cards[currentId][1]:cards[currentId][0];
 $('flipHint').textContent=flipped?'แตะเพื่อกลับไปดูคำศัพท์':'แตะเพื่อดูความหมาย';
}
function markKnown(){
 if(currentId===null)return;
 saved[currentId]=true;save();sessionKnown++;updateProgress();showNext();
}
function markUnknown(){
 if(currentId===null)return;
 const id=currentId;
 if(queue.length===0)queue.push(id);else queue.splice(Math.floor(Math.random()*(queue.length+1)),0,id);
 showNext();
}
function restartSet(){listForCategory().forEach(card=>delete saved[card.id]);save();startCategory(activeCategory)}
$('flashcard').addEventListener('click',flipCard);
$('knowBtn').addEventListener('click',markKnown);
$('missBtn').addEventListener('click',markUnknown);
$('backButton').addEventListener('click',()=>{showScreen('homeScreen');renderCategories()});
$('homeButton').addEventListener('click',()=>{showScreen('homeScreen');renderCategories()});
$('homeLink').addEventListener('click',event=>{event.preventDefault();showScreen('homeScreen')});
$('restartButton').addEventListener('click',restartSet);
renderCategories();
