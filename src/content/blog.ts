import { B } from "@/lib/base";
import type { Predmet } from "@/components/predmet-3d";

/* Nábytek a záhon: prodej pár kusů lidem jen výjimečně, nenabízet (Lukáš 9. 12. 2026), na konci jen výkup od soukromníků.
   Články blogu (verze 2 návrhu, schválené zadání Lukáše 9. 12. 2026). Autor Lukáš Vít, pod článkem poznámka o AI.
   Převedené staré články mají původní datum (datum) a datum přepsání (aktualizovano).
   Položka s koncept: true není v seznamu a vyhledávače ji neindexují. */
export type Blok = { h2: string } | { p: string; odkaz?: [string, string] } | { li: string[] } | { ol: string[] } | { tab: string[][]; pozn?: string };
export type Obrazek = { predmet: Predmet; popisek: string; alt: string } | { foto: string; alt: string; popisek?: string };
export type Clanek = {
  slug: string;
  nazev: string;
  titulek?: string; // kratší titulek pro Google, když je název dlouhý
  perex: string;
  datum: string; // RRRR-MM-DD, první zveřejnění
  aktualizovano?: string;
  stara?: string; // adresa článku na starém webu
  tema: string;
  obrazek?: Obrazek;
  bloky: Blok[];
  koncept?: boolean;
};

export const AUTOR = "Lukáš Vít";
const DNES = "2026-12-09";
const R: [number, number] = [1200, 800];

export const CLANKY: Clanek[] = [
  {
    slug: "eur-paleta-rozmery-vaha-nosnost-znacky",
    nazev: "EUR paleta: rozměry, váha, nosnost a co znamenají značky",
    titulek: "EUR paleta: rozměry, váha, nosnost a značky",
    perex: "Rozměr 1200 × 800 mm zná každý sklad v Evropě. Kolik EUR paleta váží, kolik unese, jak vznikla a podle čeho poznáte pravou EUR paletu.",
    datum: "2023-12-14",
    aktualizovano: DNES,
    stara: "/l/evoluce-euro-palet-od-druhe-svetove-valky-po-soucasnost/",
    tema: "EUR palety",
    obrazek: { predmet: { typ: "paleta", rozmer: R, epal: true, ton: "svetla" }, popisek: "EUR paleta · 1200 × 800 × 144 mm", alt: "Výkres EUR palety 1200 × 800 × 144 mm s kótami" },
    bloky: [
      { h2: "Rozměry, váha a nosnost" },
      {
        tab: [
          ["", "EUR paleta (EPAL 1)"],
          ["Rozměr", "1200 × 800 mm"],
          ["Výška", "144 mm"],
          ["Váha", "přibližně 25 kg"],
          ["Nosnost", "1 500 kg při rovnoměrném zatížení"],
          ["Ve stohu", "spodní paleta unese až 4 000 kg nad sebou"],
          ["Skladba", "11 prken, 9 špalíků, 78 hřebíků"],
          ["Do kamionu", "561 až 594 na sobě, 700 až 756 v zámku"],
        ],
        pozn: "Podle technického listu EPAL. Skutečná váha se liší podle vlhkosti a druhu dřeva.",
      },
      { h2: "Jak EUR paleta vznikla" },
      { p: "V roce 1961 se evropské železnice v rámci své unie UIC dohodly na jednom typu palety a na společném výměnném poolu. Paleta měla ve všech zemích stejný rozměr i skladbu, takže ji šlo vyměnit kus za kus." },
      { p: "V roce 1991 vzniklo Evropské paletové sdružení EPAL, které se stará o kvalitu a licence. Od roku 2013 jsou EPAL a UIC dva samostatné systémy se dvěma značkami. Palety obou systémů se dál mění mezi sebou." },
      { h2: "Co znamenají značky" },
      {
        li: [
          "Systém EPAL: značka EPAL v oválu je na levém i na pravém rohovém špalíku, na obou stejná.",
          "Systém UIC: na levém rohovém špalíku je značka UIC, tedy logo železniční společnosti, na pravém značka EUR v oválu.",
          "Klásek se zkratkou IPPC na prostředním špalíku: paleta je tepelně ošetřená podle ISPM 15. Vedle klásku je kód země, třeba CZ, číslo licence a zkratka HT, tedy tepelné ošetření. Ošetřené musí být všechny EUR palety.",
        ],
      },
      { p: "Pravá EUR paleta má na každé straně aspoň jedno čitelné označení. Bez něj ji odběratel do výměny nevezme." },
      { h2: "Proč se EUR palety mění kus za kus" },
      { p: "Když odvezete zboží na 33 EUR paletách, odběratel vám vrátí 33 prázdných. Funguje to jen proto, že všechny EUR palety jsou stejné. Proto se smí opravovat jen s licencí a z materiálu podle normy." },
      { h2: "Co s poškozenou EUR paletou" },
      { p: "Nevyhazujte ji. Poškozené EUR palety vykoupíme a s licencí EPAL CZ-326 a UIC je opravíme. Po opravě je zařadíme do třídy A nebo B podle stavu." },
      { h2: "Kolik stojí EUR paleta" },
      { p: "Záleží na třídě, počtu kusů, dopravě a na tom, jestli palety chcete na sobě, nebo v zámku. Napište, kolik jich potřebujete a kam, a nabídku pošleme nejpozději další pracovní den." },
    ],
  },
  {
    slug: "rozmery-palet-prehled",
    nazev: "Rozměry palet: přehled všech druhů",
    perex: "Europaleta, půlpaleta, chemické palety CP nebo čtvercové palety. Přehled rozměrů v jedné tabulce, ať víte, jakou paletu hledat.",
    datum: DNES,
    tema: "Výběr palet",
    obrazek: { predmet: { typ: "paleta", rozmer: [1140, 1140], cp3: true, jednorazova: true, ton: "svetla", vyskaKota: false }, popisek: "Chemická paleta CP3 · 1140 × 1140 mm", alt: "Výkres chemické palety CP3 1140 × 1140 mm" },
    bloky: [
      { h2: "Nejběžnější rozměry" },
      {
        tab: [
          ["Paleta", "Rozměr v mm", "K čemu"],
          ["EUR paleta (EPAL 1)", "1200 × 800 × 144", "výměnná paleta, nosnost 1 500 kg"],
          ["Jednorázová paleta", "1200 × 800", "zboží, které se nevrací; laťová do 500 kg, tunovka do 1 000 kg, silná do 1 300 kg"],
          ["Paleta 1200 × 1000", "1200 × 1000", "pytle, sypké zboží, nápoje, chemie"],
          ["Půlpaleta", "800 × 600", "menší zásilky, prodejní plochy"],
          ["Čtvercová paleta", "1000 × 1000 a 1100 × 1100", "zboží, které z EUR palety přesahuje"],
        ],
      },
      { h2: "Chemické palety CP" },
      { p: "Chemický průmysl používá devět typů palet označených CP1 až CP9." },
      {
        tab: [
          ["Typ", "Rozměr v mm"],
          ["CP1", "1200 × 1000"],
          ["CP2", "1200 × 800"],
          ["CP3", "1140 × 1140"],
          ["CP4", "1300 × 1100"],
          ["CP5", "1140 × 760"],
          ["CP6", "1200 × 1000"],
          ["CP7", "1300 × 1100"],
          ["CP8", "1140 × 1140"],
          ["CP9", "1140 × 1140"],
        ],
        pozn: "Podle technických listů EPAL.",
      },
      { p: "Typy se stejným půdorysem se liší konstrukcí spodku. CP3 se používá pod sudy a IBC kontejnery." },
      { h2: "Paletové ohrádky a víka" },
      { p: "Ohrádka (nástavec) 1200 × 800 × 200 mm na EUR paletu, ohrádka 800 × 600 × 200 mm na půlpaletu a víko 1200 × 800 mm." },
      { h2: "Které rozměry máme" },
      { p: "Skladem máme EUR palety, jednorázové palety 1200 × 800, palety 1200 × 1000 a ohrádky. CP3, čtvercové palety a půlpalety máme na objednávku z výkupu. Když nesedí žádný rozměr, vyrobíme nové palety na míru." },
      { p: "Napište, co potřebujete, a nabídku pošleme nejpozději další pracovní den." },
    ],
  },
  {
    slug: "paletove-ohradky-a-nastavce",
    nazev: "Paletové ohrádky a nástavce: jak z palety udělat bednu na díly",
    titulek: "Paletové ohrádky a nástavce na europaletu",
    perex: "Díly, odlitky nebo sypké zboží potřebují bednu. Ohrádka na paletu, někdy se jí říká paletový nástavec, z EUR palety bednu udělá.",
    datum: "2024-01-10",
    aktualizovano: DNES,
    stara: "/l/v-dnesni-uspechane-dobe-kdy-se-kazda-sekunda-na-vaze-zlatych-hodin-vahou-presnosti-naklani-je-klicove-hledat-cesty-jak-skladovani-zefektivnit-jako-bychom-hledali-prameny-reky-ktere-vyzivuji-urodnou-krajinu-logistiky-zamerime-se-na-pribeh-jednoho-skl/",
    tema: "Ohrádky",
    obrazek: { predmet: { typ: "ohradka", rozmer: R, ton: "svetla", tonOhradky: "svetla" }, popisek: "Ohrádka 1200 × 800 × 200 mm · kovové panty", alt: "Výkres paletové ohrádky 1200 × 800 nasazené na europaletě" },
    bloky: [
      { h2: "Co je paletová ohrádka" },
      { p: "Dřevěný rám 1200 × 800 × 200 mm s kovovými panty v rozích. Nasadí se na EUR paletu a z palety je bedna. Paletová ohrádka a paletový nástavec je totéž, každá firma tomu říká jinak." },
      { h2: "Výška podle zboží" },
      { p: "Nástavce na paletu se skládají na sebe. Na nízké díly stačí jeden, na vyšší dáte dva nebo tři. Bednu tak máte vždy tak vysokou, jak potřebujete." },
      { h2: "Stohování a místo" },
      { p: "Plné bedny jdou stohovat na sebe. Prázdné ohrádky složíte naplocho a zaberou málo místa. Složených se do kamionu vejde až 2 500 kusů." },
      { h2: "Kdo je používá" },
      { p: "Kovovýroba, slévárny, dodavatelé pro automotive a výrobci plastů. Všude, kde se díly skladují a vozí na europaletách." },
      { h2: "Nové, nebo použité?" },
      { li: ["Použité světlé: světlé dřevo, menší známky použití. Skladem.", "Použité tmavé: tmavší dřevo, plně funkční. Skladem.", "Nové: na objednávku, termín potvrdíme v nabídce."] },
      { p: "Použitá ohrádka udělá stejnou práci jako nová. Před expedicí kontrolujeme panty a prkna." },
      { h2: "K ohrádkám" },
      { p: "Shora bednu uzavře paletové víko 1200 × 800, nové i použité. Na půlpaletu máme ohrádky 800 × 600. Ohrádky přivezeme samostatně, nebo spolu s paletami jedním kamionem. Co vám přebývá, vykoupíme." },
    ],
  },
  {
    slug: "ispm-15-palety-export",
    nazev: "ISPM 15: co musí vědět každý, kdo posílá zboží na paletách do zahraničí",
    titulek: "ISPM 15: palety pro export mimo EU",
    perex: "Posíláte zboží mimo Evropskou unii? Pak musí být dřevěná paleta tepelně ošetřená a označená. Co ISPM 15 vyžaduje a jak poznáte, že paleta vyhovuje.",
    datum: "2023-12-12",
    aktualizovano: DNES,
    stara: "/l/mezinarodni-standardy-pro-palety-co-musi-kazdy-exporter-vedet-o-ispm-15/",
    tema: "Předpisy",
    obrazek: { foto: B + "/foto/lv-27.webp", alt: "Špalíky palet se značkou CZ-0753 HT", popisek: "Značka tepelného ošetření na špalících" },
    bloky: [
      { h2: "Co je ISPM 15" },
      { p: "ISPM 15 je mezinárodní předpis pro dřevěné obaly: palety, bedny, ohrádky a proklady. Vydala ho mezinárodní organizace na ochranu rostlin IPPC. Jeho cílem je, aby se se dřevem nepřenášeli škůdci z jedné země do druhé." },
      { h2: "Co předpis vyžaduje" },
      { p: "Dřevo musí projít tepelným ošetřením. Celý profil dřeva, i jeho jádro, se musí prohřát nejméně na 56 °C a na této teplotě vydržet nejméně 30 minut bez přerušení. Ošetřené dřevo dostane značku." },
      { h2: "Jak vypadá značka" },
      { p: "Značku najdete na paletě vypálenou nebo natištěnou, u EUR palety na prostředním špalíku. Obsahuje:" },
      { li: ["klásek se zkratkou IPPC,", "kód země, u nás CZ,", "číslo licence firmy,", "kód ošetření, u tepelného HT."] },
      { p: "Naše licence má číslo CZ-0753 HT." },
      { h2: "Na co se předpis nevztahuje" },
      { li: ["Dřevo tenčí než 6 mm.", "Obaly celé z lepeného a lisovaného materiálu, například z překližky nebo OSB desek."] },
      { h2: "Kdy ho potřebujete" },
      { p: "Když zboží jede do zemí, které ISPM 15 vyžadují. Platí to například pro Spojené království, USA, Kanadu, Čínu nebo Austrálii. Neošetřenou paletu může celní správa v cílové zemi vrátit nebo zničit na náklady odesílatele." },
      { h2: "Jaké palety použít" },
      {
        li: [
          "EUR palety jsou tepelně ošetřené všechny, nové i použité. Pro export jsou nejjistější volba.",
          "Ostatní použité palety, třeba jednorázové nebo 1200 × 1000, ošetření mají, jen když ho dostaly při výrobě. Dodatečně se neošetřují. Před odesláním zkontrolujte značku na každé paletě.",
          "Potřebujete jiný rozměr ošetřený? Dodáme vám nové palety ošetřené podle ISPM 15 a označené naší značkou.",
        ],
      },
      { p: "Napište, kam zboží jede, a v nabídce to rovnou zohledníme." },
    ],
  },
  {
    slug: "jakou-paletu-vybrat",
    nazev: "Jakou paletu vybrat: EUR, jednorázovou, nebo 1200 × 1000?",
    titulek: "Jakou paletu vybrat pro vaše zboží",
    perex: "Než palety objednáte, stačí si odpovědět na tři otázky: vrací se paleta, kolik váží zboží a jak velké je. Podle toho vyberete druh a nepřeplatíte.",
    datum: "2023-12-05",
    aktualizovano: DNES,
    stara: "/l/zaciname-s-paletami-jak-si-vybrat-ty-prave-a-proc-je-dulezite-myslet-na-jejich-dalsi-zivot/",
    tema: "Výběr palet",
    obrazek: { foto: B + "/foto/dji-0160.webp", alt: "Sklad palet v areálu Palety Vít z dronu", popisek: "Sklad palet v Lomničce u Tišnova" },
    bloky: [
      { h2: "1. Vrací se vám paleta?" },
      { li: ["Ano, odběratel vám ji vrací nebo mění: potřebujete EUR paletu se značkou EPAL nebo EUR/UIC.", "Ne, paleta odjede se zbožím a už ji neuvidíte: stačí jednorázová paleta. Nemá značku EUR, rozměrem ale sedí na EUR paletu, takže projde stejnými regály i vozíky."] },
      { h2: "2. Kolik váží zboží?" },
      { p: "Jednorázové palety 1200 × 800 dodáváme ve třech silách:" },
      { li: ["laťová: prkna do 15 mm, nosnost do 500 kg,", "tunová (tunovka): prkna 17 až 20 mm, nosnost do 1 000 kg,", "silná: prkna 20 až 23 mm, nosnost do 1 300 kg."] },
      { p: "EUR paleta unese až 1 500 kg při rovnoměrném zatížení." },
      { h2: "3. Jak velké je zboží?" },
      {
        li: [
          "Pytle, sypké zboží, nápoje, chemie: palety 1200 × 1000 (CP1, rámová, nebo klasická).",
          "Sudy a IBC kontejnery: chemická paleta CP3 1140 × 1140.",
          "Zboží, které z EUR palety přesahuje: čtvercové palety 1000 × 1000 nebo 1100 × 1100.",
          "Menší zásilky a prodejní plochy: půlpaleta 800 × 600.",
          "Nic z toho nesedí: vyrobíme nové palety na míru.",
        ],
      },
      { h2: "Jede zboží mimo EU?" },
      { p: "Pak potřebujete palety ošetřené podle ISPM 15. EUR palety jsou ošetřené všechny." },
      { h2: "Nová, nebo použitá?" },
      { p: "Nová EUR paleta má čisté světlé dřevo. Použitá unese stejně a vyjde levněji:" },
      { li: ["třída A: převážně světlé dřevo, menší opotřebení,", "třída B: tmavší dřevo, víc cyklů, plně funkční."] },
      { h2: "Na sobě, nebo v zámku?" },
      { p: "Používáte automatický zakladač? Pak potřebujete palety naložené na sobě. Do kamionu se jich vejde 561 až 594. Bez zakladače je naložíme v zámku a vejde se jich 700 až 756, takže doprava na kus vyjde levněji." },
      { h2: "Co dál" },
      { p: "Napište nám, co vozíte a kolik palet potřebujete. Nabídku s cenou a termínem pošleme nejpozději další pracovní den." },
    ],
  },
  {
    slug: "eur-paleta-trida-a-a-b",
    nazev: "EUR paleta třídy A a B: v čem se liší",
    perex: "Obě unesou stejně a obě se dají dál měnit kus za kus. Liší se vzhledem a tím, kolikrát už paleta jela. Podle toho vyberete, kolik zaplatíte.",
    datum: DNES,
    tema: "EUR palety",
    obrazek: { predmet: { typ: "stoh", rozmer: R, epal: true, koty: false, tony: ["tmava", "svetla"] }, popisek: "EUR palety třídy B a A", alt: "Výkres dvou EUR palet na sobě: tmavá třída B a světlá třída A" },
    bloky: [
      { h2: "Co mají společné" },
      { li: ["Rozměr 1200 × 800 × 144 mm.", "Nosnost až 1 500 kg při rovnoměrném zatížení.", "Tepelné ošetření podle ISPM 15.", "Na každé straně aspoň jedno čitelné označení EPAL nebo EUR/UIC.", "Dají se dál měnit kus za kus."] },
      { h2: "Třída A, světlá" },
      { p: "Převážně světlé dřevo a menší známky použití. Dřevo smí být lehce naštípnuté. Hodí se tam, kde paleta jede ke koncovému zákazníkovi a záleží na vzhledu." },
      { h2: "Třída B, tmavá" },
      { p: "Tmavší dřevo, paleta už jela víckrát. Je plně funkční a unese stejně jako áčko. Hodí se tam, kde na barvě dřeva nezáleží, a vyjde levněji." },
      { h2: "Opravené palety" },
      { p: "Opravené EUR palety nejsou zvláštní třída. Po opravě je zařadíme do třídy A nebo B podle stavu. Světlejší prkno na tmavé paletě je prkno vyměněné při opravě." },
      { h2: "Kdo o třídě rozhoduje" },
      { p: "Každou paletu třídíme ručně u nás v areálu. Když od nás palety kupujete, dostanete tu třídu, kterou máte v nabídce." },
      { h2: "Jak je naložíme" },
      { p: "Na sobě do automatického zakladače, nebo v zámku, když zakladač nemáte. Napište počet a třídu a nabídku máte nejpozději další pracovní den." },
    ],
  },
  {
    slug: "drevene-preklizkove-plastove-palety",
    nazev: "Dřevěné, překližkové, nebo plastové palety?",
    perex: "Každý materiál se hodí na něco jiného. Krátké srovnání, ať víte, kdy se vyplatí dřevo a kdy plast.",
    datum: "2024-02-05",
    aktualizovano: DNES,
    stara: "/l/preklizkove-palety-versus-plastove-palety-kompletni-srovnani-pro-podnikatele/",
    tema: "Výběr palet",
    obrazek: { foto: B + "/foto/lv-73.webp", alt: "Stohy použitých dřevěných palet na dvoře Palety Vít" },
    bloky: [
      { h2: "Dřevěné palety" },
      { li: ["Unesou hodně a dají se opravit. Poškozený prvek se vymění a paleta jede dál.", "EUR palety se mění kus za kus v celé Evropě.", "Na konci života se rozeberou na materiál.", "Do zemí mimo EU musí být tepelně ošetřené podle ISPM 15. EUR palety jsou ošetřené všechny."] },
      { h2: "Překližkové (lisované) palety" },
      { li: ["Jsou lehké a dají se skládat do sebe, takže zaberou málo místa.", "Do zahraničí nepotřebují tepelné ošetření, předpis ISPM 15 se na lisované dřevo nevztahuje.", "Poškozenou lisovanou paletu opravit nejde."] },
      { h2: "Plastové palety" },
      { li: ["Snadno se myjí, proto je používá potravinářství a farmacie v čistých provozech.", "Nesají vlhkost.", "Pořizovací cena je vyšší a poškozenou plastovou paletu neopravíte."] },
      { h2: "Co děláme my" },
      { p: "Věnujeme se jen dřevěným paletám. Plastové palety neprodáváme ani nevykupujeme. U dřevěných palet vám poradíme s druhem i třídou a nabídku pošleme nejpozději další pracovní den." },
    ],
  },
  {
    slug: "co-ovlivnuje-cenu-palet",
    nazev: "Co ovlivňuje cenu palet",
    perex: "Proč stojí stejná paleta jednou víc a jindy míň? Cenu palet ovlivňuje pár věcí. Když je znáte, víte, kde se dá ušetřit.",
    datum: "2023-12-21",
    aktualizovano: DNES,
    stara: "/l/globalni-trendy-v-cenach-reziva-a-jejich-dopad-na-ceske-podnikatele/",
    tema: "Ceny",
    obrazek: { foto: B + "/foto/lv-38.webp", alt: "Palety naložené v kamionu", popisek: "Plný kamion vyjde na kus nejlépe" },
    bloky: [
      { h2: "Cena řeziva" },
      { p: "Nové palety se vyrábějí z řeziva, takže jejich cena jde nahoru a dolů s cenou dřeva. Použitých palet se to týká míň." },
      { h2: "Kolik palet je zrovna k mání" },
      { p: "Použité palety pocházejí z výkupu. Když firmy palet vracejí hodně, je jich dost. Když je drží u sebe, je jich málo a cena roste." },
      { h2: "Druh a třída" },
      { p: "Nová EUR paleta stojí víc než použitá. Třída A víc než třída B. Jednorázová paleta bez značky EUR vyjde levněji než EUR paleta." },
      { h2: "Počet kusů a doprava" },
      { p: "Plný kamion vyjde na kus levněji než pár desítek palet. Svou roli hraje i vzdálenost." },
      { h2: "Na sobě, nebo v zámku" },
      { p: "V zámku se do kamionu vejde 700 až 756 EUR palet, na sobě 561 až 594. V zámku tak doprava na kus vyjde levněji." },
      { h2: "Jak ušetřit" },
      { li: ["Kde se paleta nevrací, berte jednorázové palety.", "Kde nezáleží na vzhledu, stačí třída B.", "Objednávejte víc najednou, ideálně plný kamion.", "Palety, které vám přebývají, nám prodejte. Vykoupíme je, i poškozené."] },
      { p: "Napište počet a místo dodání. Nabídku s cenou a termínem pošleme nejpozději další pracovní den." },
    ],
  },
  {
    slug: "palety-na-firemni-akce-a-veletrhy",
    nazev: "Palety na firemní akce a veletrhy",
    perex: "Z palet se dá rychle postavit pult, posezení nebo celý stánek. Na co si dát pozor a co s paletami po akci.",
    datum: "2024-01-10",
    aktualizovano: DNES,
    stara: "/l/drevene-palety-ve-sluzbach-event-managementu-kreativni-vyuziti-na-firemnich-akcich-a-veletrzich/",
    tema: "Využití palet",
    obrazek: { predmet: { typ: "stoh", rozmer: R, epal: true, koty: false, tony: ["svetla", "svetla", "svetla"] }, popisek: "Tři palety na sobě · základ pultu", alt: "Výkres tří světlých EUR palet na sobě" },
    bloky: [
      { h2: "Co se z palet staví" },
      { li: ["Pulty a stoly: dvě až tři palety na sobě, nahoře deska nebo sklo.", "Posezení: palety na sobě, na nich matrace nebo polštáře.", "Stěny stánku a regály na vzorky: palety postavené na výšku a pevně spojené."] },
      { h2: "Jaké palety vybrat" },
      { li: ["EUR palety třídy A: stejný rozměr, světlé dřevo, dobře vypadají.", "Nové palety: když chcete úplně čisté dřevo.", "Vybírejte palety se značkou HT, tedy tepelně ošetřené. Palety se značkou MB nepoužívejte, byly ošetřené chemicky."] },
      { h2: "Na co si dát pozor" },
      { li: ["Hrany a plochy, na které lidé sahají, obruste.", "Zkontrolujte, že z palet nečouhají hřebíky.", "Palety postavené na výšku pevně spojte nebo ukotvěte, ať se nepřevrátí."] },
      { h2: "Co s paletami po akci" },
      { p: "Nemusíte je skladovat ani vyhazovat. Vykoupíme je od vás zpátky. Napište počet a místo a nabídku pošleme nejpozději další pracovní den." },
    ],
  },
  {
    slug: "nabytek-z-palet",
    nazev: "Nábytek z palet: jak vybrat a připravit paletu",
    perex: "Postel, lavice nebo police z palet. Než začnete, vyberte správnou paletu. Rozhoduje značka, stav a čisté dřevo.",
    datum: "2023-12-07",
    aktualizovano: DNES,
    stara: "/l/jak-vybrat-a-pripravit-palety-pro-vyrobu-nabytku-kompletni-pruvodce-pro-kutily/",
    tema: "Využití palet",
    obrazek: { foto: B + "/foto/produkty/eur-nova.webp", alt: "Nová EUR paleta ze světlého dřeva" },
    bloky: [
      { h2: "Jakou paletu vybrat" },
      {
        li: [
          "Značka HT: paleta je tepelně ošetřená, bez chemie. Do bytu se hodí jen takové.",
          "Značka MB: paleta byla ošetřená metylbromidem. V EU se k ošetření palet nepoužívá, palety s touto značkou ale můžou přijet ze zemí mimo EU. Do bytu je nepoužívejte.",
          "Bez skvrn: paleta, na které se vozila chemie nebo potraviny, může mít v dřevě skvrny a zápach. Vyberte čistou.",
          "Pevná: prkna a špalíky bez trhlin, hřebíky nevyčnívají.",
        ],
      },
      { p: "EUR palety jsou tepelně ošetřené všechny. Mají stejný rozměr 1200 × 800 mm, takže z nich nábytek dobře sestavíte." },
      { h2: "Jak paletu připravit" },
      { ol: ["Očistěte ji kartáčem a vodou.", "Nechte ji dobře vyschnout.", "Obruste plochy a hrany, kterých se budete dotýkat.", "Dotáhněte nebo vytáhněte vyčnívající hřebíky.", "Natřete ji olejem, lakem nebo barvou."] },
      { h2: "Co z palet postavit" },
      { li: ["Postel: palety vedle sebe, na nich matrace.", "Lavice na zahradu: palety na sobě, nahoře podušky.", "Police: paleta na výšku, přišroubovaná ke zdi."] },
      { h2: "Zbyly vám palety?" },
      { p: "Palety, které po stavbě zbudou, od vás vykoupíme. Vykupujeme i od soukromníků.", odkaz: ["Výkup palet pro soukromníky", "/vykup-palet/soukromnici/"] },
    ],
  },
  {
    slug: "vyvyseny-zahon-z-palet",
    nazev: "Vyvýšený záhon z palet",
    perex: "Vyvýšený záhon z palet postavíte za odpoledne a záda vám poděkují. Jak ho postavit, aby vydržel víc sezón.",
    datum: "2023-12-14",
    aktualizovano: DNES,
    stara: "/l/ekologicky-zahradni-trend-zahony-z-palet-a-jejich-vyhody/",
    tema: "Využití palet",
    obrazek: { predmet: { typ: "paleta", rozmer: R, jednorazova: true, ton: "svetla", vyskaKota: false }, popisek: "Paleta 1200 × 800 · základ záhonu", alt: "Výkres dřevěné palety 1200 × 800" },
    bloky: [
      { h2: "Proč vyvýšený záhon" },
      { li: ["Pracujete vestoje nebo vsedě, bez ohýbání.", "Na jaře se zemina prohřeje dřív.", "Hlínu i kompost si namícháte sami."] },
      { h2: "Jaké palety použít" },
      { p: "Jen palety se značkou HT, tedy tepelně ošetřené. Palety se značkou MB ani natřené nebo zašpiněné od chemie do záhonu nepatří, pěstujete v nich jídlo." },
      { h2: "Jak ho postavit" },
      { ol: ["Ze čtyř palet postavených na výšku sestavte obdélník a v rozích je sešroubujte.", "Vnitřní stěny vyložte nopovou fólií nebo geotextilií. Dřevo nebude v přímém kontaktu s vlhkou zeminou.", "Dno nechte otevřené, ať voda odtéká. Proti hrabošům dejte na dno pletivo.", "Spodek vyplňte větvemi a hrubým kompostem, nahoru dejte kvalitní zeminu."] },
      { h2: "Jak dlouho vydrží" },
      { p: "Tepelné ošetření dřevo proti hnilobě nechrání. Bez fólie dřevo ve vlhké zemině časem zetlí. S fólií a nátěrem zvenku vydrží záhon déle." },
      { h2: "Zbyly vám palety?" },
      { p: "Palety, které po stavbě zbudou, od vás vykoupíme. Vykupujeme i od soukromníků.", odkaz: ["Výkup palet pro soukromníky", "/vykup-palet/soukromnici/"] },
    ],
  },
];

/* Seznam od nejnovějšího podle data zveřejnění (přání Lukáše 9. 12. 2026); při shodě rozhoduje pořadí v poli (hledanost). */
export const verejne = () => CLANKY.filter((c) => !c.koncept).sort((a, b) => b.datum.localeCompare(a.datum));
export const clanek = (slug: string) => CLANKY.find((c) => c.slug === slug);
// "RRRR-MM-DD" → 15. listopadu 2024; "RRRR-MM" (jen měsíc) → listopad 2019; "RRRR" (jen rok) → 2023
export const datumCZ = (d: string) =>
  d.length === 4 ? d : new Date(d).toLocaleDateString("cs-CZ", d.length === 7 ? { month: "long", year: "numeric" } : { day: "numeric", month: "long", year: "numeric" });
