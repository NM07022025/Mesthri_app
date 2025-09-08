import React, { useState } from "react";

// Example service data with translations
const servicesData = [
  {
    key: "painting",
    en: { name: "Painting", desc: "Professional wall and ceiling painting." },
    hi: { name: "पेंटिंग", desc: "पेशेवर दीवार और छत की पेंटिंग।" },
    te: { name: "పెయింటింగ్", desc: "ప్రొఫెషనల్ గోడ మరియు పైకప్పు పెయింటింగ్." },
  },
  {
    key: "plumbing",
    en: { name: "Plumbing", desc: "Expert plumbing and repairs." },
    hi: { name: "प्लंबिंग", desc: "विशेषज्ञ प्लंबिंग और मरम्मत।" },
    te: { name: "ప్లంబింగ్", desc: "నిపుణుల ప్లంబింగ్ మరియు మరమ్మతులు." },
  },
  // Add more services here
];

const languages = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "te", label: "తెలుగు" },
];

export default function Services() {
  const [lang, setLang] = useState("en");

  return (
    <div className="min-h-screen bg-blue-50 px-8 py-8">
      <div className="flex flex-col items-start mb-8">
        <select
          value={lang}
          onChange={e => setLang(e.target.value)}
          className="px-4 py-2 rounded-lg border border-blue-300 bg-white text-blue-800 font-semibold mb-2"
        >
          {languages.map(l => (
            <option key={l.code} value={l.code}>{l.label}</option>
          ))}
        </select>
        <span className="text-blue-700 text-sm">Select the desired language</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead>
            <tr>
              <th className="py-3 px-6 text-left text-blue-700 font-bold border-b border-blue-200">Service Name</th>
              <th className="py-3 px-6 text-left text-blue-700 font-bold border-b border-blue-200">Description</th>
            </tr>
          </thead>
          <tbody>
            {servicesData.map(service => (
              <tr key={service.key}>
                <td className="py-3 px-6 border-b border-blue-100 text-blue-800 font-semibold">{service[lang].name}</td>
                <td className="py-3 px-6 border-b border-blue-100 text-blue-700">{service[lang].desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}