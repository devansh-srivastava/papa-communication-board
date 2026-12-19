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
        "hi": "मम्मी",
        "en": "Mummy",
        "icon": "user",
        "id": "people-mummy"
      },
      {
        "hi": "परिवार",
        "en": "Family",
        "icon": "users",
        "id": "people-family"
      },
      {
        "hi": "डॉक्टर",
        "en": "Doctor",
        "icon": "stethoscope",
        "sheet": [
          1,
          2
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "people-doctor"
      },
      {
        "hi": "अटेंडेंट",
        "en": "Attendant",
        "icon": "hand-heart",
        "sheet": [
          2,
          2
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "people-attendant"
      },
      {
        "hi": "नर्स",
        "en": "Nurse",
        "icon": "first-aid",
        "sheet": [
          3,
          3
        ],
        "id": "people-nurse"
      }
    ]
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
        "id": "conversation-what-happened"
      },
      {
        "hi": "कहाँ?",
        "en": "Where?",
        "icon": "map-pin",
        "id": "conversation-where"
      },
      {
        "hi": "कब?",
        "en": "When?",
        "icon": "clock",
        "id": "conversation-when"
      },
      {
        "hi": "क्यों?",
        "en": "Why?",
        "icon": "question",
        "id": "conversation-why"
      },
      {
        "hi": "कौन?",
        "en": "Who?",
        "icon": "user",
        "id": "conversation-who"
      },
      {
        "hi": "कितना?",
        "en": "How much?",
        "icon": "calculator",
        "id": "conversation-how-much"
      },
      {
        "hi": "आओ",
        "en": "Come",
        "icon": "arrow-down-left",
        "id": "conversation-come"
      },
      {
        "hi": "जाओ",
        "en": "Go",
        "icon": "arrow-up-right",
        "id": "conversation-go"
      },
      {
        "hi": "खाना खा लो",
        "en": "Go eat",
        "icon": "bowl-food",
        "id": "conversation-go-eat"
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
        "id": "conversation-call"
      },
      {
        "hi": "लाओ",
        "en": "Bring",
        "icon": "hand",
        "id": "conversation-bring"
      },
      {
        "hi": "रुको",
        "en": "Wait",
        "icon": "hand-palm",
        "id": "conversation-wait"
      },
      {
        "hi": "देखो",
        "en": "Look",
        "icon": "eye",
        "id": "conversation-look"
      },
      {
        "hi": "फिर से",
        "en": "Again",
        "icon": "arrow-clockwise",
        "id": "conversation-again"
      },
      {
        "hi": "कुछ और",
        "en": "Something else",
        "icon": "dots-three",
        "id": "conversation-something-else"
      }
    ]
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
        "image": "assets/tv/aaj-tak-full.png",
        "id": "tv-aaj-tak"
      },
      {
        "hi": "इंडिया टीवी",
        "en": "India TV",
        "icon": "television",
        "image": "assets/tv/india-tv-new.png",
        "id": "tv-india-tv"
      },
      {
        "hi": "रिपब्लिक भारत",
        "en": "Republic Bharat",
        "icon": "television",
        "image": "assets/tv/republic-bharat.svg",
        "id": "tv-republic-bharat"
      },
      {
        "hi": "रिपब्लिक टीवी",
        "en": "Republic TV",
        "icon": "television",
        "image": "assets/tv/republic-tv.svg",
        "id": "tv-republic-tv"
      },
      {
        "hi": "सीएनबीसी आवाज़",
        "en": "CNBC Awaaz",
        "icon": "television",
        "image": "assets/tv/cnbc-awaaz.svg",
        "id": "tv-cnbc-awaaz"
      },
      {
        "hi": "ज़ी बिज़नेस",
        "en": "Zee Business",
        "icon": "television",
        "image": "assets/tv/zee-business-full.png",
        "id": "tv-zee-business"
      },
      {
        "hi": "न्यूज़18 इंडिया",
        "en": "News18 India",
        "icon": "television",
        "image": "assets/tv/news18-india-full.png",
        "id": "tv-news18-india"
      },
      {
        "hi": "टाइम्स नाउ नवभारत",
        "en": "Times Now Navbharat",
        "icon": "television",
        "image": "assets/tv/times-now-navbharat-new.png",
        "id": "tv-times-now-navbharat"
      },
      {
        "hi": "टीवी9 भारतवर्ष",
        "en": "TV9 Bharatvarsh",
        "icon": "television",
        "image": "assets/tv/tv9-bharatvarsh-full.svg",
        "id": "tv-tv9-bharatvarsh"
      },
      {
        "hi": "विऑन",
        "en": "WION",
        "icon": "television",
        "image": "assets/tv/wion-full.svg",
        "id": "tv-wion"
      },
      {
        "hi": "पालकी शर्मा शो",
        "en": "The Palki Sharma Show · IGR",
        "icon": "television",
        "image": "assets/tv/palki-show.jpg",
        "id": "tv-the-palki-sharma-show-igr"
      },
      {
        "hi": "यूट्यूब",
        "en": "YouTube",
        "icon": "youtube-logo",
        "image": "assets/tv/youtube.png",
        "id": "tv-youtube"
      }
    ]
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
        "hi": "घर",
        "en": "Home",
        "icon": "house",
        "sheet": [
          0,
          0
        ],
        "id": "places-home"
      },
      {
        "hi": "बैंक",
        "en": "Bank",
        "icon": "bank",
        "sheet": [
          1,
          0
        ],
        "id": "places-bank"
      },
      {
        "hi": "सीजीएचएस",
        "en": "CGHS",
        "icon": "first-aid-kit",
        "sheet": [
          2,
          0
        ],
        "id": "places-cghs"
      },
      {
        "hi": "अस्पताल",
        "en": "Hospital",
        "icon": "hospital",
        "sheet": [
          3,
          0
        ],
        "id": "places-hospital"
      },
      {
        "hi": "ऑफ़िस",
        "en": "Office",
        "icon": "buildings",
        "sheet": [
          0,
          1
        ],
        "id": "places-office"
      },
      {
        "hi": "दवा की दुकान",
        "en": "Pharmacy",
        "icon": "pill",
        "sheet": [
          1,
          1
        ],
        "id": "places-pharmacy"
      },
      {
        "hi": "बाज़ार",
        "en": "Market",
        "icon": "storefront",
        "sheet": [
          2,
          1
        ],
        "id": "places-market"
      }
    ]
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
    ]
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
        "id": "needs-turn-me"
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
          0,
          0
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "needs-feeling-hot"
      },
      {
        "hi": "ठंड लग रही है",
        "en": "Feeling cold",
        "icon": "thermometer-cold",
        "sheet": [
          1,
          0
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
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
          3
        ],
        "id": "needs-call-nurse"
      },
      {
        "hi": "मदद",
        "en": "Help",
        "icon": "hand-heart",
        "sheet": [
          2,
          2
        ],
        "sheetImage": "assets/extra-needs.png",
        "sheetGrid": 3,
        "id": "needs-help"
      }
    ]
  }
];
