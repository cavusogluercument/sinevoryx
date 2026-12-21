export const catalog = [
{id:'last-light',title:'Son Işık',en:'The Last Light',kind:'Dizi',genre:'Gerilim',year:2026,age:'16+',duration:'1 Sezon',rating:9.2,tile:0,tag:'VORYX ORIGINAL',color:'#1c7384',description:'İstanbul’un gölgelerinde izini kaybettiren bir fotoğrafçı, şehrin hafızasını değiştirecek bir sırrın peşine düşer. Her gece, gerçeğe bir adım daha yaklaşır.',cast:'Deniz Arın, Selin Eren, Mert Taş',episodes:['Sisli şehir','Kayıp kare','Gece yarısı']},
{id:'forest',title:'Sessiz Orman',en:'Silent Forest',kind:'Film',genre:'Gizem',year:2025,age:'13+',duration:'1s 48dk',rating:8.7,tile:1,tag:'',color:'#315b42',description:'Issız bir ormanda kaybolan bir araştırmacı, doğanın kendisinden sakladığı olağanüstü bir işareti keşfeder.',cast:'Elif Aydın, Kerem Öztürk'},
{id:'red-horizon',title:'Kızıl Ufuk',en:'Red Horizon',kind:'Film',genre:'Bilim kurgu',year:2026,age:'13+',duration:'2s 04dk',rating:9.0,tile:2,tag:'',color:'#ad5b21',description:'Uzak bir gezegende uyanan son astronot, insanlığın geleceğini belirleyecek bir sinyali takip eder.',cast:'Aylin Kaya, Atlas Demir'},
{id:'blue-note',title:'Mavi Nota',en:'Blue Note',kind:'Film',genre:'Dram',year:2024,age:'7+',duration:'1s 52dk',rating:8.4,tile:3,tag:'',color:'#9d653b',description:'Bir caz kulübünün solisti, yıllar önce kaybettiği bir melodiyi yeniden bulmak için geçmişiyle yüzleşir.',cast:'Mina Aksoy, Efe Işık'},
{id:'north',title:'Kuzeye Doğru',en:'Into the North',kind:'Belgesel',genre:'Doğa',year:2026,age:'Genel',duration:'54dk',rating:8.8,tile:4,tag:'YENİ',color:'#5476a5',description:'Kutup ışıklarının altında yola çıkan bir ekip, dünyanın en zorlu coğrafyasında yaşamın izlerini arıyor.',cast:'Sinevoryx Belgesel Ekibi'},
{id:'forgotten',title:'Unutulan Dünya',en:'The Forgotten World',kind:'Dizi',genre:'Macera',year:2025,age:'13+',duration:'2 Sezon',rating:8.6,tile:5,tag:'',color:'#4a7656',description:'Genç arkeologlar, kayıp bir uygarlığın kalıntılarında zamana meydan okuyan bir keşfe imza atar.',cast:'Duru Yılmaz, Can Arda',episodes:['İlk iz','Taş kapı','Yankılar']},
{id:'seaside',title:'Yazın Ardından',en:'After Summer',kind:'Film',genre:'Dram',year:2025,age:'7+',duration:'1s 37dk',rating:8.2,tile:6,tag:'',color:'#cb955c',description:'Sahil kasabasında geçen unutulmaz bir yaz, iki arkadaşın hayatlarını sonsuza dek değiştirir.',cast:'Ada Yıldız, Cem Deniz'},
{id:'after-dark',title:'Karanlıktan Sonra',en:'After Dark',kind:'Dizi',genre:'Suç',year:2026,age:'16+',duration:'1 Sezon',rating:8.9,tile:7,tag:'YENİ',color:'#6c466c',description:'Gece vardiyasındaki bir dedektif, şehirdeki bağlantısız olayları bir araya getiren görünmez bir ağı çözmeye çalışır.',cast:'Eylül Çelik, Aras Güneş',episodes:['Gölge','İz','Son çağrı']},
{id:'ocean',title:'Mavi Ötesi',en:'Beyond Blue',kind:'Belgesel',genre:'Doğa',year:2024,age:'Genel',duration:'46dk',rating:8.5,tile:8,tag:'',color:'#19738a',description:'Okyanusun kıyılarından engin açıklara, suyun ve rüzgârın anlattığı olağanüstü hikâyeler.',cast:'Sinevoryx Belgesel Ekibi'}
];
export const navItems = [
['home','⌂','Ana sayfa'],['films','▷','Filmler'],['series','▣','Diziler'],['docs','◉','Belgeseller'],['new','✧','Yeni ve popüler'],['list','♡','Listem'],['history','◷','İzlemeye devam et'],['plans','◈','Üyelik planları'],['studio','▤','İçerik stüdyosu'],['media','▥','Medya kütüphanesi'],['settings','⚙','Ayarlar']
];
export function getTitle(id){return catalog.find(t=>t.id===id)}
export function searchTitles(query, items=catalog) {
  const q=query.trim().toLocaleLowerCase('tr-TR');
  return items.filter(t=>[t.title,t.en,t.genre,t.kind,t.description].join(' ').toLocaleLowerCase('tr-TR').includes(q));
}
export function filterTitles(page, items=catalog) {
  const kinds={films:'Film',series:'Dizi',docs:'Belgesel'};
  if(kinds[page]) return items.filter(t=>t.kind===kinds[page]);
  if(page==='new') return items.filter(t=>t.year===2026).sort((a,b)=>b.rating-a.rating);
  return items;
}
export function toggleEntry(list,id){return list.includes(id)?list.filter(x=>x!==id):[...list,id]}
export function safePercent(time,duration){return Number.isFinite(time)&&Number.isFinite(duration)&&duration>0?Math.min(100,Math.max(0,Math.round(time/duration*100))):0}
