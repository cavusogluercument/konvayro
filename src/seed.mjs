const people = [
  {id:'selin',name:'Selin Yılmaz',initials:'SY',color:'#8c6ade',status:'Tasarım ve teknoloji',online:true},
  {id:'mert',name:'Mert Aydın',initials:'MA',color:'#2e828e',status:'Kahve molasında',online:true},
  {id:'deniz',name:'Deniz Kaya',initials:'DK',color:'#d08362',status:'Her zaman öğreniyorum',online:false},
  {id:'ece',name:'Ece Demir',initials:'ED',color:'#c05e94',status:'Merhaba!',online:false},
  {id:'arda',name:'Arda Koç',initials:'AK',color:'#4a86bb',status:'Yazılım geliştirici',online:false},
  {id:'me',name:'Demo Kullanıcı',initials:'DU',color:'#615ad1',status:'Müsait',online:true}
];
const ts=(h,m,day=0)=>{const d=new Date();d.setDate(d.getDate()-day);d.setHours(h,m,0,0);return d.toISOString()};
const msg=(id,sender,text,time)=>({id,sender,text,time});
export function seed(){
 return {people,settings:{},conversations:[
  {id:'selin',members:['me','selin'],pinned:true,unread:{me:2},messages:[
   msg('m1','selin','Günaydın! Yeni proje taslağına baktın mı?',ts(9,12)),
   msg('m2','me','Günaydın Selin! Evet, özellikle ana ekran tasarımı çok güzel olmuş.',ts(9,15)),
   msg('m3','selin','Harika! Bugün renk paletini de netleştirebiliriz. 💜',ts(9,16)),
   msg('m4','me','Kesinlikle. Öğleden sonra kısa bir toplantı yapalım mı?',ts(9,18)),
   msg('m5','selin','14.00 benim için uygun. Proje notlarını da hazırlıyorum.',ts(9,20)),
   msg('m6','selin','Görüşmek üzere! ✨',ts(9,21))
  ]},
  {id:'team',name:'Studio Ekibi',initials:'ST',color:'#5966d2',members:['me','selin','mert','deniz'],pinned:true,unread:{me:3},messages:[msg('t1','mert','Yeni sprint görevleri hazır. 🎯',ts(8,55)),msg('t2','deniz','Tasarım dosyalarını güncelledim.',ts(9,10))]},
  {id:'mert',members:['me','mert'],unread:{me:0},messages:[msg('m7','mert','Kahve içmeye çıkalım mı?',ts(8,40)),msg('m8','me','Olur, öğle arasında görüşürüz.',ts(8,43))]},
  {id:'deniz',members:['me','deniz'],unread:{me:0},messages:[msg('m9','deniz','Sunumu gönderdim, inceleyebilirsin.',ts(18,30,1))]},
  {id:'ece',members:['me','ece'],unread:{me:1},messages:[msg('m10','ece','Hafta sonu planı nasıl?',ts(17,18,1))]},
  {id:'arda',members:['me','arda'],unread:{me:0},messages:[msg('m11','arda','Teşekkür ederim, çok yardımcı oldun!',ts(12,8,2))]}
 ],stories:[
  {id:'s1',owner:'selin',text:'Yeni başlangıçlar ✨',color:'#6551c8',created:ts(8,0)},
  {id:'s2',owner:'mert',text:'Bir kahve, yeni fikirler.',color:'#1c8088',created:ts(7,45)},
  {id:'s3',owner:'deniz',text:'Küçük adımlar, büyük ilerleme.',color:'#b96056',created:ts(7,20)}
 ]};
}
