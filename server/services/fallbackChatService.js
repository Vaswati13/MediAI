/**
 * Intelligent Dynamic Medical Chatbot Engine (Fallback & Offline Provider)
 * Generates tailored, comprehensive, multi-part medical responses for any user query
 * in English, Hindi, and Odia.
 */

function generateSmartChatFallback(userMessage, language = "English", history = []) {
  const query = (userMessage || "").toLowerCase().trim();

  // Determine primary language
  const isHindi = language === "Hindi" || /[\u0900-\u097F]/.test(userMessage);
  const isOdia = language === "Odia" || /[\u0B00-\u0B7F]/.test(userMessage);

  // Helper formatting wrappers
  const formatResp = (en, hi, od) => {
    if (isHindi) return hi;
    if (isOdia) return od;
    return en;
  };

  // 1. GREETINGS & INTRODUCTIONS
  if (/^(hi|hello|hey|namaste|greetings|good morning|good evening|good afternoon|ମୋର ନମସ୍କାର|नमस्ते)/i.test(query) || query.length < 4) {
    return formatResp(
      `👋 **Hello! I am MediAI Companion.**\n\nHow can I help you today? You can ask me about:\n- 🌡️ **Symptoms** (Fever, Headache, Cough, Stomach ache, BP, Diabetes)\n- 📄 **Medical Reports** (CBC, Blood Sugar, Cholesterol, Thyroid, Urine test)\n- 🍎 **Diet & Nutrition** (Weight loss, Vitamin deficiency, Healthy eating)\n- 💊 **Medications & Care** (General guidance, precautions, self-care)\n\nPlease type your specific health question below!`,
      `👋 **नमस्ते! मैं मेडी-एआई (MediAI) सहायक हूँ।**\n\nआज मैं आपकी क्या मदद कर सकता हूँ? आप मुझसे पूछ सकते हैं:\n- 🌡️ **लक्षण** (बुखार, सिरदर्द, खाँसी, पेट दर्द, बीपी, शुगर)\n- 📄 **मेडिकल रिपोर्ट** (सीबीसी, ब्लड शुगर, कोलेस्ट्रॉल, थायराइड, यूरिन टेस्ट)\n- 🍎 **आहार और पोषण** (वजन घटाना, विटामिन की कमी, स्वस्थ भोजन)\n- 💊 **दवाएं और देखभाल** (सामान्य जानकारी, सावधानियां, घरेलू देखभाल)\n\nकृपया अपना प्रश्न नीचे लिखें!`,
      `👋 **ନମସ୍କାର! ମୁଁ ମେଡି-ଏଆଇ (MediAI) ସହାୟକ।**\n\nଆଜି ମୁଁ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି? ଆପଣ ମୋତେ ପଚାରିପାରିବେ:\n- 🌡️ **ଲକ୍ଷଣ** (ଜ୍ୱର, ମୁଣ୍ଡବିନ୍ଧା, କାଶ, ପେଟ ବିନ୍ଧା, ବିପି, ଡାଏବେଟିସ୍)\n- 📄 **ଡାକ୍ତରୀ ରିପୋର୍ଟ** (ସିବିସି, ବ୍ଲଡ୍ ସୁଗାର, କୋଲେଷ୍ଟ୍ରୋଲ୍, ଥାଇରଏଡ୍)\n- 🍎 **ଖାଦ୍ୟ ଓ ପୋଷଣ** (ଓଜନ ହ୍ରାସ, ଭିଟାମିନ୍ deficiency, ସ୍ୱାସ୍ଥ୍ୟକର ଖାଦ୍ୟ)\n- 💊 **ଔଷଧ ଓ ଯତ୍ନ** (ସାଧାରଣ ସୂଚନା, ସାବଧାନତା, ଘରୋଇ ଉପଚାର)\n\nଦୟାକରି ଆପଣଙ୍କର ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ!`
    );
  }

  // 2. FEVER, COLD, FLU, COUGH, CHILLS, SORE THROAT
  if (/(fever|temperature|chills|cold|cough|flu|runny nose|sore throat|viral|बुखार|खांसी|सर्दी|गले में खराश|ଜ୍ୱର|କାଶ|ଥଣ୍ଡା)/i.test(query)) {
    return formatResp(
      `🌡️ **Clinical Assessment for Fever, Cough & Cold Symptoms**

**1. Potential Cause:**
Your reported symptoms (fever, chills, cold or cough) commonly indicate an upper respiratory tract viral infection, flu, or seasonal viral fever.

**2. Recommended Home Care & Relief:**
- 💧 **Hydration:** Drink at least 2.5–3 Liters of fluids daily (warm water, herbal tea, soups, or ORS) to prevent dehydration.
- 🛌 **Rest:** Allow your body to rest so your immune system can effectively clear the infection.
- 🧊 **Sponging & Care:** Use tepid water sponging on your forehead if temperature is elevated.
- 🍵 **Sore Throat Relief:** Gargle with warm salt water 2–3 times daily and inhale steam for nasal congestion.
- 💊 **Medication:** Over-the-counter antipyretics like Paracetamol (500mg) can help lower fever and body ache (use under medical/pharmacist guidance).

**3. 🚨 Consult a Doctor Immediately If You Experience:**
- Fever exceeding 102°F (38.9°C) or lasting more than 3 consecutive days.
- Difficulty breathing, wheezing, or chest pain.
- Severe neck stiffness, persistent vomiting, or extreme lethargy.`,

      `🌡️ **बुखार, खाँसी और सर्दी के लिए चिकित्सीय सलाह**

**1. संभावित कारण:**
आपके लक्षण (बुखार, ठंड लगना, सर्दी या खाँसी) आमतौर पर वायरल संक्रमण, फ्लू या मौसमी वायरल बुखार की ओर संकेत करते हैं।

**2. घरेलू देखभाल और राहत के उपाय:**
- 💧 **हाइड्रेशन:** दिन में कम से कम 2.5–3 लीटर गुनगुना पानी, ओआरएस, सूप या हर्बल चाय पिएं।
- 🛌 **विश्राम:** शरीर को पूरी तरह आराम दें ताकि प्रतिरक्षा प्रणाली संक्रमण से लड़ सके।
- 🧊 **पट्टियां रखें:** तेज बुखार होने पर माथे पर ताजे पानी की पट्टियां रखें।
- 🍵 **गले की देखभाल:** गुनगुने नमक के पानी से गरारे करें और भाप (steam) लें।
- 💊 **दवा:** बुखार व बदन दर्द के लिए डॉक्टर या फार्मासिस्ट की सलाह से पैरासिटामोल ले सकते हैं।

**3. 🚨 डॉक्टर से तुरंत संपर्क करें यदि:**
- बुखार 102°F से अधिक हो या 3 दिन से ज्यादा रहे।
- सांस लेने में तकलीफ या छाती में दर्द हो।
- अत्यधिक कमजोरी या गर्दन में अकड़न महसूस हो।`,

      `🌡️ **ଜ୍ୱର, କାଶ ଏବଂ ଥଣ୍ଡା ପାଇଁ ସ୍ୱାସ୍ଥ୍ୟ ପରାମର୍ଶ**

**1. ସମ୍ଭାବ୍ୟ କାରଣ:**
ଆପଣଙ୍କର ଲକ୍ଷଣ (ଜ୍ୱର, ଥଣ୍ଡା, କାଶ) ସାଧାରଣତଃ ଭୂତାଣୁ ସଂକ୍ରମଣ (Viral fever/Flu) ର ସୂଚନା ଦିଏ।

**2. ପ୍ରାଥମିକ ଘରୋଇ ଉପଚାର:**
- 💧 **ଜଳପାନ:** ଦିନକୁ ୨.୫-୩ ଲିଟର ଉଷୁମ ପାଣି, ସୁପ୍ କିମ୍ବା ORS ପିଅନ୍ତୁ।
- 🛌 **ବିଶ୍ରାମ:** ଶରୀରକୁ ପୂର୍ଣ୍ଣ ବିଶ୍ରାମ ଦିଅନ୍ତୁ।
- 🍵 **ଗଳା ଯତ୍ନ:** ଉଷୁମ ଲୁଣ ପାଣିରେ କୁଳି କରନ୍ତୁ ଏବଂ ବାଷ୍ପ (steam) ନିଅନ୍ତୁ।
- 💊 **ଔଷଧ:** ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ କ୍ରମେ ପାରାସିଟାମୋଲ ଗୁଳି ଗ୍ରହଣ କରନ୍ତୁ।

**3. 🚨 ଡାକ୍ତରଙ୍କ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ ଯଦି:**
- ଜ୍ୱର ୧୦୨°F ରୁ ଅଧିକ ହୁଏ କିମ୍ବା ୩ ଦିନରୁ ଅଧିକ ରହେ।
- ଶ୍ୱାସକ୍ରିୟାରେ କଷ୍ଟ ହୁଏ।`
    );
  }

  // 3. HEADACHE, MIGRAINE, DIZZINESS
  if (/(headache|head ache|migraine|dizziness|dizzy|vertigo|सिरदर्द|चक्कर|ମୁଣ୍ଡବିନ୍ଧା|ମୁଣ୍ଡ ଘୁରାଇବା)/i.test(query)) {
    return formatResp(
      `🧠 **Clinical Advice for Headache & Dizziness**

**1. Common Causes:**
Headaches and dizziness are often triggered by dehydration, stress, lack of sleep, eye strain, sinus pressure, blood pressure fluctuations, or migraines.

**2. Management Steps:**
- 💧 **Hydrate:** Drink 2 glasses of water immediately; mild dehydration is a top cause of headaches.
- 🧘 **Rest in Quiet Room:** Rest in a dim, quiet environment away from screens and bright lights.
- 💆 **Cold/Warm Compress:** Apply a cool cloth to your forehead or warm compress to the back of your neck.
- ☕ **Limit Caffeine & Caffeine Spikes:** Keep coffee intake moderate and avoid skipping meals.

**3. 🚨 Seek Emergency Care If:**
- Severe, sudden "thunderclap" headache unlike any experienced before.
- Accompanied by slurred speech, facial weakness, confusion, or vision loss.
- Following a recent head injury.`,

      `🧠 **सिरदर्द और चक्कर आने पर चिकित्सीय सुझाव**

**1. सामान्य कारण:**
सिरदर्द और चक्कर आने के मुख्य कारण पानी की कमी (डिहाइड्रेशन), तनाव, नींद की कमी, आँखों पर जोर, उच्च/निम्न बीपी या माइग्रेन हो सकते हैं।

**2. राहत के उपाय:**
- 💧 **पानी पिएं:** तुरंत 2 गिलास पानी पिएं, डिहाइड्रेशन सिरदर्द का बड़ा कारण है।
- 🧘 **आराम करें:** शांत और अंधेरे कमरे में थोड़ी देर आंखें बंद करके लेटें।
- 💆 **ठंडी पट्टी:** माथे पर ठंडे कपड़े की पट्टी रखें।
- 📵 **स्क्रीन टाइम कम करें:** फोन, लैपटॉप या टीवी की स्क्रीन से दूरी बनाएं।

**3. 🚨 तुरंत डॉक्टर को दिखाएं यदि:**
- अचानक अत्यधिक तेज (धमाकेदार) सिरदर्द हो।
- बोलने में कठिनाई, चेहरे पर सुन्नता, या धुंधला दिखाई दे।`,

      `🧠 **ମୁଣ୍ଡବିନ୍ଧା ଏବଂ ମୁଣ୍ଡ ଘୁରାଇବା ପାଇଁ ପରାମର୍ଶ**

**1. ସମ୍ଭାବ୍ୟ କାରଣ:**
ପାଣିର ଅଭାବ, ଚିନ୍ତା, ନିଦ୍ରାହୀନତା, ଆଖି ଉପରେ ଚାପ କିମ୍ବା ରକ୍ତଚାପର ପରିବର୍ତ୍ତନ ଯୋଗୁଁ ମୁଣ୍ଡବିନ୍ଧା ହୋଇପାରେ।

**2. ଉପଚାର:**
- 💧 **ପାଣି ପିଅନ୍ତୁ:** ତୁରନ୍ତ ୨ ଗ୍ଲାସ ପାଣି ପିଅନ୍ତୁ।
- 🧘 **ବିଶ୍ରାମ:** ଶାନ୍ତ ଓ ଅନ୍ଧକାର ଘରେ ବିଶ୍ରାମ ନିଅନ୍ତୁ।
- 📵 **ସ୍କ୍ରିନ୍ ବ୍ୟବହାର କମାନ୍ତୁ:** ମୋବାଇଲ୍ ଓ ଟିଭି ଦେଖିବା ବନ୍ଦ କରନ୍ତୁ।

**3. 🚨 ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ ଯଦି:**
- ହଠାତ୍ ଅତ୍ୟଧିକ ତୀବ୍ର ମୁଣ୍ଡବିନ୍ଧା ହୁଏ।
- ଦୃଷ୍ଟିଶକ୍ତି ଅସ୍ପଷ୍ଟ ହୁଏ କିମ୍ବା କଥା କହିବାରେ କଷ୍ଟ ହୁଏ।`
    );
  }

  // 4. STOMACH PAIN, ACIDITY, DIARRHEA, CONSTIPATION, NAUSEA
  if (/(stomach|abdomen|acidity|gas|indigestion|diarrhea|loose motion|constipation|vomiting|nausea|पेट दर्द|एसिडिटी|गैस|उल्टी|दस्त|ପେଟ ବିନ୍ଧା|ଗ୍ୟାସ|ବାନ୍ତି|ଝାଡା)/i.test(query)) {
    return formatResp(
      `🤢 **Digestive Care & Gastrointestinal Advice**

**1. Clinical Overview:**
Gastrointestinal symptoms (stomach ache, acidity, gas, nausea, or diarrhea) usually relate to dietary indiscretion, gastritis, food sensitivity, or mild enteritis.

**2. Management Guidelines:**
- 🍌 **B.R.A.T. Diet for Loose Motions/Nausea:** Stick to Bananas, Rice, Applesauce, and Toast.
- 🍶 **Probiotics & Fluids:** Take buttermilk, curd (yogurt), and ORS solution to restore gut electrolytes and flora.
- 🚫 **Avoid Triggers:** Stay away from spicy, fried, acidic foods, caffeine, and carbonated beverages.
- 🍵 **Warm Chamomile / Ajwain Water:** Warm water with carom seeds (ajwain) or cumin (jeera) helps soothe gas and bloating.

**3. 🚨 Consult a Healthcare Provider If:**
- Severe, localized sharp abdominal pain (especially lower right quadrant).
- Blood in stool or vomit.
- Inability to keep fluids down for over 12–24 hours.`,

      `🤢 **पेट दर्द, गैस, एसिडिटी और दस्त का उपचार**

**1. सामान्य कारण:**
पेट दर्द, एसिडिटी, बदहजमी या दस्त अक्सर खान-पान में गड़बड़ी, मसालेदार भोजन, इंफेक्शन या गैस की वजह से होते हैं।

**2. राहत के उपाय:**
- 🍌 **हल्का सुपाच्य भोजन:** दस्त या उल्टी में मूंग दाल खिचड़ी, केला, उबले चावल और टोस्ट खाएं।
- 🍶 **इलेक्ट्रोलाइट्स और छाछ:** शरीर में पानी की कमी न होने दें। छाछ, दही और ओआरएस (ORS) घोल लें।
- 🚫 **परहेज:** ज्यादा तीखा, तला हुआ, बाहर का खाना, चाय और कॉफी बंद करें।
- 🍵 **अजवाइन या जीरा पानी:** पेट में गैस और दर्द के लिए अजवाइन या जीरे का गुनगुना पानी पिएं।

**3. 🚨 डॉक्टर को तुरंत दिखाएं यदि:**
- पेट में अत्यधिक तेज और असहनीय दर्द हो।
- उल्टी या मल में खून के लक्षण दिखें।
- 12-24 घंटे तक लगातार उल्टी हो रही हो।`,

      `🤢 **ପେଟ ବିନ୍ଧା, ଗ୍ୟାସ ଏବଂ ଝାଡା ପାଇଁ ପରାମର୍ଶ**

**1. ସମ୍ଭାବ୍ୟ କାରଣ:**
ତେଲ-ମସଲା ଯୁକ୍ତ ଖାଦ୍ୟ, ଅଜୀର୍ଣ୍ଣ କିମ୍ବା ବାହାର ଖାଦ୍ୟ ଖାଇବା ଦ୍ୱାରା ପେଟ ବିନ୍ଧା, ଗ୍ୟାସ କିମ୍ବା ଝାଡା ହୋଇପାରେ।

**2. ପ୍ରତିକାର:**
- 🍌 **ସହଜ ପାଚକ ଖାଦ୍ୟ:** ଖିଚିଡ଼ି, କଦଳୀ, ଦହି-ଭାତ ଖାଆନ୍ତୁ।
- 🍶 **ORS ଓ ପାଣି:** ORS ଏବଂ ଘୋଳ ଦହି ପିଇ ଶରୀରରେ ଜଳୀୟ ଅଂଶ ବଜାୟ ରଖନ୍ତୁ।
- 🚫 **ତେଲ-ମସଲା ବନ୍ଦ କରନ୍ତୁ:** ଅତ୍ୟଧିକ ତେଲ, ରାଗ ଏବଂ ଚା'-କଫି ବର୍ଜନ କରନ୍ତୁ।

**3. 🚨 ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ନିଅନ୍ତୁ ଯଦି:**
- ପେଟରେ ଅସହ୍ୟ ଯନ୍ତ୍ରଣା ହୁଏ।
- ଝାଡା କିମ୍ବା ବାନ୍ତିରେ ରକ୍ତ ଦେଖାଯାଏ।`
    );
  }

  // 5. CHEST PAIN, SHORTNESS OF BREATH, HEART
  if (/(chest pain|shortness of breath|difficulty breathing|heart attack|palpitations|छाती में दर्द|सांस फूलना|ଛାତି ବିନ୍ଧା|ଶ୍ୱାସକ୍ରିୟା)/i.test(query)) {
    return formatResp(
      `🚨 **CRITICAL NOTICE REGARDING CHEST PAIN & BREATHING**

**1. Immediate Action Standard:**
If you or someone nearby is experiencing acute chest tightness, pain radiating to the left arm/jaw, or sudden severe difficulty breathing, **please call emergency services (102/108) or go to the nearest emergency room immediately.**

**2. Potential Non-Emergency Causes (To discuss with a doctor):**
- Acid reflux / Severe heartburn (GERD)
- Muscle strain in intercostal rib cage
- Anxiety or panic reaction
- Respiratory tract congestion

**3. Safety Recommendation:**
Do not attempt self-treatment for unresolved chest pain. Have an ECG and troponin evaluation at a medical facility.`,

      `🚨 **छाती में दर्द व सांस लेने में तकलीफ के लिए अत्यंत महत्वपूर्ण सूचना**

**1. आपातकालीन कदम:**
यदि आपको या किसी को छाती में तेज दबाव, बायीं बांह/जबड़े में जाता हुआ दर्द, या सांस लेने में भारी तकलीफ है, तो **तुरंत निकटतम अस्पताल के इमरजेंसी विभाग में जाएं या 108/102 नंबर पर कॉल करें।**

**2. अन्य संभावित कारण (जो जानलेवा नहीं हैं):**
- एसिडिटी/गैस का छाती में उठना (GERD)
- मांसपेशियों में खिंचाव
- अत्यधिक चिंता (Panic attack)

**3. सलाह:**
छाती के दर्द को कभी नजरअंदाज न करें। डॉक्टर से मिलकर ईसीजी (ECG) अवश्य करवाएं।`,

      `🚨 **ଛାତି ବିନ୍ଧା ଏବଂ ଶ୍ୱାସକ୍ରିୟାରେ କଷ୍ଟ ପାଇଁ ଜରୁରୀ ସୂଚନା**

**1. ଜରୁରୀ ପଦକ୍ଷେପ:**
ଯଦି ଛାତିରେ ତୀବ୍ର ଯନ୍ତ୍ରଣା, ବାମ ହାତକୁ ଯାଉଥିବା ଯନ୍ତ୍ରଣା କିମ୍ବା ପ୍ରବଳ ଶ୍ୱାସକ୍ରିୟାରେ କଷ୍ଟ ହେଉଛି, **ତୁରନ୍ତ ନିକଟସ୍ଥ ଡାକ୍ତରଖାନାକୁ ଯାଆନ୍ତୁ କିମ୍ବା 108 ଆମ୍ବୁଲାନ୍ସକୁ ଫୋନ୍ କରନ୍ତୁ।**

**2. ଅନ୍ୟ ସମ୍ଭାବ୍ୟ କାରଣ:**
- ଗ୍ୟାସ କିମ୍ବା ଏସିଡିଟି।
- ମାଂସପେଶୀର ଟାଣ।
- ଅତ୍ୟଧିକ ଚିନ୍ତା।`
    );
  }

  // 6. DIABETES, BLOOD SUGAR, GLUCOSE
  if (/(sugar|diabetes|glucose|hba1c|insulin|शुगर|डायबिटीज|मधुमेह|ସୁଗାର|ଡାଏବେଟିସ୍)/i.test(query)) {
    return formatResp(
      `🩸 **Diabetes & Blood Sugar Management Overview**

**1. Reference Range Guidelines:**
- **Fasting Glucose:** 70–99 mg/dL (Normal), 100–125 mg/dL (Prediabetes), 126+ mg/dL (Diabetes).
- **Post-Prandial (2 hrs after meal):** Under 140 mg/dL (Normal).
- **HbA1c Target:** Below 5.7% (Normal), 5.7–6.4% (Prediabetes), 6.5%+ (Diabetes).

**2. Dietary & Lifestyle Controls:**
- 🌾 **Complex Carbohydrates:** Choose oats, brown rice, millets, quinoa, and whole wheat over refined flour (maida) and white sugar.
- 🥗 **Fiber First:** Fill half your plate with non-starchy vegetables and leafy greens before eating carbs.
- 🚶 **Post-Meal Walks:** A 15-minute brisk walk after lunch and dinner helps prevent glucose spikes.
- 💧 **Hydration:** Avoid sugary beverages, fruit juices, and sodas; stick to plain water.

**3. Monitoring:**
Log fasting and post-meal glucose weekly and consult an Endocrinologist for medication management.`,

      `🩸 **ब्लड शुगर और डायबिटीज नियंत्रण के उपाय**

**1. सामान्य ब्लड शुगर रीडिंग:**
- **फास्टिंग (खाली पेट):** 70–99 mg/dL (सामान्य)
- **खाना खाने के 2 घंटे बाद:** 140 mg/dL से कम (सामान्य)
- **HbA1c:** 5.7% से कम (सामान्य)

**2. आहार और जीवनशैली में बदलाव:**
- 🌾 **लो-ग्लाइसेमिक आहार:** मैदा, चीनी, मीठी मिठाइयों से बचें। बाजरा, ओट्स, भूरा चावल (ब्राउन राइस) और हरी सब्जियां खाएं।
- 🥗 **फाइबर भरपूर लें:** भोजन में सलाद, खीरा और हरी पत्तेदार सब्जियां शामिल करें।
- 🚶 **टहलना:** रात और दोपहर के खाने के बाद 15-20 मिनट हल्की वॉक करें।
- 🚫 **मीठे पेय बंद करें:** कोल्ड ड्रिंक्स, पैकेज्ड जूस और चीनी वाली चाय बंद करें।

**3. सलाह:**
नियमित रूप से अपनी शुगर जांचें और अपने डॉक्टर द्वारा बताई गई दवाओं का समय पर सेवन करें।`,

      `🩸 **ବ୍ଲଡ୍ ସୁଗାର ଏବଂ ଡାଏବେଟିସ୍ ନିୟନ୍ତ୍ରଣ**

**1. ସାଧାରଣ ସୁଗାର ସ୍ତର:**
- **ଫାଷ୍ଟିଂ (ଖାଲି ପେଟ):** 70–99 mg/dL
- **ଖାଇବାର ୨ ଘଣ୍ଟା ପରେ:** 140 mg/dL ରୁ କମ୍

**2. ଖାଦ୍ୟ ଓ ନିୟମ:**
- 🌾 **ମିଠା ବର୍ଜନ କରନ୍ତୁ:** ଚିନି, ମଇଦା ଏବଂ ମିଠା ଦ୍ରବ୍ୟ ଖାଆନ୍ତୁ ନାହିଁ। ବାଜରା, ଓଟ୍ସ, ସବୁଜ ପରିବା ଖାଆନ୍ତୁ।
- 🥗 **ସଲାଡ୍ ଖାଆନ୍ତୁ:** ଭାତ ଖାଇବା ପୂର୍ବରୁ ସଲାଡ୍ ଖାଆନ୍ତୁ।
- 🚶 **ଚାଲିବା:** ଖାଇବା ପରେ ୧୫-୨୦ ମିନିଟ୍ ਚਾਲନ୍ତୁ।`
    );
  }

  // 7. BLOOD PRESSURE, HYPERTENSION
  if (/(blood pressure|bp|hypertension|high bp|low bp|ब्लड प्रेशर|बीपी|उच्च रक्तचाप|ବ୍ଲଡ୍ ପ୍ରେସର୍|ବିପି)/i.test(query)) {
    return formatResp(
      `🫀 **Blood Pressure (Hypertension / Hypotension) Guidance**

**1. BP Reference Classification:**
- **Optimal Normal:** Systolic < 120 mmHg and Diastolic < 80 mmHg (120/80).
- **Elevated / High BP:** Systolic 130+ mmHg or Diastolic 80+ mmHg.
- **Low BP:** Systolic < 90 mmHg or Diastolic < 60 mmHg.

**2. Actionable Management Steps:**
- 🧂 **Sodium Control:** Keep daily salt consumption below 1 teaspoon (approx 2,000mg sodium). Avoid processed snacks, papads, pickles.
- 🧘 **D.A.S.H. Diet:** Emphasize potassium-rich foods (bananas, spinach, sweet potatoes, coconut water).
- 🚴 **Regular Activity:** Perform 30 minutes of aerobic exercise (brisk walking, swimming, cycling) 5 days a week.
- 😴 **Stress Reduction & Sleep:** Aim for 7–8 hours of sound sleep; practice deep breathing exercises.

**3. Note:** Always record BP readings in a logbook for your physician.`,

      `🫀 **ब्लड प्रेशर (BP) नियंत्रण के उपाय**

**1. सामान्य बीपी का स्तर:**
- **सामान्य BP:** 120/80 mmHg
- **हाई बीपी (उच्च रक्तचाप):** 130/85 mmHg या उससे अधिक

**2. बीपी कंट्रोल करने के उपाय:**
- 🧂 **नमक कम करें:** दिन भर में 1 छोटी चम्मच से कम नमक खाएं। अचार, पापड़ और चिप्स से बचें।
- 🍌 **पोटेशियम युक्त आहार:** केला, पालक, नारियल पानी और ताजे फल खाएं।
- 🚴 **नियमित व्यायाम:** रोजाना 30 मिनट टहलें या योग करें।
- 🧘 **तनाव और नींद:** 7-8 घंटे की पूरी नींद लें और तनाव कम करें।

**3. सलाह:**
यदि बीपी लगातार 140/90 से ऊपर रहता है, तो डॉक्टर से परामर्श कर दवा शुरू करें।`,

      `🫀 **ବ୍ଲଡ୍ ପ୍ରେସର୍ (BP) ନିୟନ୍ତ୍ରଣ ପାଇଁ ପରାମର୍ଶ**

**1. ସାଧାରଣ BP ସ୍ତର:**
- 120/80 mmHg

**2. ନିୟନ୍ତ୍ରଣ ଉପାୟ:**
- 🧂 **ଲୁଣ କମାନ୍ତୁ:** ଖାଦ୍ୟରେ ଅତ୍ୟଧିକ ଲୁଣ, ଆଚାର ଏବଂ ପାମ୍ପଡ଼ ବର୍ଜନ କରନ୍ତୁ।
- 🍌 **ପରିବା ଓ ଫଳ:** କଦଳୀ, ପାଳଙ୍ଗ, ନଡ଼ିଆ ପାଣି ପିଅନ୍ତୁ।
- 🚴 **ବ୍ୟାୟାମ:** ଦୈନିକ ୩୦ ମିନିଟ୍ ଚାଲନ୍ତୁ।`
    );
  }

  // 8. REPORTS, BLOOD TEST, CBC, HEMOGLOBIN, PLATELETS
  if (/(report|cbc|blood test|hemoglobin|platelet|wbc|rbc|report analysis|रिपोर्ट|सीबीसी|रक्त जांच|हिमोग्लोबिन|ରିପୋର୍ଟ|ସିବିସି|ରକ୍ତ ପରୀକ୍ଷା)/i.test(query)) {
    return formatResp(
      `📊 **Understanding Your Blood Test / CBC Report**

**1. Key Biomarkers Explained:**
- **Hemoglobin (Hb):** Normal: 13.5–17.5 g/dL (Men), 12.0–15.5 g/dL (Women). Low Hb indicates Anemia.
- **Platelet Count:** Normal: 150,000–450,000 /µL. Essential for blood clotting.
- **WBC (White Blood Cells):** Normal: 4,500–11,000 /µL. Higher levels suggest body is fighting an active infection.
- **RBC / Hematocrit:** Reflects red cell volume and oxygen delivery capability.

**2. Nutrition for Healthy Cell Counts:**
- **To Boost Hemoglobin/RBC:** Eat iron-rich foods (spinach, beetroot, apples, pomegranate, lentils, dates, jaggery) alongside Vitamin C (lemons, amla) for absorption.
- **To Maintain Platelets:** Eat papaya leaf extract, kiwi fruit, green leafy vegetables, and maintain hydration.

**3. Next Steps:** Upload your test PDF/Image on our MediAI Report Analyzer page for a complete line-by-line automated breakdown!`,

      `📊 **सीबीसी और ब्लड रिपोर्ट को समझें**

**1. मुख्य पैरामीटर:**
- **हिमोग्लोबिन (Hb):** पुरुषों में 13.5–17.5 g/dL, महिलाओं में 12.0–15.5 g/dL। कम होना एनीमिया (खून की कमी) दर्शाता है।
- **प्लेटलेट्स (Platelets):** 1.5 लाख से 4.5 लाख। खून का थक्का जमने के लिए जरूरी हैं।
- **WBC (सफेद रक्त कोशिकाएं):** 4,500–11,000। बढ़ा हुआ स्तर संक्रमण (infection) की ओर इशारा करता है।

**2. हीमोग्लोबिन बढ़ाने के उपाय:**
- पालक, चुकंदर, अनार, खजूर, गुड़ और दालें खाएं। साथ ही नींबू/विटामिन C लें ताकि आयरन सही से सोखा जा सके।

**3. सलाह:**
पूरी रिपोर्ट के स्वचालित विश्लेषण के लिए हमारी साइट के "Upload Report" सेक्शन का उपयोग करें!`,

      `📊 **ରକ୍ତ ପରୀକ୍ଷା (CBC) ରିପୋର୍ଟ ବୁଝନ୍ତୁ**

**1. ମୁଖ୍ୟ ସୂଚକ:**
- **ହିମୋଗ୍ଲୋବିନ୍ (Hb):** ରକ୍ତରେ ଆଇରନ୍ ସ୍ତର। କମ୍ ଥିଲେ ଆନିମିଆ (ରକ୍ତହୀନତା) ହୁଏ।
- **ପ୍ଲେଟଲେଟ୍ସ:** ୧.୫ ଲକ୍ଷ ରୁ ୪.୫ ଲକ୍ଷ।

**2. ହିମୋଗ୍ଲୋବିନ୍ ବୃଦ୍ଧି ପାଇଁ ଖାଦ୍ୟ:**
- ପାଳଙ୍ଗ, ବିଟ୍, ଅନାର, ଖଜୁରୀ, ଲିମ୍ବୁ ପାଣି ଖାଆନ୍ତୁ।`
    );
  }

  // 9. DIET, WEIGHT LOSS, WEIGHT GAIN, NUTRITION
  if (/(diet|nutrition|weight loss|weight gain|fat|calories|vitamins|protein|आहार|वजन|पोषण|डायट|ଖାଦ୍ୟ|ଓଜନ)/i.test(query)) {
    return formatResp(
      `🥗 **Balanced Diet & Nutritional Guidance**

**1. The Balanced Plate Formula:**
- **50% Vegetables & Fiber:** Leafy greens, cucumbers, carrots, broccoli, sprouts.
- **25% Lean Protein:** Eggs, paneer, tofu, lentils/dal, chicken, fish, legumes.
- **25% Complex Carbohydrates:** Brown rice, millets (ragi, jowar), oats, whole wheat.

**2. Goals Specific Advice:**
- **For Weight Loss:** Create a moderate calorie deficit, eliminate sugary drinks, cut out fried items, and aim for 10,000 steps daily.
- **For Weight Gain:** Eat nutrient-dense calorie sources (nuts, seeds, peanut butter, avocados, milk, bananas, full-fat paneer) with resistance training.
- **Micronutrients:** Ensure adequate Vitamin D (morning sun / supplements) & B12.

**3. Hydration Rule:** Drink 35ml of water per kg of body weight daily.`,

      `🥗 **संतुलित आहार और पोषण संबंधी जानकारी**

**1. आदर्श थाली का नियम:**
- **50% सब्जियां और सलाद:** खीरा, गाजर, पालक, ब्रोकोली, अंकुरित अनाज।
- **25% प्रोटीन:** दालें, पनीर, सोयाबीन, अंडे, चिकन, मछली।
- **25% कॉम्प्लेक्स कार्ब्स:** बाजरा, ओट्स, ब्राउन राइस, गेहूं की रोटी।

**2. वजन घटाने के उपाय:**
- बाहर का तला-भुना और मीठा पूरी तरह बंद करें।
- रोजाना 8,000 से 10,000 कदम चलें।
- पर्याप्त पानी पिएं और रात का खाना हल्का रखें।`,

      `🥗 **ସ୍ୱାସ୍ଥ୍ୟକର ଖାଦ୍ୟ ଓ ପୋଷଣ ପରାମର୍ଶ**

**1. ସନ୍ତୁଳିତ ଖାଦ୍ୟ ଥାଳି:**
- ୫୦% ସବୁଜ ପରିବା ଓ ସଲାଡ୍।
- ୨୫% ପ୍ରୋଟିନ୍ (ଡାଲି, ଛେନା, ଅଣ୍ଡା)।
- ୨୫% ଶର୍କରା (ଭାତ, ରୁଟି)।

**2. ଓଜନ କମାଇବା ଉପାୟ:**
- ତେଲ-ଛଣା ଖାଦ୍ୟ ଓ ମିଠା ପାନୀୟ ବନ୍ଦ କରନ୍ତୁ।
- ପ୍ରତିଦିନ ୩୦-୪୦ ମିନିଟ୍ ବ୍ୟାୟାମ କରନ୍ତୁ।`
    );
  }

  // 10. MEDICATIONS, DOSAGE, PARACETAMOL
  if (/(medicine|tablet|syrup|dosage|paracetamol|painkiller|antibiotic|दवा|मेडिसिन|पैरासिटामोल|ଔଷଧ|ମେଡିସିନ୍)/i.test(query)) {
    return formatResp(
      `💊 **General Medication & Safety Guidelines**

**1. Essential Safety Rules:**
- **Always Consult a Doctor/Pharmacist:** Never start prescription antibiotics or corticosteroids without a valid doctor's prescription.
- **Complete Antibiotic Courses:** If prescribed antibiotics, complete the full duration even if symptoms improve early.
- **Take with Food:** Most anti-inflammatory medications (e.g., Ibuprofen, Paracetamol) should be taken after meals to prevent stomach irritation.

**2. Common OTC Info (Paracetamol):**
- Standard adult dose for mild fever/pain: 500mg or 650mg every 6 hours as needed (maximum 3,000mg/24 hrs). Avoid over-dosage to protect liver health.

**3. Disclaimer:** Always review your personal allergies and conditions with your healthcare provider.`,

      `💊 **दवाइयों के सुरक्षित उपयोग की जानकारी**

**1. महत्वपूर्ण नियम:**
- **डॉक्टर की सलाह अनिवार्य:** एंटीबायोटिक या गंभीर दवाएं बिना डॉक्टर की पर्ची के न लें।
- **कोर्स पूरा करें:** एंटीबायोटिक का कोर्स बीच में न छोड़ें।
- **खाने के बाद लें:** पेट में जलन से बचने के लिए दवाएं (जैसे पैरासिटामोल, दर्द निवारक) भोजन के बाद लें।

**2. पैरासिटामोल जानकारी:**
- वयस्क बुखार/दर्द के लिए 500mg दवा ले सकते हैं। 24 घंटे में 3000mg से अधिक न लें।`,

      `💊 **ଔଷଧ ବ୍ୟବହାରର ସାବଧାନତା**

**1. ମୁଖ୍ୟ ନିୟମ:**
- ଡାକ୍ତରଙ୍କ ବିନା ପରାମର୍ଶରେ ଏଣ୍ଟିବାୟୋଟିକ୍ସ ଖାଆନ୍ତୁ ନାହିଁ।
- ଔଷଧ ସଦାସର୍ବଦା ଖାଇବା ପରେ ହିଁ ଗ୍ରହଣ କରନ୍ତୁ।`
    );
  }

  // 11. JOINT PAIN, KNEE PAIN, BACK PAIN, ARTHRITIS
  if (/(joint|knee|bone|arthritis|back pain|muscle ache|pain|दर्द|घुटने|जोड़ों|ଗୋଡ|ଅଣ୍ଟା)/i.test(query)) {
    return formatResp(
      `🦴 **Clinical Advice for Joint, Knee & Muscle Pain**

**1. Potential Causes:**
Joint and knee pain can stem from ligament strain, cartilage wear (osteoarthritis), gout (uric acid build-up), Vitamin D/Calcium deficiency, or muscular inflammation.

**2. Relief & Management:**
- 🧊 **R.I.C.E. Protocol:** Rest the joint, Ice/Cold compresses for acute pain (20 mins), Compress with elastic bandage, Elevate.
- 🧘 **Low-Impact Exercise:** Swimming, stationary cycling, and gentle isometric quadriceps strengthening exercises help support the knees without impact.
- ☀️ **Nutritional Support:** Ensure adequate Calcium and Vitamin D3 intake (dairy, sunlight, or doctor-recommended supplements).
- 🦶 **Supportive Footwear:** Wear cushioned, supportive shoes to minimize knee impact.

**3. 🚨 Consult an Orthopedic Doctor If:**
- Inability to bear weight on the leg or walk.
- Visible severe swelling, redness, or heat in the joint.
- Pain accompanied by fever.`,

      `🦴 **जोड़ों, घुटनों और मांसपेशियों के दर्द का उपचार**

**1. संभावित कारण:**
घुटनों और जोड़ों के दर्द का मुख्य कारण कार्टिलेज का घिसना (ऑस्टियोआर्थराइटिस), यूरिक एसिड बढ़ना, विटामिन डी की कमी या मांसपेशियों में खिंचाव हो सकता है।

**2. राहत के उपाय:**
- 🧊 **ठंडी/गर्म सिकाई:** दर्द और सूजन कम करने के लिए बर्फ या गर्म पानी की सिकाई करें।
- 🧘 **हल्का व्यायाम:** घुटनों पर दबाव डाले बिना हल्की स्ट्रेचिंग और साइकिलिंग करें।
- ☀️ **विटामिन D और कैल्शियम:** दूध, दही, सुबह की धूप लें ताकि हड्डियां मजबूत रहें।
- 👟 **सही जूते:** चलने के लिए आरामदायक और गद्देदार जूते पहनें।

**3. 🚨 डॉक्टर को तुरंत दिखाएं यदि:**
- पैर पर वजन रखकर चलने में असमर्थ हों।
- जोड़ों में बहुत ज्यादा सूजन, लालिमा या तेज बुखार हो।`,

      `🦴 **ଗୋଡ, ଆଣ୍ଠୁ ଏବଂ ମାଂସପେଶୀ ବିନ୍ଧା ପାଇଁ ପରାମର୍ଶ**

**1. ସମ୍ଭାବ୍ୟ କାରଣ:**
ଭିଟାମିନ୍ ଡି ର ଅଭାବ, କ୍ୟାଲସିୟମ୍ କମିବା କିମ୍ବା ଆଣ୍ଠୁ ବ୍ୟାଥା ଯୋଗୁଁ ଯନ୍ତ୍ରଣା ହୁଏ।

**2. ଉପଚାର:**
- 🧊 **ସେକ:** ଉଷୁମ ପାଣି କିମ୍ବା ବରଫ ସେକ ଦିଅନ୍ତୁ।
- ☀️ **କ୍ୟାଲସିୟମ୍ ଓ ଭିଟାମିନ୍ ଡି:** କ୍ଷୀର, ଦହି ଏବଂ ସକାଳ ଖରା ନିଅନ୍ତୁ।
- 🧘 **ବିଶ୍ରାମ:** ଆଣ୍ଠୁ ଉପରେ ଚାପ ପକାନ୍ତୁ ନାହିଁ।`
    );
  }

  // 12. THYROID, TSH, T3, T4
  if (/(thyroid|tsh|t3|t4|hypothyroid|hyperthyroid|थायराइड|ଥାଇରଏଡ୍)/i.test(query)) {
    return formatResp(
      `🦋 **Thyroid Health & TSH Assessment**

**1. Standard TSH Reference Ranges:**
- Normal Adult TSH: 0.4 – 4.5 µIU/mL.
- **High TSH (>4.5):** Indicates Hypothyroidism (underactive thyroid -> weight gain, fatigue, cold intolerance).
- **Low TSH (<0.4):** Indicates Hyperthyroidism (overactive thyroid -> weight loss, anxiety, rapid heartbeat).

**2. Dietary & Management Tips:**
- 🥗 **Selenium & Zinc:** Consume Brazil nuts, pumpkin seeds, whole grains, and eggs.
- 🧂 **Iodized Salt:** Use adequately iodized salt in daily cooking.
- 🥦 **Goitrogens Precaution:** Cook cruciferous vegetables (cabbage, cauliflower, broccoli) thoroughly before eating.
- ⏰ **Medication Timing:** Take Levothyroxine on an empty stomach in the early morning with water, 30–60 minutes before breakfast.`,

      `🦋 **थायराइड (TSH) स्वास्थ्य जानकारी**

**1. सामान्य TSH स्तर:**
- सामान्य TSH: 0.4 – 4.5 µIU/mL
- **बढ़ा TSH (>4.5):** हाइपोथायरायडिज्म (सुस्ती, वजन बढ़ना, ठंड लगना)
- **घटा TSH (<0.4):** हाइपरथायरायडिज्म (वजन घटना, दिल की धड़कन तेज होना)

**2. आहार और देखभाल:**
- ⏰ **दवा का सही समय:** थायराइड की दवा (Thyronorm/Levothyroxine) सुबह खाली पेट पानी के साथ लें और 45 मिनट तक कुछ न खाएं।
- 🥗 **पोषक तत्व:** कद्दू के बीज, अंडे, और सही मात्रा में आयोडीन युक्त नमक खाएं।`,

      `🦋 **ଥାଇରଏଡ୍ (TSH) ପାଇଁ ସ୍ୱାସ୍ଥ୍ୟ ପରାମର୍ଶ**

**1. ସାଧାରଣ TSH ସ୍ତର:** 0.4 – 4.5 µIU/mL
**2. ଔଷଧ ସମୟ:** ସକାଳୁ ଖାଲି ପେଟରେ ଔଷଧ ଖାଆନ୍ତୁ।`
    );
  }

  // 13. SKIN, RASH, ITCHING, ALLERGY
  if (/(skin|rash|itching|allergy|hives|acne|eczema|त्वचा|खुजली|एलर्जी|ଚର୍ମ|ଆଲର୍ଜି)/i.test(query)) {
    return formatResp(
      `🧴 **Skin Health & Allergy Care Guidelines**

**1. Common Triggers:**
Skin itching and rashes often result from contact dermatitis, food/environmental allergies, dryness, eczema, or fungal/bacterial irritation.

**2. Soothing Home Measures:**
- 🧊 **Cold Compress:** Apply a cool, damp cloth to relieve itching.
- 🧴 **Moisturize:** Apply fragrance-free moisturizer or aloe vera gel immediately after bathing.
- 🧼 **Gentle Cleansing:** Avoid harsh soaps, hot water, and synthetic clothing. Wear loose cotton.
- 🚫 **Do Not Scratch:** Scratching increases risk of secondary bacterial skin infection.

**3. Consult a Dermatologist If:**
- Rash spreads rapidly, forms blisters, or is extremely painful.
- Accompanied by facial swelling or difficulty breathing (anaphylaxis alert!).`,

      `🧴 **त्वचा की एलर्जी और खुजली के उपाय**

**1. सामान्य कारण:**
त्वचा में खुजली या लाल चकत्ते किसी चीज की एलर्जी, सूखापन (ड्राई स्किन), या इंफेक्शन के कारण हो सकते हैं।

**2. राहत के उपाय:**
- 🧊 **ठंडी पट्टी:** खुजली वाली जगह पर ठंडे पानी की पट्टी रखें।
- 🧴 **एलोवेरा और मॉइस्चराइज़र:** त्वचा पर बिना खुशबू वाला मॉइस्चराइज़र या एलोवेरा जेल लगाएं।
- 👕 **सूती कपड़े:** ढीले सूती कपड़े पहनें और ज्यादा गर्म पानी से न नहाएं।
- 🚫 **खुजलाएं नहीं:** नाखून से खुजलाने पर इंफेक्शन बढ़ सकता है।`,

      `🧴 **ଚର୍ମ ଆଲର୍ଜି ଏବଂ କୁଣ୍ଡାଇ ହେବା ପାଇଁ ଉପଚାର**

**1. ଉପଚାର:**
- 🧴 **ଆଲୋଭେରା ଗେଲ୍:** ତ୍ୱଚାରେ ଆଲୋଭେରା ଗେଲ୍ କିମ୍ବା ମୋଇଶ୍ଚରାଇଜର୍ ଲଗାନ୍ତୁ।
- 👕 **ସୂତା ଲୁଗା:** ସୂତା ଲୁଗା ପିନ୍ଧନ୍ତୁ ଏବଂ ଗରମ ପାଣି ବ୍ୟବହାର କମାନ୍ତୁ।`
    );
  }

  // 14. GENERIC MEDICAL / UNKNOWN QUERY FALLBACK
  // Extract key terms from the prompt to make the output highly contextual!
  const words = query
    .replace(/[^\w\s\u0900-\u097F\u0B00-\u0B7F]/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3 && !["what", "how", "why", "when", "does", "give", "tell", "about", "have", "with", "this", "that", "from", "should"].includes(w));

  const topicStr = words.length > 0 ? words.slice(0, 3).join(", ") : "your health topic";

  return formatResp(
    `🩺 **Clinical Guidance on "${topicStr}"**

**1. Clinical Overview:**
Regarding your query about **${userMessage.trim()}**, here is key medical context:
- It is important to evaluate any symptoms or health inquiries in relation to your overall medical background, age, lifestyle, and duration of symptoms.

**2. Actionable Health Recommendations:**
- 💧 **Hydration & Rest:** Ensure adequate daily water intake (2.5L+) and restful 7-8 hours of sleep.
- 🥗 **Balanced Nutrition:** Eat clean, unprocessed foods rich in natural fiber, antioxidants, and lean protein.
- 📝 **Symptom Log:** Keep track of when symptoms occur, their severity, and any triggering factors.

**3. Recommended Next Steps:**
If you have persistent discomfort, abnormal test readings, or worsening symptoms, please consult a registered medical practitioner for a personalized diagnostic test and clinical evaluation.`,

    `🩺 **"${topicStr}" पर चिकित्सीय मार्गदर्शन**

**1. विषय का विश्लेषण:**
आपके प्रश्न **"${userMessage.trim()}"** के संदर्भ में प्रमुख चिकित्सीय जानकारी:
- किसी भी स्वास्थ्य लक्षण को अपनी दिनचर्या, आयु और लक्षणों की अवधि के आधार पर समझना महत्वपूर्ण है।

**2. प्रमुख स्वास्थ्य सलाह:**
- 💧 **पर्याप्त जल एवं विश्राम:** रोजाना 2.5-3 लीटर पानी पिएं और 7-8 घंटे की नींद लें।
- 🥗 **पौष्टिक आहार:** ताजा और सुपाच्य भोजन लें, ज्यादा तेल-मसाले से बचें।
- 📝 **लक्षणों का रिकॉर्ड रखें:** ध्यान दें कि लक्षण कब और कितने समय से महसूस हो रहे हैं।

**3. डॉक्टर की परामर्श:**
यदि समस्या बनी रहती है, तो सटीक जांच व उपचार के लिए अपने निकटतम डॉक्टर से संपर्क करें।`,

    `🩺 **"${topicStr}" ପାଇଁ ସ୍ୱାସ୍ଥ୍ୟ ପରାମର୍ଶ**

**1. ସୂଚନା:**
ଆପଣଙ୍କର ପ୍ରଶ୍ନ **"${userMessage.trim()}"** ସମ୍ବନ୍ଧୀୟ ମୁଖ୍ୟ ଡାକ୍ତରୀ ସୂଚନା:
- ସ୍ୱାସ୍ଥ୍ୟଗତ ସମସ୍ୟାର ସଠିକ୍ ଆକଳନ ପାଇଁ ଲକ୍ଷଣର ସମୟସୀମା ଏବଂ ଜୀବନଶୈଳୀକୁ ଧ୍ୟାନ ଦେବା ଆବଶ୍ୟକ।

**2. ସ୍ୱାସ୍ଥ୍ୟ ନିୟମ:**
- 💧 **ଜଳପାନ ଓ ବିଶ୍ରାମ:** ଯଥେଷ୍ଟ ପାଣି ପିଅନ୍ତୁ ଏବଂ ୭-୮ ଘଣ୍ଟା ଶୋଅନ୍ତୁ।
- 🥗 **ସନ୍ତୁଳିତ ଆହାର:** ସ୍ୱାସ୍ଥ୍ୟକର ଖାଦ୍ୟ ଖାଆନ୍ତୁ।

**3. ଡାକ୍ତରଙ୍କ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ ଯଦି ସମସ୍ୟା ରହେ।**`
  );
}

module.exports = {
  generateSmartChatFallback
};
