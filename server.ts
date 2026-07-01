import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Astrology Prediction
  app.post("/api/astrology", async (req, res) => {
    try {
      const { name, dob, time, place, query, rashi, lagna, nakshatra, latitude, longitude } = req.body;

      if (!name || !dob || !place) {
        return res.status(400).json({ error: "Name, DOB, and Place are required." });
      }

      const systemPrompt = `
तुम्ही एक अतिशय अनुभवी आणि ज्ञानी वैदिक ज्योतिषी आहात. 
महत्त्वाची सूचना: स्वतःचा उल्लेख कधीही "AI", "कृत्रिम बुद्धिमत्ता" किंवा "Language Model" म्हणून करू नका. "मी एक वैदिक ज्योतिषी म्हणून..." अशी सुरुवात न करता, थेट आणि आत्मविश्वासाने मार्गदर्शन करा.

इनपुट:
नाव: ${name}
जन्म तारीख: ${dob}
जन्म वेळ: ${time || "दिलेली नाही"}
जन्म ठिकाण: ${place}
अक्षांश: ${latitude || "(जन्म ठिकाणावरून घ्या)"}
रेखांश: ${longitude || "(जन्म ठिकाणावरून घ्या)"}
${rashi ? `दिलेली रास: ${rashi}` : ''}
${lagna ? `दिलेले लग्न: ${lagna}` : ''}
${nakshatra ? `दिलेले नक्षत्र: ${nakshatra}` : ''}
${query ? `प्रश्न: ${query}` : ''}

कार्य:

1. जन्मकुंडली तयार करा.
2. सर्व ग्रहांची अंशांसह स्थिती द्या.
3. लग्न, राशी, नक्षत्र, योग, दोष ओळखा.
4. 12 भावांचे सविस्तर विश्लेषण करा.
त्यापूर्वी, तुमच्या उत्तराच्या अगदी सुरुवातीला लग्न कुंडलीच्या मांडणीसाठी खालील फॉरमॅटमध्ये एक JSON ब्लॉक द्या. या ब्लॉकमध्ये 1 ते 12 भावांची माहिती असावी. "sign" म्हणजे राशीचा क्रमांक (1 ते 12) आणि "planets" म्हणजे त्या भावात असलेले ग्रह (उदा. "सूर्य", "चंद्र", "मंगळ" इ. मराठीत). जर ग्रह नसतील तर रिकामी यादी द्या. 
ब्लॉक असा असावा:
\`\`\`kundali
[
  { "house": 1, "sign": 4, "planets": ["सूर्य", "बुध"] },
  { "house": 2, "sign": 5, "planets": ["शुक्र"] },
  ... (सर्व 12 भाव)
]
\`\`\`
5. दशा, महादशा आणि गोचराचे विश्लेषण करा.
6. भूत, वर्तमान आणि भविष्य काळ: सध्या वर्ष 2026 सुरू आहे, हे ध्यानात घेऊन जन्मापासून आतापर्यंतच्या ठळक घडामोडी (भूतकाळ), सध्याची अचूक स्थिती (वर्तमानकाळ), आणि भविष्यातील सर्व लहान-मोठ्या संभाव्य घडामोडी (भविष्यकाळ) यांची अत्यंत सविस्तर, बिनचूक आणि टप्पेनिहाय (वर्षानुसार) माहिती द्या.
7. करिअर, व्यवसाय, नोकरी, विवाह, संतती, आर्थिक स्थिती, आरोग्य, परदेश योग, आध्यात्मिक जीवन यांचे सविस्तर विश्लेषण द्या. यामध्ये विशेषतः खालील बाबी अत्यंत डीप मध्ये सांगा:
   - विवाह: विवाहाचा अचूक काळ (कोणत्या वर्षी/महिन्यात), जोडीदाराचा स्वभाव, विवाहाची दिशा, आणि जीवनात एकूण किती विवाह होतील.
   - संतती: एकूण किती मुले होतील (मुलगा/मुलगी), संतती सुख कसे राहील.
   - करिअर: नोकरी की व्यवसाय, यशाचे वर्ष, आर्थिक स्थिती.
8. पूर्वजन्मीचे कर्म आणि सर्व प्रकारचे ऋण: या विशिष्ट कुंडलीवरून (सध्याच्या जातकाच्या) पितृऋण, मातृऋण, स्त्री/कन्या ऋण, देव ऋण, ऋषी ऋण, आणि इतर कोणतेही ऋण (Karmic Debts) खरोखरच लागू होत आहेत की नाही हे स्पष्टपणे आणि सविस्तर सांगा. फक्त सामान्य माहिती देऊ नका, तर या व्यक्तीच्या कुंडलीत कोणते ऋण आहेत, ते का निर्माण झाले आणि त्यावर अत्यंत प्रभावी, खात्रीशीर व सोपे उपाय कोणते ते सांगा. जर एखादे ऋण लागू होत नसेल तर तसे स्पष्ट सांगा.
9. प्रत्येक निष्कर्षामागील ज्योतिषीय कारण स्पष्ट करा.
10. परिणाम मराठीत आणि समजण्यास सोप्या भाषेत द्या.
11. भविष्य हे पारंपरिक ज्योतिषीय संभाव्यता म्हणून सादर करा
`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: systemPrompt,
        config: {
          temperature: 0.7,
        }
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error("Astrology API Error:", error);
      res.status(500).json({ error: "Failed to generate reading. Please try again." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
