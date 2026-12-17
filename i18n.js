var PHONE = "919803316109";
var RATE_LO = 15, RATE_HI = 20;
var WALL_AREA = { room: 550, b1: 1800, b2: 3200, b3: 4500, b4: 6500 };
var COMBOS = [
  { id: "ivory", wall: "#EFE6D2", accentWall: "#C8A27A", door: "#6B3A1E" },
  { id: "sage", wall: "#DDE5D9", accentWall: "#8FA98C", door: "#5A3A22" },
  { id: "sky", wall: "#DCE8F0", accentWall: "#7FA6C2", door: "#4E2F1A" },
  { id: "terra", wall: "#F2E6DA", accentWall: "#C4704F", door: "#3E2414" },
  { id: "peacock", wall: "#E8ECEA", accentWall: "#1F5C63", door: "#6B3A1E" },
  { id: "lavender", wall: "#E9E3EE", accentWall: "#9B88B0", door: "#5A3A22" }
];
var T = {
en: {
  nav: { services: "Services", work: "Our work", reviews: "Reviews", contact: "Contact", call: "Call now" },
  hero: { rating: "5.0 on Google · 6 reviews", hours: "Open daily 8:30 AM – 8:30 PM", h1: "Neat painting and wood polish that makes your home look new again.", sub: "Interior and exterior painting, door and furniture polish, wallpaper and design finishes, done cleanly and on time in Beas, Amritsar, Kapurthala and Batala.", cta: "Get a free quote on WhatsApp", call: "Call", rated: "Rated by every customer on Google" },
  strip: { areas: "We work in", areaList: ["Beas", "Amritsar", "Kapurthala", "Batala"], brands: "Paints we use" },
  services: { label: "Services", h2: "Walls, wood and finishing, all from one team", groups: [
    { title: "Wall painting", desc: "Smooth, even coats with proper surface prep, so the colour lasts.", items: ["Interior painting", "Exterior painting", "Drywall painting"] },
    { title: "Wooden polish", desc: "Our speciality. Rich, durable finishes that bring out the grain.", items: ["Door painting and polish", "Furniture painting", "Wood painting", "Wood staining"] },
    { title: "Design finishes", desc: "Feature walls and special finishes that give a room character.", items: ["Speciality design painting", "Spray painting", "Wallpaper hanging"] } ] },
  est: { label: "Price estimator", h2: "How much will it cost?", sub: "Pick your work and home size for a rough price. The site visit and final quote are free.", typeLabel: "Type of work", sizeLabel: "Home size",
    types: { interior: "Interior painting", exterior: "Exterior painting", polish: "Wood polish" },
    sizes: { room: "1 room", b1: "1 BHK", b2: "2 BHK", b3: "3 BHK", b4: "4 BHK / Kothi" },
    resultLabel: "Rough estimate", resultNote: "Walls and ceiling, paint and labour included, at ₹15–20 per sq ft of wall area. Final price after a free site visit.",
    freeTitle: "Free price after a quick look", freeNote: "Exterior and polish prices depend on the surface and finish. We visit, check and give you a clear price, free of cost.",
    send: "Send this to us on WhatsApp", msg: "Hi, I'd like a quote." },
  work: { label: "Our work", h2: "Recent homes we've finished", more: "See more photos on Google" },
  ba: { label: "Before and after", h2: "See the difference polish makes", sub: "Drag the slider to compare.", before: "Before", after: "After", note: "Illustration. Photos from our own jobs coming soon." },
  colors: { label: "Colour ideas", h2: "Popular colour combinations", sub: "Tap a combination to see it in a room. We match the exact shade from the brand you choose.",
    names: { ivory: "Ivory and teak", sage: "Calm sage", sky: "Sky blue", terra: "Terracotta feature wall", peacock: "Peacock teal", lavender: "Soft lavender" } },
  rev: { label: "Customer reviews", h2: "5 stars from every customer on Google", all: "Read all reviews on Google" },
  steps: { h: "How we work", list: [
    ["Message or call us", "Tell us what needs painting or polishing, any day from 8:30 AM to 8:30 PM."],
    ["Free site visit and quote", "We check the surfaces, help choose colours and give a clear price."],
    ["We move, cover and paint", "We move and cover your furniture, prepare the surfaces, then apply the finish with care."],
    ["Clean handover", "We clean up and walk through the work with you before we leave."] ] },
  faq: { label: "Questions", h2: "Frequently asked questions", items: [
    { q: "How long does it take to paint a room?", a: "Usually 1 to 2 days for an average room. A full house takes longer; we tell you the exact time with the quote." },
    { q: "Which paint brands do you use?", a: "Asian Paints, Berger, Nerolac, Dulux and Birla Opus. You choose the brand and shade, and we use genuine paint." },
    { q: "Do I need to move my furniture?", a: "No. We move and cover your furniture ourselves before starting, and put it back afterwards." },
    { q: "Is there a warranty?", a: "Yes, as per the paint brand's warranty for the product you choose." },
    { q: "Is the site visit free?", a: "Yes. We visit, check the walls or wood, and give you a clear price at no cost." },
    { q: "Which areas do you cover?", a: "Beas, Amritsar, Kapurthala, Batala and nearby villages." } ] },
  form: { label: "Free quote", h2: "Tell us about your work", sub: "Fill this in and WhatsApp opens with your details ready to send.", name: "Your name", phone: "Phone number", work: "Type of work", size: "Home size", msg: "Anything else? (optional)", submit: "Send on WhatsApp", hint: "After WhatsApp opens, you can attach photos of the walls or furniture." },
  contact: { phone: "Phone and WhatsApp", email: "Email", hours: "Hours", hoursVal: "8:30 AM – 8:30 PM, every day", address: "Address", rating: "Google rating", ratingVal: "5.0 from 6 reviews", map: "Open in Google Maps" }
},
hi: {
  nav: { services: "सेवाएँ", work: "हमारा काम", reviews: "रिव्यू", contact: "संपर्क", call: "अभी कॉल करें" },
  hero: { rating: "Google पर 5.0 · 6 रिव्यू", hours: "रोज़ सुबह 8:30 – रात 8:30", h1: "साफ़-सुथरी पेंटिंग और लकड़ी की पॉलिश, जिससे आपका घर फिर से नया लगे।", sub: "अंदर और बाहर की पेंटिंग, दरवाज़े और फ़र्नीचर की पॉलिश, वॉलपेपर और डिज़ाइन फ़िनिश — ब्यास, अमृतसर, कपूरथला और बटाला में, साफ़ और समय पर।", cta: "WhatsApp पर मुफ़्त कोटेशन लें", call: "कॉल करें", rated: "Google पर हर ग्राहक ने 5 स्टार दिए" },
  strip: { areas: "हमारे सेवा क्षेत्र", areaList: ["ब्यास", "अमृतसर", "कपूरथला", "बटाला"], brands: "हम ये पेंट इस्तेमाल करते हैं" },
  services: { label: "सेवाएँ", h2: "दीवार, लकड़ी और फ़िनिशिंग — सब एक ही टीम से", groups: [
    { title: "दीवार पेंटिंग", desc: "सही सतह तैयारी के साथ चिकनी, एक-समान परतें, ताकि रंग लंबा चले।", items: ["अंदर की पेंटिंग", "बाहर की पेंटिंग", "ड्राईवॉल पेंटिंग"] },
    { title: "लकड़ी की पॉलिश", desc: "हमारी ख़ासियत। गहरी, टिकाऊ फ़िनिश जो लकड़ी की बनावट को उभारे।", items: ["दरवाज़े की पेंटिंग और पॉलिश", "फ़र्नीचर पेंटिंग", "लकड़ी की पेंटिंग", "वुड स्टेनिंग"] },
    { title: "डिज़ाइन फ़िनिश", desc: "फ़ीचर वॉल और ख़ास फ़िनिश जो कमरे को अलग पहचान दें।", items: ["स्पेशल डिज़ाइन पेंटिंग", "स्प्रे पेंटिंग", "वॉलपेपर लगाना"] } ] },
  est: { label: "कीमत का अनुमान", h2: "कितना ख़र्च आएगा?", sub: "अपना काम और घर का साइज़ चुनें और मोटा अनुमान देखें। साइट विज़िट और फ़ाइनल कोटेशन मुफ़्त है।", typeLabel: "काम का प्रकार", sizeLabel: "घर का साइज़",
    types: { interior: "अंदर की पेंटिंग", exterior: "बाहर की पेंटिंग", polish: "लकड़ी की पॉलिश" },
    sizes: { room: "1 कमरा", b1: "1 BHK", b2: "2 BHK", b3: "3 BHK", b4: "4 BHK / कोठी" },
    resultLabel: "अनुमानित कीमत", resultNote: "दीवारें और छत, पेंट और लेबर सहित, ₹15–20 प्रति वर्ग फ़ुट दीवार क्षेत्र पर। फ़ाइनल कीमत मुफ़्त साइट विज़िट के बाद।",
    freeTitle: "देखकर मुफ़्त में कीमत", freeNote: "बाहर की पेंटिंग और पॉलिश की कीमत सतह और फ़िनिश पर निर्भर करती है। हम आकर देखते हैं और साफ़ कीमत बताते हैं, बिल्कुल मुफ़्त।",
    send: "WhatsApp पर हमें भेजें", msg: "नमस्ते, मुझे कोटेशन चाहिए।" },
  work: { label: "हमारा काम", h2: "हाल ही में पूरे किए गए घर", more: "Google पर और फ़ोटो देखें" },
  ba: { label: "पहले और बाद में", h2: "देखें पॉलिश से कितना फ़र्क पड़ता है", sub: "तुलना के लिए स्लाइडर खिसकाएँ।", before: "पहले", after: "बाद में", note: "यह चित्र केवल उदाहरण है। हमारे अपने काम की फ़ोटो जल्द आएँगी।" },
  colors: { label: "रंगों के आइडिया", h2: "लोकप्रिय रंग संयोजन", sub: "किसी संयोजन पर टैप करें और कमरे में देखें। आपके चुने ब्रांड से हम सही शेड मिलाते हैं।",
    names: { ivory: "आइवरी और टीक", sage: "शांत सेज ग्रीन", sky: "आसमानी नीला", terra: "टेराकोटा फ़ीचर वॉल", peacock: "मोर-पंखी टील", lavender: "हल्का लैवेंडर" } },
  rev: { label: "ग्राहकों के रिव्यू", h2: "Google पर हर ग्राहक से 5 स्टार", all: "Google पर सभी रिव्यू पढ़ें" },
  steps: { h: "हम कैसे काम करते हैं", list: [
    ["मैसेज या कॉल करें", "बताइए क्या पेंट या पॉलिश करवाना है — रोज़ सुबह 8:30 से रात 8:30 तक।"],
    ["मुफ़्त साइट विज़िट और कोटेशन", "हम सतह देखते हैं, रंग चुनने में मदद करते हैं और साफ़ कीमत बताते हैं।"],
    ["सामान हटाना, ढकना और पेंट", "हम आपका फ़र्नीचर हटाकर ढकते हैं, सतह तैयार करते हैं, फिर ध्यान से फ़िनिश लगाते हैं।"],
    ["साफ़-सफ़ाई के साथ काम पूरा", "जाने से पहले हम सफ़ाई करते हैं और आपके साथ काम देखते हैं।"] ] },
  faq: { label: "सवाल", h2: "अक्सर पूछे जाने वाले सवाल", items: [
    { q: "एक कमरा पेंट करने में कितना समय लगता है?", a: "आम कमरे में आमतौर पर 1 से 2 दिन। पूरे घर में ज़्यादा समय लगता है; सही समय हम कोटेशन के साथ बताते हैं।" },
    { q: "आप कौन-से पेंट ब्रांड इस्तेमाल करते हैं?", a: "Asian Paints, Berger, Nerolac, Dulux और Birla Opus. ब्रांड और शेड आप चुनें, हम असली पेंट लगाते हैं।" },
    { q: "क्या मुझे फ़र्नीचर हटाना होगा?", a: "नहीं। काम शुरू करने से पहले हम ख़ुद फ़र्नीचर हटाकर ढकते हैं और बाद में वापस रखते हैं।" },
    { q: "क्या वारंटी मिलती है?", a: "हाँ, आपके चुने हुए पेंट ब्रांड की वारंटी के अनुसार।" },
    { q: "क्या साइट विज़िट मुफ़्त है?", a: "हाँ। हम आकर दीवारें या लकड़ी देखते हैं और बिना किसी शुल्क के साफ़ कीमत बताते हैं।" },
    { q: "आप किन इलाक़ों में काम करते हैं?", a: "ब्यास, अमृतसर, कपूरथला, बटाला और आसपास के गाँव।" } ] },
  form: { label: "मुफ़्त कोटेशन", h2: "अपने काम के बारे में बताएँ", sub: "यह भरें — WhatsApp आपकी जानकारी के साथ खुल जाएगा।", name: "आपका नाम", phone: "फ़ोन नंबर", work: "काम का प्रकार", size: "घर का साइज़", msg: "और कुछ? (वैकल्पिक)", submit: "WhatsApp पर भेजें", hint: "WhatsApp खुलने के बाद आप दीवार या फ़र्नीचर की फ़ोटो भी भेज सकते हैं।" },
  contact: { phone: "फ़ोन और WhatsApp", email: "ईमेल", hours: "समय", hoursVal: "सुबह 8:30 – रात 8:30, रोज़", address: "पता", rating: "Google रेटिंग", ratingVal: "6 रिव्यू में 5.0", map: "Google Maps में खोलें" }
},
pa: {
  nav: { services: "ਸੇਵਾਵਾਂ", work: "ਸਾਡਾ ਕੰਮ", reviews: "ਰਿਵਿਊ", contact: "ਸੰਪਰਕ", call: "ਹੁਣੇ ਕਾਲ ਕਰੋ" },
  hero: { rating: "Google 'ਤੇ 5.0 · 6 ਰਿਵਿਊ", hours: "ਰੋਜ਼ ਸਵੇਰੇ 8:30 – ਰਾਤ 8:30", h1: "ਸਾਫ਼-ਸੁਥਰੀ ਪੇਂਟਿੰਗ ਅਤੇ ਲੱਕੜ ਦੀ ਪਾਲਿਸ਼, ਜਿਸ ਨਾਲ ਤੁਹਾਡਾ ਘਰ ਫਿਰ ਤੋਂ ਨਵਾਂ ਲੱਗੇ।", sub: "ਅੰਦਰ ਅਤੇ ਬਾਹਰ ਦੀ ਪੇਂਟਿੰਗ, ਦਰਵਾਜ਼ੇ ਅਤੇ ਫ਼ਰਨੀਚਰ ਦੀ ਪਾਲਿਸ਼, ਵਾਲਪੇਪਰ ਅਤੇ ਡਿਜ਼ਾਈਨ ਫ਼ਿਨਿਸ਼ — ਬਿਆਸ, ਅੰਮ੍ਰਿਤਸਰ, ਕਪੂਰਥਲਾ ਅਤੇ ਬਟਾਲਾ ਵਿੱਚ, ਸਾਫ਼ ਅਤੇ ਸਮੇਂ ਸਿਰ।", cta: "WhatsApp 'ਤੇ ਮੁਫ਼ਤ ਕੋਟੇਸ਼ਨ ਲਓ", call: "ਕਾਲ ਕਰੋ", rated: "Google 'ਤੇ ਹਰ ਗਾਹਕ ਨੇ 5 ਸਟਾਰ ਦਿੱਤੇ" },
  strip: { areas: "ਸਾਡੇ ਸੇਵਾ ਖੇਤਰ", areaList: ["ਬਿਆਸ", "ਅੰਮ੍ਰਿਤਸਰ", "ਕਪੂਰਥਲਾ", "ਬਟਾਲਾ"], brands: "ਅਸੀਂ ਇਹ ਪੇਂਟ ਵਰਤਦੇ ਹਾਂ" },
  services: { label: "ਸੇਵਾਵਾਂ", h2: "ਕੰਧ, ਲੱਕੜ ਅਤੇ ਫ਼ਿਨਿਸ਼ਿੰਗ — ਸਭ ਇੱਕੋ ਟੀਮ ਤੋਂ", groups: [
    { title: "ਕੰਧ ਪੇਂਟਿੰਗ", desc: "ਸਹੀ ਸਤ੍ਹਾ ਤਿਆਰੀ ਨਾਲ ਮੁਲਾਇਮ, ਇੱਕਸਾਰ ਪਰਤਾਂ, ਤਾਂ ਜੋ ਰੰਗ ਲੰਮਾ ਚੱਲੇ।", items: ["ਅੰਦਰ ਦੀ ਪੇਂਟਿੰਗ", "ਬਾਹਰ ਦੀ ਪੇਂਟਿੰਗ", "ਡ੍ਰਾਈਵਾਲ ਪੇਂਟਿੰਗ"] },
    { title: "ਲੱਕੜ ਦੀ ਪਾਲਿਸ਼", desc: "ਸਾਡੀ ਖ਼ਾਸੀਅਤ। ਗੂੜ੍ਹੀ, ਟਿਕਾਊ ਫ਼ਿਨਿਸ਼ ਜੋ ਲੱਕੜ ਦੀ ਬਣਤਰ ਨੂੰ ਉਭਾਰੇ।", items: ["ਦਰਵਾਜ਼ੇ ਦੀ ਪੇਂਟਿੰਗ ਅਤੇ ਪਾਲਿਸ਼", "ਫ਼ਰਨੀਚਰ ਪੇਂਟਿੰਗ", "ਲੱਕੜ ਦੀ ਪੇਂਟਿੰਗ", "ਵੁੱਡ ਸਟੇਨਿੰਗ"] },
    { title: "ਡਿਜ਼ਾਈਨ ਫ਼ਿਨਿਸ਼", desc: "ਫ਼ੀਚਰ ਵਾਲ ਅਤੇ ਖ਼ਾਸ ਫ਼ਿਨਿਸ਼ ਜੋ ਕਮਰੇ ਨੂੰ ਵੱਖਰੀ ਪਛਾਣ ਦੇਣ।", items: ["ਸਪੈਸ਼ਲ ਡਿਜ਼ਾਈਨ ਪੇਂਟਿੰਗ", "ਸਪ੍ਰੇ ਪੇਂਟਿੰਗ", "ਵਾਲਪੇਪਰ ਲਗਾਉਣਾ"] } ] },
  est: { label: "ਕੀਮਤ ਦਾ ਅੰਦਾਜ਼ਾ", h2: "ਕਿੰਨਾ ਖ਼ਰਚਾ ਆਵੇਗਾ?", sub: "ਆਪਣਾ ਕੰਮ ਅਤੇ ਘਰ ਦਾ ਸਾਈਜ਼ ਚੁਣੋ ਅਤੇ ਮੋਟਾ ਅੰਦਾਜ਼ਾ ਵੇਖੋ। ਸਾਈਟ ਵਿਜ਼ਿਟ ਅਤੇ ਫ਼ਾਈਨਲ ਕੋਟੇਸ਼ਨ ਮੁਫ਼ਤ ਹੈ।", typeLabel: "ਕੰਮ ਦੀ ਕਿਸਮ", sizeLabel: "ਘਰ ਦਾ ਸਾਈਜ਼",
    types: { interior: "ਅੰਦਰ ਦੀ ਪੇਂਟਿੰਗ", exterior: "ਬਾਹਰ ਦੀ ਪੇਂਟਿੰਗ", polish: "ਲੱਕੜ ਦੀ ਪਾਲਿਸ਼" },
    sizes: { room: "1 ਕਮਰਾ", b1: "1 BHK", b2: "2 BHK", b3: "3 BHK", b4: "4 BHK / ਕੋਠੀ" },
    resultLabel: "ਅੰਦਾਜ਼ਨ ਕੀਮਤ", resultNote: "ਕੰਧਾਂ ਅਤੇ ਛੱਤ, ਪੇਂਟ ਅਤੇ ਲੇਬਰ ਸਮੇਤ, ₹15–20 ਪ੍ਰਤੀ ਵਰਗ ਫੁੱਟ ਕੰਧ ਖੇਤਰ 'ਤੇ। ਫ਼ਾਈਨਲ ਕੀਮਤ ਮੁਫ਼ਤ ਸਾਈਟ ਵਿਜ਼ਿਟ ਤੋਂ ਬਾਅਦ।",
    freeTitle: "ਵੇਖ ਕੇ ਮੁਫ਼ਤ ਕੀਮਤ", freeNote: "ਬਾਹਰ ਦੀ ਪੇਂਟਿੰਗ ਅਤੇ ਪਾਲਿਸ਼ ਦੀ ਕੀਮਤ ਸਤ੍ਹਾ ਅਤੇ ਫ਼ਿਨਿਸ਼ 'ਤੇ ਨਿਰਭਰ ਕਰਦੀ ਹੈ। ਅਸੀਂ ਆ ਕੇ ਵੇਖਦੇ ਹਾਂ ਅਤੇ ਸਾਫ਼ ਕੀਮਤ ਦੱਸਦੇ ਹਾਂ, ਬਿਲਕੁਲ ਮੁਫ਼ਤ।",
    send: "WhatsApp 'ਤੇ ਸਾਨੂੰ ਭੇਜੋ", msg: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਨੂੰ ਕੋਟੇਸ਼ਨ ਚਾਹੀਦੀ ਹੈ।" },
  work: { label: "ਸਾਡਾ ਕੰਮ", h2: "ਹਾਲ ਹੀ ਵਿੱਚ ਪੂਰੇ ਕੀਤੇ ਘਰ", more: "Google 'ਤੇ ਹੋਰ ਫ਼ੋਟੋਆਂ ਵੇਖੋ" },
  ba: { label: "ਪਹਿਲਾਂ ਅਤੇ ਬਾਅਦ", h2: "ਵੇਖੋ ਪਾਲਿਸ਼ ਨਾਲ ਕਿੰਨਾ ਫ਼ਰਕ ਪੈਂਦਾ ਹੈ", sub: "ਤੁਲਨਾ ਲਈ ਸਲਾਈਡਰ ਖਿਸਕਾਓ।", before: "ਪਹਿਲਾਂ", after: "ਬਾਅਦ", note: "ਇਹ ਤਸਵੀਰ ਸਿਰਫ਼ ਉਦਾਹਰਨ ਹੈ। ਸਾਡੇ ਆਪਣੇ ਕੰਮ ਦੀਆਂ ਫ਼ੋਟੋਆਂ ਜਲਦੀ ਆਉਣਗੀਆਂ।" },
  colors: { label: "ਰੰਗਾਂ ਦੇ ਆਈਡੀਆ", h2: "ਮਸ਼ਹੂਰ ਰੰਗ ਜੋੜ", sub: "ਕਿਸੇ ਜੋੜ 'ਤੇ ਟੈਪ ਕਰੋ ਅਤੇ ਕਮਰੇ ਵਿੱਚ ਵੇਖੋ। ਤੁਹਾਡੇ ਚੁਣੇ ਬ੍ਰਾਂਡ ਤੋਂ ਅਸੀਂ ਸਹੀ ਸ਼ੇਡ ਮਿਲਾਉਂਦੇ ਹਾਂ।",
    names: { ivory: "ਆਈਵਰੀ ਅਤੇ ਟੀਕ", sage: "ਸ਼ਾਂਤ ਸੇਜ ਗ੍ਰੀਨ", sky: "ਅਸਮਾਨੀ ਨੀਲਾ", terra: "ਟੈਰਾਕੋਟਾ ਫ਼ੀਚਰ ਵਾਲ", peacock: "ਮੋਰ-ਪੰਖੀ ਟੀਲ", lavender: "ਹਲਕਾ ਲੈਵੈਂਡਰ" } },
  rev: { label: "ਗਾਹਕਾਂ ਦੇ ਰਿਵਿਊ", h2: "Google 'ਤੇ ਹਰ ਗਾਹਕ ਤੋਂ 5 ਸਟਾਰ", all: "Google 'ਤੇ ਸਾਰੇ ਰਿਵਿਊ ਪੜ੍ਹੋ" },
  steps: { h: "ਅਸੀਂ ਕਿਵੇਂ ਕੰਮ ਕਰਦੇ ਹਾਂ", list: [
    ["ਮੈਸੇਜ ਜਾਂ ਕਾਲ ਕਰੋ", "ਦੱਸੋ ਕੀ ਪੇਂਟ ਜਾਂ ਪਾਲਿਸ਼ ਕਰਵਾਉਣਾ ਹੈ — ਰੋਜ਼ ਸਵੇਰੇ 8:30 ਤੋਂ ਰਾਤ 8:30 ਤੱਕ।"],
    ["ਮੁਫ਼ਤ ਸਾਈਟ ਵਿਜ਼ਿਟ ਅਤੇ ਕੋਟੇਸ਼ਨ", "ਅਸੀਂ ਸਤ੍ਹਾ ਵੇਖਦੇ ਹਾਂ, ਰੰਗ ਚੁਣਨ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹਾਂ ਅਤੇ ਸਾਫ਼ ਕੀਮਤ ਦੱਸਦੇ ਹਾਂ।"],
    ["ਸਮਾਨ ਹਟਾਉਣਾ, ਢਕਣਾ ਅਤੇ ਪੇਂਟ", "ਅਸੀਂ ਤੁਹਾਡਾ ਫ਼ਰਨੀਚਰ ਹਟਾ ਕੇ ਢਕਦੇ ਹਾਂ, ਸਤ੍ਹਾ ਤਿਆਰ ਕਰਦੇ ਹਾਂ, ਫਿਰ ਧਿਆਨ ਨਾਲ ਫ਼ਿਨਿਸ਼ ਲਗਾਉਂਦੇ ਹਾਂ।"],
    ["ਸਫ਼ਾਈ ਨਾਲ ਕੰਮ ਪੂਰਾ", "ਜਾਣ ਤੋਂ ਪਹਿਲਾਂ ਅਸੀਂ ਸਫ਼ਾਈ ਕਰਦੇ ਹਾਂ ਅਤੇ ਤੁਹਾਡੇ ਨਾਲ ਕੰਮ ਵੇਖਦੇ ਹਾਂ।"] ] },
  faq: { label: "ਸਵਾਲ", h2: "ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ", items: [
    { q: "ਇੱਕ ਕਮਰਾ ਪੇਂਟ ਕਰਨ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?", a: "ਆਮ ਕਮਰੇ ਵਿੱਚ ਆਮ ਤੌਰ 'ਤੇ 1 ਤੋਂ 2 ਦਿਨ। ਪੂਰੇ ਘਰ ਵਿੱਚ ਵੱਧ ਸਮਾਂ ਲੱਗਦਾ ਹੈ; ਸਹੀ ਸਮਾਂ ਅਸੀਂ ਕੋਟੇਸ਼ਨ ਨਾਲ ਦੱਸਦੇ ਹਾਂ।" },
    { q: "ਤੁਸੀਂ ਕਿਹੜੇ ਪੇਂਟ ਬ੍ਰਾਂਡ ਵਰਤਦੇ ਹੋ?", a: "Asian Paints, Berger, Nerolac, Dulux ਅਤੇ Birla Opus. ਬ੍ਰਾਂਡ ਅਤੇ ਸ਼ੇਡ ਤੁਸੀਂ ਚੁਣੋ, ਅਸੀਂ ਅਸਲੀ ਪੇਂਟ ਲਗਾਉਂਦੇ ਹਾਂ।" },
    { q: "ਕੀ ਮੈਨੂੰ ਫ਼ਰਨੀਚਰ ਹਟਾਉਣਾ ਪਵੇਗਾ?", a: "ਨਹੀਂ। ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਅਸੀਂ ਆਪ ਫ਼ਰਨੀਚਰ ਹਟਾ ਕੇ ਢਕਦੇ ਹਾਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਵਾਪਸ ਰੱਖਦੇ ਹਾਂ।" },
    { q: "ਕੀ ਵਾਰੰਟੀ ਮਿਲਦੀ ਹੈ?", a: "ਹਾਂ, ਤੁਹਾਡੇ ਚੁਣੇ ਪੇਂਟ ਬ੍ਰਾਂਡ ਦੀ ਵਾਰੰਟੀ ਅਨੁਸਾਰ।" },
    { q: "ਕੀ ਸਾਈਟ ਵਿਜ਼ਿਟ ਮੁਫ਼ਤ ਹੈ?", a: "ਹਾਂ। ਅਸੀਂ ਆ ਕੇ ਕੰਧਾਂ ਜਾਂ ਲੱਕੜ ਵੇਖਦੇ ਹਾਂ ਅਤੇ ਬਿਨਾਂ ਕਿਸੇ ਖ਼ਰਚੇ ਦੇ ਸਾਫ਼ ਕੀਮਤ ਦੱਸਦੇ ਹਾਂ।" },
    { q: "ਤੁਸੀਂ ਕਿਹੜੇ ਇਲਾਕਿਆਂ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਹੋ?", a: "ਬਿਆਸ, ਅੰਮ੍ਰਿਤਸਰ, ਕਪੂਰਥਲਾ, ਬਟਾਲਾ ਅਤੇ ਨੇੜਲੇ ਪਿੰਡ।" } ] },
  form: { label: "ਮੁਫ਼ਤ ਕੋਟੇਸ਼ਨ", h2: "ਆਪਣੇ ਕੰਮ ਬਾਰੇ ਦੱਸੋ", sub: "ਇਹ ਭਰੋ — WhatsApp ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਨਾਲ ਖੁੱਲ੍ਹ ਜਾਵੇਗਾ।", name: "ਤੁਹਾਡਾ ਨਾਮ", phone: "ਫ਼ੋਨ ਨੰਬਰ", work: "ਕੰਮ ਦੀ ਕਿਸਮ", size: "ਘਰ ਦਾ ਸਾਈਜ਼", msg: "ਹੋਰ ਕੁਝ? (ਲੋੜ ਹੋਵੇ ਤਾਂ)", submit: "WhatsApp 'ਤੇ ਭੇਜੋ", hint: "WhatsApp ਖੁੱਲ੍ਹਣ ਤੋਂ ਬਾਅਦ ਤੁਸੀਂ ਕੰਧ ਜਾਂ ਫ਼ਰਨੀਚਰ ਦੀਆਂ ਫ਼ੋਟੋਆਂ ਵੀ ਭੇਜ ਸਕਦੇ ਹੋ।" },
  contact: { phone: "ਫ਼ੋਨ ਅਤੇ WhatsApp", email: "ਈਮੇਲ", hours: "ਸਮਾਂ", hoursVal: "ਸਵੇਰੇ 8:30 – ਰਾਤ 8:30, ਰੋਜ਼", address: "ਪਤਾ", rating: "Google ਰੇਟਿੰਗ", ratingVal: "6 ਰਿਵਿਊ ਵਿੱਚ 5.0", map: "Google Maps ਵਿੱਚ ਖੋਲ੍ਹੋ" }
}
};

