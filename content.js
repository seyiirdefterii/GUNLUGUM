"use strict";
/* =====================================================================
   GÜNÜM — hazır içerikler (kişisel bilgi içermez)
   Kişisel notlar burada DEĞİL; onlar şifreli "kisisel.json" paketindedir.
   ===================================================================== */

/* ---------- "Canım sıkılıyor" önerileri ----------
   Biçim: "kategori|süre(dk)|enerji(y=yorgun, n=normal, e=enerjik)|metin" */
const ONERI_KATEGORI = {
  orgu: "Örgü", mutfak: "Mutfak", kitap: "Kitap", huzur: "Huzur", hareket: "Hareket",
  yaratici: "Yaratıcılık", ev: "Ev", sevdikler: "Sevdiklerin", biz: "Biz", ogren: "Merak"
};
const ONERILER_HAM = `
orgu|5|y|Örgü sepetini düzenle, ipleri renklerine göre diz.
orgu|5|n|Bitmemiş projene sadece 5 sıra ekle.
orgu|15|n|Bitmemiş projene 10 sıra ekle.
orgu|15|n|Yeni bir ilmek tekniği için kısa bir video izle ve dene.
orgu|60|n|Kış için yeni bir bere başla.
orgu|60|e|Hiç denemediğin bir desenle küçük bir numune ör.
orgu|15|y|Elindeki işi bırak, sadece ipleri sar, yumak yap. Rahatlatıcıdır.
orgu|15|n|Bir bardak altlığı ör, bitirince hemen kullan.
orgu|60|n|Birine hediye etmek için bir atkı başlat.
orgu|5|n|Bir sonraki projen için renk kombinasyonu seç.
orgu|15|n|Bitmiş işlerinin fotoğrafını çek, proje defterine not düş.
orgu|60|n|Bir yastık kılıfı için motif örmeye başla.
orgu|15|y|Sakin bir müzik aç, düz örgüyle birkaç sıra ör, sadece akışta kal.
orgu|15|n|Örgü desenlerine göz at, yapmak istediklerini kaydet.
orgu|60|e|Uzun zamandır bitmeyen bir projeyi bugün bitirmeye çalış.
orgu|5|y|İplerine bak, hangileri bitmek üzere not al.
orgu|15|n|Bir anahtarlık ya da küçük bir süs ör.
orgu|60|n|Bebek patiği ör, bir yakının bebeğine güzel bir hediye olur.
orgu|15|n|Farklı bir şiş numarasıyla deneme yap, dokunun nasıl değiştiğine bak.
orgu|5|n|Sıra sayacını sıfırla ve yeni bir proje hedefi koy.
orgu|60|n|Bir şal başlat, uzun kış akşamlarına eşlik eder.
orgu|15|y|Çay eşliğinde rahat bir koltukta biraz ör.
orgu|15|e|Yeni bir motif tasarla, kareli kâğıda desenini çiz.
orgu|60|n|Bir arkadaşınla örgü buluşması ayarla.
orgu|5|n|Bitmiş bir işini hediye paketi yap.
orgu|15|n|Eski bir kazağı sök, ipini yeni bir proje için yumak yap.
orgu|60|e|Battaniye için birkaç motif ör, zamanla birleştirirsin.
orgu|15|n|Bir podcast dinlerken ör, iki keyif bir arada.
orgu|5|y|Şişlerini temizle, kılıflarına yerleştir.
orgu|15|n|Bitirdiğin işe küçük bir püskül ya da ponpon ekle.
mutfak|15|n|Hiç denemediğin bir tarif seç ve malzemelerini kontrol et.
mutfak|60|e|Kurabiye pişir, birkaçını komşuya götür.
mutfak|15|n|Yarının nöbet kutusunu şimdiden hazırla.
mutfak|60|n|Haftalık yemek planını yap.
mutfak|15|n|Dondurucuyu düzenle, eski olanları öne al.
mutfak|5|n|Mutfakta tek bir rafı düzenle.
mutfak|15|y|Kendine özenli bir bitki çayı demle, yanına bir dilim kek.
mutfak|60|e|Ekmek ya da poğaça hamuru yoğur. Hamurla uğraşmak çok rahatlatır.
mutfak|15|n|Renk renk bir salata hazırla.
mutfak|15|n|Muzlu yulaflı bir smoothie dene.
mutfak|60|n|Bir tencere çorba yap, yarısını dondurucuya ayır.
mutfak|5|n|Tarif defterine sevdiğin bir tarifi ekle.
mutfak|15|n|Baharat dolabını düzenle, bitenleri listeye yaz.
mutfak|60|e|Misafir sofrası için deneme bir tatlı yap.
mutfak|15|y|Annenin sevdiğin bir tarifini sor, defterine kaydet.
mutfak|15|n|Haftanın kahvaltılıklarını hazırla: haşlanmış yumurta, doğranmış sebze.
mutfak|60|n|Mevsim meyvesiyle reçel ya da marmelat yap.
mutfak|15|n|Fırında sebze közle, yanına sarımsaklı yoğurt.
mutfak|5|n|Alışveriş listesini güncelle.
mutfak|60|e|Gözleme gibi el emeği bir yemek yap.
mutfak|15|n|Sevdiğin bir yemeğin daha hafif bir versiyonunu düşün.
mutfak|15|n|Ev yapımı limonata ya da buzlu çay hazırla.
mutfak|60|n|Toplu hazırlık yap: bakliyatları haşla, porsiyonlayıp dondur.
mutfak|15|y|Sevdiğin bir müzikle bulaşıkları yıka. Bazen terapi gibidir.
mutfak|15|n|Yeni bir kahvaltı tarifi dene.
mutfak|60|e|Kek pişir, evi güzel bir koku sarsın.
mutfak|5|n|Buzdolabında bitmek üzere olanlara bak, onlarla ne yapabilirsin düşün.
mutfak|15|n|Akşam sofrasını özenle kur, bir mum yak.
mutfak|60|n|Bir dünya mutfağından tarif dene.
mutfak|15|n|Kuruyemiş ve kuru meyveyle atıştırmalık kavanozu hazırla.
kitap|15|n|20 sayfa oku.
kitap|5|n|Okuduğun kitaptan sevdiğin bir cümleyi alıntı defterine yaz.
kitap|60|y|Bir kitapla battaniyenin altına gir, bir saat sadece oku.
kitap|15|n|Bir sonraki okuyacağın kitabı seç.
kitap|15|y|Bir şiir kitabı aç, rastgele bir şiir oku.
kitap|5|n|Kitaplığında bir rafı düzenle.
kitap|15|n|Okuduğun kitap hakkında üç cümle yaz.
kitap|60|n|Bir kitapçıya git, acele etmeden raflar arasında gezin.
kitap|15|n|Yeni bir kitabın ilk bölümünü oku, sevip sevmediğine karar ver.
kitap|15|y|Bir sesli kitap aç, gözlerini kapatıp dinle.
kitap|5|n|Bu yılki okuma hedefine bak, nerede olduğunu gör.
kitap|60|n|Sevdiğin bir yazarın röportajını oku ya da izle.
kitap|15|n|Yarım bıraktığın kitaba geri dön, son okuduğun sayfadan başla.
kitap|15|n|Okuduğun kitaptan Süleyman'a bir bölüm anlat.
kitap|60|e|Kısa bir romanı bir oturuşta bitirmeyi dene.
kitap|15|n|Okuma listene beş kitap ekle.
kitap|5|y|Kendine güzel bir kitap ayracı seç ya da yap.
kitap|15|n|Bir arkadaşına kitap tavsiyesi sor.
kitap|60|n|Ayda bir kitaplık bir okuma kulübü fikrini düşün.
kitap|15|n|Okuduğun bir kitabın filmini bul, ne zaman izleyeceğini planla.
kitap|15|y|Çocukken sevdiğin bir kitabı hatırla, bir bölümünü yeniden oku.
kitap|5|n|Bugün okuduğun güzel bir cümleyi bir arkadaşına gönder.
kitap|60|n|Balkonda ya da parkta, açık havada oku.
kitap|15|n|Bir deneme ya da kısa öykü oku.
kitap|15|n|Okuduğun bir kitapta geçen bir yemeği mutfakta dene.
kitap|5|n|Bu ay bitirdiğin kitapları say, kendini tebrik et.
kitap|60|n|Bir kitap kafede kahve eşliğinde vakit geçir.
kitap|15|y|Yatmadan önce 10 sayfa oku, ekrandan daha iyi uyutur.
kitap|15|n|Uzun bir dergi yazısı oku.
kitap|15|n|Okuduğun kitabın yazarının başka kitaplarına göz at.
huzur|5|y|1 dakikalık nefes molası: 4 saniye al, 4 tut, 6 saniyede ver.
huzur|15|y|Çay demle, 10 dakika pencereden dışarı bak.
huzur|5|n|Şükür defterine bugün için 3 şey yaz.
huzur|15|y|Sevdiğin bir müziği aç, gözlerini kapatıp dinle.
huzur|15|y|Ilık bir duş al, sonra en rahat kıyafetlerini giy.
huzur|5|y|Telefonu başka bir odaya bırak, 15 dakika onsuz kal.
huzur|15|n|Kısa bir sessizlik molası: sadece nefesini izle.
huzur|60|y|Bugün erken yat. Uyku her şeyin ilacı.
huzur|15|y|Bir mum yak, ışıkları kıs.
huzur|15|n|Bitkileri sula, yapraklarının tozunu al.
huzur|5|y|Omuzlarını gevşet, boynunu yavaşça iki yana çevir.
huzur|15|n|Bir yıl sonraki kendine kısa bir mektup yaz.
huzur|15|y|Sevdiğin bir kokuyla odayı tazele.
huzur|60|n|Sahilde ya da parkta acele etmeden yürü, sadece etrafı izle.
huzur|15|y|Ilık bir ayak banyosu yap.
huzur|5|n|Seni üzen bir şeyi kâğıda yaz, sonra yırt at.
huzur|15|y|Gökyüzünü izle, bulutlarda şekiller ara.
huzur|15|n|Günlüğüne bugünü yaz.
huzur|60|y|Sevdiğin bir filmi battaniyenin altında izle.
huzur|5|y|Bir bardak su iç, yavaşça.
huzur|15|n|Dağınık bir köşeyi topla, zihnin de toparlanır.
huzur|15|y|Yağmur, dalga ya da kuş sesi aç, gözlerini kapat.
huzur|60|n|Telefonsuz bir saat geçir: sadece sen ve kendi işlerin.
huzur|15|n|Sevdiklerin için iyi dileklerde bulun.
huzur|5|y|Gözlerini kapat ve en mutlu anlarından birini hatırla.
huzur|15|y|Kendine bir yüz maskesi yap, biraz şımart kendini.
huzur|15|n|Bugün sana iyi gelen bir şeyi hatırla ve ona teşekkür et.
huzur|60|y|Öğleden sonra kısa bir şekerleme yap.
huzur|15|n|Pencereyi aç, odayı havalandır, temiz havayı içine çek.
huzur|5|y|Sevdiğin birinin fotoğrafına bak ve gülümse.
hareket|15|n|15 dakikalık bir yürüyüş yap.
hareket|5|n|5 dakika esneme hareketleri yap.
hareket|5|e|Sevdiğin bir şarkıyla dans et.
hareket|15|e|Merdivenleri birkaç kez in çık.
hareket|60|e|Uzun bir yürüyüşe ya da bisiklet turuna çık.
hareket|15|n|Kısa bir pilates ya da yoga videosuyla birlikte çalış.
hareket|5|y|Yerinde hafif esneme: kollar, bel, bacaklar.
hareket|15|e|İp atla ya da yerinde koş.
hareket|60|n|Yeni bir yürüyüş rotası keşfet.
hareket|15|n|Balkonda ya da bahçede hafif egzersiz yap.
hareket|5|n|Duvara yaslanıp 1 dakika duvar oturuşu yap.
hareket|15|y|Yavaş tempolu bir yürüyüşle akşam havası al.
hareket|60|e|Spor salonuna git, bugünkü programını tamamla.
hareket|15|n|Denge egzersizi: tek ayak üstünde durmayı dene.
hareket|5|e|20 squat yap, kan dolaşımın hızlansın.
hareket|15|n|Evde küçük bir devre kur: squat, şınav, plank.
hareket|60|n|Bir arkadaşınla yürüyüşe çık.
hareket|15|y|Yatmadan önce rahatlatıcı esneme yap.
hareket|5|n|Oturduğun yerden kalk, 5 dakika dolaş.
hareket|15|e|Tempolu bir çalma listesi aç ve hızlı yürü.
hareket|60|e|Doğada kısa bir yürüyüş rotası planla ve yap.
hareket|15|n|Duruş egzersizleri: omuzlar geride, karın içeride.
hareket|5|y|Bileklerini ve ayak bileklerini çevirerek gevşet.
hareket|15|n|Hafta sonu yürüyüşü için güzel bir yer araştır.
hareket|60|n|Yüzmeye git.
hareket|15|e|Kısa ve yoğun bir antrenman dene.
hareket|5|n|Pencere önünde 10 derin nefesle kollarını aç kapa.
hareket|15|n|Ev işlerini tempolu müzikle yap, egzersiz say.
hareket|60|n|Süleyman'la akşam yürüyüşüne çıkın.
hareket|15|n|Bir sonraki spor gününü planla, kıyafetini hazırla.
yaratici|15|n|Bugünün bir fotoğrafını çek: güzel bir ışık, küçük bir detay.
yaratici|15|n|Bir sayfa günlük yaz.
yaratici|15|n|Yeni bir örgü deseni çiz.
yaratici|60|n|Boyama kitabı ya da sulu boya ile bir şey boya.
yaratici|15|n|Telefonundaki fotoğraflardan küçük bir albüm yap.
yaratici|5|n|Bugünü üç kelimeyle anlat.
yaratici|60|e|Bir el işi projesi başlat: kolaj, dekupaj ya da takı.
yaratici|15|n|Kısa bir şiir ya da yazı yaz.
yaratici|15|n|Evde bir köşeyi yeniden dekore etmeyi planla.
yaratici|60|n|Bir hatıra kutusu hazırla: biletler, notlar, fotoğraflar.
yaratici|15|y|Mandala boya.
yaratici|5|n|Hayallerin için bir fikir yaz.
yaratici|15|n|Bir tebrik kartı tasarla, birine gönder.
yaratici|60|e|Saksıya yeni bir bitki dik.
yaratici|15|n|Sevdiğin şarkılardan bir çalma listesi oluştur.
yaratici|15|n|Yaptığın bir yemeğin güzel bir fotoğrafını çek.
yaratici|60|n|Güzel yazı ya da kaligrafi dene.
yaratici|15|n|Bir sonraki tatil için hayal listesi yap.
yaratici|5|n|Bugün gördüğün güzel bir şeyi çiz.
yaratici|15|n|Eski bir eşyaya yeni bir hayat ver: boya, süsle.
yaratici|60|n|Bir fotoğraf yürüyüşüne çık.
yaratici|15|y|Rahatlatıcı bir müzikle karalama yap.
yaratici|15|n|Bu yılki hedeflerini görsel bir listeye dök.
yaratici|60|n|Kendi tarif defterini süsle.
yaratici|15|n|Gelecekteki evinin hayalini bir kâğıda çiz.
yaratici|5|n|Bugün seni gülümseten bir şeyi not et.
yaratici|15|n|Bir hikâyeye başla: sadece ilk cümleyi yaz.
yaratici|60|e|Kendi mumunu ya da sabununu yapmayı dene.
yaratici|15|n|Sevdiğin renklerden küçük bir renk paleti oluştur.
yaratici|15|n|Bu haftanın en güzel anını anı defterine yaz.
ev|5|n|Tek bir çekmeceyi düzenle.
ev|15|n|Gardırobunda giymediğin kıyafetleri ayır.
ev|5|y|Bitkileri sula.
ev|15|n|Bir rafın tozunu al, yeniden diz.
ev|60|n|Mevsimlik kıyafetleri değiştir.
ev|15|n|Banyo dolabını düzenle.
ev|5|n|Masanın üstünü topla.
ev|15|n|Bağışlanacak eşyalar için bir kutu hazırla.
ev|60|e|Bir odayı müzik eşliğinde baştan sona temizle.
ev|15|n|Yatak takımlarını değiştir, temiz çarşaf keyfi.
ev|5|n|Çantanı boşalt ve düzenle.
ev|15|n|Fotoğraflarını yedekle.
ev|15|n|Evde bir köşenin yerini değiştir, yeni bir düzen dene.
ev|60|n|Balkonu düzenle, küçük bir oturma köşesi kur.
ev|5|y|Bir mum ya da oda kokusu yak.
ev|15|n|Ayakkabılığı düzenle.
ev|15|n|Faturaları ve belgeleri dosyala.
ev|60|n|Kileri ya da depoyu düzenle.
ev|5|n|Buzdolabının kapağını sil.
ev|15|n|Telefondaki gereksiz fotoğrafları sil, yer aç.
ev|15|y|Televizyon karşısında çamaşırları katla.
ev|60|e|Pencereleri sil, ev aydınlansın.
ev|5|n|Yarın giyeceğin kıyafeti hazırla.
ev|15|n|Takılarını düzenle.
ev|15|n|Evde bozuk olan küçük bir şeyi tamir et ya da listeye yaz.
ev|60|n|Kitaplığı baştan düzenle.
ev|5|n|Ev ihtiyaçlarını alışveriş listesine ekle.
ev|15|n|Havluları ve nevresimleri katlayıp düzenle.
ev|15|n|Kabloları topla, şarj köşesi oluştur.
ev|5|y|Yatağını topla, oda bir anda düzelir.
sevdikler|5|n|Anneni ara.
sevdikler|5|n|Uzun zamandır konuşmadığın bir arkadaşına mesaj at.
sevdikler|15|n|Yakınlarının doğum günlerini takvime ekle.
sevdikler|15|n|Bir arkadaşınla görüntülü konuş.
sevdikler|60|n|Sevdiğin biriyle kahve içmeye çık.
sevdikler|5|n|Kardeşine ya da kuzenine güzel bir mesaj gönder.
sevdikler|15|n|Eski bir fotoğrafı bul ve fotoğraftaki kişiye gönder.
sevdikler|60|n|Bir yakınını ziyaret et.
sevdikler|15|n|Bir arkadaşına küçük bir sürpriz düşün.
sevdikler|5|y|Sevdiğin birine sadece "seni düşündüm" yaz.
sevdikler|15|n|Babanı ara, hâl hatır sor.
sevdikler|60|e|Akşam küçük bir misafirlik ayarla.
sevdikler|15|n|Komşuna bir tabak kurabiye ya da yemek götür.
sevdikler|5|n|Bir arkadaşının paylaşımına içten bir yorum yaz.
sevdikler|15|n|Uzaktaki bir akrabana sesli mesaj gönder.
sevdikler|60|n|Aileyle bir piknik ya da yemek planla.
sevdikler|15|n|Bir arkadaşına bir kitap ya da tarif öner.
sevdikler|5|n|Aile grubuna herkese güzel bir gün dile.
sevdikler|15|n|Yaşlı bir akrabanı ara, biraz sohbet et.
sevdikler|60|n|Bir arkadaşınla örgü ya da mutfak buluşması yap.
sevdikler|15|n|Sana iyilik yapmış birine teşekkür mesajı yaz.
sevdikler|5|y|Sevdiğin birinin eski bir sesli mesajını dinle.
sevdikler|15|n|Bir arkadaşınla eski güzel bir anıyı konuş.
sevdikler|60|n|Annen ya da bir arkadaşınla alışverişe çık.
sevdikler|15|n|Birine el yazısıyla küçük bir not yaz.
sevdikler|5|n|Yakın bir arkadaşını hafta sonu için davet et.
sevdikler|15|n|Bir arkadaşının derdini dinle, sadece dinle.
sevdikler|60|n|Aile fotoğraflarından bir albüm hazırla.
sevdikler|15|n|Bir yakınına tarif sor, birlikte yapmayı planla.
sevdikler|5|n|Sevdiğin birine bir şarkı gönder.
biz|5|n|Süleyman'a bir mesaj yaz.
biz|15|n|Birlikte yapılacaklar listesine bir fikir ekle.
biz|60|n|Birlikte akşam yemeği hazırlayın.
biz|15|n|Bir sonraki ortak boş gününüzü planlayın.
biz|60|n|Birlikte bir film seçin ve izleyin.
biz|15|n|Eski fotoğraflarınıza birlikte bakın.
biz|60|e|Birlikte yürüyüşe çıkın.
biz|15|n|Bir sonraki tatil için hayal kurun: nereye gidelim?
biz|5|y|Süleyman'a "akşam ne yiyelim?" diye sor. Cevap büyük ihtimalle "fark etmez" olacak.
biz|60|n|Birlikte yeni bir tarif deneyin.
biz|15|n|Birlikte bir oyun oynayın: tavla, kart ya da kelime oyunu.
biz|15|n|Birbirinize günün en güzel anını anlatın.
biz|60|n|Sahilde ya da parkta yürüyün.
biz|15|y|Birlikte çay için, telefonlar uzakta.
biz|15|n|Birlikte ortak bir çalma listesi oluşturun.
biz|60|n|Kahvaltıya dışarı çıkın.
biz|5|n|Süleyman'a sarıl. Neden diye sorarsa "uygulama söyledi" de.
biz|15|n|Bu ay için birlikte bir hedef koyun.
biz|60|e|Evde birlikte küçük bir değişiklik yapın.
biz|15|n|Birbirinize sevdiğiniz üç özelliği söyleyin.
biz|60|n|Birlikte bir müze ya da sergiye gidin.
biz|15|n|Bir sonraki yıldönümü için fikir toplayın.
biz|15|y|Balkonda oturun, sadece sohbet edin.
biz|60|n|Birlikte bir kamp ya da gezi planlayın.
biz|15|n|Bugün Süleyman'ı dinlediğini kanıtla. Ya da onun seni dinlediğini sına.
biz|15|n|Gelecek ayın nöbet listelerine birlikte bakın.
biz|60|n|Birlikte evde pizza ya da pide yapın.
biz|5|n|Süleyman'a ikinizin bir fotoğrafını gönder.
biz|15|n|Birbirinize bir soru sorun: "Çocukken en sevdiğin oyun neydi?"
biz|60|n|Birlikte gün batımını izlemeye gidin.
ogren|15|n|Merak ettiğin bir konuda kısa bir belgesel izle.
ogren|15|n|Yeni bir dilde beş kelime öğren.
ogren|15|n|İlham veren bir konuşma dinle.
ogren|5|n|Yeni bir kelime öğren ve bugün bir cümlede kullan.
ogren|60|n|Merak ettiğin bir konuda çevrimiçi bir derse başla.
ogren|15|n|Bir bulmaca ya da sudoku çöz.
ogren|15|n|Bir podcast bölümü dinle.
ogren|60|e|Yeni bir hobi araştır: seramik, ebru, bahçecilik.
ogren|15|n|Bir tarih olayı hakkında okuma yap.
ogren|5|n|Telefonunda işini kolaylaştıracak yeni bir özellik keşfet.
ogren|15|n|Bir bitkinin nasıl bakıldığını öğren.
ogren|15|n|Sağlıklı beslenme üzerine güvenilir bir yazı oku.
ogren|60|n|Yaşadığın şehrin hiç gitmediğin bir yerini keşfet.
ogren|15|n|Bir satranç bulmacası çöz.
ogren|15|n|Örgünün tarihine dair bir yazı oku.
ogren|5|n|Bugün yeni bir bilgi öğren, akşam Süleyman'a anlat.
ogren|15|n|Bir kelime oyunu oyna.
ogren|60|n|Bir müzik aleti öğrenmeyi düşün, ilk ders videosunu izle.
ogren|15|n|Telefonla güzel fotoğraf çekmenin püf noktalarını öğren.
ogren|15|n|İlk yardım bilgilerini tazele.
ogren|60|e|Yakınlarda bir yemek atölyesi araştır.
ogren|15|n|Uzay ya da doğa hakkında kısa bir video izle.
ogren|5|n|Bir atasözünün nereden geldiğini araştır.
ogren|15|n|Bir ülkenin mutfağını araştır, bir tarif seç.
ogren|15|n|Bir hafıza oyunu oyna.
ogren|60|n|Bir müzeyi sanal olarak gez.
ogren|15|n|Bir bilim insanının ya da sanatçının hayatını oku.
ogren|15|n|Kısa bir zihin egzersizi yap: 100'den geriye yedişer say.
ogren|5|n|Sevdiğin bir yemeğin hikâyesini araştır.
ogren|15|n|Bütçe ve tasarruf üzerine bir yazı oku.
`;
const ONERILER = ONERILER_HAM.trim().split("\n").map((s, i) => {
  const [kat, sure, enerji, metin] = s.split("|");
  return { id: "o" + i, kat, sure: +sure, enerji, metin };
});

/* ---------- Tarifler ----------
   Malzeme biçimi: "miktar birim ad|reyon"  (reyon: S sebze-meyve, E et-tavuk-balık, K süt-kahvaltılık,
   B bakliyat-tahıl-un, H baharat-sos-yağ, F fırın-ekmek, D diğer)
   Etiketler: corba, kahvalti, ana, sebze, bakliyat, salata, hamur, tatli, atistirmalik, nobet, spor, pratik, misafir */
const T = (ad, etiket, porsiyon, sure, malz, adim) => ({ ad, etiket: etiket.split(","), porsiyon, sure, malz: malz.split(";").map((m) => m.trim()), adim: adim.split("|").map((a) => a.trim()) });
const TARIFLER_HAM = [
  T("Mercimek Çorbası", "corba,pratik,nobet", 4, 35, "1.5 su bardağı kırmızı mercimek|B;1 adet soğan|S;1 adet havuç|S;1 adet patates|S;1 yemek kaşığı tereyağı|K;1 yemek kaşığı un|B;6 su bardağı sıcak su|D;1 tatlı kaşığı tuz|H;1 çay kaşığı kimyon|H;1 adet limon|S", "Soğan, havuç ve patatesi küp küp doğra.|Tereyağında soğanı kavur, unu ekleyip bir dakika çevir.|Sebzeleri, yıkanmış mercimeği ve sıcak suyu ekle; kısık ateşte 25 dakika pişir.|Blenderdan geçir, tuz ve kimyonu ekleyip iki dakika daha kaynat.|Limonla servis et."),
  T("Ezogelin Çorbası", "corba,misafir", 5, 40, "1 su bardağı kırmızı mercimek|B;0.25 su bardağı bulgur|B;0.25 su bardağı pirinç|B;1 adet soğan|S;1 yemek kaşığı salça|H;2 yemek kaşığı tereyağı|K;1 yemek kaşığı kuru nane|H;1 çay kaşığı pul biber|H;7 su bardağı su|D;1 tatlı kaşığı tuz|H", "Soğanı ince doğra, tereyağında kavur, salçayı ekle.|Yıkanmış mercimek, bulgur ve pirinci ekle, suyu ilave et.|Kısık ateşte bakliyatlar dağılana kadar 30 dakika pişir.|Tuzunu ekle; ayrı bir tavada naneyi ve pul biberi tereyağında gezdirip çorbanın üstüne dök."),
  T("Yayla Çorbası", "corba,pratik", 4, 30, "0.5 su bardağı pirinç|B;1.5 su bardağı yoğurt|K;1 adet yumurta sarısı|K;1 yemek kaşığı un|B;5 su bardağı su|D;1 yemek kaşığı tereyağı|K;1 yemek kaşığı kuru nane|H;1 tatlı kaşığı tuz|H", "Pirinci suyla yumuşayana kadar haşla.|Yoğurt, yumurta sarısı ve unu çırp; birkaç kepçe sıcak suyla ılındır.|Karışımı tencereye yavaşça ekle, sürekli karıştırarak kaynat.|Tuzunu ayarla; tereyağında nane yakıp üstüne gezdir."),
  T("Domates Çorbası", "corba,pratik", 4, 25, "4 adet domates|S;1 yemek kaşığı salça|H;2 yemek kaşığı un|B;2 yemek kaşığı tereyağı|K;4 su bardağı su|D;1 su bardağı süt|K;1 tatlı kaşığı tuz|H;50 g kaşar peyniri|K", "Domatesleri rendele.|Tereyağında unu kavur, salçayı ekle.|Domates ve suyu ekleyip 15 dakika pişir.|Sütü ekle, bir taşım kaynat; tuzunu ayarla.|Rendelenmiş kaşarla servis et."),
  T("Sebze Çorbası", "corba,spor,nobet", 5, 35, "1 adet havuç|S;1 adet patates|S;1 adet kabak|S;1 adet soğan|S;0.5 su bardağı bezelye|S;1 yemek kaşığı zeytinyağı|H;1 yemek kaşığı salça|H;6 su bardağı su|D;1 tatlı kaşığı tuz|H", "Tüm sebzeleri küçük küp doğra.|Zeytinyağında soğanı kavur, salçayı ekle.|Sebzeleri ve suyu ekleyip 25 dakika pişir.|İstersen blenderdan geçir, tuzunu ayarla."),
  T("Tavuk Suyu Şehriye Çorbası", "corba,nobet,spor", 4, 30, "1 adet tavuk göğsü|E;0.5 su bardağı arpa şehriye|B;1 adet havuç|S;6 su bardağı su|D;1 yemek kaşığı tereyağı|K;1 adet limon|S;1 tatlı kaşığı tuz|H", "Tavuğu suda 20 dakika haşla, çıkarıp didikle.|Suyu süz; rendelenmiş havucu ve tereyağını ekle.|Şehriyeyi ekleyip 8 dakika pişir.|Tavuğu geri koy, tuz ve limonla servis et."),
  T("Mantar Çorbası", "corba,misafir", 4, 30, "300 g mantar|S;1 adet soğan|S;2 yemek kaşığı tereyağı|K;2 yemek kaşığı un|B;4 su bardağı su|D;1 su bardağı süt|K;1 tatlı kaşığı tuz|H;1 çay kaşığı karabiber|H", "Mantar ve soğanı ince doğra.|Tereyağında soğanı ve mantarı suyunu çekene kadar sotele.|Unu ekleyip kavur; suyu ekle ve 15 dakika pişir.|Sütü ekle, blenderdan geçir; tuz ve karabiberle tatlandır."),
  T("Brokoli Çorbası", "corba,spor", 4, 25, "1 adet brokoli|S;1 adet patates|S;1 adet soğan|S;1 yemek kaşığı zeytinyağı|H;4 su bardağı su|D;1 su bardağı süt|K;1 tatlı kaşığı tuz|H", "Brokoliyi çiçeklerine ayır, patates ve soğanı doğra.|Zeytinyağında soğanı kavur, sebzeleri ve suyu ekle.|20 dakika pişir, sütü ekleyip blenderdan geçir.|Tuzunu ayarla."),
  T("Balkabağı Çorbası", "corba,misafir", 4, 35, "500 g balkabağı|S;1 adet soğan|S;1 adet havuç|S;1 yemek kaşığı tereyağı|K;4 su bardağı su|D;0.5 su bardağı süt|K;1 tatlı kaşığı tuz|H;1 çay kaşığı zencefil|H", "Balkabağı, soğan ve havucu doğra.|Tereyağında soğanı kavur, sebzeleri ve suyu ekle.|Yumuşayana kadar 25 dakika pişir.|Süt ve zencefili ekleyip blenderdan geçir, tuzunu ayarla."),
  T("Tarhana Çorbası", "corba,pratik", 4, 20, "4 yemek kaşığı tarhana|B;1 yemek kaşığı salça|H;1 yemek kaşığı tereyağı|K;5 su bardağı su|D;1 çay kaşığı tuz|H", "Tarhanayı bir su bardağı soğuk suda 10 dakika beklet.|Tereyağında salçayı kavur, kalan suyu ekle.|Tarhanayı ekleyip sürekli karıştırarak 10 dakika pişir.|Tuzunu ayarla."),
  T("Menemen", "kahvalti,pratik", 2, 15, "2 adet domates|S;2 adet sivri biber|S;3 adet yumurta|K;1 yemek kaşığı tereyağı|K;1 çay kaşığı tuz|H;1 çay kaşığı pul biber|H", "Biberleri doğrayıp tereyağında sotele.|Rendelenmiş domatesi ekleyip suyunu çekene kadar pişir.|Yumurtaları kırıp hafifçe karıştır; tuz ve pul biberle tatlandır."),
  T("Peynirli Omlet", "kahvalti,pratik,spor", 1, 10, "3 adet yumurta|K;40 g beyaz peynir|K;1 yemek kaşığı süt|K;1 tatlı kaşığı tereyağı|K;1 tutam maydanoz|S", "Yumurtaları sütle çırp.|Tavada tereyağını erit, yumurtayı dök.|Kenarlar pişince ufalanmış peynir ve maydanozu ekle, ikiye katla."),
  T("Yulaf Lapası", "kahvalti,spor,pratik", 1, 10, "0.5 su bardağı yulaf|B;1 su bardağı süt|K;1 adet muz|S;1 tatlı kaşığı bal|K;1 yemek kaşığı ceviz|D;1 çay kaşığı tarçın|H", "Yulaf ve sütü küçük bir tencerede kısık ateşte 5 dakika pişir.|Ezilmiş muzun yarısını ekle.|Kaseye al; kalan muz, ceviz, bal ve tarçınla süsle."),
  T("Çılbır", "kahvalti,misafir", 2, 15, "4 adet yumurta|K;1 su bardağı yoğurt|K;1 diş sarımsak|S;1 yemek kaşığı tereyağı|K;1 çay kaşığı pul biber|H;1 yemek kaşığı sirke|H", "Yoğurdu ezilmiş sarımsakla karıştırıp tabaklara yay.|Kaynayan sirkeli suda yumurtaları 3 dakika poşe et.|Yumurtaları yoğurdun üstüne al.|Tereyağında pul biberi gezdirip üstüne dök."),
  T("Patatesli Yumurta", "kahvalti,pratik", 2, 20, "2 adet patates|S;3 adet yumurta|K;1 adet soğan|S;2 yemek kaşığı zeytinyağı|H;1 çay kaşığı tuz|H;1 çay kaşığı kırmızı toz biber|H", "Patatesleri küçük küp doğra, zeytinyağında kapağı kapalı yumuşat.|Soğanı ekleyip birlikte kavur.|Yumurtaları kır, baharatları ekle ve pişir."),
  T("Peynirli Gözleme", "kahvalti,hamur,misafir", 3, 25, "3 adet hazır yufka|F;200 g beyaz peynir|K;1 demet maydanoz|S;1 su bardağı süt|K;1 adet yumurta|K;2 yemek kaşığı tereyağı|K", "Peyniri ezip ince kıyılmış maydanozla karıştır.|Süt ve yumurtayı çırp.|Yufkayı dörde kesip sütlü karışımla nemlendir, ortasına harç koyup zarf gibi kapat.|Yağsız tavada iki yüzünü pişir, tereyağı sür."),
  T("Kaşarlı Tost", "kahvalti,pratik,nobet", 1, 10, "2 dilim tam buğday ekmeği|F;60 g kaşar peyniri|K;2 dilim domates|S;1 tatlı kaşığı tereyağı|K", "Ekmeklerin arasına kaşar ve domatesi koy.|Dış yüzlerine az tereyağı sür.|Tost makinesinde ya da tavada kaşar eriyene kadar pişir."),
  T("Muzlu Yulaflı Smoothie", "kahvalti,spor,pratik", 1, 5, "1 adet muz|S;3 yemek kaşığı yulaf|B;1 su bardağı süt|K;1 yemek kaşığı fıstık ezmesi|D;1 çay kaşığı tarçın|H", "Tüm malzemeleri blendera koy.|Pürüzsüz olana kadar çek.|Hemen servis et."),
  T("Sigara Böreği", "kahvalti,hamur,misafir", 4, 30, "3 adet hazır yufka|F;200 g beyaz peynir|K;0.5 demet maydanoz|S;1 su bardağı sıvı yağ|H", "Yufkaları üçgen dilimlere kes.|Peyniri ezip maydanozla karıştır.|Geniş kenara harç koy, kenarları içe katlayıp sigara şeklinde sar; ucunu suyla yapıştır.|Kızgın yağda iki yüzü kızarana kadar kızart."),
  T("Yulaflı Pankek", "kahvalti,spor", 2, 15, "1 su bardağı yulaf|B;1 adet muz|S;2 adet yumurta|K;0.5 su bardağı süt|K;1 çay kaşığı kabartma tozu|B;1 tatlı kaşığı bal|K", "Yulafı blenderda un haline getir.|Muz, yumurta, süt ve kabartma tozunu ekleyip çek.|Yapışmaz tavada küçük pankekler pişir.|Bal ve meyveyle servis et."),
  T("Tavuk Sote", "ana,pratik,nobet,spor", 4, 30, "500 g tavuk göğsü|E;2 adet sivri biber|S;1 adet kırmızı biber|S;1 adet soğan|S;2 adet domates|S;2 yemek kaşığı zeytinyağı|H;1 tatlı kaşığı tuz|H;1 çay kaşığı karabiber|H", "Tavuğu kuşbaşı doğra, zeytinyağında suyunu çekene kadar sotele.|Soğan ve biberleri ekleyip kavur.|Doğranmış domatesi ve baharatları ekle, 10 dakika pişir."),
  T("Fırında Tavuk ve Patates", "ana,misafir", 4, 60, "8 adet tavuk baget|E;4 adet patates|S;2 yemek kaşığı zeytinyağı|H;1 yemek kaşığı salça|H;1 tatlı kaşığı kekik|H;1 tatlı kaşığı tuz|H;1 çay kaşığı pul biber|H", "Zeytinyağı, salça ve baharatları karıştır.|Tavuk ve elma dilim patatesleri bu sosla harmanla.|Tepsiye diz, önceden ısıtılmış 200 derece fırında 50 dakika pişir."),
  T("Izgara Tavuk Göğsü", "ana,spor,nobet,pratik", 2, 20, "2 adet tavuk göğsü|E;2 yemek kaşığı yoğurt|K;1 yemek kaşığı zeytinyağı|H;1 diş sarımsak|S;1 tatlı kaşığı kekik|H;1 çay kaşığı tuz|H", "Tavuğu yoğurt, zeytinyağı, sarımsak ve baharatlarla en az 15 dakika marine et.|Döküm tavayı iyice ısıt.|Tavukları her yüzü 6–7 dakika pişir, dinlendirip dilimle."),
  T("Tavuklu Pilav", "ana,nobet", 4, 40, "1 adet tavuk göğsü|E;2 su bardağı pirinç|B;3 su bardağı tavuk suyu|D;2 yemek kaşığı tereyağı|K;1 tatlı kaşığı tuz|H;1 çay kaşığı karabiber|H", "Tavuğu haşlayıp didikle, suyunu sakla.|Pirinci ılık tuzlu suda bekletip süz.|Tereyağında pirinci kavur, sıcak tavuk suyunu ekle.|Kısık ateşte suyunu çekene kadar pişir, tavukları üstüne koyup demlendir."),
  T("Kıymalı Patates Yemeği", "ana,pratik", 4, 40, "250 g kıyma|E;4 adet patates|S;1 adet soğan|S;1 yemek kaşığı salça|H;2 su bardağı sıcak su|D;1 yemek kaşığı sıvı yağ|H;1 tatlı kaşığı tuz|H", "Soğanı yağda kavur, kıymayı ekleyip suyunu çekene kadar pişir.|Salçayı ekle, küp doğranmış patatesleri ilave et.|Sıcak suyu ve tuzu ekleyip patatesler yumuşayana kadar pişir."),
  T("Izgara Köfte", "ana,misafir,nobet", 4, 30, "500 g dana kıyma|E;1 adet soğan|S;1 dilim bayat ekmek içi|F;1 adet yumurta|K;1 tatlı kaşığı tuz|H;1 tatlı kaşığı kimyon|H;1 çay kaşığı karabiber|H", "Soğanı rendele, suyunu sık.|Tüm malzemeleri iyice yoğur, 15 dakika buzdolabında dinlendir.|Köfte şekli ver, ızgara tavada her yüzü 4–5 dakika pişir."),
  T("Fırında Köfte Patates", "ana,misafir", 4, 55, "500 g kıyma|E;3 adet patates|S;2 adet domates|S;3 adet sivri biber|S;1 adet soğan|S;1 yemek kaşığı salça|H;1 tatlı kaşığı tuz|H;1 tatlı kaşığı kimyon|H", "Kıymayı rendelenmiş soğan ve baharatlarla yoğurup köfte yap.|Tepsiye köfte, patates, domates ve biberi sırayla diz.|Salçayı bir su bardağı suyla açıp üstüne dök.|200 derece fırında 40 dakika pişir."),
  T("Karnıyarık", "ana,misafir", 4, 60, "4 adet patlıcan|S;250 g kıyma|E;1 adet soğan|S;2 adet domates|S;2 adet sivri biber|S;1 yemek kaşığı salça|H;1 su bardağı sıvı yağ|H;1 tatlı kaşığı tuz|H", "Patlıcanları alacalı soy, tuzlu suda beklet, kurulayıp kızart.|Soğanı kavur, kıymayı ekle; doğranmış domates ve biberle pişir.|Patlıcanları ortadan yarıp iç harcı doldur, üstlerine domates ve biber koy.|Salçalı suyu tepsiye ekle, 180 derece fırında 25 dakika pişir."),
  T("Etli Nohut", "ana,bakliyat,nobet", 5, 70, "2 su bardağı nohut|B;250 g kuşbaşı et|E;1 adet soğan|S;1 yemek kaşığı salça|H;2 yemek kaşığı tereyağı|K;5 su bardağı sıcak su|D;1 tatlı kaşığı tuz|H", "Nohudu bir gece önceden ıslat.|Eti tereyağında suyunu çekene kadar kavur, soğanı ekle.|Salçayı, süzülmüş nohudu ve sıcak suyu ekle.|Düdüklüde 30 dakika ya da tencerede yumuşayana kadar pişir; tuzunu ayarla."),
  T("Orman Kebabı", "ana,misafir", 4, 80, "500 g kuşbaşı et|E;2 adet patates|S;2 adet havuç|S;1 su bardağı bezelye|S;1 adet soğan|S;1 yemek kaşığı salça|H;2 yemek kaşığı tereyağı|K;1 tatlı kaşığı tuz|H", "Eti tereyağında kavur, soğanı ekle.|Salçayı ve az su ekleyip et yumuşayana kadar pişir.|Küp doğranmış patates, havuç ve bezelyeyi ekle.|Sebzeler yumuşayana kadar pişir, tuzunu ayarla."),
  T("Tavuklu Wrap", "ana,nobet,pratik,spor", 2, 15, "2 adet lavaş|F;1 adet tavuk göğsü|E;1 adet domates|S;1 adet salatalık|S;4 yaprak marul|S;2 yemek kaşığı yoğurt|K;1 çay kaşığı tuz|H", "Tavuğu ince şerit doğra, tavada pişir, tuzla.|Lavaşa yoğurt sür, marul, domates ve salatalığı diz.|Tavuğu ekleyip sıkıca sar, ikiye kes.|Nöbet kutusu için streç filme sar."),
  T("Hünkâr Beğendi", "ana,misafir", 4, 80, "500 g kuşbaşı et|E;4 adet patlıcan|S;1 adet soğan|S;1 yemek kaşığı salça|H;2 yemek kaşığı tereyağı|K;2 yemek kaşığı un|B;1.5 su bardağı süt|K;60 g kaşar peyniri|K;1 tatlı kaşığı tuz|H", "Eti soğan ve salçayla tereyağında kavurup az suyla yumuşayana kadar pişir.|Patlıcanları közle, kabuğunu soy, kıy.|Tereyağında unu kavur, patlıcanı ekle; sütü azar azar ekleyip koyulaştır, kaşarı kat.|Beğendiyi tabağa yay, etli yemeği ortasına koy."),
  T("Fırında Somon", "ana,spor,misafir", 2, 25, "2 dilim somon|E;1 adet limon|S;1 yemek kaşığı zeytinyağı|H;1 diş sarımsak|S;1 çay kaşığı dereotu|H;1 çay kaşığı tuz|H", "Fırını 200 dereceye ısıt.|Somonu yağlı kâğıda koy; zeytinyağı, sarımsak, limon suyu ve dereotunu sür.|15–18 dakika pişir, limon dilimiyle servis et."),
  T("Zeytinyağlı Taze Fasulye", "sebze,nobet", 4, 50, "500 g taze fasulye|S;1 adet soğan|S;2 adet domates|S;0.25 su bardağı zeytinyağı|H;1 tatlı kaşığı şeker|H;1 tatlı kaşığı tuz|H;0.5 su bardağı sıcak su|D", "Fasulyeleri ayıklayıp doğra.|Zeytinyağında soğanı kavur, fasulyeyi ekleyip çevir.|Rendelenmiş domates, şeker, tuz ve suyu ekle.|Kısık ateşte 40 dakika pişir, soğuk servis et."),
  T("Yoğurtlu Ispanak", "sebze,pratik", 4, 30, "1 kg ıspanak|S;1 adet soğan|S;0.25 su bardağı pirinç|B;1 yemek kaşığı salça|H;2 yemek kaşığı zeytinyağı|H;1 tatlı kaşığı tuz|H;1 su bardağı yoğurt|K", "Ispanağı iyice yıkayıp doğra.|Zeytinyağında soğanı kavur, salçayı ekle.|Ispanak ve pirinci ekle, az suyla 20 dakika pişir.|Sarımsaklı yoğurtla servis et."),
  T("Kabak Mücver", "sebze,misafir,nobet", 4, 30, "3 adet kabak|S;2 adet yumurta|K;100 g beyaz peynir|K;0.5 demet dereotu|S;4 yemek kaşığı un|B;1 tatlı kaşığı tuz|H", "Kabakları rendele, tuzla, suyunu iyice sık.|Yumurta, peynir, dereotu ve unla karıştır.|Az yağlı tavada kaşıkla dökerek iki yüzünü pişir ya da fırında 200 derecede 25 dakika pişir."),
  T("Türlü", "sebze,nobet", 5, 60, "1 adet patlıcan|S;2 adet kabak|S;2 adet patates|S;1 su bardağı taze fasulye|S;2 adet sivri biber|S;2 adet domates|S;1 adet soğan|S;0.25 su bardağı zeytinyağı|H;1 tatlı kaşığı tuz|H", "Tüm sebzeleri iri küp doğra.|Zeytinyağında soğanı kavur.|Sertten yumuşağa doğru sebzeleri ekle, domates ve tuzu koy.|Az suyla kısık ateşte 40 dakika pişir."),
  T("Fırında Sebze", "sebze,spor,pratik", 3, 40, "1 adet kabak|S;1 adet kırmızı biber|S;1 adet soğan|S;2 adet havuç|S;200 g mantar|S;2 yemek kaşığı zeytinyağı|H;1 tatlı kaşığı kekik|H;1 çay kaşığı tuz|H", "Sebzeleri iri doğra.|Zeytinyağı, kekik ve tuzla harmanla.|Tepsiye yay, 200 derece fırında 30 dakika pişir."),
  T("Zeytinyağlı Pırasa", "sebze", 4, 45, "1 kg pırasa|S;1 adet havuç|S;2 yemek kaşığı pirinç|B;0.25 su bardağı zeytinyağı|H;1 adet limon|S;1 tatlı kaşığı şeker|H;1 tatlı kaşığı tuz|H", "Pırasaları halka doğra, yıka.|Zeytinyağında havucu ve pırasayı çevir.|Pirinç, şeker, tuz ve bir su bardağı suyu ekle.|35 dakika pişir, limonla soğuk servis et."),
  T("Bezelye Yemeği", "sebze,pratik", 4, 35, "500 g bezelye|S;1 adet havuç|S;1 adet patates|S;1 adet soğan|S;1 yemek kaşığı salça|H;2 yemek kaşığı zeytinyağı|H;1 tatlı kaşığı tuz|H", "Soğanı zeytinyağında kavur, salçayı ekle.|Küp doğranmış havuç ve patatesi ekle.|Bezelye, tuz ve bir su bardağı sıcak suyu ekleyip 25 dakika pişir."),
  T("Zeytinyağlı Biber Dolma", "sebze,misafir", 5, 60, "10 adet dolmalık biber|S;1.5 su bardağı pirinç|B;2 adet soğan|S;0.5 su bardağı zeytinyağı|H;1 yemek kaşığı kuş üzümü|D;1 yemek kaşığı dolmalık fıstık|D;1 tatlı kaşığı nane|H;1 tatlı kaşığı tuz|H", "Soğanı zeytinyağında kavur, fıstık ve pirinci ekle.|Kuş üzümü, baharatlar ve yarım su bardağı suyu ekle, suyunu çekene kadar pişir.|Biberleri iç harçla doldur, tencereye diz.|Üzerini geçmeyecek kadar sıcak su ekleyip 35 dakika pişir."),
  T("Fırında Karnabahar", "sebze,spor", 3, 35, "1 adet karnabahar|S;2 yemek kaşığı zeytinyağı|H;1 tatlı kaşığı kırmızı toz biber|H;1 çay kaşığı kimyon|H;1 çay kaşığı tuz|H;1 su bardağı yoğurt|K", "Karnabaharı çiçeklerine ayır.|Zeytinyağı ve baharatlarla harmanla.|200 derece fırında 30 dakika kızarana kadar pişir.|Yoğurtla servis et."),
  T("Patlıcan Musakka", "ana,misafir", 4, 60, "3 adet patlıcan|S;250 g kıyma|E;1 adet soğan|S;2 adet domates|S;2 adet sivri biber|S;1 yemek kaşığı salça|H;1 tatlı kaşığı tuz|H", "Patlıcanları dilimleyip tuzlu suda beklet, kurula, fırında ya da tavada pişir.|Kıymayı soğanla kavur, domates ve biberi ekle.|Tepsiye patlıcan ve kıymalı harcı kat kat diz.|Salçalı suyu ekleyip 180 derece fırında 25 dakika pişir."),
  T("Kuru Fasulye", "bakliyat,nobet", 5, 90, "2 su bardağı kuru fasulye|B;1 adet soğan|S;1 yemek kaşığı salça|H;2 yemek kaşığı tereyağı|K;5 su bardağı sıcak su|D;1 tatlı kaşığı tuz|H;1 çay kaşığı pul biber|H", "Fasulyeyi bir gece önceden ıslat, haşlayıp süz.|Tereyağında soğanı kavur, salçayı ekle.|Fasulyeyi ve sıcak suyu ekle.|Kısık ateşte fasulyeler yumuşayana kadar pişir, tuzunu ayarla."),
  T("Nohut Yemeği", "bakliyat,spor", 4, 60, "2 su bardağı haşlanmış nohut|B;1 adet soğan|S;1 adet kırmızı biber|S;1 yemek kaşığı salça|H;2 yemek kaşığı zeytinyağı|H;2 su bardağı sıcak su|D;1 tatlı kaşığı tuz|H", "Zeytinyağında soğan ve biberi kavur.|Salçayı ekle, nohudu ilave et.|Sıcak suyu ve tuzu ekleyip 20 dakika pişir."),
  T("Bulgur Pilavı", "bakliyat,pratik,nobet", 4, 30, "2 su bardağı pilavlık bulgur|B;1 adet soğan|S;2 adet sivri biber|S;1 yemek kaşığı salça|H;2 yemek kaşığı tereyağı|K;3.5 su bardağı sıcak su|D;1 tatlı kaşığı tuz|H", "Tereyağında soğan ve biberi kavur, salçayı ekle.|Bulguru ekleyip iki dakika çevir.|Sıcak su ve tuzu ekle, kısık ateşte suyunu çekene kadar pişir.|10 dakika demlendir."),
  T("Pirinç Pilavı", "bakliyat,pratik", 4, 30, "2 su bardağı pirinç|B;2 yemek kaşığı tereyağı|K;3 su bardağı sıcak su|D;1 tatlı kaşığı tuz|H;2 yemek kaşığı tel şehriye|B", "Pirinci ılık tuzlu suda 20 dakika bekletip süz.|Tereyağında şehriyeyi kızart, pirinci ekleyip kavur.|Sıcak su ve tuzu ekle, suyunu çekene kadar kısık ateşte pişir.|Kâğıt havluyla örtüp 10 dakika demlendir."),
  T("Mercimek Köftesi", "bakliyat,misafir,nobet", 6, 45, "1.5 su bardağı kırmızı mercimek|B;1 su bardağı ince bulgur|B;1 adet soğan|S;1 yemek kaşığı salça|H;0.25 su bardağı zeytinyağı|H;1 demet maydanoz|S;4 adet taze soğan|S;1 tatlı kaşığı kimyon|H;1 tatlı kaşığı tuz|H", "Mercimeği 3 su bardağı suyla dağılana kadar haşla.|Ocaktan alıp bulguru ekle, kapağını kapatıp 20 dakika beklet.|Zeytinyağında soğanı ve salçayı kavurup karışıma ekle.|Yeşillikler ve baharatlarla yoğur, köfte şekli ver."),
  T("Kısır", "bakliyat,misafir,nobet", 6, 30, "2 su bardağı ince bulgur|B;1.5 su bardağı sıcak su|D;2 yemek kaşığı salça|H;0.5 su bardağı zeytinyağı|H;1 demet maydanoz|S;5 adet taze soğan|S;2 yemek kaşığı nar ekşisi|H;1 tatlı kaşığı tuz|H", "Bulgura sıcak suyu ekle, kapağı kapalı 15 dakika beklet.|Salça ve zeytinyağını ekleyip yoğur.|İnce doğranmış yeşillikleri, nar ekşisini ve tuzu ekle.|Marul yaprağıyla servis et."),
  T("Yeşil Mercimek Yemeği", "bakliyat,spor,nobet", 4, 45, "1.5 su bardağı yeşil mercimek|B;1 adet soğan|S;1 adet havuç|S;1 yemek kaşığı salça|H;2 yemek kaşığı zeytinyağı|H;2 yemek kaşığı bulgur|B;4 su bardağı sıcak su|D;1 tatlı kaşığı tuz|H", "Mercimeği yıka, 15 dakika haşlayıp süz.|Zeytinyağında soğan ve havucu kavur, salçayı ekle.|Mercimek, bulgur ve sıcak suyu ekle.|25 dakika pişir, tuzunu ayarla."),
  T("Barbunya Pilaki", "bakliyat,sebze", 5, 70, "2 su bardağı barbunya|B;1 adet soğan|S;1 adet havuç|S;1 adet patates|S;2 adet domates|S;0.25 su bardağı zeytinyağı|H;1 tatlı kaşığı şeker|H;1 tatlı kaşığı tuz|H", "Barbunyayı bir gece ıslatıp haşla.|Zeytinyağında soğanı kavur, küp havuç ve patatesi ekle.|Domates, barbunya, şeker, tuz ve iki su bardağı suyu ekle.|Kısık ateşte 40 dakika pişir, soğuk servis et."),
  T("Fırın Makarna", "ana,misafir", 6, 50, "500 g makarna|B;3 yemek kaşığı tereyağı|K;3 yemek kaşığı un|B;3 su bardağı süt|K;2 adet yumurta|K;150 g kaşar peyniri|K;1 tatlı kaşığı tuz|H", "Makarnayı haşlayıp süz.|Tereyağında unu kavur, sütü ekleyip beşamel yap; tuzla.|Beşamelin bir kısmını yumurtayla karıştırıp makarnaya kat.|Tepsiye yay, kalan beşamel ve kaşarı üstüne dök; 180 derecede 30 dakika pişir."),
  T("Kinoa Salatası", "salata,spor,nobet", 3, 25, "1 su bardağı kinoa|B;1 adet salatalık|S;10 adet çeri domates|S;0.5 demet maydanoz|S;1 adet limon|S;2 yemek kaşığı zeytinyağı|H;1 çay kaşığı tuz|H", "Kinoayı iyice yıka, 2 su bardağı suyla 15 dakika haşla, soğut.|Sebzeleri küçük doğra.|Hepsini limon, zeytinyağı ve tuzla karıştır."),
  T("Çoban Salata", "salata,pratik", 4, 10, "3 adet domates|S;2 adet salatalık|S;2 adet sivri biber|S;1 adet soğan|S;0.5 demet maydanoz|S;2 yemek kaşığı zeytinyağı|H;1 adet limon|S;1 çay kaşığı tuz|H", "Tüm sebzeleri küçük küp doğra.|Zeytinyağı, limon ve tuzla harmanla."),
  T("Ton Balıklı Salata", "salata,spor,nobet,pratik", 2, 10, "1 kutu ton balığı|D;4 yaprak marul|S;1 adet salatalık|S;6 adet çeri domates|S;0.5 su bardağı haşlanmış mısır|S;1 adet limon|S;1 yemek kaşığı zeytinyağı|H", "Yeşillikleri ve sebzeleri doğra.|Süzülmüş ton balığı ve mısırı ekle.|Limon ve zeytinyağıyla harmanla."),
  T("Nohutlu Salata", "salata,spor,nobet", 2, 10, "1.5 su bardağı haşlanmış nohut|B;1 adet salatalık|S;1 adet kırmızı biber|S;0.5 demet maydanoz|S;50 g beyaz peynir|K;1 adet limon|S;2 yemek kaşığı zeytinyağı|H;1 çay kaşığı kimyon|H", "Sebzeleri doğra, nohutla birleştir.|Ufalanmış peyniri ekle.|Limon, zeytinyağı ve kimyonla harmanla."),
  T("Gavurdağı Salatası", "salata,misafir", 4, 15, "3 adet domates|S;1 adet soğan|S;2 adet sivri biber|S;0.5 demet maydanoz|S;0.5 su bardağı ceviz|D;2 yemek kaşığı nar ekşisi|H;2 yemek kaşığı zeytinyağı|H;1 çay kaşığı sumak|H", "Domates, soğan, biber ve maydanozu çok ince doğra.|Kırılmış cevizi ekle.|Nar ekşisi, zeytinyağı ve sumakla karıştır."),
  T("Yoğurtlu Semizotu", "salata,pratik", 3, 10, "1 demet semizotu|S;1.5 su bardağı yoğurt|K;1 diş sarımsak|S;1 yemek kaşığı zeytinyağı|H;1 çay kaşığı tuz|H", "Semizotunu ayıklayıp yıka, doğra.|Yoğurdu ezilmiş sarımsak ve tuzla çırp.|Semizotuyla karıştır, zeytinyağı gezdir."),
  T("Patates Salatası", "salata,misafir,nobet", 4, 30, "4 adet patates|S;4 adet taze soğan|S;0.5 demet maydanoz|S;0.5 demet dereotu|S;3 yemek kaşığı zeytinyağı|H;1 adet limon|S;1 çay kaşığı pul biber|H;1 çay kaşığı tuz|H", "Patatesleri haşla, soyup küp doğra.|Yeşillikleri ince kıy.|Hepsini zeytinyağı, limon ve baharatlarla harmanla."),
  T("Akdeniz Yeşil Salata", "salata,spor,pratik", 2, 10, "1 kase karışık yeşillik|S;1 adet salatalık|S;6 adet çeri domates|S;50 g beyaz peynir|K;6 adet siyah zeytin|K;1 yemek kaşığı zeytinyağı|H;1 yemek kaşığı nar ekşisi|H", "Yeşillikleri yıkayıp kurula.|Sebzeleri, peyniri ve zeytinleri ekle.|Zeytinyağı ve nar ekşisiyle harmanla."),
  T("Kıymalı Kol Böreği", "hamur,misafir", 6, 60, "4 adet hazır yufka|F;250 g kıyma|E;1 adet soğan|S;1 su bardağı süt|K;0.5 su bardağı sıvı yağ|H;1 adet yumurta|K;1 tatlı kaşığı tuz|H", "Kıymayı soğanla kavur, tuzla, soğut.|Süt ve yağı karıştır.|Yufkayı sosla nemlendir, kenarına harç koyup rulo yap, tepsiye spiral diz.|Üstüne yumurta sarısı sür, 180 derece fırında 35 dakika pişir."),
  T("Peynirli Poğaça", "hamur,kahvalti,nobet", 12, 60, "3 su bardağı un|B;0.5 su bardağı sıvı yağ|H;0.5 su bardağı yoğurt|K;0.5 su bardağı süt|K;1 paket kabartma tozu|B;150 g beyaz peynir|K;1 adet yumurta|K;1 çay kaşığı tuz|H", "Yağ, yoğurt, süt, yumurta beyazı ve tuzu karıştır.|Un ve kabartma tozunu ekleyerek ele yapışmayan bir hamur yoğur.|Bezeler al, içine peynir koyup kapat.|Üstlerine yumurta sarısı sür, 180 derecede 25 dakika pişir."),
  T("Ispanaklı Börek", "hamur,misafir", 6, 55, "4 adet hazır yufka|F;500 g ıspanak|S;1 adet soğan|S;150 g beyaz peynir|K;1 su bardağı süt|K;0.5 su bardağı sıvı yağ|H;2 adet yumurta|K", "Ispanağı soğanla kavur, soğuyunca peyniri ekle.|Süt, yağ ve bir yumurtayı çırp.|Yufkaları sosla nemlendirerek tepsiye kat kat ser, aralara harç koy.|Üstüne yumurta sürüp 180 derecede 35 dakika pişir."),
  T("Ev Yapımı Pizza", "hamur,misafir", 4, 90, "3 su bardağı un|B;1 paket instant maya|B;1 su bardağı ılık su|D;2 yemek kaşığı zeytinyağı|H;3 yemek kaşığı domates sosu|H;150 g kaşar peyniri|K;1 adet kırmızı biber|S;100 g mantar|S;1 tatlı kaşığı tuz|H", "Un, maya, tuz, ılık su ve zeytinyağıyla hamur yoğur; 45 dakika mayalandır.|Hamuru açıp tepsiye yerleştir, domates sosunu sür.|Kaşar ve doğranmış malzemeleri diz.|220 derece fırında 15 dakika pişir."),
  T("Kıymalı Pide", "hamur,misafir", 4, 90, "3 su bardağı un|B;1 paket instant maya|B;1 su bardağı ılık su|D;250 g kıyma|E;1 adet soğan|S;1 adet domates|S;1 adet sivri biber|S;1 tatlı kaşığı tuz|H", "Un, maya, tuz ve suyla hamur yoğur; 45 dakika mayalandır.|Kıymayı ince doğranmış soğan, domates, biber ve tuzla karıştır.|Hamuru oval aç, harcı yay, kenarlarını kıvır.|220 derece fırında 15 dakika pişir."),
  T("Sütlaç", "tatli,misafir", 6, 45, "1 litre süt|K;0.5 su bardağı pirinç|B;1 su bardağı şeker|H;2 yemek kaşığı pirinç unu|B;1 su bardağı su|D;1 çay kaşığı tarçın|H", "Pirinci suyla yumuşayana kadar haşla.|Sütü ekleyip kaynat, şekeri ekle.|Pirinç ununu az sütle açıp tencereye ekle, koyulaşana kadar karıştır.|Kaselere paylaştır, soğuyunca tarçın serp."),
  T("Revani", "tatli,misafir", 12, 60, "3 adet yumurta|K;1 su bardağı şeker|H;1 su bardağı irmik|B;1 su bardağı un|B;1 su bardağı yoğurt|K;1 paket kabartma tozu|B;3 su bardağı şeker (şerbet)|H;3.5 su bardağı su (şerbet)|D", "Şerbet için şeker ve suyu 10 dakika kaynatıp soğut.|Yumurta ve şekeri çırp; yoğurt, irmik, un ve kabartma tozunu ekle.|Yağlanmış tepside 180 derecede 30 dakika pişir.|Sıcak revaniye soğuk şerbeti dök, emmesini bekle."),
  T("İrmik Helvası", "tatli,pratik", 6, 30, "1 su bardağı irmik|B;3 yemek kaşığı tereyağı|K;2 yemek kaşığı çam fıstığı|D;1 su bardağı süt|K;1 su bardağı su|D;1 su bardağı şeker|H", "Süt, su ve şekeri ısıt.|Tereyağında irmik ve fıstığı rengi dönene kadar kavur.|Sıcak şerbeti ekle, kapağını kapat.|Suyunu çekince 10 dakika demlendir."),
  T("Kakaolu Kek", "tatli,misafir", 10, 50, "3 adet yumurta|K;1 su bardağı şeker|H;1 su bardağı süt|K;0.75 su bardağı sıvı yağ|H;2 su bardağı un|B;3 yemek kaşığı kakao|B;1 paket kabartma tozu|B;1 paket vanilin|B", "Yumurta ve şekeri köpürene kadar çırp.|Süt ve yağı ekle.|Un, kakao, kabartma tozu ve vanilini eleyerek ekle.|Yağlanmış kalıpta 170 derecede 40 dakika pişir."),
  T("Elmalı Kurabiye", "tatli,misafir", 20, 60, "125 g tereyağı|K;0.5 su bardağı sıvı yağ|H;0.5 su bardağı pudra şekeri|H;1 adet yumurta|K;3 su bardağı un|B;1 paket kabartma tozu|B;3 adet elma|S;2 yemek kaşığı şeker|H;1 tatlı kaşığı tarçın|H", "Elmaları rendeleyip şekerle suyunu çekene kadar pişir, tarçın ekle.|Tereyağı, yağ, pudra şekeri ve yumurtayı karıştır, un ve kabartma tozuyla hamur yap.|Hamuru açıp küçük üçgenler kes, harç koyup rulo yap.|180 derecede 20 dakika pişir, pudra şekeri serp."),
  T("Muhallebi", "tatli,pratik", 4, 25, "1 litre süt|K;1 su bardağı şeker|H;3 yemek kaşığı pirinç unu|B;2 yemek kaşığı nişasta|B;1 paket vanilin|B", "Süt, şeker, pirinç unu ve nişastayı soğukken çırp.|Orta ateşte sürekli karıştırarak koyulaşana kadar pişir.|Vanilini ekle, kaselere paylaştır, soğut."),
  T("Islak Kek", "tatli,misafir", 10, 50, "3 adet yumurta|K;1.5 su bardağı şeker|H;1 su bardağı süt|K;1 su bardağı sıvı yağ|H;2 su bardağı un|B;4 yemek kaşığı kakao|B;1 paket kabartma tozu|B", "Yumurta ve şekeri çırp; süt, yağ ve kakaoyu ekle.|Bu karışımdan bir su bardağı sos için ayır.|Kalanına un ve kabartma tozunu ekleyip 170 derecede 35 dakika pişir.|Sıcak keke ayırdığın sosu dök."),
  T("Kabak Tatlısı", "tatli,misafir", 6, 70, "1 kg balkabağı|S;1.5 su bardağı şeker|H;0.5 su bardağı ceviz|D;2 yemek kaşığı tahin|H", "Kabağı dilimleyip tencereye diz, şekeri serp, bir gece bekletip suyunu salmasını sağla.|Kendi suyunda kısık ateşte 50 dakika pişir.|Soğuyunca tahin ve cevizle servis et."),
  T("Yulaflı Muzlu Kurabiye", "tatli,spor,atistirmalik", 12, 25, "2 adet olgun muz|S;1.5 su bardağı yulaf|B;2 yemek kaşığı kuru üzüm|D;2 yemek kaşığı ceviz|D;1 çay kaşığı tarçın|H", "Muzları çatalla ez.|Yulaf, üzüm, ceviz ve tarçını ekleyip karıştır.|Kaşıkla yağlı kâğıda yuvarlak şekiller ver.|180 derecede 15 dakika pişir."),
  T("Meyveli Puding Kupu", "tatli,pratik", 4, 20, "1 paket vanilyalı puding|B;2 su bardağı süt|K;1 adet muz|S;1 kase çilek ya da mevsim meyvesi|S;4 adet bisküvi|F", "Pudingi sütle paketteki tarife göre pişir.|Bardakların dibine bisküvi kır.|Puding ve meyveyi kat kat diz, soğut."),
  T("Enerji Topları", "atistirmalik,spor,nobet", 12, 15, "10 adet hurma|D;1 su bardağı yulaf|B;2 yemek kaşığı fıstık ezmesi|D;2 yemek kaşığı kakao|B;3 yemek kaşığı hindistancevizi|D", "Hurmaların çekirdeğini çıkar, ılık suda 5 dakika beklet.|Tüm malzemeleri robotta çek.|Ceviz büyüklüğünde toplar yap, hindistancevizine bula.|Buzdolabında bir hafta saklanır."),
  T("Yoğurtlu Meyve Kasesi", "atistirmalik,spor,pratik,kahvalti", 1, 5, "1 su bardağı süzme yoğurt|K;1 kase mevsim meyvesi|S;2 yemek kaşığı granola|B;1 tatlı kaşığı bal|K", "Yoğurdu kaseye al.|Doğranmış meyveyi ve granolayı ekle.|Bal gezdir."),
  T("Humus", "atistirmalik,misafir,spor", 4, 15, "2 su bardağı haşlanmış nohut|B;3 yemek kaşığı tahin|H;1 adet limon|S;1 diş sarımsak|S;3 yemek kaşığı zeytinyağı|H;1 çay kaşığı kimyon|H;1 çay kaşığı tuz|H", "Nohutları kabuklarından ayır.|Tahin, limon, sarımsak, kimyon ve tuzla robotta çek; gerekirse az soğuk su ekle.|Tabağa yay, zeytinyağı gezdir."),
  T("Nöbet Kutusu: Yumurta ve Sebze", "atistirmalik,nobet,spor,pratik", 1, 15, "2 adet yumurta|K;1 adet salatalık|S;1 adet havuç|S;6 adet çeri domates|S;50 g beyaz peynir|K;1 avuç ceviz|D", "Yumurtaları 9 dakika haşla, soğut.|Salatalık ve havucu çubuk doğra.|Hepsini bölmeli bir kutuya yerleştir; cevizi ayrı bir köşeye koy."),
  T("Fırında Çıtır Nohut", "atistirmalik,spor", 4, 35, "2 su bardağı haşlanmış nohut|B;1 yemek kaşığı zeytinyağı|H;1 çay kaşığı kırmızı toz biber|H;1 çay kaşığı kimyon|H;1 çay kaşığı tuz|H", "Nohutları havluyla iyice kurula.|Zeytinyağı ve baharatlarla harmanla.|200 derece fırında 30 dakika, ara ara karıştırarak çıtırlaşana kadar pişir."),
  T("Sebzeli Omlet Muffin", "kahvalti,nobet,spor", 6, 25, "6 adet yumurta|K;1 adet kırmızı biber|S;1 avuç ıspanak|S;50 g beyaz peynir|K;1 çay kaşığı tuz|H", "Yumurtaları çırp, tuzla.|Doğranmış sebze ve peyniri ekle.|Yağlanmış muffin kalıbına paylaştır, 180 derecede 18 dakika pişir.|Nöbet için soğuyunca kutuya koy."),
  T("Yoğurtlu Makarna", "ana,pratik", 3, 20, "250 g makarna|B;1.5 su bardağı yoğurt|K;1 diş sarımsak|S;1 yemek kaşığı tereyağı|K;1 çay kaşığı pul biber|H;1 çay kaşığı tuz|H", "Makarnayı haşla, süz.|Yoğurdu ezilmiş sarımsak ve tuzla çırp.|Makarnayı tabağa al, yoğurdu dök.|Tereyağında pul biber gezdirip üstüne dök."),
  T("Sebzeli Tavuk Fajita", "ana,spor,misafir", 3, 25, "400 g tavuk göğsü|E;1 adet kırmızı biber|S;1 adet yeşil biber|S;1 adet soğan|S;1 yemek kaşığı zeytinyağı|H;1 tatlı kaşığı kırmızı toz biber|H;1 çay kaşığı kimyon|H;1 çay kaşığı tuz|H;3 adet lavaş|F", "Tavuk ve sebzeleri ince şerit doğra.|Yüksek ateşte zeytinyağında önce tavuğu, sonra sebzeleri sotele.|Baharatları ekle.|Lavaşlarla servis et."),
  T("Mantarlı Tavuk", "ana,misafir", 4, 35, "500 g tavuk göğsü|E;250 g mantar|S;1 adet soğan|S;1 su bardağı süt|K;1 yemek kaşığı un|B;1 yemek kaşığı tereyağı|K;1 tatlı kaşığı tuz|H;1 çay kaşığı karabiber|H", "Tavuğu küp doğrayıp sotele, çıkar.|Aynı tavada soğan ve mantarı kavur.|Unu ekle, sütü azar azar dökerek sos yap.|Tavuğu geri ekle, baharatlarla 5 dakika pişir."),
  T("Sebzeli Bulgur Salatası", "salata,nobet,spor", 4, 25, "1 su bardağı pilavlık bulgur|B;1 adet kırmızı biber|S;1 adet salatalık|S;0.5 su bardağı haşlanmış mısır|S;0.5 demet maydanoz|S;1 adet limon|S;2 yemek kaşığı zeytinyağı|H;1 çay kaşığı tuz|H", "Bulguru 1.5 su bardağı sıcak suyla pişirip soğut.|Sebzeleri küçük doğra.|Tüm malzemeleri limon, zeytinyağı ve tuzla karıştır."),
  T("Tavuklu Sebzeli Erişte", "ana,pratik,nobet", 3, 25, "250 g erişte|B;1 adet tavuk göğsü|E;1 adet havuç|S;1 adet kabak|S;2 yemek kaşığı soya sosu|H;1 yemek kaşığı zeytinyağı|H", "Erişteyi haşlayıp süz.|Tavuğu şerit doğrayıp sotele.|Jülyen doğranmış sebzeleri ekle.|Erişte ve soya sosunu ekleyip birkaç dakika çevir."),
  T("Sebzeli Mercimek Köfte Kasesi", "bakliyat,spor,nobet", 2, 15, "6 adet mercimek köftesi|D;1 kase yeşillik|S;1 adet domates|S;0.5 su bardağı yoğurt|K;1 yemek kaşığı nar ekşisi|H", "Yeşillik ve domatesi kaseye yerleştir.|Köfteleri ekle.|Yoğurt ve nar ekşisiyle servis et; nöbet için kutuya koy.")
];
const TARIFLER = TARIFLER_HAM.map((t, i) => Object.assign({ id: "t" + i, hazir: true }, t));
const ETIKET_AD = { corba: "Çorba", kahvalti: "Kahvaltı", ana: "Ana yemek", sebze: "Sebze", bakliyat: "Bakliyat", salata: "Salata", hamur: "Hamur işi", tatli: "Tatlı", atistirmalik: "Atıştırmalık", nobet: "Nöbete götürülür", spor: "Spor dostu", pratik: "Pratik", misafir: "Misafir" };
const REYON_AD = { S: "Sebze ve meyve", E: "Et, tavuk, balık", K: "Süt ürünleri ve kahvaltılık", B: "Bakliyat, tahıl, un", H: "Baharat, sos, yağ", F: "Ekmek ve fırın", D: "Diğer" };

/* ---------- Rutin şablonları ---------- */
const GUN_TURU = {
  nobet: { ad: "Nöbet günü", kisa: "Nöbet" },
  ertesi: { ad: "Nöbet ertesi", kisa: "Ertesi" },
  mesai: { ad: "Mesai günü", kisa: "Mesai" },
  izin: { ad: "İzin günü", kisa: "İzin" }
};
const VARSAYILAN_RUTIN = {
  nobet: ["Çantan hazır mı? Bir göz at", "Su şişeni doldur, gün boyu yanında olsun", "Ne kadar yoğun olursa olsun bir öğünü atlama", "Bir fırsat bul, iki dakika esne", "Eve dönünce sıcak bir duş, sonra uyku"],
  ertesi: ["Önce uyku. Gerisi bekleyebilir", "Hafif, sıcak bir öğün", "On dakika açık hava, yüzüne güneş değsin", "Yarım saat ekransız, sadece sen", "Bu akşam erken yat"],
  mesai: ["Güzel bir kahvaltıyla başla", "Öğlen için bir şeyler yanına al", "Akşama ne pişeceğine şimdiden karar ver", "Günün sonunda on dakika sadece kendine"],
  izin: ["Haftanın yemeklerine küçük bir hazırlık", "Evde gözüne batan tek bir köşeyi topla", "Bir saat keyif: örgü, kitap ya da mutfak", "Sesini duymak istediğin birini ara"]
};
const VARSAYILAN_HAZIRLIK = ["Nöbet çantasını hazırla", "Nöbet yemeğini kutula", "Su şişesini doldur", "Şarj aleti ve kulaklık", "Rahat ayakkabı ve yedek çorap", "Yarının kıyafetleri", "Kimlik ve kartlar", "Atıştırmalık: kuruyemiş, meyve", "Mola için kitap ya da örgü", "Alarmı kur", "Erken yat"];

/* ---------- Şükür defteri soruları ---------- */
const SUKUR_SORULARI = ["Bugün seni gülümseten bir şey?", "Bugün kime teşekkür etmek istersin?", "Bugün tadını çıkardığın küçük bir an?", "Bugün sana iyi gelen bir söz?", "Bugün bedenin sana nasıl iyilik yaptı?", "Bugün öğrendiğin bir şey?", "Bugün seni rahatlatan bir şey?", "Bugün güzel bulduğun bir manzara?", "Bugün yediğin en lezzetli şey?", "Bugün seni şaşırtan güzel bir şey?", "Bugün başardığın küçük bir iş?", "Bugün sana destek olan biri?", "Bugün huzur bulduğun bir an?", "Bugün kendinle gurur duyduğun bir şey?", "Bugün duyduğun güzel bir haber?", "Evinde en çok neye şükrediyorsun?", "Sağlığınla ilgili şükrettiğin bir şey?", "Bugün seni güldüren bir an?", "Bugün içini ısıtan bir mesaj?", "Bugün sana zaman ayıran biri?", "Bugün dinlendiğin bir an?", "Bugün sevdiğin bir koku ya da ses?", "Bu hafta en çok neye sevindin?", "Bugün yaptığın bir iyilik?", "Bugün sana yapılan bir iyilik?", "Bugün kolay geçen bir şey?", "Bugün hayran kaldığın bir şey?", "Bugün seni motive eden bir şey?", "Bugün okuduğun güzel bir cümle?", "Bugün örgünde ya da mutfakta güzel giden bir şey?"];

/* ---------- Ruh hali ---------- */
const RUH_HALLERI = [["harika", "Harika"], ["iyi", "İyi"], ["normal", "Normal"], ["yorgun", "Yorgun"], ["zor", "Zor"]];

/* ---------- Mevsim takvimi (Türkiye, genel) ---------- */
const MEVSIM = [
  ["Ocak", "pırasa, lahana, karnabahar, brokoli, ıspanak, kereviz, havuç, turp, pazı", "portakal, mandalina, greyfurt, limon, elma, armut, kivi"],
  ["Şubat", "pırasa, lahana, karnabahar, brokoli, ıspanak, kereviz, havuç, roka", "portakal, mandalina, greyfurt, limon, elma, kivi"],
  ["Mart", "ıspanak, pırasa, enginar, marul, roka, taze soğan, karnabahar", "portakal, limon, kivi, elma"],
  ["Nisan", "enginar, bakla, bezelye, marul, ıspanak, taze soğan, kuşkonmaz", "çilek, yeşil erik, portakal"],
  ["Mayıs", "bakla, bezelye, enginar, taze fasulye, kabak, semizotu, salatalık", "çilek, kiraz, erik, dut"],
  ["Haziran", "domates, biber, patlıcan, kabak, taze fasulye, salatalık, semizotu", "kiraz, vişne, kayısı, şeftali, karpuz, çilek"],
  ["Temmuz", "domates, biber, patlıcan, bamya, kabak, taze fasulye, mısır", "karpuz, kavun, şeftali, kayısı, erik, böğürtlen"],
  ["Ağustos", "domates, biber, patlıcan, bamya, mısır, barbunya", "karpuz, kavun, üzüm, incir, şeftali, armut"],
  ["Eylül", "domates, biber, patlıcan, mısır, barbunya, kabak", "üzüm, incir, elma, armut, ayva, nar"],
  ["Ekim", "ıspanak, pırasa, lahana, karnabahar, havuç, balkabağı, mantar", "elma, armut, ayva, nar, trabzon hurması, mandalina"],
  ["Kasım", "ıspanak, pırasa, lahana, karnabahar, brokoli, havuç, balkabağı, kereviz", "mandalina, portakal, nar, ayva, elma, trabzon hurması, kivi"],
  ["Aralık", "pırasa, lahana, karnabahar, brokoli, ıspanak, kereviz, havuç, turp", "mandalina, portakal, greyfurt, nar, kivi, elma, ayva"]
];

/* ---------- Ölçü çevirici (yaklaşık değerler; su bardağı = 200 ml) ---------- */
const OLCU_ML = { "su bardağı": 200, "çay bardağı": 100, "yemek kaşığı": 15, "tatlı kaşığı": 10, "çay kaşığı": 5, "ml": 1, "litre": 1000 };
const OLCU_YOGUNLUK = { "Su, süt": 1, "Un": 0.55, "Toz şeker": 0.85, "Pudra şekeri": 0.6, "Pirinç": 0.85, "Bulgur": 0.8, "Mercimek": 0.85, "Sıvı yağ": 0.92, "Tereyağı (eritilmiş)": 0.95, "Yoğurt": 1.05, "Bal": 1.4, "Yulaf": 0.4, "İrmik": 0.7, "Kakao": 0.45 };
