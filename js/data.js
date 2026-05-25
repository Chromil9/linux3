// Linux Vizsga Trainer adatbank
// Statikus adatfájl: nincs backend, GitHub Pages-en közvetlenül működik.
window.LINUX_TOPICS = [
  {
    "id": 1,
    "title": "Linux és operációs rendszer alapok",
    "subtitle": "kernel, shell, CLI, multiuser, multitasking, Unix-szemlélet",
    "diagram": "layers",
    "article": {
      "lead": "A Linux alapja az operációs rendszer réteges szemlélete: hardver, kernel, fájlrendszer, shell és alkalmazások. A vizsgán főleg fogalmi különbségeket kérdeznek: kernel vs shell, CLI vs GUI, program vs folyamat.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: Operációs rendszer, Kernel, Shell, CLI, GUI, Multitasking. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Az alkalmazások futását vezérlő programrendszer, amely kapcsolatot ad a hardver és a programok között.",
            "Az operációs rendszer magja, amely folyamatokat, memóriát, perifériákat és fájlrendszert kezel.",
            "Parancsértelmező program, amely parancsokat értelmez és programokat indít."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: Operációs rendszer és Kernel",
            "Tipikus csapda: Nem szabad egyszerűen grafikus felületnek tekinteni.",
            "Gyakorlati példa: Egy program fájlt nyit meg, de a lemezműveletet az operációs rendszer végzi."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: Operációs rendszer, Kernel, Shell.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "Operációs rendszer",
        "definition": "Az alkalmazások futását vezérlő programrendszer, amely kapcsolatot ad a hardver és a programok között.",
        "why": "A legtöbb Linux-műveletnél tudni kell, hogy a hardvert végül az operációs rendszer kezeli.",
        "example": "Egy program fájlt nyit meg, de a lemezműveletet az operációs rendszer végzi.",
        "trap": "Nem szabad egyszerűen grafikus felületnek tekinteni."
      },
      {
        "term": "Kernel",
        "definition": "Az operációs rendszer magja, amely folyamatokat, memóriát, perifériákat és fájlrendszert kezel.",
        "why": "Fork, exec, pipe és fájlműveletek végül kernel-szolgáltatásokhoz kötődnek.",
        "example": "A fork rendszerhívásnál a kernel hozza létre az új folyamatot.",
        "trap": "A kernel nem azonos a shell-lel."
      },
      {
        "term": "Shell",
        "definition": "Parancsértelmező program, amely parancsokat értelmez és programokat indít.",
        "why": "A shellen keresztül használod a változókat, átirányítást, pipe-ot és scripteket.",
        "example": "A bash értelmezi az ls -la parancsot.",
        "trap": "A shell nem maga az operációs rendszer magja."
      },
      {
        "term": "CLI",
        "definition": "Parancssoros felület, ahol szöveges parancsokkal dolgozunk.",
        "why": "Automatizálható, pontosan ismételhető és jól kombinálható.",
        "example": "Egy pipeline több parancsot köt össze egy sorban.",
        "trap": "A CLI nem elavult, hanem programozható felület."
      },
      {
        "term": "GUI",
        "definition": "Grafikus felület ikonokkal, ablakokkal és kattintásokkal.",
        "why": "Jó egyszerű feladatokra, de kevésbé automatizálható, mint a CLI.",
        "example": "Fájlkezelőben kattintással másolsz fájlt.",
        "trap": "A GUI nem helyettesíti teljesen a shellt."
      },
      {
        "term": "Multitasking",
        "definition": "Több folyamat futásának kezelése CPU-idő megosztásával vagy párhuzamosítással.",
        "why": "A folyamatállapotok és ütemezés megértéséhez alapfogalom.",
        "example": "Fordítás közben más terminálparancs is futtatható.",
        "trap": "Nem azt jelenti, hogy egyetlen program mindent egyszerre csinál."
      },
      {
        "term": "Multiuser",
        "definition": "Több felhasználó használhatja ugyanazt a rendszert elkülönített jogosultságokkal.",
        "why": "Jogosultságok, tulajdonosok, csoportok és home könyvtárak miatt fontos.",
        "example": "Egy egyetemi Linux szerveren több diák dolgozik egyszerre.",
        "trap": "Nem csak több terminálablakot jelent."
      },
      {
        "term": "Réteges felépítés",
        "definition": "A rendszer hardver, kernel, fájlrendszer, shell és alkalmazás rétegekre bontható.",
        "why": "Segít elhelyezni, hogy egy parancs melyik szinten működik.",
        "example": "A shell parancsot indít, a kernel hajtja végre a rendszerhívást.",
        "trap": "A rétegek nem külön gépek, hanem logikai szerepek."
      },
      {
        "term": "Nyílt forráskód",
        "definition": "A forráskód tanulmányozható, módosítható és újrafordítható.",
        "why": "Tanulási, biztonsági és testreszabási előnyt ad.",
        "example": "Egy parancssori eszköz forrása megvizsgálható.",
        "trap": "Nem jelenti automatikusan, hogy minden szolgáltatás ingyenes."
      },
      {
        "term": "Szerszámosláda-elv",
        "definition": "Kis programok egy dolgot jól csinálnak, majd pipe-pal összeköthetők.",
        "why": "Ez a Unix/Linux parancssori gondolkodás alapja.",
        "example": "cat file majd grep majd sort láncolható.",
        "trap": "Nem egyetlen óriásprogram a cél."
      },
      {
        "term": "Rendszerhívás",
        "definition": "Programból kért kernel-szolgáltatás, például fájlművelet vagy folyamatlétrehozás.",
        "why": "A C-s Linux programozás rendszerhívásokra épül.",
        "example": "fork, pipe, read és write ilyen műveletekhez kapcsolódnak.",
        "trap": "Nem egyszerű shell parancs."
      },
      {
        "term": "Standard csatornák",
        "definition": "A program alap bemenete, kimenete és hibacsatornája: stdin, stdout, stderr.",
        "why": "Ezek nélkül nem érthető az átirányítás és a pipeline.",
        "example": "grep fájlnév nélkül stdin-ről olvas.",
        "trap": "A stdout nem mindig képernyő, átirányítható."
      },
      {
        "term": "POSIX szemlélet",
        "definition": "Unix-szerű szabványos interfészek és viselkedések összessége.",
        "why": "Hordozható shell és C programok írásában segít.",
        "example": "Egyszerű script több Unix-szerű rendszeren működhet.",
        "trap": "Nem egy konkrét Linux disztribúció."
      },
      {
        "term": "SSH-s szervermunka",
        "definition": "Távoli Linux használata parancssoron keresztül.",
        "why": "Szervereken gyakori, hogy a CLI az elsődleges felület.",
        "example": "ssh felhasznalo@host paranccsal lehet belépni.",
        "trap": "Nem feltétlenül jár grafikus felülettel."
      }
    ]
  },
  {
    "id": 2,
    "title": "Shell parancsok és fájlnevek",
    "subtitle": "parancsformátum, opciók, argumentumok, útvonalak, globbing",
    "diagram": "tree",
    "article": {
      "lead": "A shell parancsoknál a cél a parancssor felbontása: mi a parancs neve, mi az opció, mi az argumentum, és hogyan értelmeződnek az útvonalak és fájlnevek.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: Parancsformátum, Opció, Argumentum, man, apropos, whatis. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "A parancs tipikus alakja: parancsnév, opciók, argumentumok, állományok.",
            "A parancs működését módosító kapcsoló, gyakran kötőjellel kezdődik.",
            "A parancsnak átadott érték vagy fájlnév, amin dolgozik."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: Parancsformátum és Opció",
            "Tipikus csapda: Nem minden szó külön parancs.",
            "Gyakorlati példa: ls -la /tmp esetén ls a parancs, -la opció, /tmp argumentum."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: Parancsformátum, Opció, Argumentum.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "Parancsformátum",
        "definition": "A parancs tipikus alakja: parancsnév, opciók, argumentumok, állományok.",
        "why": "Így lehet felismerni, melyik rész mit jelent a parancssorban.",
        "example": "ls -la /tmp esetén ls a parancs, -la opció, /tmp argumentum.",
        "trap": "Nem minden szó külön parancs."
      },
      {
        "term": "Opció",
        "definition": "A parancs működését módosító kapcsoló, gyakran kötőjellel kezdődik.",
        "why": "Vizsgán gyakran kérdezik az opció hatását.",
        "example": "grep -i kis- és nagybetűtől függetlenül keres.",
        "trap": "Az opció nem fájlnév."
      },
      {
        "term": "Argumentum",
        "definition": "A parancsnak átadott érték vagy fájlnév, amin dolgozik.",
        "why": "A parancs viselkedése az argumentumtól függhet.",
        "example": "cat jegyzet.txt esetén a fájlnév argumentum.",
        "trap": "Nem minden argumentum opció."
      },
      {
        "term": "man",
        "definition": "Kézikönyv-oldalakat megjelenítő parancs.",
        "why": "Önálló tanuláshoz és pontos szintaxis ellenőrzéshez alap.",
        "example": "man grep megmutatja a grep dokumentációját.",
        "trap": "Nem internetes kereső, hanem kézikönyv."
      },
      {
        "term": "apropos",
        "definition": "Kulcsszó alapján keres a kézikönyv-oldalak leírásában.",
        "why": "Akkor hasznos, ha nem tudod a pontos parancsnevet.",
        "example": "apropos directory könyvtáras témákat listázhat.",
        "trap": "Nem a fájlok tartalmában keres."
      },
      {
        "term": "whatis",
        "definition": "Rövid, egysoros leírást ad egy parancsról.",
        "why": "Gyors azonosításra jó.",
        "example": "whatis chmod röviden megmondja, mire való.",
        "trap": "Nem helyettesíti a man részletes leírását."
      },
      {
        "term": "Abszolút útvonal",
        "definition": "Olyan elérési út, amely a gyökérből, vagyis / jelből indul.",
        "why": "Mindig ugyanarra a helyre mutat, függetlenül az aktuális könyvtártól.",
        "example": "/var/log abszolút útvonal.",
        "trap": "Nem a home könyvtárból indul."
      },
      {
        "term": "Relatív útvonal",
        "definition": "Az aktuális könyvtárhoz képest értelmezett útvonal.",
        "why": "Scriptben veszélyes lehet, ha változik a futtatási hely.",
        "example": "lab1/input.txt relatív útvonal.",
        "trap": "Nem mindig ugyanarra a fájlra mutat."
      },
      {
        "term": "Home könyvtár",
        "definition": "A felhasználó saját alapkönyvtára, röviden ~ vagy HOME változó.",
        "why": "Saját fájlok és konfigurációk gyakran itt vannak.",
        "example": "cd ~ visszavisz a home könyvtárba.",
        "trap": "Nem azonos a gyökérkönyvtárral."
      },
      {
        "term": "Aktuális könyvtár",
        "definition": "Az a könyvtár, amelyből a relatív útvonalak értelmeződnek.",
        "why": "A legtöbb parancs relatív fájlneveit ez határozza meg.",
        "example": "pwd kiírja az aktuális könyvtárat.",
        "trap": "Nem feltétlenül a script saját könyvtára."
      },
      {
        "term": "Case-sensitive fájlnév",
        "definition": "Linux alatt a kis- és nagybetűk különböznek fájlnevekben.",
        "why": "Ez gyakori hiba Windows után.",
        "example": "alma.txt és Alma.txt két külön fájl lehet.",
        "trap": "Nem igaz, hogy a fájlnév-kisbetűsítés automatikus."
      },
      {
        "term": "Rejtett fájl",
        "definition": "Ponttal kezdődő fájl, amelyet sima ls nem listáz alapból.",
        "why": "Konfigurációs fájlok gyakran rejtettek.",
        "example": ".bashrc tipikus rejtett fájl.",
        "trap": "Nem automatikusan titkosított fájl."
      },
      {
        "term": "Globbing",
        "definition": "Shell fájlnév-kiterjesztés csillag, kérdőjel és szögletes zárójel alapján.",
        "why": "Fontos elkülöníteni a reguláris kifejezésektől.",
        "example": "ls *.c a c végű fájlokra bővülhet.",
        "trap": "Nem regex, hanem shell által végzett bővítés."
      },
      {
        "term": "Idézőjelek",
        "definition": "Befolyásolják, hogyan kezeli a shell a szóközt, változót és metakaraktert.",
        "why": "Rossz idézésből sok script-hiba lesz.",
        "example": "Dupla idézőjelben a változó kifejtődik, egyszeresben nem.",
        "trap": "Nem csak esztétikai elem."
      }
    ]
  },
  {
    "id": 3,
    "title": "Átirányítás, metakarakterek és pipeline",
    "subtitle": "stdin, stdout, stderr, >, >>, <, |, &&, ||, idézés",
    "diagram": "pipeline",
    "article": {
      "lead": "Ez a gyakorlati Linux egyik legfontosabb része: adatfolyamok, átirányítások és parancsláncok segítségével kis eszközökből összetett feldolgozás építhető.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: stdin, stdout, stderr, > átirányítás, >> átirányítás, < átirányítás. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "A program standard bemeneti csatornája.",
            "A program standard kimeneti csatornája.",
            "A program standard hibacsatornája."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: stdin és stdout",
            "Tipikus csapda: Nem mindig a billentyűzet.",
            "Gyakorlati példa: grep minta fájl nélkül stdin-ről olvas."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: stdin, stdout, stderr.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "stdin",
        "definition": "A program standard bemeneti csatornája.",
        "why": "A bemeneti átirányítás és pipe megértéséhez kell.",
        "example": "grep minta fájl nélkül stdin-ről olvas.",
        "trap": "Nem mindig a billentyűzet."
      },
      {
        "term": "stdout",
        "definition": "A program standard kimeneti csatornája.",
        "why": "A pipe alapból ezt adja át a következő parancsnak.",
        "example": "ls kimenete alapból stdout.",
        "trap": "Nem azonos a hibakimenettel."
      },
      {
        "term": "stderr",
        "definition": "A program standard hibacsatornája.",
        "why": "Hibák külön fájlba vagy /dev/null-ba irányíthatók.",
        "example": "find / 2>/dev/null elrejtheti a hibákat.",
        "trap": "Nem kerül automatikusan minden pipe-ba."
      },
      {
        "term": "> átirányítás",
        "definition": "A stdout tartalmát fájlba írja felülírással.",
        "why": "Adatvesztést okozhat, ha nem figyelsz.",
        "example": "ls > lista.txt felülírja a fájlt.",
        "trap": "Nem hozzáfűzésre való."
      },
      {
        "term": ">> átirányítás",
        "definition": "A stdout tartalmát fájl végéhez fűzi.",
        "why": "Logolásnál és naplózásnál gyakori.",
        "example": "date >> naplo.txt új sort adhat hozzá.",
        "trap": "Nem törli a régi tartalmat."
      },
      {
        "term": "< átirányítás",
        "definition": "A program stdin-jét fájlból adja.",
        "why": "Olyan parancsoknál jó, amelyek stdin-ről olvasnak.",
        "example": "sort < nevek.txt fájlból rendez.",
        "trap": "Nem kimenetet ír fájlba."
      },
      {
        "term": "Pipe",
        "definition": "Egy parancs stdoutját a következő parancs stdin-jére köti.",
        "why": "Ez a Linux eszközök összekapcsolásának alapja.",
        "example": "who | sort | more klasszikus példa.",
        "trap": "Nem ideiglenes szövegfájlt jelent."
      },
      {
        "term": "/dev/null",
        "definition": "Speciális eszköz, amely elnyeli a bele írt adatot.",
        "why": "Felesleges kimenet vagy hibák eldobására használható.",
        "example": "cmd >/dev/null elrejti a normál kimenetet.",
        "trap": "Nem tárol visszakereshető adatot."
      },
      {
        "term": "2>&1",
        "definition": "A stderr-t a stdout aktuális céljára irányítja.",
        "why": "Teljes naplózáshoz fontos.",
        "example": "cmd >out.txt 2>&1 mindkét kimenetet fájlba teszi.",
        "trap": "A sorrend nem mindegy."
      },
      {
        "term": "&&",
        "definition": "A második parancs csak akkor fut, ha az első sikeres.",
        "why": "Rövid feltételes végrehajtás.",
        "example": "gcc main.c && ./a.out csak sikeres fordítás után futtat.",
        "trap": "Nem egyszerű parancselválasztó."
      },
      {
        "term": "||",
        "definition": "A második parancs csak akkor fut, ha az első sikertelen.",
        "why": "Rövid hibakezelési forma.",
        "example": "mkdir x || echo hiba.",
        "trap": "Nem azt jelenti, hogy mindig mindkettő lefut."
      },
      {
        "term": ";",
        "definition": "Parancsokat választ el, függetlenül az exit kódtól.",
        "why": "Megkülönböztetendő az && és || használatától.",
        "example": "echo egy; echo ketto egymás után fut.",
        "trap": "Nem ellenőrzi az előző sikerét."
      },
      {
        "term": "& háttérben",
        "definition": "A parancsot háttérben indítja.",
        "why": "A shell nem várja meg interaktívan a befejezést.",
        "example": "sleep 60 & háttérfolyamatot indít.",
        "trap": "Nem szünteti meg automatikusan a folyamatot."
      },
      {
        "term": "Escape",
        "definition": "Metakarakterek levédése backslash-sel vagy idézőjelekkel.",
        "why": "Megakadályozza a shell nem kívánt értelmezését.",
        "example": "echo \\* csillagot ír ki.",
        "trap": "Nem mindegy, mikor történik a kifejtés."
      }
    ]
  },
  {
    "id": 4,
    "title": "Reguláris kifejezések",
    "subtitle": "mintakeresés, alap és kiterjesztett regex, tipikus csapdák",
    "diagram": "regex",
    "article": {
      "lead": "A regex szövegminták leírására szolgál. Grep, sed, awk és bash feltételek esetén is előkerül. A legnagyobb csapda, hogy nem azonos a shell globbinggal.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: Regex, Pont, Csillag, Plusz, Kérdőjel, ^ sor eleje. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Szövegminta, amely karakterláncok illeszkedését írja le.",
            "Regexben egy tetszőleges nem újsor karaktert jelent.",
            "Az előző regex-elem nulla vagy több előfordulása."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: Regex és Pont",
            "Tipikus csapda: Nem ugyanaz, mint a shell globbing.",
            "Gyakorlati példa: grep -E '^[0-9]+$' számokat keres."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: Regex, Pont, Csillag.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "Regex",
        "definition": "Szövegminta, amely karakterláncok illeszkedését írja le.",
        "why": "Grep, sed, awk és validálás alapja.",
        "example": "grep -E '^[0-9]+$' számokat keres.",
        "trap": "Nem ugyanaz, mint a shell globbing."
      },
      {
        "term": "Pont",
        "definition": "Regexben egy tetszőleges nem újsor karaktert jelent.",
        "why": "Escape nélkül túl általános mintát adhat.",
        "example": "ab. illeszkedhet abc vagy ab1 alakra.",
        "trap": "Nem mindig literális pont."
      },
      {
        "term": "Csillag",
        "definition": "Az előző regex-elem nulla vagy több előfordulása.",
        "why": "Tipikus csapda, mert nem önállóan jelent bármit.",
        "example": "a* illeszkedik üres szövegre és aaa alakra.",
        "trap": "Nem egy karaktert jelent."
      },
      {
        "term": "Plusz",
        "definition": "Kiterjesztett regexben az előző elem egy vagy több előfordulása.",
        "why": "Megkülönbözteti az üres találatot engedő csillagtól.",
        "example": "[0-9]+ egy vagy több számjegy.",
        "trap": "Alap grepben gyakran grep -E kell."
      },
      {
        "term": "Kérdőjel",
        "definition": "Kiterjesztett regexben nulla vagy egy előfordulás.",
        "why": "Opcionális részekhez hasznos.",
        "example": "colou?r illeszkedhet color és colour alakra.",
        "trap": "Nem ugyanaz, mint globbingban."
      },
      {
        "term": "^ sor eleje",
        "definition": "A minta sor elejéhez rögzítése.",
        "why": "Teljes sor validálásánál fontos.",
        "example": "^alma alma-val kezdődő sort keres.",
        "trap": "Karakterosztályban tagadás is lehet."
      },
      {
        "term": "$ sor vége",
        "definition": "A minta sor végéhez rögzítése.",
        "why": "A ^ jellel együtt teljes sort lehet ellenőrizni.",
        "example": "txt$ txt-re végződést keres.",
        "trap": "Nem shell változójel ebben a kontextusban."
      },
      {
        "term": "Karakterosztály",
        "definition": "Szögletes zárójelben megadott karakterek egyikére illeszkedik.",
        "why": "Tartományokat lehet megadni röviden.",
        "example": "[a-z] egy kisbetű.",
        "trap": "[abc] nem az abc szót jelenti."
      },
      {
        "term": "Tagadott karakterosztály",
        "definition": "A [^...] olyan karakterre illeszkedik, amely nincs a felsorolásban.",
        "why": "Számjegyet nem tartalmazó soroknál gyakori.",
        "example": "[^0-9] egy nem számjegy karakter.",
        "trap": "Eleje-vége rögzítés nélkül félreérthető."
      },
      {
        "term": "Ismétlésszám",
        "definition": "Az {m,n} legalább m és legfeljebb n előfordulást jelent.",
        "why": "Fix hosszúságú mintákhoz fontos.",
        "example": "[0-9]{4} pontosan négy számjegy.",
        "trap": "Alap regexben escape szükséges lehet."
      },
      {
        "term": "Alternatíva",
        "definition": "A | két vagy több lehetőség közti választás regexben.",
        "why": "Több mintát lehet egy kifejezésbe foglalni.",
        "example": "alma|korte két szót fogadhat el.",
        "trap": "Nem shell pipe, ha regexben használod."
      },
      {
        "term": "Csoportosítás",
        "definition": "A zárójel regex-részeket csoportosít.",
        "why": "Ismétléshez és visszahivatkozáshoz fontos.",
        "example": "(ab)+ az ab egység ismétlése.",
        "trap": "Alap regexben escape kellhet."
      },
      {
        "term": "Visszahivatkozás",
        "definition": "Korábban zárójelezett részre hivatkozik.",
        "why": "Ismétlődő minták felismerésére jó.",
        "example": "([a-z])\\1 két azonos betűt kereshet.",
        "trap": "Nem shell pozicionális paraméter."
      },
      {
        "term": "POSIX karakterosztály",
        "definition": "Nevesített osztály, például [[:digit:]] vagy [[:alpha:]].",
        "why": "Robusztus karaktercsoportokat ad.",
        "example": "[[:digit:]]+ számjegyek sorozata.",
        "trap": "Nem [:digit:] önmagában."
      }
    ]
  },
  {
    "id": 5,
    "title": "Szűrők: grep, sed, awk",
    "subtitle": "szöveges adatfolyamok keresése, átalakítása, mezőfeldolgozás",
    "diagram": "filters",
    "article": {
      "lead": "A szűrők bemenetet olvasnak, valamit keresnek, törölnek, cserélnek vagy átalakítanak, majd eredményt írnak. A grep, sed és awk együtt a Linux szövegfeldolgozás gerince.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: Szűrő, grep, grep -E, grep -i, grep -v, grep -r. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Bemenetet feldolgozó, szűrő vagy átalakító program.",
            "Mintára illeszkedő sorokat ír ki.",
            "Kiterjesztett reguláris kifejezésekkel keres."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: Szűrő és grep",
            "Tipikus csapda: Nem grafikus keresőeszköz.",
            "Gyakorlati példa: cat file | grep alma | sort."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: Szűrő, grep, grep -E.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "Szűrő",
        "definition": "Bemenetet feldolgozó, szűrő vagy átalakító program.",
        "why": "A Linux pipe-os munkamódszerének alapja.",
        "example": "cat file | grep alma | sort.",
        "trap": "Nem grafikus keresőeszköz."
      },
      {
        "term": "grep",
        "definition": "Mintára illeszkedő sorokat ír ki.",
        "why": "Kereséshez és logelemzéshez alap.",
        "example": "grep -n main *.c sorszámmal keres.",
        "trap": "Alapból nem csak a találat szót írja."
      },
      {
        "term": "grep -E",
        "definition": "Kiterjesztett reguláris kifejezésekkel keres.",
        "why": "Plusz, alternatíva és zárójelek miatt hasznos.",
        "example": "grep -E '^[0-9]+$' számokat keres.",
        "trap": "Nem rekurzív mód, arra -r való."
      },
      {
        "term": "grep -i",
        "definition": "Kis- és nagybetűtől független keresést ad.",
        "why": "Felhasználói szövegekben fontos.",
        "example": "grep -i linux megtalálja Linux alakot is.",
        "trap": "Nem invertálja a találatot."
      },
      {
        "term": "grep -v",
        "definition": "Nem illeszkedő sorokat ír ki.",
        "why": "Szűrésnél és kizárásnál gyakori.",
        "example": "grep -v '^$' kiszedi az üres sorokat.",
        "trap": "Nem részletes mód."
      },
      {
        "term": "grep -r",
        "definition": "Rekurzívan keres könyvtárakban.",
        "why": "Forrásfákban és jegyzetekben hasznos.",
        "example": "grep -r main . az aktuális fa alatt keres.",
        "trap": "Nem regex mód."
      },
      {
        "term": "grep -o",
        "definition": "Csak az illeszkedő részt írja ki.",
        "why": "Adatkinyerésnél hasznos.",
        "example": "grep -o '^[^ ]*' első mezőt szedhet ki.",
        "trap": "Nem rendezést jelent."
      },
      {
        "term": "sed",
        "definition": "Stream editor, amely soronként dolgozik.",
        "why": "Automatikus szövegcserére és törlésre jó.",
        "example": "sed 's/error/hiba/g' cserél.",
        "trap": "Alapból nem módosítja a fájlt."
      },
      {
        "term": "sed s",
        "definition": "Helyettesítési parancs: s/minta/új/jelzők.",
        "why": "Ez a leggyakoribb sed művelet.",
        "example": "sed 's/a/b/g' minden a-t b-re cserél.",
        "trap": "g nélkül soronként csak az elsőt cseréli."
      },
      {
        "term": "sed d",
        "definition": "Kijelölt sorokat töröl a kimenetből.",
        "why": "Üres sorok és kommentek eltávolítására jó.",
        "example": "sed '/^$/d' törli az üres sorokat.",
        "trap": "Nem csak egy karaktert töröl."
      },
      {
        "term": "awk",
        "definition": "Sorokat mezőkre bontó mintakereső és feldolgozó nyelv.",
        "why": "Táblázatos szövegekhez nagyon erős.",
        "example": "awk -F: '{print $1}' /etc/passwd.",
        "trap": "Nem csak egyszerű kereső."
      },
      {
        "term": "awk mező",
        "definition": "$1, $2, ..., $NF az aktuális sor mezői, $0 a teljes sor.",
        "why": "A legtöbb awk kérdés erre épül.",
        "example": "awk '{print $1,$NF}' első és utolsó mezőt ír.",
        "trap": "A változókhoz általában nem kell dollárjel."
      },
      {
        "term": "NR és NF",
        "definition": "NR a feldolgozott rekordok száma, NF az aktuális sor mezőszáma.",
        "why": "Számlálás és feltételes szűrés alapja.",
        "example": "awk 'NF>3 {print NR,$0}' szűr.",
        "trap": "NR nem az utolsó mező."
      },
      {
        "term": "BEGIN és END",
        "definition": "BEGIN a bemenet előtt, END a feldolgozás után fut.",
        "why": "Inicializálásra és összegzésre való.",
        "example": "awk '{n++} END {print n}' sorokat számol.",
        "trap": "END nem minden sor után fut."
      }
    ]
  },
  {
    "id": 6,
    "title": "Shell programozás Bash-ben",
    "subtitle": "változók, paraméterek, if, for, while, test, aritmetika",
    "diagram": "script",
    "article": {
      "lead": "A shell script automatizált parancssor: paraméterek, változók, feltételek, ciklusok és hibakódok kezelésével ismételhető feladatokat lehet megoldani.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: Shell script, Shebang, Pozicionális paraméter, $#, $@, $?. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Shell-parancsokat és vezérlési szerkezeteket tartalmazó szöveges fájl.",
            "A fájl első sora megadhatja az interpretert, például #!/bin/bash.",
            "A script argumentumai $1, $2, ..., ${10} formában."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: Shell script és Shebang",
            "Tipikus csapda: Nem lefordított bináris program.",
            "Gyakorlati példa: Egy script minden txt fájlt feldolgozhat."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: Shell script, Shebang, Pozicionális paraméter.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "Shell script",
        "definition": "Shell-parancsokat és vezérlési szerkezeteket tartalmazó szöveges fájl.",
        "why": "Automatizálásra és ismételhető feladatokra való.",
        "example": "Egy script minden txt fájlt feldolgozhat.",
        "trap": "Nem lefordított bináris program."
      },
      {
        "term": "Shebang",
        "definition": "A fájl első sora megadhatja az interpretert, például #!/bin/bash.",
        "why": "Futtatható scriptnél eldönti, mi értelmezze a fájlt.",
        "example": "./script.sh bash-sel indulhat.",
        "trap": "Nem közönséges komment szerep nélkül."
      },
      {
        "term": "Pozicionális paraméter",
        "definition": "A script argumentumai $1, $2, ..., ${10} formában.",
        "why": "Parancssori bemenet kezeléséhez kell.",
        "example": "./a.sh file esetén $1 a file.",
        "trap": "$10 nem ugyanaz, mint ${10}."
      },
      {
        "term": "$#",
        "definition": "Az argumentumok számát tartalmazza.",
        "why": "Használati ellenőrzéshez gyakori.",
        "example": "if [ $# -lt 1 ]; then echo hiba; fi.",
        "trap": "Nem az exit kód."
      },
      {
        "term": "$@",
        "definition": "Az összes argumentumot külön paraméterként jelenti.",
        "why": "Biztonságos argumentumbejáráshoz hasznos.",
        "example": "for x in \"$@\" bejárja a paramétereket.",
        "trap": "Nem mindig azonos viselkedésű a $* változóval."
      },
      {
        "term": "$?",
        "definition": "Az utolsó parancs visszatérési értéke.",
        "why": "Feltételek és hibakezelés alapja.",
        "example": "grep minta file; echo $? megmutatja az eredményt.",
        "trap": "Minden új parancs után megváltozhat."
      },
      {
        "term": "Változóértékadás",
        "definition": "Shellben szóköz nélkül történik: nev=ertek.",
        "why": "A szóköz teljesen megváltoztatja az értelmezést.",
        "example": "i=5 helyes forma.",
        "trap": "i = 5 nem értékadás bashben."
      },
      {
        "term": "if",
        "definition": "Parancs vagy teszt exit kódja alapján választ ágak között.",
        "why": "Shellben 0 igaz, nem nulla hamis.",
        "example": "if grep -q alma file; then echo van; fi.",
        "trap": "Nem szöveges true/false értéket néz automatikusan."
      },
      {
        "term": "test",
        "definition": "Fájlokra, stringekre és számokra vonatkozó feltételeket vizsgál.",
        "why": "Fájl létezés és számhasonlítás alap.",
        "example": "[ -f \"$1\" ] közönséges fájlt ellenőriz.",
        "trap": "A szóközök kötelezőek a [ parancsnál."
      },
      {
        "term": "[[ ]]",
        "definition": "A test kibővített bash-változata.",
        "why": "Regexhez és mintaillesztéshez kényelmes.",
        "example": "[[ $u =~ ^[a-z]+$ ]] regexet vizsgál.",
        "trap": "Nem teljesen POSIX minden shellben."
      },
      {
        "term": "for",
        "definition": "Listán vagy argumentumokon végigmenő ciklus.",
        "why": "Több fájl vagy paraméter feldolgozására jó.",
        "example": "for f in *.c; do echo $f; done.",
        "trap": "Nem csak numerikus ciklus."
      },
      {
        "term": "while",
        "definition": "Addig fut, amíg a feltételként használt parancs sikeres.",
        "why": "Sorok beolvasásához gyakori.",
        "example": "while read sor; do echo $sor; done < file.",
        "trap": "Nem fix darabszámot jelent."
      },
      {
        "term": "case",
        "definition": "Egy szó értékét több mintával hasonlítja össze.",
        "why": "Menükhöz és parancsopciókhoz tiszta megoldás.",
        "example": "case $1 in start) ... ;; esac.",
        "trap": "Mintái nem feltétlen regexek."
      },
      {
        "term": "Aritmetikai kiterjesztés",
        "definition": "$((...)) egész aritmetikai kifejezést értékel ki.",
        "why": "Számlálókhoz és numerikus műveletekhez hasznos.",
        "example": "i=$((i+1)) növeli az i változót.",
        "trap": "Alapból nem lebegőpontos számolásra való."
      }
    ]
  },
  {
    "id": 7,
    "title": "Állományrendszer és jogosultságok",
    "subtitle": "inode, könyvtárak, rwx, chmod, hard link, symlink, mount, ext2 alapok",
    "diagram": "filesystem",
    "article": {
      "lead": "Linuxban szinte minden fájlként jelenik meg. Az állományrendszer megértéséhez az inode, könyvtárbejegyzés, jogosultság, link és mount fogalmak a legfontosabbak.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: Közönséges fájl, Könyvtár, Inode, Láncszám, Hard link, Szimbolikus link. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Strukturálatlan bájtsorozatként kezelt állomány.",
            "Speciális fájl, amely neveket és inode-számokat kapcsol össze.",
            "A fájl metaadatait és adatblokkokra mutató pointereit tárolja, a név kivételével."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: Közönséges fájl és Könyvtár",
            "Tipikus csapda: Nem feltétlenül kiterjesztés alapján dől el.",
            "Gyakorlati példa: Forráskód vagy txt fájl ilyen lehet."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: Közönséges fájl, Könyvtár, Inode.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "Közönséges fájl",
        "definition": "Strukturálatlan bájtsorozatként kezelt állomány.",
        "why": "Unixban sok adat egyszerű bájtsorozat.",
        "example": "Forráskód vagy txt fájl ilyen lehet.",
        "trap": "Nem feltétlenül kiterjesztés alapján dől el."
      },
      {
        "term": "Könyvtár",
        "definition": "Speciális fájl, amely neveket és inode-számokat kapcsol össze.",
        "why": "Megmagyarázza a fájlnév és inode különbségét.",
        "example": "ls -i inode számokat mutathat.",
        "trap": "Nem a fájl teljes tartalmát tárolja."
      },
      {
        "term": "Inode",
        "definition": "A fájl metaadatait és adatblokkokra mutató pointereit tárolja, a név kivételével.",
        "why": "Hard link, törlés és fájlrendszer működése erre épül.",
        "example": "Két hard link ugyanazt az inode-ot mutathatja.",
        "trap": "Nem maga a fájlnév."
      },
      {
        "term": "Láncszám",
        "definition": "Megmutatja, hány könyvtárbejegyzés hivatkozik az inode-ra.",
        "why": "Törlésnél fontos, mert az adat csak 0 láncszámnál szabadul fel.",
        "example": "Hard link növeli a láncszámot.",
        "trap": "Nem a fájl mérete."
      },
      {
        "term": "Hard link",
        "definition": "Új könyvtárbejegyzés ugyanarra az inode-ra.",
        "why": "Nem egyszerű másolat, hanem új név ugyanahhoz a fájlhoz.",
        "example": "ln eredeti masik hard linket hoz létre.",
        "trap": "Általában nem működik másik fájlrendszeren át."
      },
      {
        "term": "Szimbolikus link",
        "definition": "Külön fájl, amely egy útvonalra mutat.",
        "why": "Könyvtárra és más fájlrendszerre is mutathat.",
        "example": "ln -s cel linknev symlinket hoz létre.",
        "trap": "Ha a cél törlődik, a link érvénytelen maradhat."
      },
      {
        "term": "chmod",
        "definition": "Hozzáférési jogokat módosító parancs.",
        "why": "Script futtathatóvá tételéhez és biztonsághoz alap.",
        "example": "chmod +x script.sh futtathatóvá tesz.",
        "trap": "Nem tulajdonost változtat."
      },
      {
        "term": "rwx jogok",
        "definition": "Olvasási, írási és végrehajtási jogok, r=4, w=2, x=1.",
        "why": "Numerikus jogosultságok értelmezéséhez kell.",
        "example": "755 jelentése rwxr-xr-x.",
        "trap": "Könyvtárnál x belépési jogot is jelent."
      },
      {
        "term": "setuid",
        "definition": "Speciális jog, ahol a program az állomány tulajdonosának jogaival futhat.",
        "why": "Biztonsági és jogosultsági kérdés.",
        "example": "passwd jellegű programoknál előfordulhat.",
        "trap": "Nem sima végrehajtási jog."
      },
      {
        "term": "setgid",
        "definition": "Speciális jog, amely csoportjogokat és csoportöröklést befolyásolhat.",
        "why": "Közös projektkönyvtáraknál hasznos lehet.",
        "example": "setgid könyvtárban csoportöröklést adhat.",
        "trap": "Nem azonos a g+x joggal."
      },
      {
        "term": "Sticky bit",
        "definition": "Könyvtárban megakadályozhatja, hogy más felhasználók töröljék egymás fájljait.",
        "why": "A /tmp biztonságos közös használatához kell.",
        "example": "/tmp gyakran sticky bittel működik.",
        "trap": "Nem titkosítja a fájlokat."
      },
      {
        "term": "Mount",
        "definition": "Fájlrendszer becsatolása az egységes könyvtárfába.",
        "why": "Linuxban minden a / alatti fába illeszkedik.",
        "example": "USB eszköz /mnt alá csatolható.",
        "trap": "Nem fájlmásolás."
      },
      {
        "term": "Rendszerkönyvtárak",
        "definition": "Konvencionális helyek, például /bin, /etc, /home, /tmp, /var, /usr.",
        "why": "Segítenek tudni, hol vannak programok, konfigok és logok.",
        "example": "/etc konfigurációkat, /var/log logokat tartalmazhat.",
        "trap": "Nem véletlenszerű könyvtárnevek."
      },
      {
        "term": "ext2 blokkcsoport",
        "definition": "Blokkokba és blokkcsoportokba szervezett fájlrendszer-logika.",
        "why": "Szuperblokk, inode tábla és adatblokkok szerepét magyarázza.",
        "example": "Blokkcsoport tartalmazhat bitmapeket és inode táblát.",
        "trap": "Nem shell parancs, hanem fájlrendszer-szerkezet."
      }
    ]
  },
  {
    "id": 8,
    "title": "Folyamatok alapjai",
    "subtitle": "program vs folyamat, PID, PPID, állapotok, task_struct, process image",
    "diagram": "process",
    "article": {
      "lead": "A program statikus állomány, a folyamat ennek futó példánya. A Linux minden folyamatot azonosítókkal, állapotokkal, memóriaképpel, fájlleírókkal és jogosultságokkal kezel.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: Program, Folyamat, PID, PPID, PID 1, Ready állapot. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Háttértáron tárolt statikus végrehajtható állomány vagy kód.",
            "Egy program futó példánya saját állapottal és erőforrásokkal.",
            "A folyamat egyedi azonosítója."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: Program és Folyamat",
            "Tipikus csapda: Önmagában nem futó folyamat.",
            "Gyakorlati példa: /bin/ls programfájl."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: Program, Folyamat, PID.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "Program",
        "definition": "Háttértáron tárolt statikus végrehajtható állomány vagy kód.",
        "why": "A program és folyamat közti különbség alapfogalom.",
        "example": "/bin/ls programfájl.",
        "trap": "Önmagában nem futó folyamat."
      },
      {
        "term": "Folyamat",
        "definition": "Egy program futó példánya saját állapottal és erőforrásokkal.",
        "why": "Fork, wait és pipe mind folyamatokhoz kötődik.",
        "example": "Két bash ablak két külön folyamat lehet.",
        "trap": "Nem azonos a forráskóddal."
      },
      {
        "term": "PID",
        "definition": "A folyamat egyedi azonosítója.",
        "why": "Folyamatok követéséhez és waitpid-hez fontos.",
        "example": "getpid visszaadja a saját PID-et.",
        "trap": "Nem állandó minden futtatáskor."
      },
      {
        "term": "PPID",
        "definition": "A szülőfolyamat azonosítója.",
        "why": "Szülő-gyerek kapcsolat megértéséhez kell.",
        "example": "getppid visszaadja a szülő PID-jét.",
        "trap": "Nem prioritás."
      },
      {
        "term": "PID 1",
        "definition": "A hagyományos init vagy rendszerindító folyamat azonosítója.",
        "why": "Árva folyamatok öröklésénél fontos.",
        "example": "Ha a szülő kilép, a gyerek új szülőt kaphat.",
        "trap": "Nem átlagos felhasználói folyamat."
      },
      {
        "term": "Ready állapot",
        "definition": "A folyamat futásra kész, de CPU-ra vár.",
        "why": "Ütemezéshez és ready queue-hoz kapcsolódik.",
        "example": "Több ready folyamat osztozhat a CPU-n.",
        "trap": "Nem I/O-ra blokkolt állapot."
      },
      {
        "term": "Run állapot",
        "definition": "A folyamat éppen CPU-n fut.",
        "why": "Multitaskingban ez folyamatosan változhat.",
        "example": "Egy magon egyszerre egy végrehajtási szál futhat.",
        "trap": "Nem örök állapot."
      },
      {
        "term": "Wait állapot",
        "definition": "A folyamat eseményre, I/O-ra vagy erőforrásra vár.",
        "why": "Pipe olvasásnál és I/O műveleteknél gyakori.",
        "example": "Üres pipe-ból olvasás várakozhat.",
        "trap": "Nem ugyanaz, mint a wait függvény."
      },
      {
        "term": "Zombie",
        "definition": "Befejezett gyerekfolyamat, amelynek státuszát a szülő még nem kérte le.",
        "why": "Megmagyarázza, miért kell wait.",
        "example": "Gyerek exit után zombie lehet wait előtt.",
        "trap": "Nem aktívan futó folyamat."
      },
      {
        "term": "Árva folyamat",
        "definition": "Futó folyamat, amelynek eredeti szülője befejeződött.",
        "why": "Init vagy más rendszerfolyamat átveheti.",
        "example": "Szülő kilép, gyerek tovább fut.",
        "trap": "Nem azonos a zombie-val."
      },
      {
        "term": "Folyamat képe",
        "definition": "A futáshoz szükséges felhasználói, regiszter és rendszer kontextus együttese.",
        "why": "Fork és kontextusváltás megértéséhez kell.",
        "example": "Tartalmaz kódot, adatot, heapet és vermet.",
        "trap": "Nem csak a programfájl."
      },
      {
        "term": "task_struct",
        "definition": "Linux kernelbeli központi folyamatleíró struktúra.",
        "why": "Kapcsolja a folyamatot memóriához, fájlokhoz, jogosultságokhoz.",
        "example": "Elérhető belőle files_struct vagy mm_struct.",
        "trap": "Nem egyszerű felhasználói C struktúra."
      },
      {
        "term": "files_struct",
        "definition": "A megnyitott fájlleírókat reprezentáló kernelstruktúra.",
        "why": "Fork utáni descriptor-öröklést magyarázza.",
        "example": "Gyerek megkapja a descriptorok másolatát.",
        "trap": "Nem a fájl teljes tartalmát tárolja."
      },
      {
        "term": "cred",
        "definition": "A folyamat jogosultsági adatait, például UID és GID információkat írja le.",
        "why": "Jogosultsági ellenőrzéseknél fontos.",
        "example": "Effektív UID befolyásolhatja a fájlhozzáférést.",
        "trap": "Nem parancssori argumentumlista."
      }
    ]
  },
  {
    "id": 9,
    "title": "Folyamatkezelés C-ben: fork, exit, wait",
    "subtitle": "fork visszatérés, getpid, exit, zombie, wait/waitpid",
    "diagram": "fork",
    "article": {
      "lead": "C-ben a folyamatkezelés kulcsa a fork, amely új gyerekfolyamatot hoz létre. A szülő és gyerek ágát a fork visszatérési értéke választja szét.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: fork, fork gyerekben, fork szülőben, fork hiba, Copy-on-write, Descriptor-öröklés. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Új folyamatot hoz létre a hívó folyamat másolataként.",
            "A fork visszatérési értéke 0 a gyerekfolyamatban.",
            "A fork visszatérési értéke a gyerek PID-je a szülőben."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: fork és fork gyerekben",
            "Tipikus csapda: Nem új programot tölt be.",
            "Gyakorlati példa: pid_t pid = fork() után két folyamat fut tovább."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: fork, fork gyerekben, fork szülőben.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "fork",
        "definition": "Új folyamatot hoz létre a hívó folyamat másolataként.",
        "why": "A C-s folyamatkezelés alapja.",
        "example": "pid_t pid = fork() után két folyamat fut tovább.",
        "trap": "Nem új programot tölt be."
      },
      {
        "term": "fork gyerekben",
        "definition": "A fork visszatérési értéke 0 a gyerekfolyamatban.",
        "why": "Ez alapján lehet felismerni a gyerekágat.",
        "example": "if pid == 0 akkor gyerekág.",
        "trap": "Nem a gyerek saját PID-je tér vissza."
      },
      {
        "term": "fork szülőben",
        "definition": "A fork visszatérési értéke a gyerek PID-je a szülőben.",
        "why": "A szülő így tud konkrét gyerekre várni.",
        "example": "waitpid pid használhatja ezt az értéket.",
        "trap": "Nem 0 siker esetén."
      },
      {
        "term": "fork hiba",
        "definition": "Hiba esetén fork -1 értéket ad vissza.",
        "why": "Hibakezelés nélkül félrevezető lehet a program.",
        "example": "perror fork kiírhatja a hiba okát.",
        "trap": "A -1 nem gyerekfolyamat."
      },
      {
        "term": "Copy-on-write",
        "definition": "Fork után a memória logikailag másolat, tényleges másolás íráskor történhet.",
        "why": "Hatékonyabbá teszi a forkot.",
        "example": "Szülő és gyerek külön értéket kap módosítás után.",
        "trap": "Nem jelenti, hogy minden memória örökre közös."
      },
      {
        "term": "Descriptor-öröklés",
        "definition": "A gyerek örökli a szülő megnyitott fájlleíróinak másolatát.",
        "why": "Pipe használatánál alapvető.",
        "example": "Pipe-ot fork előtt érdemes létrehozni.",
        "trap": "Nem jelenti, hogy nem kell close."
      },
      {
        "term": "getpid",
        "definition": "A hívó folyamat saját PID-jét adja vissza.",
        "why": "Debugolásnál és megkülönböztetésnél hasznos.",
        "example": "Gyerek kiírhatja a saját PID-jét.",
        "trap": "Nem a szülő PID-jét adja."
      },
      {
        "term": "getppid",
        "definition": "A hívó folyamat szülőjének PID-jét adja vissza.",
        "why": "Szülő-gyerek kapcsolat ellenőrzésére jó.",
        "example": "Gyerekben getppid megmutatja a szülőt.",
        "trap": "Nem adja meg az összes gyerek PID-jét."
      },
      {
        "term": "exit",
        "definition": "Normál folyamatbefejezés kilépési kóddal és könyvtári lezárással.",
        "why": "A szülő wait-tel lekérheti a státuszt.",
        "example": "exit(0) sikeres befejezést jelez.",
        "trap": "Nem azonos minden helyzetben a return használatával."
      },
      {
        "term": "_exit",
        "definition": "Azonnali POSIX folyamatbefejezés könyvtári lezárások nélkül.",
        "why": "Fork utáni gyerekben speciális helyzetben hasznos.",
        "example": "exec hiba után _exit(1) használható.",
        "trap": "Nem üríti ugyanúgy a stdio puffereket."
      },
      {
        "term": "abort",
        "definition": "Rendellenes befejezést okoz.",
        "why": "Súlyos hiba jelzésére használható.",
        "example": "Programhiba esetén SIGABRT keletkezhet.",
        "trap": "Nem normál sikeres kilépés."
      },
      {
        "term": "wait",
        "definition": "A szülő vár egy gyerek befejeződésére és lekéri státuszát.",
        "why": "Zombie folyamatok eltakarításához fontos.",
        "example": "wait(NULL) bevár egy gyereket.",
        "trap": "Nem konkrét PID-re specializált."
      },
      {
        "term": "waitpid",
        "definition": "Adott PID-re vagy feltételű gyerekre várhat opciókkal.",
        "why": "Finomabb vezérlést ad, mint wait.",
        "example": "waitpid(pid, &status, 0) konkrét gyerekre vár.",
        "trap": "Nem vár tetszőleges idegen folyamatra."
      },
      {
        "term": "WEXITSTATUS",
        "definition": "A status változóból kinyeri a normál kilépési kódot.",
        "why": "A status nem közvetlenül az exit kód.",
        "example": "WEXITSTATUS(status) megadhatja a gyerek kódját.",
        "trap": "Nem szabad ellenőrzés nélkül minden statusra alkalmazni."
      }
    ]
  },
  {
    "id": 10,
    "title": "Név nélküli pipe C-ben",
    "subtitle": "pipe(), pfd[0], pfd[1], read, write, close, blokkolás",
    "diagram": "pipe_c",
    "article": {
      "lead": "A pipe egy egyirányú adatcsatorna. C-ben két fájlleírót ad: az egyik olvas, a másik ír. Szülő-gyerek kommunikációnál fork előtt kell létrehozni.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: pipe, pfd[0], pfd[1], FIFO elv pipe-ban, read pipe-ból, write pipe-ba. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Név nélküli egyirányú adatcsatorna két fájlleíróval.",
            "A pipe olvasó vége.",
            "A pipe író vége."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: pipe és pfd[0]",
            "Tipikus csapda: Nem könyvtárbeli fájlnevet hoz létre.",
            "Gyakorlati példa: int pfd[2]; pipe(pfd)."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: pipe, pfd[0], pfd[1].",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "pipe",
        "definition": "Név nélküli egyirányú adatcsatorna két fájlleíróval.",
        "why": "Szülő-gyerek kommunikáció alapja C-ben.",
        "example": "int pfd[2]; pipe(pfd).",
        "trap": "Nem könyvtárbeli fájlnevet hoz létre."
      },
      {
        "term": "pfd[0]",
        "definition": "A pipe olvasó vége.",
        "why": "Iránytévesztés blokkolást vagy hibát okozhat.",
        "example": "read(pfd[0], buf, n) olvas.",
        "trap": "Nem írásra való."
      },
      {
        "term": "pfd[1]",
        "definition": "A pipe író vége.",
        "why": "Ezen keresztül kerül adat a pipe-ba.",
        "example": "write(pfd[1], msg, len) küld.",
        "trap": "Nem olvasó descriptor."
      },
      {
        "term": "FIFO elv pipe-ban",
        "definition": "Az adatok beírási sorrendben olvashatók ki.",
        "why": "Egyszerű adatfolyam-modellt ad.",
        "example": "Előbb A, majd B kerül kiolvasásra.",
        "trap": "Nem véletlen hozzáférésű tároló."
      },
      {
        "term": "read pipe-ból",
        "definition": "Adatot olvas descriptorból pufferbe.",
        "why": "Visszatérési értéke mutatja az olvasott bájtokat, EOF-ot vagy hibát.",
        "example": "read(pfd[0], buffer, sizeof buffer).",
        "trap": "Nem garantál mindig teljes kért méretet."
      },
      {
        "term": "write pipe-ba",
        "definition": "Adatot ír az író descriptorra.",
        "why": "Kommunikációnál ellenőrizni kell az írt bájtokat.",
        "example": "write(pfd[1], &x, sizeof x).",
        "trap": "Nem a képernyőre ír, ha descriptor pipe."
      },
      {
        "term": "close pipe-végek",
        "definition": "A nem használt pipe-végeket be kell zárni.",
        "why": "EOF és deadlock elkerülése miatt döntő.",
        "example": "Olvasó gyerek zárja az író véget.",
        "trap": "Nyitva hagyni nem ártalmatlan."
      },
      {
        "term": "pipe fork előtt",
        "definition": "Szülő-gyerek kommunikációnál fork előtt kell pipe-ot létrehozni.",
        "why": "Így a gyerek örökli a descriptorokat.",
        "example": "pipe(pfd); fork() a tipikus sorrend.",
        "trap": "Fork után létrehozott pipe-ot a gyerek nem ismeri."
      },
      {
        "term": "EOF pipe-ban",
        "definition": "Read 0-t adhat vissza, ha nincs nyitott író vég.",
        "why": "Az olvasó így látja az adatfolyam végét.",
        "example": "Szülő bezárja pfd[1]-et, gyerek EOF-ot láthat.",
        "trap": "Nyitott író vég mellett nem biztos az EOF."
      },
      {
        "term": "Blokkoló read",
        "definition": "Üres pipe és nyitott író vég esetén a read várhat.",
        "why": "Ez magyarázza a beragadó programokat.",
        "example": "Gyerek vár, amíg szülő ír.",
        "trap": "Nem mindig tér vissza azonnal 0-val."
      },
      {
        "term": "Blokkoló write",
        "definition": "Tele pipe esetén a write várhat, amíg valaki olvas.",
        "why": "Termelő-fogyasztó modellben fontos.",
        "example": "Nagy írás olvasó nélkül blokkolhat.",
        "trap": "Nem korlátlan puffer."
      },
      {
        "term": "Egyirányú pipe",
        "definition": "Egy pipe alapvetően egyirányú adatfolyam.",
        "why": "Kétirányú kommunikációhoz általában két pipe kell.",
        "example": "Parent-child és child-parent külön pipe lehet.",
        "trap": "Nem jó keverni kezdő feladatban."
      },
      {
        "term": "Közös pipe több gyerekkel",
        "definition": "Több gyerek közös vagy saját pipe-on kommunikálhat a szülővel.",
        "why": "Tervezési kérdés az üzenetek azonosítása.",
        "example": "Gyerekenként külön pipe egyszerűbb lehet.",
        "trap": "Közös pipe nem árulja el automatikusan a küldőt."
      },
      {
        "term": "Egyszer olvasható adat",
        "definition": "A pipe-ból kiolvasott adat eltűnik.",
        "why": "Nem olyan, mint egy fájl újraolvasása.",
        "example": "Egy fogyasztó után másik már nem kapja ugyanazt.",
        "trap": "Nem broadcast csatorna."
      }
    ]
  },
  {
    "id": 11,
    "title": "exec függvénycsalád",
    "subtitle": "execl, execv, execlp, execvp, execle, execve, PATH, argv, envp",
    "diagram": "exec",
    "article": {
      "lead": "Az exec nem új folyamatot hoz létre, hanem az aktuális folyamat programképét cseréli le. Gyakran fork után használjuk parancsindításra.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: exec család, Sikeres exec, exec hiba, execl, execv, execlp. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Az aktuális folyamat programképét cseréli le.",
            "Siker esetén az exec utáni régi kód nem fut tovább.",
            "Hiba esetén -1 értékkel visszatér."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: exec család és Sikeres exec",
            "Tipikus csapda: Nem hoz létre új folyamatot önmagában.",
            "Gyakorlati példa: Gyerek execvp segítségével ls-t indíthat."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: exec család, Sikeres exec, exec hiba.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "exec család",
        "definition": "Az aktuális folyamat programképét cseréli le.",
        "why": "Fork és exec különbsége alapvizsgás kérdés.",
        "example": "Gyerek execvp segítségével ls-t indíthat.",
        "trap": "Nem hoz létre új folyamatot önmagában."
      },
      {
        "term": "Sikeres exec",
        "definition": "Siker esetén az exec utáni régi kód nem fut tovább.",
        "why": "Hibakezelési minta miatt fontos.",
        "example": "Exec után következő printf csak hiba esetén fut.",
        "trap": "Nem tér vissza 0-val a régi programba."
      },
      {
        "term": "exec hiba",
        "definition": "Hiba esetén -1 értékkel visszatér.",
        "why": "Ilyenkor perror és exit szükséges lehet.",
        "example": "perror execvp után _exit(1) jöhet.",
        "trap": "Nem garantált, hogy mindig új program indul."
      },
      {
        "term": "execl",
        "definition": "Path és lista formájú argumentumok alapján indít.",
        "why": "Az l betű listát jelent.",
        "example": "execl /bin/ls ls -l NULL jellegű hívás.",
        "trap": "Nem PATH kereséses változat."
      },
      {
        "term": "execv",
        "definition": "Path és argv vektor alapján indít.",
        "why": "A v betű vektort jelent.",
        "example": "argv tömb végén NULL kell.",
        "trap": "Nem keres PATH-ban automatikusan."
      },
      {
        "term": "execlp",
        "definition": "Fájlnévvel, PATH kereséssel és lista argumentumokkal indít.",
        "why": "Shell-szerű indításhoz kényelmes.",
        "example": "execlp ls ls -l NULL jellegű hívás.",
        "trap": "Nem kell teljes /bin/ls út, ha PATH-ban van."
      },
      {
        "term": "execvp",
        "definition": "Fájlnévvel, PATH kereséssel és argv tömbbel indít.",
        "why": "Egyszerű saját shellben gyakori.",
        "example": "execvp(args[0], args).",
        "trap": "Nem kap külön envp tömböt."
      },
      {
        "term": "execle",
        "definition": "Path, lista argumentumok és külön környezet alapján indít.",
        "why": "Környezeti változók kontrolljához hasznos.",
        "example": "execle hívásban NULL után envp jön.",
        "trap": "Nem p-s PATH kereséses forma."
      },
      {
        "term": "execve",
        "definition": "Path, argv és envp alapján működő alapváltozat.",
        "why": "Sok wrapper ehhez kapcsolódik.",
        "example": "execve /bin/ls argv envp.",
        "trap": "Nem keres PATH alapján."
      },
      {
        "term": "PATH keresés",
        "definition": "A p betűs exec változatok PATH alapján keresik a programot.",
        "why": "Ezért működik a parancs teljes út nélkül.",
        "example": "execvp grep megtalálhatja a grep-et.",
        "trap": "Nem minden exec végez PATH keresést."
      },
      {
        "term": "argv",
        "definition": "Argumentumvektor, ahol a 0. elem általában a program neve, végén NULL.",
        "why": "Exec argumentumátadás alapja.",
        "example": "argv[0] lehet ls, argv[1] lehet -l.",
        "trap": "Nem környezeti változólista."
      },
      {
        "term": "envp",
        "definition": "Környezeti változókat tartalmazó vektor név=érték formában.",
        "why": "Az e betűs exec változatoknál fontos.",
        "example": "LANG=C jellegű elem lehet benne.",
        "trap": "Nem parancssori argumentumlista."
      },
      {
        "term": "PID exec után",
        "definition": "Exec után a folyamat PID-je megmarad.",
        "why": "Ez mutatja, hogy csak programkép csere történik.",
        "example": "Forkolt gyerek ls-sé válhat ugyanazzal a PID-del.",
        "trap": "Nem jön létre automatikusan új PID."
      },
      {
        "term": "fork exec wait minta",
        "definition": "Szülő forkot hív, gyerek execet, szülő waitet.",
        "why": "A shell parancsindítás modellje.",
        "example": "Gyerek új programot futtat, szülő bevárja.",
        "trap": "Nem exec előtt kell wait a gyerekben."
      }
    ]
  },
  {
    "id": 12,
    "title": "Folyamatok közti kommunikáció",
    "subtitle": "signals, files, pipe, popen, semaphore, message queue, shared memory, socket",
    "diagram": "ipc",
    "article": {
      "lead": "A folyamatok külön címtérben futnak, ezért kommunikációs mechanizmusokra van szükség. A kurzusban különösen a pipe, popen és FIFO fontos.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: IPC, Signal, Fájlon keresztüli kommunikáció, Lock, Pipe shellben, Név nélküli pipe. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Folyamatok közötti kommunikációs mechanizmusok összefoglaló neve.",
            "Rövid jelzés folyamatesemények közlésére.",
            "Egy folyamat fájlba ír, másik olvassa."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: IPC és Signal",
            "Tipikus csapda: Nem csak hálózati kommunikáció.",
            "Gyakorlati példa: Pipe, FIFO, socket és shared memory IPC."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: IPC, Signal, Fájlon keresztüli kommunikáció.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "IPC",
        "definition": "Folyamatok közötti kommunikációs mechanizmusok összefoglaló neve.",
        "why": "A folyamatok izoláltak, ezért csatorna kell.",
        "example": "Pipe, FIFO, socket és shared memory IPC.",
        "trap": "Nem csak hálózati kommunikáció."
      },
      {
        "term": "Signal",
        "definition": "Rövid jelzés folyamatesemények közlésére.",
        "why": "Kevés információt hordoz, inkább értesítés.",
        "example": "Ctrl+C SIGINT jelzést küldhet.",
        "trap": "Nem nagy adatátvitelre való."
      },
      {
        "term": "Fájlon keresztüli kommunikáció",
        "definition": "Egy folyamat fájlba ír, másik olvassa.",
        "why": "Egyszerű, de szinkronizációs gondokat okozhat.",
        "example": "Producer logfájlba ír, fogyasztó figyeli.",
        "trap": "Nem old meg automatikus összehangolást."
      },
      {
        "term": "Lock",
        "definition": "Hozzáférést összehangoló zárolás.",
        "why": "Több író vagy olvasó versenyhelyzetét csökkenti.",
        "example": "Írás előtt lock, utána unlock lehet.",
        "trap": "Nem adatcsatorna."
      },
      {
        "term": "Pipe shellben",
        "definition": "Parancsok kimenetét és bemenetét köti össze.",
        "why": "Szöveges adatfolyamok feldolgozásának alapja.",
        "example": "who | sort | more példa.",
        "trap": "Nem regex alternatíva."
      },
      {
        "term": "Név nélküli pipe",
        "definition": "Név nélküli pipe rokon folyamatok közti adatfolyamhoz.",
        "why": "Fork után descriptor-öröklés miatt használható.",
        "example": "Szülő pipe-ot hoz létre, gyerek örökli.",
        "trap": "Nem path alapján nyitjuk meg."
      },
      {
        "term": "popen",
        "definition": "Parancs futtatása FILE streamen át olvasva vagy írva.",
        "why": "Egyszerűbb, mint kézi pipe fork exec sok esetben.",
        "example": "popen ls r olvashatja az ls kimenetét.",
        "trap": "Nem alapból kétirányú kommunikáció."
      },
      {
        "term": "popen r",
        "definition": "A parancs kimenetét olvasható streamként adja.",
        "why": "Külső parancs eredményének feldolgozására jó.",
        "example": "popen date r dátumkimenetet olvas.",
        "trap": "Nem a parancs bemenetére írás."
      },
      {
        "term": "popen w",
        "definition": "A parancs bemenetére írható streamet ad.",
        "why": "Akkor jó, ha te adod a külső parancs stdin-jét.",
        "example": "popen sort w sorokat küldhet a sortnak.",
        "trap": "Nem a kimenetet olvassa."
      },
      {
        "term": "pclose",
        "definition": "Lezárja a popen streamet és bevárja a parancsot.",
        "why": "Exit státusz és erőforrások miatt fontos.",
        "example": "pclose(fp) visszaadhat státuszt.",
        "trap": "Nem sima fclose minden hatásában."
      },
      {
        "term": "Szemafor",
        "definition": "Szinkronizációs eszköz erőforrás-hozzáféréshez.",
        "why": "Versenyhelyzetek kezelésére jó.",
        "example": "Producer-consumer feladatban használható.",
        "trap": "Nem nagy üzenetek adatcsatornája."
      },
      {
        "term": "Üzenetsor",
        "definition": "Üzenetek sorban tárolására és kézbesítésére szolgáló IPC.",
        "why": "Strukturált üzenetküldéshez hasznos.",
        "example": "Kliens üzenetet küld szervernek.",
        "trap": "Nem shell history."
      },
      {
        "term": "Osztott memória",
        "definition": "Több folyamat által közösen elérhető memória.",
        "why": "Nagyon gyors, de külön szinkronizáció kell.",
        "example": "Két folyamat ugyanazt a memóriaszegmenst használhatja.",
        "trap": "Nem védi automatikusan az adatot."
      },
      {
        "term": "Socket",
        "definition": "Kommunikációs végpont helyi vagy hálózati folyamatok között.",
        "why": "Kliens-szerver és hálózat alapja.",
        "example": "Böngésző és webszerver socketen kommunikál.",
        "trap": "Nem csak internetes kapcsolat lehet."
      }
    ]
  },
  {
    "id": 13,
    "title": "FIFO / named pipe és kliens-szerver modell",
    "subtitle": "mkfifo, open, O_NONBLOCK, read/write, unlink, blokkolás",
    "diagram": "fifo",
    "article": {
      "lead": "A FIFO névvel ellátott pipe: van fájlrendszerbeli neve, ezért nem csak szülő és gyerek folyamatok használhatják. Blokkolás, open módok és unlink a fő témák.",
      "sections": [
        {
          "heading": "Lényeg röviden",
          "body": "Ebben a részben a legfontosabb fogalmak: FIFO, Named pipe, mkfifo, mknod FIFO, open olvasásra, open írásra. A kérdések sokszor ugyanazt kérdezik más szavakkal, ezért a fogalmi különbségekre figyelj.",
          "bullets": [
            "Névvel ellátott pipe, amelynek fájlrendszerbeli neve van.",
            "A FIFO angol megnevezése.",
            "FIFO létrehozására való függvény vagy parancs."
          ]
        },
        {
          "heading": "Vizsgafókusz",
          "body": "A feleletválasztós kérdéseknél a pontos szavak számítanak. Nézd, hogy a kérdés definícióra, példára, visszatérési értékre, parancsra vagy csapdára kérdez-e.",
          "bullets": [
            "Ne keverd: FIFO és Named pipe",
            "Tipikus csapda: Nem közönséges szövegfájl.",
            "Gyakorlati példa: mkfifo /tmp/csatorna létrehozhatja."
          ]
        },
        {
          "heading": "Hogyan tanuld?",
          "body": "Először olvasd el a fogalmakat, majd a Quiz oldalon csak ezt a témát pipáld be. Ha 80% fölött vagy, keverd más témákkal is.",
          "bullets": [
            "fogalom → példa → csapda",
            "rossz válaszok újrakezdése",
            "rövid napi ismétlés"
          ]
        }
      ],
      "examTips": [
        "Tudd pontosan: FIFO, Named pipe, mkfifo.",
        "Különítsd el a hasonló fogalmakat, mert a vizsga gyakran apró különbségekre kérdez.",
        "A példákat is tanuld, mert ugyanazt a fogalmat gyakran gyakorlati helyzetben kérdezik."
      ]
    },
    "facts": [
      {
        "term": "FIFO",
        "definition": "Névvel ellátott pipe, amelynek fájlrendszerbeli neve van.",
        "why": "Nem rokon folyamatok is használhatják.",
        "example": "mkfifo /tmp/csatorna létrehozhatja.",
        "trap": "Nem közönséges szövegfájl."
      },
      {
        "term": "Named pipe",
        "definition": "A FIFO angol megnevezése.",
        "why": "A név miatt külön folyamatok open hívással elérik.",
        "example": "Szerver és kliens ugyanazt a pathot nyithatja.",
        "trap": "Nem tartós üzenetarchívum."
      },
      {
        "term": "mkfifo",
        "definition": "FIFO létrehozására való függvény vagy parancs.",
        "why": "FIFO használatának első lépése.",
        "example": "mkfifo(\"/tmp/f\", 0666) jellegű C hívás.",
        "trap": "Nem nyitja meg automatikusan kommunikációra."
      },
      {
        "term": "mknod FIFO",
        "definition": "Általánosabb speciális fájl-létrehozási módszer FIFO-hoz is.",
        "why": "Kurzusanyagban alternatívaként szerepelhet.",
        "example": "mknod path S_IFIFO|0666 0 jellegű.",
        "trap": "Nem csak FIFO-ra való."
      },
      {
        "term": "open olvasásra",
        "definition": "FIFO olvasó végének megnyitása, amely alapból várhat íróra.",
        "why": "Blokkolás miatt fontos.",
        "example": "open(path, O_RDONLY) várhat.",
        "trap": "Nem jelenti, hogy azonnal van adat."
      },
      {
        "term": "open írásra",
        "definition": "FIFO író végének megnyitása, amely alapból várhat olvasóra.",
        "why": "Kliens-szerver indulási sorrendnél fontos.",
        "example": "open(path, O_WRONLY) blokkolhat olvasó nélkül.",
        "trap": "Nem mindig sikerül azonnal."
      },
      {
        "term": "O_NONBLOCK",
        "definition": "Nem blokkoló megnyitási mód.",
        "why": "Elkerülhető a végtelen várakozás, de hibákat kezelni kell.",
        "example": "O_WRONLY|O_NONBLOCK olvasó nélkül hibát adhat.",
        "trap": "Nem garantál automatikus sikert."
      },
      {
        "term": "FIFO read",
        "definition": "FIFO-ból olvasás pipe-szerű byte streamként.",
        "why": "Adat FIFO sorrendben és egyszer olvasható.",
        "example": "Szerver kérésüzenetet olvashat.",
        "trap": "Nem véletlen pozícióról olvas."
      },
      {
        "term": "FIFO write",
        "definition": "Adat írása FIFO író végére.",
        "why": "Kliens kérés vagy szerver válasz küldésére jó.",
        "example": "write(fd, msg, len) küldhet.",
        "trap": "Nem korlátlan atomikus üzenetküldés."
      },
      {
        "term": "unlink FIFO",
        "definition": "A FIFO név törlése a fájlrendszerből.",
        "why": "Ideiglenes csatornák takarításához kell.",
        "example": "Program végén unlink path hívható.",
        "trap": "Nyitott descriptor mellett nem feltétlen azonnali fizikai megszűnés."
      },
      {
        "term": "FIFO fájltípus p",
        "definition": "ls -l kimenetben p jelölheti a FIFO típust.",
        "why": "Felismerhető, hogy nem sima fájl.",
        "example": "prw-r--r-- kezdetű sor FIFO lehet.",
        "trap": "A p nem Python fájlt jelent."
      },
      {
        "term": "Kliens-szerver FIFO",
        "definition": "Közös szerver FIFO fogadja a kéréseket, kliensek saját FIFO-n kaphatnak választ.",
        "why": "Egyszerű helyi IPC modell építhető.",
        "example": "Kliens elküldi PID-jét és saját válasz-FIFO nevét.",
        "trap": "Egyetlen közös FIFO-val a válaszok keveredhetnek protokoll nélkül."
      },
      {
        "term": "FIFO vs pipe",
        "definition": "A FIFO-nak van neve a fájlrendszerben, a név nélküli pipe-nak nincs.",
        "why": "Ez a fő elméleti különbség.",
        "example": "Két független program ugyanazt a FIFO pathot használhatja.",
        "trap": "Nem azért named pipe, mert az üzeneteknek van nevük."
      },
      {
        "term": "FIFO szinkronizáció",
        "definition": "Pipe-szerű blokkolást ad, de protokoll és takarítás kell.",
        "why": "Több kliensnél versenyhelyzetek és válaszkeveredés jöhet.",
        "example": "Szerver ciklusban olvas, feldolgoz, válaszol.",
        "trap": "Nem old meg automatikusan minden többklienses gondot."
      }
    ]
  }
];

(function(){
  const makeId = (topicId, factIndex, variant) => `t${topicId}-f${factIndex}-v${variant}`;
  const uniq = arr => Array.from(new Set(arr.filter(Boolean)));
  function pickDistractors(pool, correct, count){
    const clean = uniq(pool).filter(x => x !== correct);
    const result = [];
    let seed = (String(correct).length * 31 + clean.length * 17) % 9973;
    while(result.length < count && clean.length){
      seed = (seed * 37 + 11) % clean.length;
      const item = clean.splice(seed, 1)[0];
      if(item && !result.includes(item)) result.push(item);
    }
    return result;
  }
  function shuffleDet(arr, seedText){
    const a = arr.slice();
    let seed = 0;
    for (let i=0;i<seedText.length;i++) seed = (seed + seedText.charCodeAt(i)*(i+1)) % 2147483647;
    for (let i=a.length-1;i>0;i--){
      seed = (seed * 48271) % 2147483647;
      const j = seed % (i+1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function makeQuestion(topic, fact, factIndex, variant, allFacts){
    const topicFacts = topic.facts;
    const definitions = topicFacts.map(f => f.definition);
    const terms = topicFacts.map(f => f.term);
    const whys = topicFacts.map(f => f.why);
    const examples = topicFacts.map(f => f.example);
    const traps = topicFacts.map(f => f.trap);
    let q;
    if(variant === 0){
      q = { id: makeId(topic.id, factIndex, variant), topicId: topic.id, topicTitle: topic.title, type: 'Fogalom', question: `Mi a(z) „${fact.term}” lényege?`, answer: fact.definition, options: [fact.definition, ...pickDistractors(definitions, fact.definition, 3)], explanation: `${fact.definition} ${fact.why} Példa: ${fact.example}`, reference: fact.term };
    } else if(variant === 1){
      q = { id: makeId(topic.id, factIndex, variant), topicId: topic.id, topicTitle: topic.title, type: 'Fordított kérdés', question: `Melyik fogalomra igaz ez a leírás? „${fact.definition}”`, answer: fact.term, options: [fact.term, ...pickDistractors(terms, fact.term, 3)], explanation: `A helyes fogalom: ${fact.term}. ${fact.why} Példa: ${fact.example}`, reference: fact.term };
    } else if(variant === 2){
      q = { id: makeId(topic.id, factIndex, variant), topicId: topic.id, topicTitle: topic.title, type: 'Miért fontos?', question: `Miért fontos vizsgán vagy gyakorlatban a(z) „${fact.term}”?`, answer: fact.why, options: [fact.why, ...pickDistractors(whys, fact.why, 3)], explanation: `${fact.why} Kapcsolódó definíció: ${fact.definition}`, reference: fact.term };
    } else if(variant === 3){
      q = { id: makeId(topic.id, factIndex, variant), topicId: topic.id, topicTitle: topic.title, type: 'Példa', question: `Melyik példa kapcsolódik legjobban ehhez: „${fact.term}”?`, answer: fact.example, options: [fact.example, ...pickDistractors(examples, fact.example, 3)], explanation: `Ez a példa azért kapcsolódik ide, mert: ${fact.definition} ${fact.why}`, reference: fact.term };
    } else {
      const correctTips = topicFacts.filter(x => x.term !== fact.term).map(x => `${x.term}: ${x.definition}`);
      q = { id: makeId(topic.id, factIndex, variant), topicId: topic.id, topicTitle: topic.title, type: 'Csapda', question: `Melyik állítás csapda vagy téves megközelítés a(z) „${fact.term}” kapcsán?`, answer: fact.trap, options: [fact.trap, ...pickDistractors(correctTips.concat(traps), fact.trap, 3)], explanation: `A csapda: ${fact.trap} A helyes értelmezés: ${fact.definition}`, reference: fact.term };
    }
    q.options = shuffleDet(uniq(q.options).slice(0,4), q.id + q.answer);
    if(q.options.length < 4){
      const extras = pickDistractors(allFacts.map(x => x.term + ': ' + x.definition), q.answer, 4 - q.options.length);
      q.options = shuffleDet(q.options.concat(extras), q.id + 'extra');
    }
    return q;
  }
  window.generateQuestionBank = function(){
    const allFacts = window.LINUX_TOPICS.flatMap(t => t.facts);
    const bank = [];
    window.LINUX_TOPICS.forEach(topic => { topic.facts.forEach((fact, i) => { for(let v=0; v<5; v++) bank.push(makeQuestion(topic, fact, i, v, allFacts)); }); });
    return bank;
  };
})();
