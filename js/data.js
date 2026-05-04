// ============================================================
// DATA: Old Testament Books
// ============================================================
const BOOKS = [
  // ── ΝΟΜΟΣ ──────────────────────────────────────────────────
  {
    id: "genesis", greekName: "Γένεσις", latinName: "Genesis",
    category: "Νόμος", categoryColor: "#7c3aed",
    traditionalAuthor: "Μωυσής",
    scholarlyAuthor: "Πολλαπλές πηγές (JEDP) – τελική σύνταξη από ιερείς",
    traditionalDate: "~1446–1406 π.Χ.", scholarlyDate: "~10ος–6ος αι. π.Χ.",
    writingYearMin: -950, writingYearMax: -550,
    chapters: 50,
    description: "Η δημιουργία, η Πτώση, ο Κατακλυσμός, η Βαβέλ, και οι Πατριάρχες (Αβραάμ, Ισαάκ, Ιακώβ, Ιωσήφ).",
    keyThemes: ["Δημιουργία", "Πτώση", "Κατακλυσμός", "Πατριάρχες"],
    biblesGrUrl: "https://www.bibles.gr/genesis.html"
  },
  {
    id: "exodus", greekName: "Έξοδος", latinName: "Exodus",
    category: "Νόμος", categoryColor: "#7c3aed",
    traditionalAuthor: "Μωυσής",
    scholarlyAuthor: "Πολλαπλές πηγές (JEDP) – τελική σύνταξη ~6ος αι. π.Χ.",
    traditionalDate: "~1446–1406 π.Χ.", scholarlyDate: "~9ος–6ος αι. π.Χ.",
    writingYearMin: -850, writingYearMax: -550,
    chapters: 40,
    description: "Η σκλαβιά στην Αίγυπτο, η απελευθέρωση υπό τον Μωυσή, οι Δέκα Πληγές, το Πάσχα, η Διαβάση της Ερυθράς Θαλάσσης και ο Νόμος στο Σινά.",
    keyThemes: ["Δέκα Πληγές", "Έξοδος", "Δέκα Εντολές", "Σκηνή Μαρτυρίου"],
    biblesGrUrl: "https://www.bibles.gr/exodos.html"
  },
  {
    id: "leviticus", greekName: "Λευιτικόν", latinName: "Leviticus",
    category: "Νόμος", categoryColor: "#7c3aed",
    traditionalAuthor: "Μωυσής",
    scholarlyAuthor: "Ιερατική πηγή (P) – ~6ος αι. π.Χ.",
    traditionalDate: "~1446–1406 π.Χ.", scholarlyDate: "~6ος αι. π.Χ.",
    writingYearMin: -600, writingYearMax: -500,
    chapters: 27,
    description: "Ιερατικοί νόμοι, θυσίες, καθαρότητα και αγιότητα για τον λαό του Ισραήλ.",
    keyThemes: ["Θυσίες", "Καθαρότητα", "Ιερωσύνη", "Ημέρα Εξιλέωσης"],
    biblesGrUrl: "https://www.bibles.gr/leyitikon.html"
  },
  {
    id: "numbers", greekName: "Αριθμοί", latinName: "Numbers",
    category: "Νόμος", categoryColor: "#7c3aed",
    traditionalAuthor: "Μωυσής",
    scholarlyAuthor: "Πολλαπλές πηγές – τελική σύνταξη ~6ος αι. π.Χ.",
    traditionalDate: "~1446–1406 π.Χ.", scholarlyDate: "~8ος–6ος αι. π.Χ.",
    writingYearMin: -800, writingYearMax: -550,
    chapters: 36,
    description: "Η περιπλάνηση στην έρημο για 40 χρόνια, η απογραφή των φυλών και η προετοιμασία για είσοδο στη Γη της Επαγγελίας.",
    keyThemes: ["Έρημος", "Απογραφή", "Ανταρσία", "Χαλκούς Όφις"],
    biblesGrUrl: "https://www.bibles.gr/arithmoi.html"
  },
  {
    id: "deuteronomy", greekName: "Δευτερονόμιον", latinName: "Deuteronomy",
    category: "Νόμος", categoryColor: "#7c3aed",
    traditionalAuthor: "Μωυσής",
    scholarlyAuthor: "Δευτερονομιστής – πιθανώς ~7ος αι. π.Χ. (εποχή Ιωσία)",
    traditionalDate: "~1406 π.Χ.", scholarlyDate: "~640–550 π.Χ.",
    writingYearMin: -640, writingYearMax: -550,
    chapters: 34,
    description: "Οι τρεις αποχαιρετιστήριες ομιλίες του Μωυσή, επανάληψη του Νόμου και οδηγίες για τη ζωή στη Γη της Επαγγελίας.",
    keyThemes: ["Ανανέωση Διαθήκης", "Shema", "Ευλογίες & Κατάρες", "Θάνατος Μωυσή"],
    biblesGrUrl: "https://www.bibles.gr/deyteronomion.html"
  },
  // ── ΙΣΤΟΡΙΚΑ ΒΙΒΛΙΑ ──────────────────────────────────────
  {
    id: "joshua", greekName: "Ιησούς Ναυή", latinName: "Joshua",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Ιησούς Ναυή / Φινεές",
    scholarlyAuthor: "Δευτερονομιστικός Ιστορικός – ~7ος–6ος αι. π.Χ.",
    traditionalDate: "~1400 π.Χ.", scholarlyDate: "~640–550 π.Χ.",
    writingYearMin: -640, writingYearMax: -540,
    chapters: 24,
    description: "Η κατάκτηση και κατανομή της Γης της Επαγγελίας υπό τον Ιησού Ναυή.",
    keyThemes: ["Κατάκτηση Χαναάν", "Ιεριχώ", "Διανομή Γης", "Διαθήκη στη Συχέμ"],
    biblesGrUrl: "https://www.bibles.gr/ihsoys.html"
  },
  {
    id: "judges", greekName: "Κριταί", latinName: "Judges",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Σαμουήλ",
    scholarlyAuthor: "Δευτερονομιστικός Ιστορικός – ~7ος–6ος αι. π.Χ.",
    traditionalDate: "~1050–1000 π.Χ.", scholarlyDate: "~620–550 π.Χ.",
    writingYearMin: -620, writingYearMax: -550,
    chapters: 21,
    description: "Η περίοδος των Κριτών (1380–1050 π.Χ.), οι κύκλοι αμαρτίας-κρίσης-σωτηρίας, μορφές όπως Δεββώρα, Γεδεών, Σαμψών.",
    keyThemes: ["Κύκλος Κριτών", "Δεββώρα", "Γεδεών", "Σαμψών"],
    biblesGrUrl: "https://www.bibles.gr/kritai.html"
  },
  {
    id: "ruth", greekName: "Ρούθ", latinName: "Ruth",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Σαμουήλ",
    scholarlyAuthor: "Άγνωστος – ~10ος ή ~5ος αι. π.Χ.",
    traditionalDate: "~1000 π.Χ.", scholarlyDate: "~450–400 π.Χ.",
    writingYearMin: -450, writingYearMax: -400,
    chapters: 4,
    description: "Η Μωαβίτισσα Ρούθ, η πίστη της στον Θεό του Ισραήλ και ο γάμος της με τον Βοόζ, πρόγονο του Δαβίδ.",
    keyThemes: ["Πίστη", "Αφοσίωση", "Λύτρωση", "Πρόγονος Δαβίδ"],
    biblesGrUrl: "https://www.bibles.gr/royth.html"
  },
  {
    id: "1samuel", greekName: "Α΄ Βασιλειών", latinName: "1 Samuel",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Σαμουήλ, Γαδ, Νάθαν",
    scholarlyAuthor: "Δευτερονομιστικός Ιστορικός – ~7ος–6ος αι. π.Χ.",
    traditionalDate: "~1050–931 π.Χ.", scholarlyDate: "~620–550 π.Χ.",
    writingYearMin: -620, writingYearMax: -550,
    chapters: 31,
    description: "Ο Σαμουήλ, η βασιλεία του Σαούλ, η άνοδος του Δαβίδ.",
    keyThemes: ["Σαμουήλ", "Σαούλ", "Δαβίδ vs Γολιάθ", "Απόρριψη Σαούλ"],
    biblesGrUrl: "https://www.bibles.gr/basileion-1.html"
  },
  {
    id: "2samuel", greekName: "Β΄ Βασιλειών", latinName: "2 Samuel",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Γαδ, Νάθαν",
    scholarlyAuthor: "Δευτερονομιστικός Ιστορικός – ~7ος–6ος αι. π.Χ.",
    traditionalDate: "~1000–970 π.Χ.", scholarlyDate: "~620–550 π.Χ.",
    writingYearMin: -620, writingYearMax: -550,
    chapters: 24,
    description: "Η βασιλεία του Δαβίδ, η Διαθήκη Δαβίδ, η αμαρτία με τη Βηρσαβεέ, η εξέγερση του Αβεσσαλώμ.",
    keyThemes: ["Βασιλεία Δαβίδ", "Βηρσαβεέ", "Αβεσσαλώμ", "Διαθήκη Δαβίδ"],
    biblesGrUrl: "https://www.bibles.gr/basileion-2.html"
  },
  {
    id: "1kings", greekName: "Γ΄ Βασιλειών", latinName: "1 Kings",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Ιερεμίας",
    scholarlyAuthor: "Δευτερονομιστικός Ιστορικός – ~620–550 π.Χ.",
    traditionalDate: "~970–853 π.Χ.", scholarlyDate: "~620–550 π.Χ.",
    writingYearMin: -620, writingYearMax: -550,
    chapters: 22,
    description: "Η βασιλεία του Σολομώντα, η ανέγερση του Ναού, η διαίρεση του βασιλείου (930 π.Χ.), οι βασιλείς του Βορρά και του Νότου, ο προφήτης Ηλίας.",
    keyThemes: ["Σολομών", "Ναός Ιερουσαλήμ", "Διαίρεση Βασιλείου", "Ηλίας"],
    biblesGrUrl: "https://www.bibles.gr/basileion-3.html"
  },
  {
    id: "2kings", greekName: "Δ΄ Βασιλειών", latinName: "2 Kings",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Ιερεμίας",
    scholarlyAuthor: "Δευτερονομιστικός Ιστορικός – ~620–550 π.Χ.",
    traditionalDate: "~853–586 π.Χ.", scholarlyDate: "~550 π.Χ.",
    writingYearMin: -620, writingYearMax: -540,
    chapters: 25,
    description: "Ο Ελισσαίος, η πτώση του Βορείου Βασιλείου (722 π.Χ.) στους Ασσυρίους, και η πτώση της Ιερουσαλήμ (586 π.Χ.) στους Βαβυλωνίους.",
    keyThemes: ["Ελισσαίος", "Πτώση Σαμάρειας", "Ιωσίας", "Καταστροφή Ιερουσαλήμ"],
    biblesGrUrl: "https://www.bibles.gr/basileion-4.html"
  },
  {
    id: "1chronicles", greekName: "Α΄ Παραλειπομένων", latinName: "1 Chronicles",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Έσδρας",
    scholarlyAuthor: "Χρονιστής – ~400–350 π.Χ.",
    traditionalDate: "~450 π.Χ.", scholarlyDate: "~400–350 π.Χ.",
    writingYearMin: -400, writingYearMax: -350,
    chapters: 29,
    description: "Γενεαλογίες από τον Αδάμ, βασιλεία Δαβίδ και οι προετοιμασίες για τον Ναό.",
    keyThemes: ["Γενεαλογίες", "Δαβίδ", "Κιβωτός Διαθήκης", "Προετοιμασία Ναού"],
    biblesGrUrl: "https://www.bibles.gr/paraleipomenon-1.html"
  },
  {
    id: "2chronicles", greekName: "Β΄ Παραλειπομένων", latinName: "2 Chronicles",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Έσδρας",
    scholarlyAuthor: "Χρονιστής – ~400–350 π.Χ.",
    traditionalDate: "~450 π.Χ.", scholarlyDate: "~400–350 π.Χ.",
    writingYearMin: -400, writingYearMax: -350,
    chapters: 36,
    description: "Από τον Σολομώντα έως την αιχμαλωσία της Βαβυλώνας, με έμφαση στη λατρεία του Ναού.",
    keyThemes: ["Σολομών", "Ναός", "Μεταρρυθμίσεις", "Βαβυλωνιακή Αιχμαλωσία"],
    biblesGrUrl: "https://www.bibles.gr/paraleipomenon-2.html"
  },
  {
    id: "esdras1", greekName: "Έσδρας Α΄", latinName: "1 Esdras",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Άγνωστος",
    scholarlyAuthor: "Άγνωστος – ~3ος–2ος αι. π.Χ.",
    traditionalDate: "~3ος αι. π.Χ.", scholarlyDate: "~300–150 π.Χ.",
    writingYearMin: -300, writingYearMax: -150,
    chapters: 9,
    description: "Παράλληλη αφήγηση της Β' Παραλειπομένων 35-36 + Έσδρα + Νεεμία, με πρόσθετη ιστορία των τριών φρουρών.",
    keyThemes: ["Επιστροφή", "Ναός", "Ζοροβάβελ", "Αλήθεια"],
    biblesGrUrl: "https://www.bibles.gr/esdras-1.html"
  },
  {
    id: "ezra", greekName: "Έσδρας Β΄", latinName: "Ezra–Nehemiah",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Έσδρας",
    scholarlyAuthor: "Χρονιστής / Έσδρας – ~400 π.Χ.",
    traditionalDate: "~457–444 π.Χ.", scholarlyDate: "~400 π.Χ.",
    writingYearMin: -420, writingYearMax: -380,
    chapters: 10,
    description: "Η επιστροφή από τη Βαβυλώνα, η ανοικοδόμηση του Ναού και η θρησκευτική μεταρρύθμιση.",
    keyThemes: ["Επιστροφή", "Ναός", "Νόμος", "Μικτοί Γάμοι"],
    biblesGrUrl: "https://www.bibles.gr/esdras-2.html"
  },
  {
    id: "nehemiah", greekName: "Νεεμίας", latinName: "Nehemiah",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Νεεμίας / Έσδρας",
    scholarlyAuthor: "Χρονιστής / Νεεμίας – ~400 π.Χ.",
    traditionalDate: "~445–425 π.Χ.", scholarlyDate: "~400 π.Χ.",
    writingYearMin: -420, writingYearMax: -380,
    chapters: 13,
    description: "Η ανοικοδόμηση των τειχών της Ιερουσαλήμ, οι κοινωνικές μεταρρυθμίσεις, ανανέωση Διαθήκης.",
    keyThemes: ["Τείχη Ιερουσαλήμ", "Ηγεσία", "Μεταρρύθμιση", "Ανανέωση Διαθήκης"],
    biblesGrUrl: "https://www.bibles.gr/neemias.html"
  },
  {
    id: "tobit", greekName: "Τωβίτ", latinName: "Tobit",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Τωβίτ",
    scholarlyAuthor: "Άγνωστος – ~3ος–2ος αι. π.Χ.",
    traditionalDate: "~8ος αι. π.Χ.", scholarlyDate: "~200–175 π.Χ.",
    writingYearMin: -200, writingYearMax: -170,
    chapters: 14,
    description: "Ο ευσεβής Τωβίτ και ο γιος του Τωβίας, η Σάρρα, ο αρχάγγελος Ραφαήλ και η ίαση.",
    keyThemes: ["Πίστη", "Αγγελοφανεία", "Γάμος", "Ίαση"],
    biblesGrUrl: "https://www.bibles.gr/tobit.html"
  },
  {
    id: "judith", greekName: "Ιουδίθ", latinName: "Judith",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Άγνωστος",
    scholarlyAuthor: "Άγνωστος – ~2ος αι. π.Χ.",
    traditionalDate: "~6ος αι. π.Χ.", scholarlyDate: "~150 π.Χ.",
    writingYearMin: -160, writingYearMax: -100,
    chapters: 16,
    description: "Η χήρα Ιουδίθ σώζει τον λαό της σκοτώνοντας τον Ασσύριο στρατηγό Ολοφέρνη.",
    keyThemes: ["Ηρωισμός", "Πίστη", "Γυναικεία Ηγεσία", "Εθνική Σωτηρία"],
    biblesGrUrl: "https://www.bibles.gr/ioydith.html"
  },
  {
    id: "esther", greekName: "Εσθήρ", latinName: "Esther",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Μαρδοχαίος / Έσδρας",
    scholarlyAuthor: "Άγνωστος – ~5ος–2ος αι. π.Χ.",
    traditionalDate: "~479 π.Χ.", scholarlyDate: "~400–200 π.Χ.",
    writingYearMin: -400, writingYearMax: -100,
    chapters: 16,
    description: "Η Εβραία βασίλισσα Εσθήρ σώζει τον λαό της από την εξόντωση που σχεδίαζε ο Αμάν.",
    keyThemes: ["Πρόνοια Θεού", "Ηρωισμός", "Εβραίοι στη Διασπορά", "Πουρίμ"],
    biblesGrUrl: "https://www.bibles.gr/esthir.html"
  },
  {
    id: "1maccabees", greekName: "Α΄ Μακκαβαίων", latinName: "1 Maccabees",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Άγνωστος",
    scholarlyAuthor: "Άγνωστος – ~100 π.Χ.",
    traditionalDate: "~100 π.Χ.", scholarlyDate: "~100 π.Χ.",
    writingYearMin: -110, writingYearMax: -90,
    chapters: 16,
    description: "Η επανάσταση των Μακκαβαίων κατά του Αντίοχου Δ' Επιφανή (167–165 π.Χ.) και η ανακαίνιση του Ναού.",
    keyThemes: ["Αντίοχος Δ'", "Ιούδας Μακκαβαίος", "Ανακαίνιση Ναού", "Ανεξαρτησία"],
    biblesGrUrl: "https://www.bibles.gr/makkabaion-1.html"
  },
  {
    id: "2maccabees", greekName: "Β΄ Μακκαβαίων", latinName: "2 Maccabees",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Ιάσων Κυρηναίος (επιτομή)",
    scholarlyAuthor: "Ιάσων Κυρηναίος – ~100 π.Χ.",
    traditionalDate: "~100 π.Χ.", scholarlyDate: "~124–100 π.Χ.",
    writingYearMin: -124, writingYearMax: -90,
    chapters: 15,
    description: "Παράλληλη αφήγηση της Μακκαβαϊκής εξέγερσης με έμφαση στην ανάσταση νεκρών και το μαρτύριο.",
    keyThemes: ["Ανάσταση", "Μαρτύριο", "Επτά Αδελφοί", "Ναός"],
    biblesGrUrl: "https://www.bibles.gr/makkabaion-2.html"
  },
  {
    id: "3maccabees", greekName: "Γ΄ Μακκαβαίων", latinName: "3 Maccabees",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Άγνωστος",
    scholarlyAuthor: "Άγνωστος – ~1ος αι. π.Χ.",
    traditionalDate: "~218 π.Χ. (γεγονότα)", scholarlyDate: "~100–50 π.Χ.",
    writingYearMin: -100, writingYearMax: -50,
    chapters: 7,
    description: "Η διάσωση των Ιουδαίων της Αιγύπτου από τον Πτολεμαίο Δ' – θαυματουργική απελευθέρωση.",
    keyThemes: ["Ιουδαίοι Αιγύπτου", "Πτολεμαίος Δ'", "Θαύμα", "Προστασία"],
    biblesGrUrl: "https://www.bibles.gr/makkabaion-3.html"
  },
  {
    id: "4maccabees", greekName: "Δ΄ Μακκαβαίων", latinName: "4 Maccabees",
    category: "Ιστορικά", categoryColor: "#0369a1",
    traditionalAuthor: "Άγνωστος (πιθ. Ιώσηπος)",
    scholarlyAuthor: "Άγνωστος – ~1ος αι. π.Χ.–1ος αι. μ.Χ.",
    traditionalDate: "~1ος αι. π.Χ.", scholarlyDate: "~20 π.Χ.–54 μ.Χ.",
    writingYearMin: -20, writingYearMax: -54,
    chapters: 18,
    description: "Φιλοσοφικό δοκίμιο για την κυριαρχία της λογικής ευσέβειας επί των παθών, με παραδείγματα μαρτύρων.",
    keyThemes: ["Φιλοσοφία", "Μαρτύριο", "Ευσέβεια", "Λογική"],
    biblesGrUrl: "https://www.bibles.gr/makkabaion-4.html"
  },
  // ── ΠΟΙΗΤΙΚΑ / ΣΟΦΙΟΛΟΓΙΚΑ ───────────────────────────────
  {
    id: "psalms", greekName: "Ψαλμοί", latinName: "Psalms",
    category: "Ποιητικά", categoryColor: "#0d9488",
    traditionalAuthor: "Δαβίδ (και Ασάφ, Κορέ, Σολομών, Μωυσής)",
    scholarlyAuthor: "Πολλοί συγγραφείς – ~1000–200 π.Χ.",
    traditionalDate: "~1000–500 π.Χ.", scholarlyDate: "~1000–200 π.Χ.",
    writingYearMin: -1000, writingYearMax: -200,
    chapters: 150,
    description: "150 ύμνοι, προσευχές, θρήνοι και δοξολογίες. Ο θησαυρός της λατρείας του Ισραήλ.",
    keyThemes: ["Λατρεία", "Δοξολογία", "Θρήνος", "Μεσσιανικοί Ψαλμοί"],
    biblesGrUrl: "https://www.bibles.gr/psalmoi.html"
  },
  {
    id: "job", greekName: "Ιώβ", latinName: "Job",
    category: "Ποιητικά", categoryColor: "#0d9488",
    traditionalAuthor: "Μωυσής / Σολομών / Ιώβ",
    scholarlyAuthor: "Άγνωστος – ~7ος–5ος αι. π.Χ.",
    traditionalDate: "~2000 π.Χ. (γεγονότα)", scholarlyDate: "~600–400 π.Χ.",
    writingYearMin: -600, writingYearMax: -400,
    chapters: 42,
    description: "Ο δίκαιος Ιώβ αντιμετωπίζει ανυπόφορα βάσανα. Το μεγάλο ερώτημα: γιατί υποφέρουν οι δίκαιοι;",
    keyThemes: ["Πόνος", "Θεοδικία", "Πίστη", "Θεία Αποκάλυψη"],
    biblesGrUrl: "https://www.bibles.gr/iob.html"
  },
  {
    id: "proverbs", greekName: "Παροιμίαι", latinName: "Proverbs",
    category: "Ποιητικά", categoryColor: "#0d9488",
    traditionalAuthor: "Σολομών (κυρίως), Αγούρ, Λεμουήλ",
    scholarlyAuthor: "Πολλαπλές πηγές – ~10ος–5ος αι. π.Χ.",
    traditionalDate: "~950–700 π.Χ.", scholarlyDate: "~950–450 π.Χ.",
    writingYearMin: -950, writingYearMax: -450,
    chapters: 31,
    description: "Συλλογή παροιμιών για σοφή ζωή, δικαιοσύνη, εργατικότητα και φόβο Κυρίου.",
    keyThemes: ["Σοφία", "Δικαιοσύνη", "Οικογένεια", "Φόβος Κυρίου"],
    biblesGrUrl: "https://www.bibles.gr/paroimiai.html"
  },
  {
    id: "ecclesiastes", greekName: "Εκκλησιαστής", latinName: "Ecclesiastes",
    category: "Ποιητικά", categoryColor: "#0d9488",
    traditionalAuthor: "Σολομών",
    scholarlyAuthor: "Άγνωστος «Κωελέθ» – ~4ος–3ος αι. π.Χ.",
    traditionalDate: "~935 π.Χ.", scholarlyDate: "~350–250 π.Χ.",
    writingYearMin: -350, writingYearMax: -250,
    chapters: 12,
    description: "Φιλοσοφικοί στοχασμοί για τη ματαιότητα της ζωής, τη σοφία, τον πλούτο και τη θνητότητα.",
    keyThemes: ["Ματαιότης", "Χρόνος", "Θάνατος", "Νόημα Ζωής"],
    biblesGrUrl: "https://www.bibles.gr/ekklisiastis.html"
  },
  {
    id: "songofsolomon", greekName: "Άσμα Ασμάτων", latinName: "Song of Songs",
    category: "Ποιητικά", categoryColor: "#0d9488",
    traditionalAuthor: "Σολομών",
    scholarlyAuthor: "Άγνωστος – ~10ος ή ~4ος αι. π.Χ.",
    traditionalDate: "~950 π.Χ.", scholarlyDate: "~450–350 π.Χ.",
    writingYearMin: -450, writingYearMax: -350,
    chapters: 8,
    description: "Ποιητική συλλογή ερωτικών ωδών, αλληγορία της σχέσης Θεού-Ισραήλ ή Χριστού-Εκκλησίας.",
    keyThemes: ["Αγάπη", "Γάμος", "Αλληγορία", "Θεία Αγάπη"],
    biblesGrUrl: "https://www.bibles.gr/asma.html"
  },
  {
    id: "wisdom", greekName: "Σοφία Σολομώντος", latinName: "Wisdom of Solomon",
    category: "Ποιητικά", categoryColor: "#0d9488",
    traditionalAuthor: "Σολομών",
    scholarlyAuthor: "Άγνωστος Εβραίος της Αλεξάνδρειας – ~1ος αι. π.Χ.",
    traditionalDate: "~950 π.Χ.", scholarlyDate: "~100–50 π.Χ.",
    writingYearMin: -100, writingYearMax: -50,
    chapters: 19,
    description: "Εγκώμιο της Σοφίας, κριτική ειδωλολατρείας, επαναφήγηση Εξόδου ως πράξη θείας Σοφίας.",
    keyThemes: ["Σοφία", "Αθανασία", "Κρίση", "Αίγυπτος"],
    biblesGrUrl: "https://www.bibles.gr/sofia.html"
  },
  {
    id: "sirach", greekName: "Σοφία Σειράχ", latinName: "Sirach / Ecclesiasticus",
    category: "Ποιητικά", categoryColor: "#0d9488",
    traditionalAuthor: "Ιησούς υιός Σειράχ",
    scholarlyAuthor: "Ιησούς υιός Σειράχ – ~180 π.Χ.",
    traditionalDate: "~180 π.Χ.", scholarlyDate: "~190–175 π.Χ.",
    writingYearMin: -190, writingYearMax: -175,
    chapters: 51,
    description: "Εκτενής συλλογή σοφιολογικών διδασκαλιών, ύμνος στους «Πατέρες» του Ισραήλ.",
    keyThemes: ["Σοφία", "Νόμος", "Λατρεία", "Ηθική"],
    biblesGrUrl: "https://www.bibles.gr/seirax.html"
  },
  // ── ΠΡΟΦΗΤΙΚΑ – ΜΕΓΑΛΟΙ ΠΡΟΦΗΤΕΣ ────────────────────────
  {
    id: "isaiah", greekName: "Ησαΐας", latinName: "Isaiah",
    category: "Μεγάλοι Προφήτες", categoryColor: "#b45309",
    traditionalAuthor: "Ησαΐας υιός Αμώς",
    scholarlyAuthor: "Ησαΐας (κεφ. 1–39) + Δευτερο-Ησαΐας (40–55) + Τρίτο-Ησαΐας (56–66)",
    traditionalDate: "~740–700 π.Χ.", scholarlyDate: "~740–510 π.Χ.",
    writingYearMin: -740, writingYearMax: -510,
    chapters: 66,
    description: "Ο μεγαλύτερος προφήτης. Κρίση Ισραήλ, παρηγοριά στην αιχμαλωσία, Παίδας Κυρίου, μεσσιανικές προφητείες.",
    keyThemes: ["Ιμμανουήλ", "Παίδας Κυρίου", "Νέα Δημιουργία", "Εθνικοί"],
    biblesGrUrl: "https://www.bibles.gr/isaias.html"
  },
  {
    id: "jeremiah", greekName: "Ιερεμίας", latinName: "Jeremiah",
    category: "Μεγάλοι Προφήτες", categoryColor: "#b45309",
    traditionalAuthor: "Ιερεμίας / Βαρούχ",
    scholarlyAuthor: "Ιερεμίας / Βαρούχ – ~626–580 π.Χ.",
    traditionalDate: "~626–580 π.Χ.", scholarlyDate: "~626–580 π.Χ.",
    writingYearMin: -626, writingYearMax: -580,
    chapters: 52,
    description: "Ο «κλαίων προφήτης». Κηρύσσει κρίση πριν την πτώση Ιερουσαλήμ, προφητεύει Νέα Διαθήκη.",
    keyThemes: ["Πτώση Ιερουσαλήμ", "Νέα Διαθήκη", "Βαβυλώνιοι", "Εξαγορά"],
    biblesGrUrl: "https://www.bibles.gr/ieremias.html"
  },
  {
    id: "baruch", greekName: "Βαρούχ", latinName: "Baruch",
    category: "Μεγάλοι Προφήτες", categoryColor: "#b45309",
    traditionalAuthor: "Βαρούχ υιός Νηρίου",
    scholarlyAuthor: "Άγνωστος – ~2ος–1ος αι. π.Χ.",
    traditionalDate: "~580 π.Χ.", scholarlyDate: "~150–100 π.Χ.",
    writingYearMin: -150, writingYearMax: -100,
    chapters: 6,
    description: "Εξομολόγηση, ύμνος Σοφίας, παρηγοριά Ισραήλ. Συνεχίζει τη θεματολογία Ιερεμία. Περιλαμβάνει την Επιστολή Ιερεμίου (κεφ. 6).",
    keyThemes: ["Μετάνοια", "Σοφία", "Παρηγοριά", "Επιστροφή"],
    biblesGrUrl: "https://www.bibles.gr/baroyx.html"
  },
  {
    id: "lamentations", greekName: "Θρήνοι Ιερεμίου", latinName: "Lamentations",
    category: "Μεγάλοι Προφήτες", categoryColor: "#b45309",
    traditionalAuthor: "Ιερεμίας",
    scholarlyAuthor: "Άγνωστος – ~586–530 π.Χ.",
    traditionalDate: "~586 π.Χ.", scholarlyDate: "~586–530 π.Χ.",
    writingYearMin: -586, writingYearMax: -530,
    chapters: 5,
    description: "Πέντε αλφαβητικά ποιήματα θρήνου για την καταστροφή της Ιερουσαλήμ και τη Βαβυλώνια αιχμαλωσία.",
    keyThemes: ["Θρήνος", "Καταστροφή", "Μετάνοια", "Ελπίδα"],
    biblesGrUrl: "https://www.bibles.gr/thrinoi.html"
  },
  {
    id: "ezekiel", greekName: "Ιεζεκιήλ", latinName: "Ezekiel",
    category: "Μεγάλοι Προφήτες", categoryColor: "#b45309",
    traditionalAuthor: "Ιεζεκιήλ ιερεύς",
    scholarlyAuthor: "Ιεζεκιήλ – ~593–571 π.Χ.",
    traditionalDate: "~593–571 π.Χ.", scholarlyDate: "~593–571 π.Χ.",
    writingYearMin: -593, writingYearMax: -571,
    chapters: 48,
    description: "Οράματα (τροχοί, ξηρά οστά), κρίση Ισραήλ και εθνών, σχέδιο Νέου Ναού. Προφήτης στη Βαβυλώνα.",
    keyThemes: ["Δόξα Θεού", "Ατομική Ευθύνη", "Νέα Καρδιά", "Νέος Ναός"],
    biblesGrUrl: "https://www.bibles.gr/iezekiil.html"
  },
  {
    id: "daniel", greekName: "Δανιήλ", latinName: "Daniel",
    category: "Μεγάλοι Προφήτες", categoryColor: "#b45309",
    traditionalAuthor: "Δανιήλ",
    scholarlyAuthor: "Άγνωστος – ~167–164 π.Χ. (εποχή Αντίοχου Δ')",
    traditionalDate: "~605–530 π.Χ.", scholarlyDate: "~167–164 π.Χ.",
    writingYearMin: -167, writingYearMax: -164,
    chapters: 14,
    description: "Ιστορίες πίστης στη Βαβυλώνα και αποκαλυπτικά οράματα για τα τέλη των αιώνων.",
    keyThemes: ["Πίστη υπό Διωγμό", "Νεβουχαδνεσσάρ", "Τέσσερα Βασίλεια", "Υιός Ανθρώπου"],
    biblesGrUrl: "https://www.bibles.gr/daniil.html"
  },
  // ── ΠΡΟΦΗΤΙΚΑ – ΜΙΚΡΟΙ ΠΡΟΦΗΤΕΣ ─────────────────────────
  {
    id: "hosea", greekName: "Ωσηέ", latinName: "Hosea",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Ωσηέ",
    scholarlyAuthor: "Ωσηέ – ~760–720 π.Χ.",
    traditionalDate: "~755–715 π.Χ.", scholarlyDate: "~760–720 π.Χ.",
    writingYearMin: -760, writingYearMax: -720,
    chapters: 14,
    description: "Ο γάμος Ωσηέ με την άπιστη Γομέρ ως εικόνα της σχέσης Θεού-Ισραήλ. Αγάπη και κρίση.",
    keyThemes: ["Θεία Αγάπη", "Απιστία", "Μετάνοια", "Επιστροφή"],
    biblesGrUrl: "https://www.bibles.gr/osie01.html"
  },
  {
    id: "joel", greekName: "Ιωήλ", latinName: "Joel",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Ιωήλ",
    scholarlyAuthor: "Ιωήλ – ~400 π.Χ. (ή ~830 π.Χ.)",
    traditionalDate: "~830 π.Χ.", scholarlyDate: "~400 π.Χ.",
    writingYearMin: -420, writingYearMax: -380,
    chapters: 3,
    description: "Πληγή ακρίδων ως εικόνα Ημέρας Κυρίου. Προφητεία εκχύσεως Αγίου Πνεύματος (Πεντηκοστή).",
    keyThemes: ["Ακρίδες", "Ημέρα Κυρίου", "Μετάνοια", "Άγιο Πνεύμα"],
    biblesGrUrl: "https://www.bibles.gr/ioil01.html"
  },
  {
    id: "amos", greekName: "Αμώς", latinName: "Amos",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Αμώς ο βοσκός",
    scholarlyAuthor: "Αμώς – ~760–750 π.Χ.",
    traditionalDate: "~760–750 π.Χ.", scholarlyDate: "~760–750 π.Χ.",
    writingYearMin: -760, writingYearMax: -745,
    chapters: 9,
    description: "Βοσκός-προφήτης καταγγέλλει κοινωνική αδικία και τυπική θρησκεία χωρίς ήθος στο Βόρειο Βασίλειο.",
    keyThemes: ["Κοινωνική Δικαιοσύνη", "Κρίση", "Φτωχοί", "Αμπέλι"],
    biblesGrUrl: "https://www.bibles.gr/amos01.html"
  },
  {
    id: "obadiah", greekName: "Αβδιού", latinName: "Obadiah",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Αβδιού",
    scholarlyAuthor: "Αβδιού – ~586 π.Χ.",
    traditionalDate: "~586 π.Χ.", scholarlyDate: "~586–530 π.Χ.",
    writingYearMin: -586, writingYearMax: -530,
    chapters: 1,
    description: "Το μικρότερο βιβλίο της ΠΔ: κρίση εναντίον Εδώμ που συνεργάστηκε με τους Βαβυλωνίους.",
    keyThemes: ["Εδώμ", "Κρίση Εθνών", "Ημέρα Κυρίου", "Σιών"],
    biblesGrUrl: "https://www.bibles.gr/obdioy.html"
  },
  {
    id: "jonah", greekName: "Ιωνάς", latinName: "Jonah",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Ιωνάς / Άγνωστος",
    scholarlyAuthor: "Άγνωστος – ~5ος–4ος αι. π.Χ.",
    traditionalDate: "~785–760 π.Χ. (γεγονότα)", scholarlyDate: "~450–400 π.Χ.",
    writingYearMin: -450, writingYearMax: -400,
    chapters: 4,
    description: "Ο Ιωνάς φεύγει από την αποστολή στη Νινευή, καταπίνεται από ψάρι, μετανοεί. Ο Θεός ελεεί και τους εχθρούς.",
    keyThemes: ["Φυγή", "Μετάνοια", "Έλεος Θεού", "Παγκόσμια Αποστολή"],
    biblesGrUrl: "https://www.bibles.gr/ionas01.html"
  },
  {
    id: "micah", greekName: "Μιχαίας", latinName: "Micah",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Μιχαίας",
    scholarlyAuthor: "Μιχαίας – ~737–696 π.Χ.",
    traditionalDate: "~737–696 π.Χ.", scholarlyDate: "~737–696 π.Χ.",
    writingYearMin: -737, writingYearMax: -696,
    chapters: 7,
    description: "Κοινωνική δικαιοσύνη, κρίση ηγετών, προφητεία για τη γέννηση Μεσσία στη Βηθλεέμ.",
    keyThemes: ["Βηθλεέμ", "Δικαιοσύνη", "Ταπεινοφροσύνη", "Ελπίδα"],
    biblesGrUrl: "https://www.bibles.gr/mixaias01.html"
  },
  {
    id: "nahum", greekName: "Ναούμ", latinName: "Nahum",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Ναούμ",
    scholarlyAuthor: "Ναούμ – ~663–612 π.Χ.",
    traditionalDate: "~663–612 π.Χ.", scholarlyDate: "~650–612 π.Χ.",
    writingYearMin: -663, writingYearMax: -612,
    chapters: 3,
    description: "Προφητεία καταστροφής της Νινευή (πρωτεύουσα Ασσυρίων). Ο Θεός ως δίκαιος κριτής.",
    keyThemes: ["Νινευή", "Κρίση", "Ασσύριοι", "Θεία Δικαιοσύνη"],
    biblesGrUrl: "https://www.bibles.gr/naoym01.html"
  },
  {
    id: "habakkuk", greekName: "Αμβακούμ", latinName: "Habakkuk",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Αμβακούμ",
    scholarlyAuthor: "Αμβακούμ – ~609–598 π.Χ.",
    traditionalDate: "~609–598 π.Χ.", scholarlyDate: "~610–600 π.Χ.",
    writingYearMin: -610, writingYearMax: -600,
    chapters: 3,
    description: "Διάλογος προφήτη-Θεού: «Γιατί επιτρέπεις στους Βαβυλωνίους να κυριαρχούν;» – «Ο δίκαιος ζει εκ πίστεως».",
    keyThemes: ["Θεοδικία", "Πίστη", "Βαβυλώνιοι", "Εκ Πίστεως"],
    biblesGrUrl: "https://www.bibles.gr/ambakoym01.html"
  },
  {
    id: "zephaniah", greekName: "Σοφονίας", latinName: "Zephaniah",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Σοφονίας",
    scholarlyAuthor: "Σοφονίας – ~640–609 π.Χ.",
    traditionalDate: "~640–609 π.Χ.", scholarlyDate: "~640–625 π.Χ.",
    writingYearMin: -640, writingYearMax: -625,
    chapters: 3,
    description: "Κρίση για την ειδωλολατρεία της Ιούδας και των εθνών, υπόσχεση αποκατάστασης «ταπεινού λαού».",
    keyThemes: ["Ημέρα Κυρίου", "Κρίση", "Κατάλοιπο", "Αποκατάσταση"],
    biblesGrUrl: "https://www.bibles.gr/sofonias01.html"
  },
  {
    id: "haggai", greekName: "Αγγαίος", latinName: "Haggai",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Αγγαίος",
    scholarlyAuthor: "Αγγαίος – ~520 π.Χ.",
    traditionalDate: "~520 π.Χ.", scholarlyDate: "~520 π.Χ.",
    writingYearMin: -520, writingYearMax: -515,
    chapters: 2,
    description: "Καλεί τον λαό να επαναρχίσει ανοικοδόμηση Ναού μετά την επιστροφή από Βαβυλώνα.",
    keyThemes: ["Ανοικοδόμηση Ναού", "Προτεραιότητες", "Δόξα Ναού", "Ζοροβάβελ"],
    biblesGrUrl: "https://www.bibles.gr/aggaios01.html"
  },
  {
    id: "zechariah", greekName: "Ζαχαρίας", latinName: "Zechariah",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Ζαχαρίας",
    scholarlyAuthor: "Ζαχαρίας (κεφ. 1–8, ~520 π.Χ.) + Δευτερο-Ζαχαρίας (9–14, ~480–450 π.Χ.)",
    traditionalDate: "~520–480 π.Χ.", scholarlyDate: "~520–450 π.Χ.",
    writingYearMin: -520, writingYearMax: -450,
    chapters: 14,
    description: "Οκτώ οράματα, βασιλεία-ιερωσύνη, μεσσιανικές προφητείες (είσοδος σε πώλο, τρύπιος στα χέρια).",
    keyThemes: ["Ναός", "Μεσσίας", "Ήμερος Βασιλιάς", "Αποκαλυπτική"],
    biblesGrUrl: "https://www.bibles.gr/zaxarias01.html"
  },
  {
    id: "malachi", greekName: "Μαλαχίας", latinName: "Malachi",
    category: "Μικροί Προφήτες", categoryColor: "#be185d",
    traditionalAuthor: "Μαλαχίας",
    scholarlyAuthor: "Μαλαχίας – ~433–400 π.Χ.",
    traditionalDate: "~433–400 π.Χ.", scholarlyDate: "~450–400 π.Χ.",
    writingYearMin: -450, writingYearMax: -400,
    chapters: 4,
    description: "Τελευταίος προφήτης της ΠΔ. Κριτική τυπικής λατρείας, αγγελιοφόρος (= Ιωάννης Βαπτιστής), Ηλίας.",
    keyThemes: ["Αγγελιοφόρος", "Λατρεία", "Ηλίας", "Ημέρα Κυρίου"],
    biblesGrUrl: "https://www.bibles.gr/malaxias01.html"
  }
];

// ============================================================
// DATA: Historical Events Timeline
// major: true  = always visible
// major: false = visible only in "zoom" (detailed) mode
// ============================================================
const HISTORICAL_EVENTS = [
  // ── Πρωτοϊστορία ─────────────────────────────────────────
  {
    id: "h_creation", major: true,
    title: "Δημιουργία Κόσμου",
    era: "Πρωτοϊστορία", eraColor: "#6d28d9",
    dateLabel: "Αρχή", sortYear: -4000,
    books: ["genesis"], references: "Γεν. 1–2",
    description: "Ο Θεός δημιουργεί τον κόσμο σε έξι ημέρες: ουρανό, γη, θάλασσα, φυτά, ζώα και άνθρωπο κατ' εικόνα Του. Ο Αδάμ και η Εύα στον Κήπο της Εδέμ.",
    significance: "Θεμέλιο όλης της βιβλικής θεολογίας: ο Θεός είναι Δημιουργός, ο άνθρωπος κατ' εικόνα Θεού."
  },
  {
    id: "h_fall", major: true,
    title: "Η Πτώση – Εξορία από Εδέμ",
    era: "Πρωτοϊστορία", eraColor: "#6d28d9",
    dateLabel: "Μετά τη Δημιουργία", sortYear: -3900,
    books: ["genesis"], references: "Γεν. 3",
    description: "Ο Αδάμ και η Εύα παρακούουν τον Θεό κάτω από την επιρροή του Διαβόλου. Εξορίζονται από τον Κήπο.",
    significance: "Εισαγωγή της αμαρτίας, του πόνου και του θανάτου στον κόσμο."
  },
  {
    id: "h_cain_abel", major: false,
    title: "Κάιν & Άβελ – Η Πρώτη Αδελφοκτονία",
    era: "Πρωτοϊστορία", eraColor: "#6d28d9",
    dateLabel: "Μεταπτωτική εποχή", sortYear: -3800,
    books: ["genesis"], references: "Γεν. 4",
    description: "Ο Κάιν σκοτώνει τον αδελφό του Άβελ από φθόνο. Ο Θεός κατακρίνει τον Κάιν αλλά του δίνει σημάδι προστασίας.",
    significance: "Η αμαρτία εξαπλώνεται μεταξύ ανθρώπων. Ο Άβελ: τύπος αθώου θύματος."
  },
  {
    id: "h_enoch", major: false,
    title: "Εννώχ – Ανελήφθη Ζών",
    era: "Πρωτοϊστορία", eraColor: "#6d28d9",
    dateLabel: "Προκατακλυσμική εποχή", sortYear: -3500,
    books: ["genesis"], references: "Γεν. 5:21–24",
    description: "Ο Εννώχ «περιεπάτει τω Θεώ» και «μετέθηκεν αυτόν ο Θεός» χωρίς να πεθάνει. Έζησε 365 χρόνια.",
    significance: "Τύπος της κοινωνίας με τον Θεό και της υπέρβασης του θανάτου."
  },
  {
    id: "h_flood", major: true,
    title: "Κατακλυσμός – Νώε",
    era: "Πρωτοϊστορία", eraColor: "#6d28d9",
    dateLabel: "~2350 π.Χ. (παράδοση)", sortYear: -2350,
    books: ["genesis"], references: "Γεν. 6–9",
    description: "Ο Θεός στέλνει Κατακλυσμό λόγω διαφθοράς. Ο Νώε, δίκαιος, κατασκευάζει κιβωτό και σώζει την οικογένειά του και τα ζώα. Η Διαθήκη με το ουράνιο τόξο.",
    significance: "Θεία κρίση και χάρη. Νέα αρχή για την ανθρωπότητα."
  },
  {
    id: "h_babel", major: true,
    title: "Πύργος Βαβέλ",
    era: "Πρωτοϊστορία", eraColor: "#6d28d9",
    dateLabel: "~2200 π.Χ. (παράδοση)", sortYear: -2200,
    books: ["genesis"], references: "Γεν. 11",
    description: "Οι άνθρωποι χτίζουν πύργο για να φτάσουν τον ουρανό. Ο Θεός συγχέει τις γλώσσες και τους διασκορπίζει ανά την οικουμένη.",
    significance: "Εξήγηση διαφορετικότητας γλωσσών και λαών."
  },
  // ── Πατριάρχες ───────────────────────────────────────────
  {
    id: "h_abraham", major: true,
    title: "Κλήση Αβραάμ – Διαθήκη",
    era: "Πατριάρχες", eraColor: "#b45309",
    dateLabel: "~2000 π.Χ.", sortYear: -2000,
    books: ["genesis"], references: "Γεν. 12; 15; 17; 22",
    description: "Ο Θεός καλεί τον Αβράμ από την Ουρ. Διαθήκη: η γη, οι απόγονοι ως άστρα, ευλογία εθνών. Αλλαγή ονόματος σε Αβραάμ. Θυσία Ισαάκ (Ακεδά) στο Μοριά.",
    significance: "Αρχή του εκλεκτού λαού. Ο Αβραάμ ως «πατέρας πίστεως»."
  },
  {
    id: "h_sodom", major: false,
    title: "Σόδομα & Γόμορα",
    era: "Πατριάρχες", eraColor: "#b45309",
    dateLabel: "~1900 π.Χ.", sortYear: -1900,
    books: ["genesis"], references: "Γεν. 18–19",
    description: "Ο Αβραάμ πρεσβεύει για τη Σόδομα. Οι άγγελοι σώζουν τον Λωτ. Η γυναίκα του Λωτ γίνεται στήλη άλατος.",
    significance: "Θεία κρίση κατά της διαφθοράς. Η πρεσβεία του Αβραάμ ως μοντέλο."
  },
  {
    id: "h_jacob_ladder", major: false,
    title: "Σκάλα Ιακώβ – Θεία Υπόσχεση",
    era: "Πατριάρχες", eraColor: "#b45309",
    dateLabel: "~1850 π.Χ.", sortYear: -1850,
    books: ["genesis"], references: "Γεν. 28:10–22",
    description: "Ο Ιακώβ οραματίζεται κλίμακα που αγγίζει τον ουρανό με αγγέλους. Ο Θεός επαναλαμβάνει τις υποσχέσεις της Διαθήκης Αβραάμ.",
    significance: "«Αύτη η πύλη του ουρανού.» Τύπος της κοινωνίας Θεού-ανθρώπου."
  },
  {
    id: "h_jacob", major: true,
    title: "Ιακώβ – Δώδεκα Φυλές",
    era: "Πατριάρχες", eraColor: "#b45309",
    dateLabel: "~1850–1800 π.Χ.", sortYear: -1830,
    books: ["genesis"], references: "Γεν. 25–35",
    description: "Ο Ιακώβ παλεύει με τον Θεό στη Βεθήλ και λαμβάνει το όνομα Ισραήλ. Οι 12 γιοι του γίνονται πρόγονοι των 12 φυλών.",
    significance: "Ο Ισραήλ ως έθνος γεννιέται."
  },
  {
    id: "h_joseph", major: true,
    title: "Ιωσήφ – Κάθοδος στην Αίγυπτο",
    era: "Πατριάρχες", eraColor: "#b45309",
    dateLabel: "~1700 π.Χ.", sortYear: -1700,
    books: ["genesis"], references: "Γεν. 37–50",
    description: "Ο Ιωσήφ πουλιέται ως δούλος, ερμηνεύει τα όνειρα του Φαραώ, ανεβαίνει ως βεζύρης, σώζει την οικογένειά του. Εγκατάσταση στη Γεσέν.",
    significance: "Η Πρόνοια Θεού δρα μέσα από ανθρώπινη προδοσία."
  },
  // ── Αίγυπτος ─────────────────────────────────────────────
  {
    id: "h_slavery", major: true,
    title: "Δουλεία στην Αίγυπτο",
    era: "Αίγυπτος", eraColor: "#0369a1",
    dateLabel: "~1550–1446 π.Χ.", sortYear: -1550,
    books: ["exodus"], references: "Εξ. 1",
    description: "Νέος Φαραώ υποδουλώνει τους Εβραίους. Αγγαρεία στην οικοδόμηση. Εντολή θανατώσεως νηπίων αρσενικών.",
    significance: "Η κρίση δημιουργεί ανάγκη σωτήρα."
  },
  {
    id: "h_moses_birth", major: true,
    title: "Μωυσής – Γέννηση & Κλήση στη Βάτο",
    era: "Αίγυπτος", eraColor: "#0369a1",
    dateLabel: "~1526–1446 π.Χ.", sortYear: -1526,
    books: ["exodus"], references: "Εξ. 2–4",
    description: "Ο Μωυσής σώζεται σε καλάμινο κιβώτιο, μεγαλώνει στο παλάτι, φεύγει στη Μαδιάμ, λαμβάνει κλήση από τη Φλεγόμενη Βάτο: «Εγώ ειμί ο Ών».",
    significance: "Ο μεγαλύτερος προφήτης-νομοθέτης του Ισραήλ."
  },
  {
    id: "h_plagues", major: true,
    title: "Δέκα Πληγές Αιγύπτου",
    era: "Αίγυπτος", eraColor: "#0369a1",
    dateLabel: "~1446 π.Χ.", sortYear: -1446,
    books: ["exodus"], references: "Εξ. 7–12",
    description: "Δέκα θεϊκές πληγές: αίμα, βάτραχοι, σκνίπες, μύγες, πανούκλα ζώων, έλκη, χαλάζι, ακρίδες, σκοτάδι, θάνατος πρωτοτόκων. Ο Φαραώ αντιστέκεται.",
    significance: "Ο Θεός Ισραήλ νικά τους θεούς της Αιγύπτου."
  },
  // ── Έρημος ───────────────────────────────────────────────
  {
    id: "h_passover", major: true,
    title: "Πάσχα – Έξοδος & Διαβάση Ερυθράς",
    era: "Έρημος", eraColor: "#0d9488",
    dateLabel: "~1446 π.Χ.", sortYear: -1445,
    books: ["exodus"], references: "Εξ. 12–15",
    description: "Αίμα αμνού στα παραστάδες σώζει τα πρωτότοκα. Έξοδος 600.000 ανδρών + οικογενειών. Ο Θεός ανοίγει τη θάλασσα. Η Μαριάμ οδηγεί τον χορό.",
    significance: "Κεντρικό σωτηριολογικό γεγονός της ΠΔ, τύπος Λύτρωσης."
  },
  {
    id: "h_sinai", major: true,
    title: "Θεοφάνεια Σινά – Δέκα Εντολές",
    era: "Έρημος", eraColor: "#0d9488",
    dateLabel: "~1446 π.Χ.", sortYear: -1446,
    books: ["exodus", "leviticus", "numbers", "deuteronomy"], references: "Εξ. 19–20; Λευ.; Αρ.; Δευτ.",
    description: "Ο Θεός εμφανίζεται στο Σινά με φωτιά και καπνό. Δίνει τις Δέκα Εντολές, τον Κώδικα Διαθήκης και τις εντολές για τη Σκηνή Μαρτυρίου.",
    significance: "Ο Ισραήλ γίνεται λαός Θεού με συγκεκριμένο Νόμο."
  },
  {
    id: "h_golden_calf", major: false,
    title: "Ο Χρυσός Μόσχος",
    era: "Έρημος", eraColor: "#0d9488",
    dateLabel: "~1446 π.Χ.", sortYear: -1444,
    books: ["exodus"], references: "Εξ. 32–34",
    description: "Ενώ ο Μωυσής είναι στο Σινά, ο λαός φτιάχνει χρυσό μόσχο. Ο Μωυσής σπάει τις πλάκες, μεσιτεύει, ο Θεός συγχωρεί.",
    significance: "Η αδυναμία του λαού και η μεσιτεία του Μωυσή ως τύπος."
  },
  {
    id: "h_tabernacle", major: false,
    title: "Κατασκευή Σκηνής Μαρτυρίου",
    era: "Έρημος", eraColor: "#0d9488",
    dateLabel: "~1445 π.Χ.", sortYear: -1443,
    books: ["exodus"], references: "Εξ. 35–40",
    description: "Ο λαός δωρίζει υλικά με προθυμία. Ο Βεσελεήλ κατασκευάζει τη Σκηνή. Η Δόξα Κυρίου (Σεκινά) την πληροί.",
    significance: "Ο Θεός κατοικεί ανάμεσα στον λαό Του."
  },
  {
    id: "h_spies", major: false,
    title: "Αποστολή Κατασκόπων – Άρνηση",
    era: "Έρημος", eraColor: "#0d9488",
    dateLabel: "~1445 π.Χ.", sortYear: -1442,
    books: ["numbers"], references: "Αρ. 13–14",
    description: "Δώδεκα κατάσκοποι εξερευνούν τη Χαναάν. Δέκα δίνουν αρνητική έκθεση λόγω φόβου. Ο λαός αρνείται. Τιμωρία: 40 χρόνια έρημος.",
    significance: "Η απιστία αναβάλλει την εκπλήρωση. Η πίστη του Χάλεβ και Ιησού Ναυή."
  },
  {
    id: "h_balaam", major: false,
    title: "Βαλαάμ & η Ομιλούσα Γαϊδάρα",
    era: "Έρημος", eraColor: "#0d9488",
    dateLabel: "~1406 π.Χ.", sortYear: -1408,
    books: ["numbers"], references: "Αρ. 22–24",
    description: "Ο βασιλιάς Βαλάκ προσλαμβάνει τον μάντη Βαλαάμ να καταραστεί τον Ισραήλ. Η γαϊδάρα του μιλά, ο Βαλαάμ ευλογεί αντί να καταρά.",
    significance: "Κανείς δεν μπορεί να ανατρέψει τη βούληση Θεού."
  },
  {
    id: "h_wilderness", major: true,
    title: "40 Χρόνια στην Έρημο",
    era: "Έρημος", eraColor: "#0d9488",
    dateLabel: "~1446–1406 π.Χ.", sortYear: -1440,
    books: ["numbers"], references: "Αρ. 14–36",
    description: "Τεσσαράκοντα χρόνια περιπλάνηση. Ο Θεός τρέφει με μάννα και ορτύκια, δίνει νερό από πέτρα, χαλκό όφι ιατρεύει δαγκωμένους.",
    significance: "Θεία παιδεία. Η δεύτερη γενιά κληρονομεί ό,τι αρνήθηκε η πρώτη."
  },
  // ── Κατάκτηση ────────────────────────────────────────────
  {
    id: "h_rahab", major: false,
    title: "Ραάβ & οι Κατάσκοποι",
    era: "Κατάκτηση", eraColor: "#7c3aed",
    dateLabel: "~1406 π.Χ.", sortYear: -1406,
    books: ["joshua"], references: "Ιης. 2",
    description: "Η πόρνη Ραάβ κρύβει τους κατασκόπους του Ιησού Ναυή και σώζει την οικογένειά της με κόκκινο σκοινί.",
    significance: "Η πίστη υπερβαίνει φυλετικά και ηθικά όρια. Ραάβ: πρόγονος Δαβίδ και Χριστού."
  },
  {
    id: "h_conquest", major: true,
    title: "Κατάκτηση Χαναάν – Ιεριχώ",
    era: "Κατάκτηση", eraColor: "#7c3aed",
    dateLabel: "~1406–1380 π.Χ.", sortYear: -1405,
    books: ["joshua"], references: "Ιης. 1–12",
    description: "Ο Ιησούς Ναυή οδηγεί τον λαό. Θαυμαστή διαβάση Ιορδάνη. Τα τείχη Ιεριχούς καταρρέουν από σάλπιγγες και κραυγή. Σειρά νικηφόρων μαχών.",
    significance: "Εκπλήρωση υπόσχεσης Γης που δόθηκε στον Αβραάμ."
  },
  {
    id: "h_achan", major: false,
    title: "Αχάν – Αμαρτία και Κρίση στο Αι",
    era: "Κατάκτηση", eraColor: "#7c3aed",
    dateLabel: "~1405 π.Χ.", sortYear: -1404,
    books: ["joshua"], references: "Ιης. 7",
    description: "Ο Αχάν κρύβει λάφυρα από την Ιεριχώ. Ο Ισραήλ ηττάται στο Αι. Ο Αχάν ανακαλύπτεται και τιμωρείται.",
    significance: "Η κρυφή αμαρτία ενός βλάπτει ολόκληρη την κοινότητα."
  },
  // ── Κριταί ───────────────────────────────────────────────
  {
    id: "h_judges", major: true,
    title: "Περίοδος Κριτών",
    era: "Κριταί", eraColor: "#0369a1",
    dateLabel: "~1380–1050 π.Χ.", sortYear: -1380,
    books: ["judges", "ruth"], references: "Κριτ. 1–21",
    description: "Κυκλική διαδικασία: αποστασία → δουλεία σε εχθρούς → κραυγή → αποστολή Κριτή-Σωτήρα. Περίοδος αναρχίας και ηθικής κατάπτωσης.",
    significance: "Ιστορία χάριτος: ο Θεός διασώζει παρά τις επαναλαμβανόμενες πτώσεις."
  },
  {
    id: "h_deborah", major: false,
    title: "Δεββώρα & Βαράκ – Νίκη κατά Σισάρα",
    era: "Κριταί", eraColor: "#0369a1",
    dateLabel: "~1200 π.Χ.", sortYear: -1200,
    books: ["judges"], references: "Κριτ. 4–5",
    description: "Η προφήτισσα Δεββώρα οδηγεί τον Βαράκ κατά του Χαναναίου στρατηγού Σισάρα. Η Ιαήλ σκοτώνει τον Σισάρα.",
    significance: "Γυναίκες ηγέτες σε κρίσιμες στιγμές. Ο ύμνος Δεββώρας: αρχαιότατο κείμενο ΠΔ."
  },
  {
    id: "h_gideon", major: false,
    title: "Γεδεών & οι 300 Πολεμιστές",
    era: "Κριταί", eraColor: "#0369a1",
    dateLabel: "~1170 π.Χ.", sortYear: -1170,
    books: ["judges"], references: "Κριτ. 6–8",
    description: "Ο Θεός καλεί τον δειλό Γεδεών. Με 300 άνδρες, λαμπτήρες και σάλπιγγες νικά 135.000 Μαδιανίτες.",
    significance: "Η ανθρώπινη αδυναμία γίνεται δύναμη με τον Θεό."
  },
  {
    id: "h_jephthah", major: false,
    title: "Ιεφθάε – Ο Άτυχος Κριτής",
    era: "Κριταί", eraColor: "#0369a1",
    dateLabel: "~1100 π.Χ.", sortYear: -1100,
    books: ["judges"], references: "Κριτ. 11–12",
    description: "Ο Ιεφθάε νικά τους Αμμωνίτες αλλά βαρύνεται από το ασυνετοποιημένο τάμα του για τη θυγατέρα του.",
    significance: "Η επικινδυνότητα των απερίσκεπτων υποσχέσεων."
  },
  {
    id: "h_samson", major: false,
    title: "Σαμψών & Δαλιδά",
    era: "Κριταί", eraColor: "#0369a1",
    dateLabel: "~1085 π.Χ.", sortYear: -1085,
    books: ["judges"], references: "Κριτ. 13–16",
    description: "Ο Σαμψών με υπερφυσική δύναμη ενώ τηρεί το ναζιραίο. Η Δαλιδά αποκαλύπτει το μυστικό, τον κουρεύουν, τυφλώνεται. Ανακτά τη δύναμη και ρίχνει τον ναό.",
    significance: "Η δύναμη χωρίς πειθαρχία καταστρέφει."
  },
  // ── Μοναρχία ─────────────────────────────────────────────
  {
    id: "h_samuel", major: true,
    title: "Σαμουήλ – Ανάδειξη Βασιλείας",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~1100–1050 π.Χ.", sortYear: -1100,
    books: ["1samuel"], references: "Α' Βασ. 1–8",
    description: "Ο Σαμουήλ γεννιέται από τη στείρα Άννα, αφιερώνεται στον Ναό. Γίνεται Κριτής και Προφήτης. Ο λαός ζητά βασιλιά παρά τις αντιρρήσεις του Θεού.",
    significance: "Μεταβατική περίοδος θεοκρατίας προς μοναρχία."
  },
  {
    id: "h_ark_captured", major: false,
    title: "Κιβωτός Αιχμαλωτίζεται – Ελί",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~1050 π.Χ.", sortYear: -1055,
    books: ["1samuel"], references: "Α' Βασ. 4–6",
    description: "Οι Φιλισταίοι αιχμαλωτίζουν την Κιβωτό. Ο Ηλεί και οι γιοι του πεθαίνουν. Στη Φιλιστία η Κιβωτός προκαλεί θεϊκές τιμωρίες και επιστρέφεται.",
    significance: "Η Κιβωτός δεν είναι μαγικό φυλαχτό – η Δόξα Κυρίου αναχωρεί."
  },
  {
    id: "h_saul", major: true,
    title: "Βασιλεία Σαούλ",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~1050–1010 π.Χ.", sortYear: -1050,
    books: ["1samuel"], references: "Α' Βασ. 9–31",
    description: "Ο Σαούλ χρίεται πρώτος βασιλιάς. Αρχικές νίκες, μετέπειτα παρακοή. Ο Δαβίδ σκοτώνει τον Γολιάθ και ανδρώνεται ενώ ο Σαούλ τον ζηλεύει.",
    significance: "Η ανθρώπινη εκλογή vs. η εκλογή Θεού."
  },
  {
    id: "h_david_goliath", major: false,
    title: "Δαβίδ & Γολιάθ",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~1025 π.Χ.", sortYear: -1025,
    books: ["1samuel"], references: "Α' Βασ. 17",
    description: "Ο νεαρός Δαβίδ, με σφεντόνα και πέντε λίθους, νικά τον γίγαντα Φιλισταίο Γολιάθ ενώ όλος ο στρατός Ισραήλ τρέμει.",
    significance: "«Ο πόλεμος ανήκει στον Κύριο.» Τύπος της νίκης διά της πίστεως."
  },
  {
    id: "h_david", major: true,
    title: "Βασιλεία Δαβίδ – Ακμή Ισραήλ",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~1010–970 π.Χ.", sortYear: -1010,
    books: ["2samuel", "1chronicles"], references: "Β' Βασ. 1–24; Α' Παρ. 11–29",
    description: "Ο Δαβίδ ενοποιεί τον Ισραήλ, κατακτά Ιερουσαλήμ, μεταφέρει Κιβωτό. Αμαρτία με Βηρσαβεέ. Εξέγερση Αβεσσαλώμ. Διαθήκη Δαβίδ: σπέρμα βασιλεύει αιωνίως.",
    significance: "Ο πολυτιμότερος τύπος Μεσσία στην ΠΔ."
  },
  {
    id: "h_ark_jerusalem", major: false,
    title: "Κιβωτός στην Ιερουσαλήμ – Χορός Δαβίδ",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~1000 π.Χ.", sortYear: -1003,
    books: ["2samuel"], references: "Β' Βασ. 6",
    description: "Ο Δαβίδ μεταφέρει την Κιβωτό με πομπή. Χορεύει ενώπιον Κυρίου με μεγάλη χαρά. Η Μελχόλ τον κατακρίνει.",
    significance: "Ιερουσαλήμ γίνεται θρησκευτική πρωτεύουσα του Ισραήλ."
  },
  {
    id: "h_solomon", major: true,
    title: "Σολομών – Ναός Ιερουσαλήμ",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~970–931 π.Χ.", sortYear: -970,
    books: ["1kings", "2chronicles"], references: "Γ' Βασ. 1–11; Β' Παρ. 1–9",
    description: "Ο Σολομών λαμβάνει σοφία από τον Θεό. Ανεγείρει Ναό (966–959 π.Χ.). Η Βασίλισσα Σαβά επισκέπτεται. Ακμή σοφίας-πλούτου. Στο τέλος αποστρέφεται.",
    significance: "Κορύφωση ενότητας Ισραήλ και παρουσίας Θεού."
  },
  {
    id: "h_queen_sheba", major: false,
    title: "Βασίλισσα Σαβά",
    era: "Μοναρχία", eraColor: "#b45309",
    dateLabel: "~950 π.Χ.", sortYear: -950,
    books: ["1kings"], references: "Γ' Βασ. 10",
    description: "Η Βασίλισσα Σαβά έρχεται από μακριά ελκυόμενη από τη φήμη της σοφίας Σολομώντα. Ανταλλάσσουν δώρα και ερωτήματα.",
    significance: "Τα έθνη αναγνωρίζουν τη σοφία Ισραήλ."
  },
  // ── Διηρημένη Μοναρχία ───────────────────────────────────
  {
    id: "h_division", major: true,
    title: "Διαίρεση Βασιλείου",
    era: "Διηρημένη Μοναρχία", eraColor: "#be185d",
    dateLabel: "~930 π.Χ.", sortYear: -930,
    books: ["1kings"], references: "Γ' Βασ. 12",
    description: "Μετά τον Σολομώντα το βασίλειο σχίζεται: Βόρειο (Ισραήλ) υπό Ιεροβοάμ με χρυσούς μόσχους στη Βαιθήλ, Νότιο (Ιούδα) υπό Ροβοάμ.",
    significance: "Αποτυχία ηγεσίας οδηγεί στη διάσπαση. Αρχή πολιτικής παρακμής."
  },
  {
    id: "h_elijah", major: true,
    title: "Ηλίας – Αντιπαράθεση με Βάαλ",
    era: "Διηρημένη Μοναρχία", eraColor: "#be185d",
    dateLabel: "~870–850 π.Χ.", sortYear: -870,
    books: ["1kings"], references: "Γ' Βασ. 17–21",
    description: "Ο Ηλίας αντιμετωπίζει Αχαάβ και 450 προφήτες Βάαλ στο Κάρμηλος: φωτιά πέφτει από τον ουρανό. Φεύγει, στέλνεται σε Χωρήβ, αναλαμβάνεται σε πύρινο άρμα.",
    significance: "Τύπος θεϊκής ζήλου και προδρόμου (Ιωάννης Βαπτιστής)."
  },
  {
    id: "h_elisha", major: false,
    title: "Ελισσαίος – Θαύματα & Θεραπείες",
    era: "Διηρημένη Μοναρχία", eraColor: "#be185d",
    dateLabel: "~850–800 π.Χ.", sortYear: -845,
    books: ["2kings"], references: "Δ' Βασ. 2–9",
    description: "Ο Ελισσαίος παίρνει τη διπλή χάρη Ηλία. Θαύματα: ανάσταση γιου Σωμανίτισσας, ίαση Νεεμάν λεπρού, πολλαπλασιασμός ελαίου, άρτοι για 100 άνδρες.",
    significance: "Ο Ελισσαίος τύπος του Χριστού: θαύματα εικονίζουν τη σωτηρία."
  },
  {
    id: "h_hezekiah", major: false,
    title: "Εζεκίας & Η Απόκρουση Ασσυρίων",
    era: "Διηρημένη Μοναρχία", eraColor: "#be185d",
    dateLabel: "~701 π.Χ.", sortYear: -701,
    books: ["2kings", "isaiah"], references: "Δ' Βασ. 18–20; Ησ. 36–39",
    description: "Ο Σεναχηρίμ πολιορκεί Ιερουσαλήμ. Ο Εζεκίας προσεύχεται, ο Ησαΐας προφητεύει. Άγγελος Κυρίου θανατώνει 185.000 Ασσυρίους σε μια νύχτα.",
    significance: "Θαυματουργή σωτηρία από αδύνατη κατάσταση."
  },
  {
    id: "h_fall_north", major: true,
    title: "Πτώση Βόρειου Βασιλείου",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "722 π.Χ.", sortYear: -722,
    books: ["2kings"], references: "Δ' Βασ. 17",
    description: "Οι Ασσύριοι υπό τον Σαργών Β' κατακτούν τη Σαμάρεια. Οι 10 φυλές εκτοπίζονται. Ξένοι εποικούνται. Τέλος Βόρειου Βασιλείου.",
    significance: "Αποτέλεσμα επαναλαμβανόμενης ειδωλολατρείας."
  },
  {
    id: "h_josiah", major: true,
    title: "Μεταρρύθμιση Ιωσία",
    era: "Διηρημένη Μοναρχία", eraColor: "#be185d",
    dateLabel: "~621 π.Χ.", sortYear: -621,
    books: ["2kings", "2chronicles"], references: "Δ' Βασ. 22–23; Β' Παρ. 34–35",
    description: "Εύρεση Βιβλίου Νόμου στον Ναό. Ο Ιωσίας κλαίει, ζητά προφήτισσα Ολδά. Καταστρέφει βωμούς, εξαλείφει ειδωλολατρεία, εορτάζει Πάσχα.",
    significance: "Τελευταία μεγάλη μεταρρύθμιση πριν την καταστροφή."
  },
  {
    id: "h_jeremiah_ministry", major: false,
    title: "Ιερεμίας – Κήρυγμα και Διωγμός",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "~626–586 π.Χ.", sortYear: -615,
    books: ["jeremiah"], references: "Ιερ. 1; 20; 26; 36–38",
    description: "Ο Ιερεμίας κηρύσσει μετάνοια, συλλαμβάνεται, ρίχνεται σε λάκκο. Γράφει επιστολή αιχμαλώτων. Αγοράζει χωράφι ενώ η πτώση είναι αναπόφευκτη.",
    significance: "«Νέα Διαθήκη» γραμμένη στις καρδιές – μεσσιανική προφητεία."
  },
  // ── Αιχμαλωσία ───────────────────────────────────────────
  {
    id: "h_fall_jerusalem", major: true,
    title: "Καταστροφή Ιερουσαλήμ",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "586 π.Χ.", sortYear: -586,
    books: ["2kings", "lamentations", "jeremiah"], references: "Δ' Βασ. 25; Θρήν. 1–5; Ιερ. 52",
    description: "Ο Ναβουχοδονόσορ κατεδαφίζει τον Ναό, γκρεμίζει τα τείχη, οδηγεί τον λαό αιχμάλωτο στη Βαβυλώνα. «Πού είναι ο Θεός;»",
    significance: "Η μεγαλύτερη εθνική καταστροφή. Αρχή νέας θεολογικής σκέψης."
  },
  {
    id: "h_daniel_furnace", major: false,
    title: "Τρεις Νέοι στην Κάμινο – Βαβυλώνα",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "~584 π.Χ.", sortYear: -584,
    books: ["daniel"], references: "Δαν. 3",
    description: "Οι Ανανίας, Αζαρίας, Μισαήλ αρνούνται να προσκυνήσουν χρυσό άγαλμα. Ρίχνονται στην κάμινο αλλά σώζονται. «Ο τέταρτος ομοιάζει υιω Θεού.»",
    significance: "Πίστη υπό διωγμό. Τύπος των τριών ναζιραίων."
  },
  {
    id: "h_belshazzar", major: false,
    title: "Γραφή στον Τοίχο – Βαλτάσαρ",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "539 π.Χ.", sortYear: -539,
    books: ["daniel"], references: "Δαν. 5",
    description: "Στο συμπόσιο του Βαλτάσαρ εμφανίζεται χέρι που γράφει στον τοίχο «Μανή Θεκέλ Φάρες». Ο Δανιήλ ερμηνεύει. Η Βαβυλώνα πέφτει εκείνη τη νύχτα.",
    significance: "Κανένας βασιλιάς δεν ξεφεύγει της θείας κρίσης."
  },
  {
    id: "h_daniel_lions", major: false,
    title: "Δανιήλ στον Λάκκο των Λεόντων",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "~537 π.Χ.", sortYear: -537,
    books: ["daniel"], references: "Δαν. 6",
    description: "Ο Δανιήλ προσεύχεται τρεις φορές ημερησίως. Οι εχθροί του τον κατηγορούν. Ρίχνεται στους λέοντες αλλά σώζεται θαυματουργικά.",
    significance: "Η προσευχή και η πίστη νικούν τον θάνατο."
  },
  {
    id: "h_ezekiel_dry_bones", major: false,
    title: "Ιεζεκιήλ – Όραμα Ξηρών Οστών",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "~571 π.Χ.", sortYear: -571,
    books: ["ezekiel"], references: "Ιεζ. 37",
    description: "Ο Θεός οδηγεί τον Ιεζεκιήλ σε πεδιάδα γεμάτη ξηρά οστά. Ο προφήτης προφητεύει, οστά ενώνονται, ζωοποιούνται. Εικόνα εθνικής ανάστασης Ισραήλ.",
    significance: "Η αποκατάσταση του Ισραήλ είναι θεία υπόσχεση αδύνατη ανθρωπίνως."
  },
  {
    id: "h_exile", major: true,
    title: "Βαβυλωνιακή Αιχμαλωσία",
    era: "Αιχμαλωσία", eraColor: "#4b5563",
    dateLabel: "586–538 π.Χ.", sortYear: -580,
    books: ["ezekiel", "daniel", "psalms"], references: "Ιεζ. 1–48; Δαν. 1–6; Ψαλ. 137",
    description: "Οι αιχμάλωτοι ζουν στη Βαβυλώνα. Ιεζεκιήλ και Δανιήλ προφητεύουν. Διατήρηση πίστεως. «Εις τα ποτάμια Βαβυλώνος εκεί εκαθίσαμεν και εκλαύσαμεν.»",
    significance: "Η αιχμαλωσία μεταμορφώνει τον Ισραήλ σε ζωντανή κοινότητα Βιβλίου."
  },
  // ── Μεταιχμαλωσία ────────────────────────────────────────
  {
    id: "h_cyrus", major: true,
    title: "Διάταγμα Κύρου – Επιστροφή",
    era: "Μεταιχμαλωσία", eraColor: "#0d9488",
    dateLabel: "538 π.Χ.", sortYear: -538,
    books: ["ezra", "isaiah"], references: "Β' Έσδρ. 1; Ησ. 44–45",
    description: "Ο Κύρος ο Μέγας εκδίδει διάταγμα ελευθερίας αιχμαλώτων. Πρώτη ομάδα επιστροφής υπό Ζοροβάβελ. Επιστροφή ιερών σκευών Ναού.",
    significance: "Ο Θεός χρησιμοποιεί ειδωλολάτρη βασιλιά ως «Χριστόν» (Ησ. 45:1)."
  },
  {
    id: "h_esther_event", major: false,
    title: "Εσθήρ – Διάσωση Εβραίων Περσίας",
    era: "Μεταιχμαλωσία", eraColor: "#0d9488",
    dateLabel: "~479 π.Χ.", sortYear: -479,
    books: ["esther"], references: "Εσθ. 1–10",
    description: "Η Εβραία Εσθήρ γίνεται βασίλισσα της Περσίας. Ο Αμάν σχεδιάζει εξόντωση Εβραίων. Η Εσθήρ τολμά να πλησιάσει τον βασιλιά και σώζει τον λαό.",
    significance: "Η Πρόνοια Θεού δρα αθόρυβα. Εορτή Πουρίμ."
  },
  {
    id: "h_second_temple", major: true,
    title: "Ανοικοδόμηση Ναού – Β' Ναός",
    era: "Μεταιχμαλωσία", eraColor: "#0d9488",
    dateLabel: "520–515 π.Χ.", sortYear: -520,
    books: ["haggai", "zechariah", "ezra"], references: "Αγγ. 1–2; Ζαχ. 1–8; Β' Έσδρ. 3–6",
    description: "Παρότρυνση Αγγαίου και Ζαχαρία. Ο λαός ξεκινά ξανά το έργο. Ολοκλήρωση Β' Ναού το 515 π.Χ. υπό Ζοροβάβελ και Ιησού αρχιερέα.",
    significance: "Αποκατάσταση λατρείας αλλά απουσία Δόξας Κυρίου (Σεκινά)."
  },
  {
    id: "h_ezra_nehemiah", major: true,
    title: "Έσδρας & Νεεμίας – Ανοικοδόμηση",
    era: "Μεταιχμαλωσία", eraColor: "#0d9488",
    dateLabel: "458–432 π.Χ.", sortYear: -458,
    books: ["ezra", "nehemiah"], references: "Β' Έσδρ. 7–10; Νεεμ. 1–13",
    description: "Έσδρας: ανάγνωση Νόμου δημοσίως, θρησκευτική μεταρρύθμιση. Νεεμίας: ανοικοδόμηση τειχών Ιερουσαλήμ σε 52 ημέρες παρά αντιδράσεις εχθρών.",
    significance: "Αναγέννηση κοινότητας γύρω από τον Νόμο."
  },
  // ── Ελληνιστική Περίοδος ─────────────────────────────────
  {
    id: "h_antiochus", major: false,
    title: "Αντίοχος Δ' – Βεβήλωση Ναού",
    era: "Ελληνιστική Περίοδος", eraColor: "#0369a1",
    dateLabel: "167 π.Χ.", sortYear: -167,
    books: ["1maccabees", "2maccabees", "daniel"], references: "Α' Μακκ. 1; Β' Μακκ. 6; Δαν. 11",
    description: "Ο Αντίοχος Δ' Επιφανής εισβάλλει στον Ναό, στήνει «βδέλυγμα ερημώσεως», απαγορεύει Σάββατο και περιτομή, επιβάλλει ελληνισμό.",
    significance: "Η χειρότερη θρησκευτική κρίση μετά την αιχμαλωσία."
  },
  {
    id: "h_maccabees", major: true,
    title: "Μακκαβαϊκή Εξέγερση & Χανουκά",
    era: "Ελληνιστική Περίοδος", eraColor: "#0369a1",
    dateLabel: "167–165 π.Χ.", sortYear: -166,
    books: ["1maccabees", "2maccabees"], references: "Α' Μακκ. 1–4; Β' Μακκ. 8–10",
    description: "Ο Ματαθίας και οι γιοι του (Ιούδας «Μακκαβαίος») οδηγούν εξέγερση. Απελευθέρωση Ιερουσαλήμ. Ανακαίνιση Ναού (Χανουκά, 25 Κισλέβ 165 π.Χ.).",
    significance: "Τελευταία γεγονότα της βιβλικής ιστορίας ΠΔ."
  }
];

// ============================================================
// DATA: Writing Periods for Timeline
// ============================================================
const WRITING_PERIODS = [
  { label: "Μωσαϊκή Περίοδος", yearMin: -1450, yearMax: -1400, color: "#7c3aed" },
  { label: "Ενοποιημένη Μοναρχία", yearMin: -1000, yearMax: -930, color: "#b45309" },
  { label: "Διηρημένη Μοναρχία", yearMin: -930, yearMax: -586, color: "#be185d" },
  { label: "Εξορία", yearMin: -586, yearMax: -538, color: "#4b5563" },
  { label: "Μεταιχμαλωσία", yearMin: -538, yearMax: -400, color: "#0d9488" },
  { label: "Ελληνιστική", yearMin: -300, yearMax: -100, color: "#0369a1" }
];
