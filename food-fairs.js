const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const FOOD_FAIRS=[
 {id:'bakery-china',name:'Bakery China 2027',date:'17–20 Mayıs 2027',start:'2027-05-17',city:'Şanghay',venue:'National Exhibition and Convention Center (NECC)',focus:'Fırın ve hamur ekipmanı',priority:'İlk tercih',url:'https://www.bakerychina.com/en/page/bakery-china',summary:'Fırıncılık ve pastacılık zincirini; ekipman, ham madde, ambalaj ve hizmetleri bir araya getiriyor. Organizatör 2027 tarihini ve NECC Şanghay konumunu yayımlamış.',look:'Kompakt ticari fırın, çift katlı / konveksiyon fırını, spiral mikser, hamur bölme-şekillendirme ve mayalandırma dolabı üreticilerini ara. Bunlar ziyaret hedefidir; belirli bir modelin sergileneceği henüz doğrulanmadı.',action:'Katılımcı listesinde baking oven, convection oven, dough mixer, dough divider ve proofer terimleriyle ara. Kendi hamurunla pişirme demosu ve saatlik kapasite testi iste.',source:'Organizatörün Bakery China program sayfası',sourceUrl:'https://www.bakerychina.com/en/page/bakery-china'},
 {id:'cbe',name:'China Bakery Exhibition (CBE) 2027',date:'10–12 Mayıs 2027',start:'2027-05-10',city:'Guangzhou',venue:'Canton Fair Complex · Area D',focus:'Fırıncılık + zincir işletme',priority:'Doğrudan ilgili',url:'https://www.baking-cn.com/en',summary:'30. CBE; fırıncılık makineleri, malzemeler ve ambalaj alanlarını kapsıyor. Aynı organizasyon GIFE zincir franchise fuarı ve FHC South China ile birlikte düzenlenecek.',look:'Mağaza içinde üretim yapacak küçük fırınlar, hamur hazırlama ekipmanı, teşhir ve paketleme çözümleri. Aynı ziyarette zincir işletme ve franchise modellerini de karşılaştırabilirsin.',action:'Organizatör sitesindeki ücretsiz bilet / ziyaretçi kaydı ve katılımcı menülerini kullan. Guangzhou CBE ile Şanghay Bakery China ayrı fuarlardır; aynı isim gibi değerlendirme.',source:'CBE resmî sayfası · 2027 başlığı ve alt bilgi',sourceUrl:'https://www.baking-cn.com/en'},
 {id:'hotelex',name:'HOTELEX Shanghai 2027',date:'30 Mart–2 Nisan 2027',start:'2027-03-30',city:'Şanghay',venue:'National Exhibition and Convention Center (NECC)',focus:'Restoran ve zincir mutfak',priority:'Mağaza operasyonu',url:'https://www.hotelex.cn/',summary:'Organizatör 2027 tarihini NECC Şanghay olarak duyuruyor. Kapsamında restoran ekipmanı, fırıncılık, gıda makineleri, ambalaj ve zincir franchise bulunuyor.',look:'Kiosk / küçük mağaza mutfağı, fırın ve mikser dışında soğutma, sıcak tutma, kahve-içecek ve servis akışı ekipmanları.',action:'Resmî sitedeki ziyaretçi kaydı ve katılımcı rehberini aç. Yerleşim ölçülerini götür; elektrik gücü, havalandırma ve temizlik süresini satıcıya sor.',source:'HOTELEX resmî ana sayfa · tarih ve ziyaretçi menüsü',sourceUrl:'https://www.hotelex.cn/'},
 {id:'propak',name:'ProPak China + FoodPack China 2027',date:'22–24 Haziran 2027',start:'2027-06-22',city:'Şanghay',venue:'National Exhibition and Convention Center (NECC)',focus:'Gıda işleme ve paketleme',priority:'Üretimi büyütme',url:'https://www.propakchina.com/visitors/hallassignment',summary:'Resmî salon sayfası ProPak ve FoodPack ortak organizasyonunu, tarihini ve NECC konumunu açıklıyor. İşleme ve ambalaj teknolojilerine odaklanıyor.',look:'Merkez mutfak / seri üretim için porsiyonlama, gıda işleme, dolum, paketleme ve etiketleme. Yalnız mağaza tipi pretzel fırını arıyorsan Bakery China daha hedefli bir başlangıçtır; bu bir ziyaret uygunluğu değerlendirmesidir.',action:'Resmî sitede katılımcı listesi ve ziyaretçi ön kaydına bak. Ürünün şekli ve günlük üretim hedefiyle görüş; minimum hat kapasitesi, fire ve temizlik prosedürünü iste.',source:'ProPak resmî salon ve ortak fuar açıklaması',sourceUrl:'https://www.propakchina.com/visitors/hallassignment'},
 {id:'canton',name:'141. Canton Fair · İlk etap',date:'15–19 Nisan 2027',start:'2027-04-15',city:'Guangzhou',venue:'China Import and Export Fair Complex · Pazhou',focus:'Makine ve ekipman',priority:'Geniş tedarik taraması',url:'https://www.cantonfair.org.cn/en-US',summary:'Şanghay Ticaret Komisyonunun 5 Kasım 2026 tarihli resmî duyurusunda ilk etap 15–19 Nisan, ikinci etap 23–27 Nisan, üçüncü etap 1–5 Mayıs 2027 olarak planlanıyor. Tarihler bir plan duyurusudur.',look:'Makine araması için Processing Machinery Equipment ve ilgili elektrikli ekipman bölümlerini kontrol et. Genel gıda ürünleriyle makine bölümlerini karıştırma; 2027 salon ve ürün eşleşmesini resmî katalogdan ayrıca teyit et.',action:'Canton resmî sitesinde alıcı kaydı ve ürün / katılımcı aramasını kullan. Belirli bir fırın üreticisinin hangi etapta ve salonda olduğunu yazılı teyit et; yalnız fuar adına bakıp bilet alma.',source:'Şanghay Ticaret Komisyonu · 141. Canton resmî tarih duyurusu',sourceUrl:'https://sww.sh.gov.cn/gnmy/20261105/0456c2fbf09e4d368df2467b9cc6a4e2.html'}
];
FOOD_FAIRS.push(...[
 {
  "id": "fhc-2026",
  "name": "FHC Shanghai 2026",
  "date": "10–12 Kasım 2026",
  "start": "2026-11-10",
  "city": "Şanghay",
  "venue": "Shanghai New International Expo Centre (SNIEC)",
  "focus": "Gıda ve restoran tedariki",
  "priority": "Tamamlandı · 10–12 Kasım",
  "url": "https://www.fhcchina.com/",
  "summary": "Organizatörün fuar bilgisi 10–12 Kasım 2026 tarihini ve SNIEC konumunu listeliyor. Gıda ve restoran tedariki ağırlıklı; yalnızca makineye adanmış bir fuar değil.",
  "look": "Fırıncılık ve hafif yemek, gıda işleme / paketleme ve merkez mutfak alanlarındaki ekipman seçenekleri. Yalnız fırın almaya gidiyorsan ilgili katılımcıyı önceden bul.",
  "action": "Resmî sitedeki katılımcı listesini aç; oven, bakery equipment ve food processing terimleriyle hedef firmayı bul. Üretici ve stand eşleşmesi olmadan özel fırın bulmayı kesin sayma.",
  "source": "FHC organizatörü · fuar bilgisi ve ziyaretçi rehberi",
  "sourceUrl": "https://www.fhcchina.com/about/exhibition_info"
 },
 {
  "id": "interpack-2026",
  "name": "interpack China 2026 (eski adı swop)",
  "date": "16–18 Kasım 2026",
  "start": "2026-11-16",
  "city": "Şanghay",
  "venue": "Shanghai New International Expo Centre (SNIEC)",
  "focus": "Gıda işleme ve paketleme",
  "priority": "Tamamlandı · 16–18 Kasım",
  "url": "https://www.interpack-cn.com/en/",
  "summary": "Organizatör tarih ve konumu yayımlıyor; sektörleri arasında gıda, şekerleme ve fırıncılık var. Eski swop fuarı interpack China adıyla devam ediyor.",
  "look": "Paketleme, porsiyonlama, tartım, dolum, otomasyon ve hat sonu ekipmanı. Fırıncılık sektörünü kapsaması belirli bir pişirme fırınının stantta bulunacağı anlamına gelmez.",
  "action": "Exhibitors & Products bölümünde bakery / food processing filtrelerini kullan. Çalışır makine demosu, gerçek ürünle deneme ve kapasite / fire verisi iste.",
  "source": "interpack China · organizatörün 2026 tanıtımı",
  "sourceUrl": "https://www.interpack-cn.com/en/news/info/2061"
 },
 {
  "id": "gz-hotel-2026",
  "name": "32. Guangzhou Hotel Equipment & Supplies 2026",
  "date": "18–20 Aralık 2026",
  "start": "2026-12-18",
  "end": "2026-12-20",
  "city": "Guangzhou",
  "venue": "China Import and Export Fair Complex · Pazhou · A, B, C bölgeleri",
  "focus": "Ticari mutfak, fırıncılık ve soğutma ekipmanı",
  "priority": "Aralıkta ilk aday · mutfak / fırın",
  "url": "https://www.gzhoshow.com/en/",
  "summary": "6 Aralık 2026 tarih/kapsam kontrolü: organizatörün tarih sayfası 18–20 Aralık 2026 ve 20 Aralık öğleden sonra sökümü doğruluyor. Resmî kapsam ticari mutfak, fırıncılık, fast-food, soğutma ve gıda makinelerini içeriyor. Otel mobilyası ve tekstil gibi geniş ilgisiz alanlar da var. Belirli 2026 fırın / mikser modeli ve standı henüz doğrulanmadı.",
  "look": "Ticari pişirme fırını, hamur mikseri, hamur hazırlama, mayalandırma, soğutma ve sıcak tutma üreticilerini hedefle. Bunlar arama hedefleridir; her makinenin sergileneceği garanti edilmez.",
  "action": "18–19 Aralık ziyaretini önceliklendir; 20 Aralık öğleden sonra söküm var. Bilet almadan 3–5 hedef üreticiden 2026 standı, çalışır fırın/mikser modeli ve demo randevusunu yazılı teyit et. Eski katılımcı listesini 2026 kataloğu sayma. Ziyaretçi bilgisi: https://www.gzhoshow.com/case_view.php?id=142 ; +86 20 87623656, +86 13794375821, 1533829121@qq.com. Günlük açılış saatleri ve yabancı alıcı kayıt belgeleri teyit edilmeli.",
  "source": "Guangdong Foxing Yingyao · resmî 2026 tarih ve kapsam sayfaları",
  "sourceUrl": "https://www.gzhoshow.com/zhinfo.php?id=205",
  "types": [
    "baking",
    "kitchen",
    "processing"
  ],
  "sources": [
    {
      "label": "Resmî tarih / söküm",
      "url": "https://www.gzhoshow.com/zhinfo.php?id=205"
    },
    {
      "label": "Resmî ekipman kapsamı",
      "url": "https://www.gzhoshow.com/zhinfo.php?id=154"
    },
    {
      "label": "2026 İngilizce davet / yer",
      "url": "https://www.gzhoshow.com/zhinfo.php?id=186"
    },
    {
      "label": "Resmî ücretsiz ziyaret sayfası",
      "url": "https://www.gzhoshow.com/case_view.php?id=142"
    },
    {
      "label": "Tarihî katılımcılar; 2026 teyidi değil",
      "url": "https://www.gzhoshow.com/zhinfo.php?id=207"
    }
  ],
  "verified": true
},
 {
  "id": "sinopack-2027",
  "name": "Sino-Pack + PACKINNO 2027",
  "date": "4–6 Mart 2027",
  "start": "2027-03-04",
  "city": "Guangzhou",
  "venue": "Canton Fair Complex · Area B",
  "focus": "Paketleme ve etiketleme",
  "priority": "Pişirme sonrası ekipman",
  "url": "https://www.chinasinopack.com/",
  "summary": "Organizatörün 2 Kasım 2026 duyurusu, iki fuarın aynı yerde 4–6 Mart 2027 tarihlerinde yapılacağını belirtiyor. Makine, ambalaj malzemesi ve etiketleme zincirini kapsıyor.",
  "look": "Gıda ambalajı, kapatma, akış paketleme, tartım, kodlama ve etiketleme. Fırın veya hamur yoğurma makinesi aramasından çok paketlenmiş ürün satışı için ilgili.",
  "action": "Food packaging, flow wrapper, sealing ve coding terimleriyle katalog tara. Ürünün taze / sıcak / donuk olması ve ambalaj boyutunu firmaya bildir.",
  "source": "Sino-Pack / PACKINNO · resmî ortak fuar duyurusu",
  "sourceUrl": "https://www.packinno.com/INNO/press/showpressdtl/eng/56163"
 },
 {
  "id": "beijing-baking-2027",
  "name": "Beijing International Baking Exhibition 2027",
  "date": "11–13 Mart 2027 · teyit gerekli",
  "start": "2027-03-11",
  "city": "Pekin",
  "venue": "Capital International Exhibition Center · Shunyi; kesin salon / adresi teyit et",
  "focus": "Fırıncılık ve hamur ekipmanı",
  "priority": "Organizatör teyidi gerekli",
  "url": "https://www.baking-expo.com/",
  "summary": "21food ve ImportFood etkinlik ilanları 11–13 Mart 2027 tarihini ve Pekin Shunyi konumunu veriyor. Organizatör sitesi kontrolde açılmadı; konum adreslerinde fark bulunduğundan bilet / salon bilgisini doğrudan organizatörden doğrula.",
  "look": "Fırıncılık üretim ekipmanı, hamur hazırlama, kahve ve hafif yemek çözümleri. Ürün seçimi de öne çıktığı için makine markalarını önceden kontrol et.",
  "action": "Organizatör sitesi açılmazsa kaynak ilandaki Qiyang / Jingmao iletişiminden tarih, salon ve ekipman katılımcılarını yazılı iste. Seyahat rezervasyonu öncesi teyit gerekli.",
  "source": "21food · etkinlik ilanı (ikincil kaynak)",
  "sourceUrl": "https://www.21food.cn/html/exhibition/10229.htm"
 },
 {
  "id": "qingdao-2027",
  "name": "FMNC Qingdao Food Processing & Packaging 2027",
  "date": "27–29 Mayıs 2027 · teyit gerekli",
  "start": "2027-05-27",
  "city": "Qingdao",
  "venue": "Hongdao International Convention & Exhibition Center",
  "focus": "Gıda üretimi ve hamur hatları",
  "priority": "Makine odaklı · teyit gerekli",
  "url": "https://www.fm-nc.com/",
  "summary": "Etkinlik tanıtımında 24. fuar 27–29 Mayıs 2027 olarak duyuruluyor; fırıncılık / unlu mamul işleme, paketleme, soğutma ve taşıma kapsamda. Resmî site tam sayfa kontrolde zaman aşımına uğradı; tarih organizatörle yeniden teyit edilmeli.",
  "look": "Unlu mamul işleme, şekillendirme, soğuk zincir, konveyör ve paketleme hatları. Daha küçük mağaza cihazı mı, fabrika ölçekli hat mı sunduklarını ayır.",
  "action": "Katılımcı / ürün listesinden baking, dough processing ve frozen pastry alanlarını sor. Üretim hedefini belirt; minimum parti ve hat kapasitesini yazılı iste.",
  "source": "FMNC etkinlik tanıtımı · erişim sınırlı, ikincil çapraz kontrol var",
  "sourceUrl": "https://www.ct-expovip.com/"
 },
 {
  "id": "hotelex-chengdu-2027",
  "name": "HOTELEX Chengdu 2027",
  "date": "24–26 Haziran 2027 · teyit gerekli",
  "start": "2027-06-24",
  "city": "Chengdu",
  "venue": "Century City New International Convention & Exhibition Center",
  "focus": "Restoran ve mutfak ekipmanı",
  "priority": "Bölgesel alternatif · teyit",
  "url": "https://www.hotelex.cn/chengdu",
  "summary": "2027 tarihini ortak HDE organizasyonu ve sektör ilanları 24–26 Haziran olarak veriyor. HOTELEX Chengdu ana sayfasında hâlâ 2026 bilgisi var; HOTELEX için tarih / katılımcı teyidi gerekiyor.",
  "look": "Ticari mutfak, hafif yemek, kahve, soğutma ve mağaza operasyonu ekipmanları. Şanghay seçeneğine bölgesel alternatif olarak değerlendir.",
  "action": "HOTELEX organizatörüne 2027 programını ve ekipman listesini sor. Ortak fuar tarihini tek başına bir fırın üreticisinin katılım kanıtı sayma.",
  "source": "Ortak HDE organizatörü · 2027 tarih duyurusu; HOTELEX sayfası eski",
  "sourceUrl": "https://www.hdeexpo.com/chengdu/"
 },
 {
  "id": "hotelex-shenzhen-2027",
  "name": "HOTELEX Shenzhen 2027",
  "date": "13–15 Ekim 2027",
  "start": "2027-10-13",
  "city": "Shenzhen",
  "venue": "Shenzhen World Exhibition & Convention Center · Bao’an",
  "focus": "Restoran ve zincir mutfak",
  "priority": "Sonbahar alternatifi",
  "url": "https://www.hotelex.cn/shenzhen",
  "summary": "Organizatörün Shenzhen sayfası 13–15 Ekim 2027 tarihini ve fuar merkezini yayımlıyor. Catering ekipmanı, içecek, fırıncılık / hafif yemek ve perakende tedarikini kapsıyor.",
  "look": "Mağaza pişirme, hazırlama, içecek ve servis ekipmanı; zincir formatına uygun küçük mutfak çözümleri.",
  "action": "Organizatörün katılımcı rehberi ve ziyaretçi kaydını kullan. Fırın / mikser markasını ve o tarihte sergilenecek modeli önceden teyit et.",
  "source": "HOTELEX Shenzhen · resmî 2027 sayfası",
  "sourceUrl": "https://www.hotelex.cn/shenzhen"
 },
 {
  "id": "bakery-autumn-2027",
  "name": "Bakery China Autumn + Home Baking Show 2027",
  "date": "15–17 Ekim 2027",
  "start": "2027-10-15",
  "city": "Chengdu",
  "venue": "Century City New International Convention & Exhibition Center",
  "focus": "Fırıncılık ekipmanı",
  "priority": "Sonbahar · doğrudan ilgili",
  "url": "https://www.bakerychina.com/page/ecosystem",
  "summary": "Organizatör grubunun RX takvimi sonbahar Bakery China ve Home Baking Show için 15–17 Ekim 2027 / Chengdu tarihini yayımlıyor. İlkbahar Şanghay fuarından ayrı organizasyon.",
  "look": "Fırıncılık üretim ekipmanı ve malzemeleri. Ev tipi ürünlerle ticari kapasitede fırın / hamur ekipmanını ayrı değerlendir.",
  "action": "Bakery China resmî ekosistem sayfasından sonbahar etkinliğini aç. Yeni dönem ekipman kataloğu ve üretici randevusu iste.",
  "source": "RX China · organizatör grubu 2027 fuar takvimi",
  "sourceUrl": "https://www.rxglobal.com.cn/zh-cn/events.html"
 }
]);
FOOD_FAIRS.push({
  "id": "cafeex-hangzhou-2026",
  "name": "CAFEEX Hangzhou 2026 · kahve ve içecek ekipmanı",
  "date": "25–27 Aralık 2026",
  "start": "2026-12-25",
  "end": "2026-12-27",
  "city": "Hangzhou",
  "venue": "Hangzhou International Expo Center · 353 Benjing Avenue, Xiaoshan",
  "focus": "Kahve, içecek ve mağaza ekipmanı",
  "priority": "İkincil · kahve ekipmanı",
  "url": "https://www.cafeex.com.cn/",
  "summary": "6 Aralık 2026 kontrolü: organizatörün ziyaretçi sayfası Hangzhou için 25–27 Aralık 2026 ve Hangzhou International Expo Center konumunu doğruluyor. Resmî ürün kapsamı ticari kahve makineleri, öğütücüler, su arıtma, kavurma ve çikolata işleme ekipmanını içeriyor. Festival/tadım bölümleri de var; yalnız makine fuarı değil. Belirli 2026 katılımcı, model ve stand teyidi yok.",
  "look": "Kahve/içecek satışı planlanıyorsa ticari espresso makinesi, öğütücü, su arıtma ve bar istasyonu çözümlerini incele. Hamur yoğurma, şekillendirme veya pişirme fırını için doğrulanmış eşleşme değil.",
  "action": "Günlük ziyaret 09:30–17:30; son giriş 17:00. Tek günlük biletler organizatörün WeChat kanalı ve resmî ortakları Damai/Maoyan üzerinden. Yabancı pasaportla bilet/kimlik prosedürünü ve hedef ekipman standlarını organizatörle teyit et: cafeex@163.com, +86 18621289525. Fırın/hamur odağı için tek başına seyahat önceliği verme.",
  "source": "CAFEEX organizatörü · 2026 ziyaretçi ve ekipman kapsamı",
  "sourceUrl": "https://www.cafeex.com.cn/About.aspx?ClassID=35",
  "types": [
    "kitchen"
  ],
  "sources": [
    {
      "label": "2026 tarih, yer ve ziyaret saatleri",
      "url": "https://www.cafeex.com.cn/About.aspx?ClassID=35"
    },
    {
      "label": "Resmî ekipman kapsamı",
      "url": "https://www.cafeex.com.cn/About.aspx?ClassID=27"
    }
  ],
  "verified": true
});
export const FAIR_EQUIPMENT={all:"Tüm makineler",baking:"Fırın ve hamur",kitchen:"Mutfak ve mağaza",processing:"Gıda işleme",packaging:"Paketleme"};
const FAIR_TYPES={"bakery-china":["baking"],cbe:["baking","kitchen"],hotelex:["baking","kitchen"],propak:["processing","packaging"],canton:["baking","kitchen","processing"],"fhc-2026":["kitchen","processing","packaging"],"interpack-2026":["processing","packaging"],"gz-hotel-2026":["kitchen","baking"],"sinopack-2027":["packaging"],"beijing-baking-2027":["baking"],"qingdao-2027":["baking","processing","packaging"],"hotelex-chengdu-2027":["kitchen","baking"],"hotelex-shenzhen-2027":["kitchen","baking"],"bakery-autumn-2027":["baking"]};
export function fairMatches(f,type){return type==='all'||(f.types||FAIR_TYPES[f.id]||[]).includes(type);}
const FAIR_ENDS={'bakery-china':'2027-05-20',cbe:'2027-05-12',hotelex:'2027-04-02',propak:'2027-06-24',canton:'2027-04-19','fhc-2026':'2026-11-12','interpack-2026':'2026-11-18','gz-hotel-2026':'2026-12-20','sinopack-2027':'2027-03-06','beijing-baking-2027':'2027-03-13','qingdao-2027':'2027-05-29','hotelex-chengdu-2027':'2027-06-26','hotelex-shenzhen-2027':'2027-10-15','bakery-autumn-2027':'2027-10-17'};
const FAIR_SHORT={'cafeex-hangzhou-2026':'CAFEEX · kahve','bakery-china':'Bakery China',cbe:'CBE Guangzhou',hotelex:'HOTELEX Shanghai',propak:'ProPak + FoodPack',canton:'Canton · 1. etap','fhc-2026':'FHC Shanghai','interpack-2026':'interpack China','gz-hotel-2026':'Guangzhou mutfak','sinopack-2027':'Sino-Pack','beijing-baking-2027':'Beijing Baking','qingdao-2027':'FMNC Qingdao','hotelex-chengdu-2027':'HOTELEX Chengdu','hotelex-shenzhen-2027':'HOTELEX Shenzhen','bakery-autumn-2027':'Bakery Autumn'};
export const FAIR_MONTHS=Array.from({length:12},(_,i)=>new Date(Date.UTC(2026,10+i,1)).toISOString().slice(0,7));
const monthTitle=m=>new Intl.DateTimeFormat('tr-TR',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(m+'-01T12:00:00Z'));
export function fairsOnDay(rows,day){return rows.filter(f=>f.start<=day&&(f.end||FAIR_ENDS[f.id]||f.start)>=day);}
export function foodFairHref({type='all',mode='calendar',month='2026-12',fair}={}){return '#'+new URLSearchParams({view:'route',route:'food',fairs:'china',equipment:type,display:mode,month,...(fair?{fair}:{})});}
function fairBody(f){return `<div class="food-fair-body"><p class="muted">${esc(f.venue)}</p><div class="food-fair-columns"><section><h3>Ne bulabilirim?</h3><p>${esc(f.look)}</p><h3>Gitmeden önce</h3><p>${esc(f.action)}</p></section><section><h3>Kaynak özeti</h3><p>${esc(f.summary)}</p><a class="button quiet" href="${esc(f.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(f.source)} ↗</a>${(f.sources||[]).filter(x=>x.url!==f.sourceUrl).map(x=>`<p><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)} ↗</a></p>`).join('')}<p><a class="button primary" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">Fuar sayfasını aç ↗</a></p></section></div></div>`;}
export function renderFairCalendar(rows,{type='all',month='2026-12',fair}={}){
 const current=FAIR_MONTHS.includes(month)?month:FAIR_MONTHS[0],index=FAIR_MONTHS.indexOf(current),date=new Date(current+'-01T12:00:00Z'),offset=(date.getUTCDay()+6)%7,days=new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate(),selected=rows.find(f=>f.id===fair),monthRows=rows.filter(f=>f.start.slice(0,7)<=current&&(f.end||FAIR_ENDS[f.id]||f.start).slice(0,7)>=current);
 return `<section class="fair-calendar" aria-label="Fuar takvimi"><div class="fair-calendar-toolbar"><div>${index?`<a class="button quiet" aria-label="Önceki ay" href="${foodFairHref({type,month:FAIR_MONTHS[index-1]})}">←</a>`:'<span class="button quiet" aria-hidden="true">←</span>'}<h2>${monthTitle(current)}</h2>${index<11?`<a class="button quiet" aria-label="Sonraki ay" href="${foodFairHref({type,month:FAIR_MONTHS[index+1]})}">→</a>`:''}</div><label class="job-filter-label"><span>Ay seç</span><select id="food-fair-month" class="job-filter-select">${FAIR_MONTHS.map(m=>`<option value="${m}"${m===current?' selected':''}>${monthTitle(m)}</option>`).join('')}</select></label></div><div class="fair-calendar-scroll"><div class="fair-calendar-grid">${['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'].map(d=>`<div class="fair-weekday">${d}</div>`).join('')}${Array.from({length:offset},()=>'<div class="fair-day fair-day-empty" aria-hidden="true"></div>').join('')}${Array.from({length:days},(_,i)=>{const day=current+'-'+String(i+1).padStart(2,'0'),events=fairsOnDay(rows,day);return `<div class="fair-day"><span class="fair-day-number">${i+1}</span>${events.map(f=>`<a class="fair-event${f.priority.includes('teyit')?' fair-event-unconfirmed':''}${selected?.id===f.id?' is-selected':''}" href="${foodFairHref({type,month:current,fair:f.id})}" title="${esc(f.name+' · '+f.date+' · '+f.city)}"><strong>${esc(FAIR_SHORT[f.id]||f.name)}</strong><span>${esc(f.city)}</span></a>`).join('')}</div>`;}).join('')}</div></div><p class="fair-calendar-hint">${monthRows.length?monthRows.length+' fuar bu ay. Bir fuara tıkla; detayları aşağıda açılsın.':'Bu ay seçili makine türünde fuar yok.'} Kesik çerçeve: teyit gerekli.</p></section>${selected?`<article class="master-row fair-calendar-detail" aria-label="Seçilen fuarın detayları"><header><div><h2>${esc(selected.name)}</h2><p>${esc(selected.date)} · ${esc(selected.city)}</p></div><a class="button quiet" href="${foodFairHref({type,month:current})}" aria-label="Fuar detayını kapat">×</a></header>${fairBody(selected)}</article>`:''}`;
}
export function renderFoodFairs(type="all",ui={}){const selected=FAIR_EQUIPMENT[type]?type:"all",rows=FOOD_FAIRS.filter(f=>fairMatches(f,selected)),mode=ui.mode==='list'?'list':'calendar';return `<nav class="breadcrumbs"><a href="#view=route&route=food">Gıda</a><span>› Çin fuarı</span></nav><div class="job-results-head"><label class="job-filter-label"><span>Makine türü</span><select id="food-fair-equipment" class="job-filter-select">${Object.entries(FAIR_EQUIPMENT).map(([value,label])=>`<option value="${value}"${value===selected?' selected':''}>${label}</option>`).join('')}</select></label><p>${rows.length} / ${FOOD_FAIRS.length} fuar · Tarihe göre</p><span>Aralık kontrolü: 6 Aralık 2026</span></div><nav class="fair-view-switch" aria-label="Fuar görünümü"><a class="button ${mode==='calendar'?'primary':'quiet'}" href="${foodFairHref({type:selected,month:ui.month})}"${mode==='calendar'?' aria-current="page"':''}>Takvim</a><a class="button ${mode==='list'?'primary':'quiet'}" href="${foodFairHref({type:selected,month:ui.month,mode:'list'})}"${mode==='list'?' aria-current="page"':''}>Liste</a></nav>${mode==='calendar'?renderFairCalendar(rows,{type:selected,month:ui.month,fair:ui.fair}):`<section class="food-fair-list" aria-label="Çin gıda fuarları">${[...rows].sort((a,b)=>a.start.localeCompare(b.start)).map(f=>`<details class="master-row food-fair-row"><summary><span class="master-row-main"><strong>${esc(f.name)}</strong><span>${esc(f.date)} · ${esc(f.city)}</span></span><span class="master-row-tags"><span class="job-tag job-country">${esc(f.focus)}</span><span class="job-tag job-application">${esc(f.priority)}</span><span class="master-fold" aria-hidden="true">+</span></span></summary>${fairBody(f)}</details>`).join('')}</section>`}`;}
