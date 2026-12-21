export const plans=[
 {id:'free',name:'Keşfet',price:0,quality:'Demo katalog',screens:'1 izleyici profili',feature:['9 kısa tanıtım klibi','Kişisel liste ve geçmiş','İstediğin zaman erişim']},
 {id:'basic',name:'Temel',price:79.90,quality:'HD (plan konsepti)',screens:'1 ekran',feature:['Tüm demo içerikler','Kişisel profiller','HD yayın konsepti']},
 {id:'plus',name:'Plus',price:129.90,quality:'Full HD (plan konsepti)',screens:'2 eşzamanlı ekran',feature:['Tüm demo içerikler','Aile profilleri','Full HD yayın konsepti']},
 {id:'ultra',name:'Ultra',price:179.90,quality:'4K (plan konsepti)',screens:'4 eşzamanlı ekran',feature:['Tüm demo içerikler','Aile profilleri','4K ve HDR konsepti']}
];
export const planOf=id=>plans.find(p=>p.id===id)||plans[0];
export const formatPrice=value=>new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'}).format(value);
const map={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
export const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>map[c]);
export const draftStatuses={draft:'Taslak',review:'İncelemeye hazır'};
export function draftStats(drafts){return {total:drafts.length,draft:drafts.filter(d=>d.status==='draft').length,review:drafts.filter(d=>d.status==='review').length}}
