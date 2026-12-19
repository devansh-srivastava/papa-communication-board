const categories = [
  {
    "id": "people",
    "hi": "लोग",
    "en": "People",
    "icon": "users",
    "tint": "#e6efea",
    "ink": "#37634f",
    "items": [
      {
        "id": "people-devansh",
        "hi": "देवांश",
        "en": "Devansh",
        "icon": "user",
        "textOnly": true
      },
      {
        "id": "people-reena",
        "hi": "रीना",
        "en": "Reena",
        "icon": "user",
        "textOnly": true
      },
      {
        "id": "people-soumya",
        "hi": "सौम्या",
        "en": "Soumya",
        "icon": "user",
        "textOnly": true
      },
      {
        "id": "people-nimesha",
        "hi": "निमेशा",
        "en": "Nimesha",
        "icon": "user",
        "textOnly": true
      },
      {
        "id": "people-ashwin",
        "hi": "अश्विन",
        "en": "Ashwin",
        "icon": "user",
        "textOnly": true
      },
      {
        "id": "people-shubhanshu",
        "hi": "शुभांशु",
        "en": "Shubhanshu",
        "icon": "user",
        "textOnly": true
      },
      {
        "id": "people-akshay",
        "hi": "अक्षय",
        "en": "Akshay",
        "icon": "user",
        "textOnly": true,
        "role": "Attendant",
        "roleHi": "अटेंडेंट"
      },
      {
        "id": "people-manoj",
        "hi": "मनोज",
        "en": "Manoj",
        "icon": "user",
        "textOnly": true,
        "role": "Attendant",
        "roleHi": "अटेंडेंट"
      },
      {
        "id": "people-dr-kamakshi",
        "hi": "डॉ. कामाक्षी",
        "en": "Dr Kamakshi",
        "icon": "user",
        "textOnly": true
      },
      {
        "id": "people-dr-ankit-sinha",
        "hi": "डॉ. अंकित सिन्हा",
        "en": "Dr Ankit Sinha",
        "icon": "user",
        "textOnly": true
      }
    ],
    "textOnly": false
  },
  {
    "id": "conversation",
    "hi": "बातचीत",
    "en": "Conversation",
    "icon": "chat-circle-dots",
    "tint": "#e4eff5",
    "ink": "#345f7a",
    "items": [
      {
        "hi": "क्या हुआ?",
        "en": "What happened?",
        "icon": "question",
        "id": "conversation-what-happened",
        "textOnly": true
      },
      {
        "hi": "कहाँ?",
        "en": "Where?",
        "icon": "map-pin",
        "id": "conversation-where",
        "textOnly": true
      },
      {
        "hi": "कब?",
        "en": "When?",
        "icon": "clock",
        "id": "conversation-when",
        "textOnly": true
      },
      {
        "hi": "क्यों?",
        "en": "Why?",
        "icon": "question",
        "id": "conversation-why",
        "textOnly": true
      },
      {
        "hi": "कौन?",
        "en": "Who?",
        "icon": "user",
        "id": "conversation-who",
        "textOnly": true
      },
      {
        "hi": "कितना?",
        "en": "How much?",
        "icon": "calculator",
        "id": "conversation-how-much",
        "textOnly": true
      },
      {
        "hi": "आओ",
        "en": "Come",
        "icon": "arrow-down-left",
        "id": "conversation-come",
        "textOnly": true
      },
      {
        "hi": "जाओ",
        "en": "Go",
        "icon": "arrow-up-right",
        "id": "conversation-go",
        "textOnly": true
      },
      {
        "hi": "खाना खा लो",
        "en": "Go eat",
        "icon": "bowl-food",
        "id": "conversation-go-eat",
        "textOnly": true
      },
      {
        "hi": "बुलाओ",
        "en": "Call",
        "icon": "phone",
        "sheet": [
          0,
          2
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "conversation-call",
        "textOnly": true
      },
      {
        "hi": "लाओ",
        "en": "Bring",
        "icon": "hand",
        "id": "conversation-bring",
        "textOnly": true
      },
      {
        "hi": "रुको",
        "en": "Wait",
        "icon": "hand-palm",
        "id": "conversation-wait",
        "textOnly": true
      },
      {
        "hi": "देखो",
        "en": "Look",
        "icon": "eye",
        "id": "conversation-look",
        "textOnly": true
      },
      {
        "hi": "फिर से",
        "en": "Again",
        "icon": "arrow-clockwise",
        "id": "conversation-again",
        "textOnly": true
      },
      {
        "hi": "कुछ और",
        "en": "Something else",
        "icon": "dots-three",
        "id": "conversation-something-else",
        "textOnly": true
      }
    ],
    "textOnly": true
  },
  {
    "id": "tv",
    "hi": "टीवी",
    "en": "Television",
    "icon": "television",
    "tint": "#f1e9de",
    "ink": "#795a32",
    "items": [
      {
        "hi": "आज तक",
        "en": "Aaj Tak",
        "icon": "television",
        "image": "assets/tv/aajtak.jpg",
        "id": "tv-aaj-tak",
        "logoZoom": 1.16
      },
      {
        "hi": "इंडिया टीवी",
        "en": "India TV",
        "icon": "television",
        "image": "assets/tv/indiatv.jpg",
        "id": "tv-india-tv",
        "logoFit": "cover"
      },
      {
        "hi": "रिपब्लिक भारत",
        "en": "Republic Bharat",
        "icon": "television",
        "image": "assets/tv/republicbharat.jpg",
        "id": "tv-republic-bharat",
        "logoFit": "cover"
      },
      {
        "hi": "रिपब्लिक टीवी",
        "en": "Republic TV",
        "icon": "television",
        "image": "assets/tv/republicworld.jpg",
        "id": "tv-republic-tv"
      },
      {
        "hi": "सीएनबीसी आवाज़",
        "en": "CNBC Awaaz",
        "icon": "television",
        "image": "assets/tv/cnbcawaaz.jpg",
        "id": "tv-cnbc-awaaz",
        "logoZoom": 1.12
      },
      {
        "hi": "ज़ी बिज़नेस",
        "en": "Zee Business",
        "icon": "television",
        "image": "assets/tv/zeebusiness.jpg",
        "id": "tv-zee-business",
        "logoFit": "cover"
      },
      {
        "hi": "न्यूज़18 इंडिया",
        "en": "News18 India",
        "icon": "television",
        "image": "assets/tv/news18india.jpg",
        "id": "tv-news18-india",
        "logoZoom": 1.18
      },
      {
        "hi": "टाइम्स नाउ नवभारत",
        "en": "Times Now Navbharat",
        "icon": "television",
        "image": "assets/tv/timesnownavbharat.jpg",
        "id": "tv-times-now-navbharat",
        "logoZoom": 1.05
      },
      {
        "hi": "टीवी9 भारतवर्ष",
        "en": "TV9 Bharatvarsh",
        "icon": "television",
        "image": "assets/tv/tv9bharatvarsh.jpg",
        "id": "tv-tv9-bharatvarsh"
      },
      {
        "hi": "विऑन",
        "en": "WION",
        "icon": "television",
        "image": "assets/tv/wion.jpg",
        "id": "tv-wion"
      },
      {
        "hi": "पालकी शर्मा शो",
        "en": "The Palki Sharma Show · IGR",
        "icon": "television",
        "image": "assets/tv/palki-latest.jpg",
        "id": "tv-the-palki-sharma-show-igr"
      },
      {
        "hi": "यूट्यूब",
        "en": "YouTube",
        "icon": "youtube-logo",
        "image": "assets/tv/youtube.jpg",
        "id": "tv-youtube",
        "logoZoom": 1.12
      }
    ],
    "textOnly": false
  },
  {
    "id": "places",
    "hi": "जगहें",
    "en": "Places",
    "icon": "map-pin",
    "tint": "#ece9f2",
    "ink": "#66577d",
    "items": [
      {
        "id": "places-home",
        "hi": "घर",
        "en": "Home",
        "textOnly": true
      },
      {
        "id": "places-bank",
        "hi": "बैंक",
        "en": "Bank",
        "textOnly": true
      },
      {
        "id": "places-cghs",
        "hi": "सीजीएचएस",
        "en": "CGHS",
        "textOnly": true
      },
      {
        "id": "places-max-hospital",
        "hi": "मैक्स अस्पताल",
        "en": "Max Hospital",
        "textOnly": true
      },
      {
        "id": "places-pharmacy",
        "hi": "दवा की दुकान",
        "en": "Pharmacy",
        "textOnly": true
      },
      {
        "id": "places-city-plaza",
        "hi": "सिटी प्लाज़ा",
        "en": "City Plaza",
        "textOnly": true
      },
      {
        "id": "places-kanchanjunga-market",
        "hi": "कंचनजंगा मार्केट",
        "en": "Kanchanjunga Market",
        "textOnly": true
      }
    ],
    "textOnly": true
  },
  {
    "id": "body",
    "hi": "शरीर",
    "en": "Body",
    "icon": "person",
    "tint": "#f6e6e2",
    "ink": "#854e45",
    "items": [
      {
        "hi": "सिर",
        "en": "Head",
        "icon": "user",
        "image": "assets/body/head.svg",
        "sheet": [
          0,
          0
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-head"
      },
      {
        "hi": "आँखें",
        "en": "Eyes",
        "icon": "eye",
        "image": "assets/body/eyes.svg",
        "sheet": [
          1,
          0
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-eyes"
      },
      {
        "hi": "गला",
        "en": "Throat",
        "icon": "person",
        "image": "assets/body/throat.svg",
        "sheet": [
          2,
          0
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-throat"
      },
      {
        "hi": "छाती",
        "en": "Chest",
        "icon": "person",
        "image": "assets/body/chest.svg",
        "sheet": [
          3,
          0
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-chest"
      },
      {
        "hi": "पेट",
        "en": "Stomach",
        "icon": "person",
        "image": "assets/body/stomach.svg",
        "sheet": [
          0,
          1
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-stomach"
      },
      {
        "hi": "पीठ",
        "en": "Back",
        "icon": "person",
        "image": "assets/body/back.svg",
        "sheet": [
          1,
          1
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-back"
      },
      {
        "hi": "हाथ",
        "en": "Hands",
        "icon": "hand",
        "image": "assets/body/hands.svg",
        "sheet": [
          2,
          1
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-hands"
      },
      {
        "hi": "पैर",
        "en": "Legs",
        "icon": "person-simple-walk",
        "image": "assets/body/legs.svg",
        "sheet": [
          3,
          1
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-legs"
      },
      {
        "hi": "जांघ",
        "en": "Thigh",
        "icon": "person-simple-walk",
        "image": "assets/body/thigh.svg",
        "sheet": [
          0,
          2
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-thigh"
      },
      {
        "hi": "पाँव",
        "en": "Feet",
        "icon": "footprints",
        "image": "assets/body/feet.svg",
        "sheet": [
          1,
          2
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-feet"
      },
      {
        "hi": "दर्द",
        "en": "Pain",
        "icon": "first-aid",
        "image": "assets/body/pain.svg",
        "sheet": [
          2,
          2
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-pain"
      },
      {
        "hi": "खुजली",
        "en": "Itching",
        "icon": "hand",
        "image": "assets/body/itching.svg",
        "sheet": [
          3,
          2
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-itching"
      },
      {
        "hi": "तकलीफ़",
        "en": "Discomfort",
        "icon": "warning-circle",
        "image": "assets/body/discomfort.svg",
        "sheet": [
          0,
          3
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-discomfort"
      },
      {
        "hi": "जलन",
        "en": "Burning",
        "icon": "fire",
        "image": "assets/body/burning.svg",
        "sheet": [
          1,
          3
        ],
        "sheetImage": "assets/body-photos.png",
        "id": "body-burning"
      }
    ],
    "textOnly": false
  },
  {
    "id": "needs",
    "hi": "ज़रूरतें",
    "en": "Needs",
    "icon": "hand-heart",
    "tint": "#e7eedc",
    "ink": "#506244",
    "items": [
      {
        "hi": "बिस्तर ऊपर करो",
        "en": "Raise bed",
        "icon": "bed",
        "sheet": [
          0,
          2
        ],
        "id": "needs-raise-bed"
      },
      {
        "hi": "बिस्तर नीचे करो",
        "en": "Lower bed",
        "icon": "bed",
        "sheet": [
          1,
          2
        ],
        "id": "needs-lower-bed"
      },
      {
        "hi": "बैठना है",
        "en": "Sit up",
        "icon": "armchair",
        "sheet": [
          2,
          2
        ],
        "id": "needs-sit-up"
      },
      {
        "hi": "लेटना है",
        "en": "Lie down",
        "icon": "bed",
        "sheet": [
          3,
          2
        ],
        "id": "needs-lie-down"
      },
      {
        "hi": "करवट बदलो",
        "en": "Turn me",
        "icon": "arrows-left-right",
        "id": "needs-turn-me",
        "sheet": [
          0,
          0
        ],
        "sheetImage": "assets/needs-actions.png",
        "sheetGrid": 2
      },
      {
        "hi": "तकिया ठीक करो",
        "en": "Adjust pillow",
        "icon": "bed",
        "sheet": [
          2,
          0
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "needs-adjust-pillow"
      },
      {
        "hi": "कंबल",
        "en": "Blanket",
        "icon": "bed",
        "sheet": [
          3,
          1
        ],
        "id": "needs-blanket"
      },
      {
        "hi": "गर्मी लग रही है",
        "en": "Feeling hot",
        "icon": "thermometer-hot",
        "sheet": [
          1,
          0
        ],
        "sheetImage": "assets/needs-actions.png",
        "sheetGrid": 2,
        "id": "needs-feeling-hot"
      },
      {
        "hi": "ठंड लग रही है",
        "en": "Feeling cold",
        "icon": "thermometer-cold",
        "sheet": [
          0,
          1
        ],
        "sheetImage": "assets/needs-actions.png",
        "sheetGrid": 2,
        "id": "needs-feeling-cold"
      },
      {
        "hi": "हीटर",
        "en": "Heater",
        "icon": "fire",
        "sheet": [
          0,
          3
        ],
        "id": "needs-heater"
      },
      {
        "hi": "पेशाब",
        "en": "Urine",
        "icon": "toilet",
        "sheet": [
          0,
          1
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "needs-urine"
      },
      {
        "hi": "पॉटी",
        "en": "Stool",
        "icon": "toilet",
        "sheet": [
          1,
          1
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "needs-stool"
      },
      {
        "hi": "थोड़ा खाना",
        "en": "A little food",
        "icon": "bowl-food",
        "sheet": [
          2,
          3
        ],
        "id": "needs-a-little-food"
      },
      {
        "hi": "सफ़ाई",
        "en": "Clean me",
        "icon": "hand-soap",
        "sheet": [
          2,
          1
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "needs-clean-me"
      },
      {
        "hi": "नर्स बुलाओ",
        "en": "Call nurse",
        "icon": "phone",
        "sheet": [
          3,
          0
        ],
        "id": "needs-call-nurse",
        "sheetImage": "assets/people-roles.png",
        "sheetGrid": 4
      },
      {
        "hi": "मदद",
        "en": "Help",
        "icon": "hand-heart",
        "sheet": [
          1,
          1
        ],
        "sheetImage": "assets/needs-actions.png",
        "sheetGrid": 2,
        "id": "needs-help"
      }
    ],
    "textOnly": false
  }
];
