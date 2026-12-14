const sourceUrlFor = (id) => {
  const archive = id <= 17 ? "2022/12" : id <= 29 ? "2023/01" : "2023/02";
  const mobileQuery = id === 30 ? "" : "?m=1";
  return `https://www.mahavishnuinfo.org/${archive}/thiruppavai-in-english-and-meaning-${id}.html${mobileQuery}`;
};

const videoIds = [
  "KUx73gogWx0",
  "MB6Cwr0Tk2s",
  "RkhnRj36Abw",
  "EAXKEXygrtk",
  "jXrrnCUVFAM",
  "27ti-gJLSRE",
  "leyGCupi4jo",
  "x1HvHpzBo4k",
  "auxvjum9eGo",
  "0Wj45AKZ3uE",
  "H8dFfoQdY8Y",
  "IMCy6wR4kuY",
  "LYkHaWoc-As",
  "9IOfyC8a_To",
  "Qcnqo1p9m1E",
  "EM9xu_dlUX8",
  "hVcedKd5ji0",
  "V-q3HW5Tm7k",
  "ZxOmG2v6OmQ",
  "bJHHk_6Q-Eo",
  "F4QY2eS5OVY",
  "5hkFtHcQ9mM",
  "yudAg5yZqbM",
  "67P_UDIEWJs",
  "A9eum-mhtuI",
  "-eh8b6T6O0A",
  "ABImcjwGVY8",
  "vW7_jmtMi9s",
  "XHTgt7f2GvM",
  "HPKQV1ENP9Y",
];

const entries = [
  {
    title: "Margazhi Thingal",
    meaning:
      "On the bright first day of Margazhi, Andal invites the young cowherd women to begin their vow, placing their hope in Narayana.",
    verses: `Maargazhi thhingaL madhi nirainda nannaaLaal
Neeraada ppOdhuveer pOdumino neriLaiyeer
Seermalgum aayppaadi chelva chchiru meergaaL
KoorvEl kodunthozhian NandagOpan kumaran
Eraarnda kaNNi Yasodai iLamsingam
KaarmenichengaN kadir madiyambol mugathhaan
NaaraayaNane namakke Parai tharuvaan
PaarOr pugazhappadindeLor embaavaay`,
  },
  {
    title: "Vaiyaththu Vaazhveergal",
    meaning:
      "The companions describe the vow's discipline: prayer, restraint, kind speech, early rising, and generosity toward those in need.",
    verses: `Vaiyaththu vaazhveergaaL naamum nambaavaikku
Seyyum kirisaigaL kELeerO paaRkadalul
PeiyaththuinRa paramanadi paadi
NeyyuNNom paluNNOm naatkaalE neeraadi
Meiyuttu eZhudOm malarittu naamudiyOm
Seyyaadhana seyyOm theekkuraLai senROdhOm
Aiyyamum pichchaiyum aandhanaiyum kai kaatti
UyyumaaReNNi ugandhelOr embaavaay`,
  },
  {
    title: "Oongi Ulagalanda",
    meaning:
      "The girls praise the Lord who measured the worlds and look toward a season of life-giving rain, flourishing fields, and plenty.",
    verses: `ONgi ulagaLandha uttaman pEr paadi
NaaNgaL nambaavaikku chaatti neeraadinaal
TeeNginRi naadellaam tiNgaL mummaari peyidu
ONgu perum shennel oodu kayalugaLa
PooNguvaLai pOdil pORivandhu kaNpaduppa
ThEngaadE pukkirandhu sheertamulai paTTi
Vaanga kkudam niRaikkum vaLLal perum pasukkaL
Neengaadha selvam niRaindElor embaavaay`,
  },
  {
    title: "Aazhi Mazhai Kanna",
    meaning:
      "Andal addresses the rain-bearing power with images of the Lord's conch, discus, and arrows, asking for rain that renews the earth.",
    verses: `Aazhi Mazhai KaNNaa onRu nee kai karavEl
Aazhi yuL pukkumugandhu kodaartERi
Oozhi mudalvan uruvambOl mey kariththu
Paazhi yandOLudai PaRpanaaban kaiyil
Aazhi pOl minni valamburi pOl ninRadhirundhu
Taazhaa dE shaarngam udaiththa saramaalai pOl
Vaazha ulaginil peydhidaay naangaLum
MaargaLi neeraada magizhndhu ElOr embaavaay`,
  },
  {
    title: "Maayanai Mannu",
    meaning:
      "The group remembers Krishna's divine deeds and worships with clean hearts, trusting that remembrance can turn past and future wrongs to ash.",
    verses: `Maayanai mannu vadamadurai maindanai
Ththooya peruneer yamunai ththuRaivanai
Aayar kulaththinil thOnRum maNiviLakkai
Thaayai kudal viLakkam seydha Daamodaranai
ThooyOmaay vandhu naam thoomalar thooviththozhudhu
Vaayinaal paadi manaththinaal sindhikka
PpOyapizhaiyum pugutharuvaan inRanavum
Theeyinil thooshaagum seppElOr embaavaay`,
  },
  {
    title: "Pullum Silambina Kaan",
    meaning:
      "Birdsong and the sound of the conch announce dawn; Andal calls a sleeping friend to rise and remember Hari.",
    verses: `PuLLum silambina kaaN puLLaRaiyan kOilil
VeLLai ViLisangin pEraravum kEttilaiyO?
PiLLaai, ezhundiraay pEymulai nanzundu
KaLLa chagadam kalakkazhia kkaalOchchi
Vellaththaravil tuyil amarndha viththinai
ULLaththu koNdu munivargaLum yOgigaLum
Mella vezhundu arienRa pEraravam
ULLam pugundhu kuLirndhu ElOr empaavaay`,
  },
  {
    title: "Keesu Keesu Endru",
    meaning:
      "The dawn is filled with birdsong and the sounds of churning; the girls tease their friend awake to sing of Kesava.",
    verses: `Keesu keesenRu engum aanaichchaattan kalandhu
PEsina pEchcharavam kEttilaiyyO pEyp peNNE!
Kaasum piRappum kalakalappak kai pErththu
VashanarunguLal aaychchiyar maththinaal
Oshai paduththa tayiraravam kettilaiyO
Naayaga ppeN piLLaay! NaaraayaNan moorthy
Keshavanai ppaadavam nee kEttE kidaththiyO
Teshamudaiyaay! ThiRavElOr Embaavaay!`,
  },
  {
    title: "Keezh Vaanam Vellenru",
    meaning:
      "As the sky pales and the village stirs, the friends ask a late sleeper to join them in seeking the Lord who conquered demons.",
    verses: `KeeL vaanam veLLenRu erumai siRuveedu
MEyvaan paranthana kaaN! mikkuLLa piLLaigaLum
POvaan pOkinRaarai pOgaamal kaaththu, unnai
Kkoovuvaan vandhu ninROm; kodhukulamudaya
Paavaay! ezhundhiraay ppaadi ppaRaikondu
Maavaay piLandhaanai mallarai maattiya
DEvaadhidEvanai chchenRu naam sEviththaal
Aa vaa enRu arayndhu aruLElOr embaavaay.`,
  },
  {
    title: "Thoomani Maadaththu",
    meaning:
      "At a lamp-lit, fragrant home, the group calls a young woman to rise and chant the many names of Madhava.",
    verses: `ThoomaNi maadaththu sutRum viLakkeriya
Thoopam kamazha ththuyilaNai mEl kaN vaLarum
Maamaan magaLE! maNikkadhavam taaL tiRavaay;
Maameer! avaLai yeLuppeerO, un magaL thaan-
OomaiyyO? anRichchevidO! anandhalO!
YEma perumthuyil mandhirappattaalO?
Maamaayan Maadhavan Vaikunthan enRenRu
Naamam palavum navinRElOr empaavaay.`,
  },
  {
    title: "Notru Chuvarkkam",
    meaning:
      "The girls persistently invite a vow-keeper who has not opened her door, reminding her that the Lord's name is their true refuge.",
    verses: `NOtRuch suvarkkam pukukinRa vammanaay!
MaatRamum taaraarO vaasal thiRavaathaar,
NaatRaththuzhaay mudi NaaraayaNan nammaal
PotRappaRai tharum puNNIyanaal, pandorunaaL
KootRaththin vaay veezhindha kumbakaraNanum
TOtRum unakkE perunthuyil thaan thandhaanO,
AatRav anandhaludaiyaay! arungkalamE!
ThetRamaay vandhu tiRavElOr embaavaay.`,
  },
  {
    title: "Katrukkaravai",
    meaning:
      "A beloved daughter of a generous cowherd household is called from sleep to join her friends in praising the cloud-hued Lord.",
    verses: `KatRu kkaRavai kkaNangaL palakaRundhu
SetRaar thiRalazhiya chenRu seruscheyyum
KutRamonRillaadha kOvalar tam paarkodiyE
Puththaraval kul punamayilE pOdharaay
suTraththu thOzhimaar ellarum vandhu, nin
mutRam pukundhu mukila vaNNan pEr paada,
SiththaadhE pEsaadhe selva ppendaatti, nee
ettRukkuRangum poruLElOr embaavaay.`,
  },
  {
    title: "Kanaiththu Ilam Katru",
    meaning:
      "The image of a mother buffalo overflowing with milk frames a tender appeal to a friend to wake and sing of the Lord.",
    verses: `Kanaithilam katReRumai kanRukkirangi
Ninaiththu muzhaivazhiyE ninRu paal sOra
Naniththillaam sERaaRkkum naRchselvan tanGaay!
Paniththalai veezha nin vaasaR kadai patRi
Sinaththinaal tennilangkkai kOmaanai setRa
Manaththukkini yaanai paadavum nee vaay tiRavaay
Iniththaan ezhundhiraay eedhenna pErurakkam
Anaiththillaththaarum aRindhelOr embaavaay.`,
  },
  {
    title: "Pullin Vaai Keendanai",
    meaning:
      "The girls notice the morning stars and birds, then summon their friend to join the sacred gathering without delay.",
    verses: `PuLLin vaay keeNdaanai pollaavarakkanai
KiLLi kkaLaindhaanai keerthimai paadippOy
PiLLaigaL ellaarum paavai kaLambukkaar
VeLLi ezhundhu viyaazhamuRangitRu
PuLLum silambinakaaN pOdharik kaNNinaay
KuLLakkuLir kudainthu neeraadaadhE
PaLLikkidaththiyO paavaay nee nannaaLaal
KaLLam thavirndhu kalandhElOr embaavaay`,
  },
  {
    title: "Ungal Puzhakkadai",
    meaning:
      "Lotus and lily buds, temple conches, and morning visitors all signal the hour; the friends wake one who promised to wake them.",
    verses: `UngaL puzhakkadai thOtaththu vaaviyuL
Sengazhuneer vaay nekiLndhu aambal vaay koombinakaaN
SengaR podikkoorai veNbal thavaththavar,
ThangaL thirukkOil sangiduvaan pOkinRaar
EngaLai munnam ezhuppuvaan vaay pEsum
Nangaay! ezhundhiraay! naaNaadhaay naavudaiyaay!
Shangodu sakkaram Endum tadakkaiyan
Pangaya kaNNaanai ppaadElOr embaavaay.`,
  },
  {
    title: "Elle Ilangiliye",
    meaning:
      "A lively exchange unfolds as the last sleeper answers back; the friends keep urging her to come sing of the Lord.",
    verses: `EllE iLangkiLiyE! innam uRangudhiyO,
Sil enRu azhayEn min nangaimeer! pOdharukinREn
Vallai un katturaigaL pandeyun vAy aRidhum
ValleergaL neengaLE naanEthaan aayiduga
Ollai nee pOdhaay! unakenna veRudaiyai
Ellaarum pOndhaarO? pOndhaar pOndhu eNNikkoL,
Vall aanai konRaanai maatRaaRai maatRazhikka
Vallanai, maayanai ppaadElOr embaavaay.`,
  },
  {
    title: "Nayaganaai Nindra",
    meaning:
      "At Nandagopa's doorway, the girls respectfully ask the guard to open the entrance so they may fulfill their promise to Krishna.",
    verses: `Naayaganaay ninRa Nandagopan udaiya
Koil kaappaane kodi thhonrum thoraNa
Vaasal kaappaane maNi kaDavam thaaL thiRavaay
Aayar siRumiyomukku arai paRai
Maayan maNi vaNNan nennele vaay neRundaaN
Thooyomaay vandhom thuyiLeda paaduvaan
Vaayaal munnamunNam maatRaadhe amma nee
Nesanilai kadhavam neekkeLor embaavay`,
  },
  {
    title: "Ambarame Thanneer",
    meaning:
      "The friends call Nandagopa, Yashoda, Krishna, and Balarama to awaken, honoring each as a protector and source of abundance.",
    verses: `Ambarame thaNNeere SoRe aRam Seyyum
Emberumaan Nandagopaalaa eZhundiraay
Kombanaarkellaam kozhunDe kulaviLakke
Emberumaatti Yasodhaa aRivuraay
AmbaramoodaRiththu ONgiuLagaLandha
UmbaR komaane uRangaaDu eLundiRaay
SemboR kazhaLadi chelvaa BalaDevaa
Umbiyum neeyum uRangelor embaavaay`,
  },
  {
    title: "Undhu Madha Kalitran",
    meaning:
      "The girls praise Nappinnai's grace and ask her to open the door, while the sounds of dawn gather around the garden.",
    verses: `Undhu madhagaLitRan Odaadha thoLvaLiyan
Nandagopalan marumagaLe Nappinnaay
Kandham kamazhum kuzhali kadai thiRavaay
Vandhengum kozhi aLaiththanagaaN MadhaviP
pandhalmel pal kaal kuzhilinanagaL koovinakaaN
Pandhaarvirali un maiThThunan peRpaada
Chendhaamarai kayyaal Siraar vaLaioLippa
Vandu Thiravai maghindu Elor enbaavaay`,
  },
  {
    title: "Kuththu Vilakkeriya",
    meaning:
      "Seeing Krishna resting beside Nappinnai, the girls lovingly ask that their longing not be kept waiting any longer.",
    verses: `Kutthu viLakkeRiya kOttukkaal kattil mEl
Metthaina panja sayanathin mEl ERi
Kotthalar pUngudal Nappinnai kongai mEl
Vaitthukidandha malar maarbaa vaay thiRavaay
Maththadan kaNNinaay nee un maNaaLanai
Etthanai pOdum thuyilezha vottaay kaaN
Etthanai yElum pirivaatRagillaayaal
ThatthuvamandRu thagavElor embaavaay`,
  },
  {
    title: "Muppaththu Moovar",
    meaning:
      "The group asks Krishna, protector of the celestial beings, and Nappinnai to rise and grant the instruments for their worship.",
    verses: `Muppaththu moovar amaraRku mun senRu
Kappam thaviRkum kali ye thuyilezhaai
Seppamudaiyaay thiRaludaiyaay settaarku
Veppam kodukkum Vimalaa thuyilezhaai
Seppannamenmulai Sevvaay chchirumarunGul
Nappinnai nangaai thiruve thuyilezhaai
Ukkamum thattoLiyum thandhu un maNaaLanai
IppOde emmai neerattelor embaavaay`,
  },
  {
    title: "Etra Kalangal",
    meaning:
      "With images of overflowing vessels and generous cows, the girls praise Krishna's strength and humility before him.",
    verses: `Etra kalanGaL edhRpongi meedhaLippa
MaatRaadhE paal sorium vaLLal perum pasukkaL
AatRa padaiTTHaan magane! aRiuRaay
OotRam udaiyaay periyaay ulaginil
ThOtRamaay ninRa sudarE thuyilezhaay
Maatraar unakku vali tolaindhu unvaasaR kkaN
Atraadu vandhu unnadi paNiyumaa pOlE
POththiyaam vandhOm pugazhndhElOr embaavaay`,
  },
  {
    title: "Angan Maa Gnaalaththu",
    meaning:
      "The girls gather like humbled rulers at Krishna's bed and ask him to look upon them with the compassion of sun and moon.",
    verses: `AngaN maaGyaalaththu arasar abimAna
BangamAy vandhu nin paLLikattiRkeezhE
SangamiruppAr pOl vandhu talai ppeyidhOm
KiNgiNi vaay chCheydha thAmarai ppooppOle
SengaN SiRichchiRidhe emmEl vizhiyAvO
ThingaLum Adiththiyanum EzhundaaR pOle
AngaNiraNdukondu engaLmEl nOkkudhiEl
EngaLmEl sAbamizhindheLor embaavaay`,
  },
  {
    title: "Maari Malai Muzhainjil",
    meaning:
      "Andal pictures Krishna awakening like a lion from its mountain cave, then asks him to sit in majesty and hear their purpose.",
    verses: `Maarimalai muZhanGil mannikkidandhu uRangum
Seeriya singam aRivutRu ththeeviLiththu
VERimayir ponga eppaadum pErundudhaRi
Moori nimirundhu muzhangippuRa pattu
POdarumA pOlE nee poovai poovaNNaa un
KOil ninRu iNGanE pOndharuLi kkOppudaiya
Seeriya singaasanaththu irundhu yaam vandha
Kaariyam aaraayndhu aruLElOr embaavaay`,
  },
  {
    title: "Anru Iv Ulagam",
    meaning:
      "The singers celebrate the Lord's heroic deeds and victories, offering praise before asking for his gracious response.",
    verses: `AnRu ivvUlagam aLandAy adi pOtRi
SenRangu ththennilangai setRaay thiRal pOtRi
PonRa chchagadam uthaththaay pugazh pOtRi
KanRu kunilaaveRindaay kazhal pOtRi
KunRu kudeyaay eduththaay kuNam pOtRi
VenRu pagai kedukkum nin kayyil vEl pOtRi
EnRenRum un sEvagamE Eththi paRai koLvAn
InRu yaam vandom irangElOr embaavaay`,
  },
  {
    title: "Oruththi Maganaai",
    meaning:
      "The verse recalls Krishna's miraculous birth and escape from Kamsa, then asks the Lord to grant the boon they seek.",
    verses: `Oruththi maganaay ppiRandhu Oriravil
Oruththi maganaay oLiththu vaLara
Tharikkilaanaagiththaan theengu ninaindha
Karuththai pizhai piththu Kansan vayitRil
Neruppenna ninRa nedumaalE unnai
Ariththiththu vandhOm paRai tharudhiyaagil
Thiruththaka selvamum sEvagamum yAmpaadi
Varuththamum theerndhu magzhilndhElor embaavaay`,
  },
  {
    title: "Maale Manivanna",
    meaning:
      "Andal addresses the jewel-hued Lord and requests the ritual conch, drum, lamps, banners, and canopy for the vow.",
    verses: `MaalE maNivaNNaa MaargaLi neeraaduvaan
MElaiyaar saivanagaL vEnduvana kEttiyEl
Nyaalaththai ellaam nadunga muralvana
PaalannavaNNaththu un paanjasanniyamE
POlvana sankangaL poy paadudai YanavE
Saala perumpaRaiyE pallaandu isaippaarE
KOla viLakkE kodiyE vithaanamE
Aalin ilaiyaay aruLElOr embaavaay`,
  },
  {
    title: "Koodaarai Vellum",
    meaning:
      "The friends celebrate Govinda's love with adornments, shared food, and the joy of gathering together in devotion.",
    verses: `Koodaarai vellum seer Govindhaa undhannai
Paadi paRai kondu yaam perum sammaanam
Naadu pugaLum parisinaal nanRaaga
SoodagamE thOzh vaLaiye thOdE sevippoovE
PaadagamE enrenaiya palgalaNum yaam aNivOm
Aadai uruppOm adhan pinnE paal sORu
Mooda neyi peydhu muzhngai vaLi vaara
Koodi irundhu kuLirndhElOr embaavaay`,
  },
  {
    title: "Karavaigal Pin Sendru",
    meaning:
      "The cowherd girls acknowledge their simple ways and affirm that their bond with Govinda is lasting, asking for his forgiveness.",
    verses: `KaRavaigaL pin senru kaanam serndhu uNbOm
ARivonRum illaadha aay kulaththu undhannai
PiRavi peRundhanai puNNiyam yaam udayOm
KuRai onRum illaadha Kovindhaa undhannOdu
URavEl namakku ingu ozhikka ozhiyaadhu
ARiyaadha piLLaigaLOm anbinaal undhannai
SiRu pEr azhaiththanamum seeRi aruzhaadhE
IRaivaa nee thaaraay paRaiElOr embaavaay`,
  },
  {
    title: "Sitram Siru Kaale",
    meaning:
      "The girls reveal that their deepest wish is enduring service to Krishna, not a temporary reward, and ask him to redirect their desires.",
    verses: `SitRam siRu kaalE vandhu unnai sEviththu unn
PotRaamarai adiyE pOtRum poruL kELaay
PetRam mEyuththu unnRum kulaththil piRandhu nee
KutREval engaLai koLLaamal pOgaadhu
ItRai paRai koLvaan AnRu kaaN Govindhaa
EtRaikkum EzhEL piravikkum undhannOdu
UtROmE aavOm unakkE naam aatseyivOm
MatRainam KaamangaL maatRelOr embaavaay`,
  },
  {
    title: "Vangak Kadal Kadaindha",
    meaning:
      "Andal closes the garland of thirty verses by naming herself and blessing those who learn and recite the hymn with devotion.",
    verses: `Vanga kadal kadaindha Maadhavanai KEsavanai
ThingaL thirumugaththu sey izhayaar senRu iRainji
Anga paRai konda aaRtRai aNi pudhuvai
PaingamaLa ththandheriyal bhattar piraan kOdai sonna
Sanga thamizh maalai muppadhum thappaamE
Ingu ipparisuraippaar eerirandu maalvarai thOLS
Sengan thirumugaththu selva thirumaalaal
Engum thiruvaruL petRu iNbuRuvar embaavaay`,
  },
];

export const paasurams = entries.map((entry, index) => {
  const id = index + 1;
  return {
    id,
    ...entry,
    sourceUrl: sourceUrlFor(id),
    videoUrl: `https://www.youtube.com/watch?v=${videoIds[index]}`,
    videoId: videoIds[index],
  };
});
