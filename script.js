// Translations
let translations = {
  en: {
    diagnosisHeading: "Corn Disease Diagnosis",
    symptomLabel: "Select Symptoms:",
    uploadLabel: "Upload Corn Image:",
    symptoms: {
      yellow: "Yellowing leaves with brown spots",
      roots: "Wilting or decaying roots",
      rust: "Orange or rust-colored pustules on leaves",
      smut: "Black powdery masses in ears or tassels"
    }
  },
  mr: {
    diagnosisHeading: "मका रोग निदान",
    symptomLabel: "लक्षणे निवडा:",
    uploadLabel: "मका प्रतिमा अपलोड करा:",
    symptoms: {
      yellow: "पिवळसर पाने, तपकिरी ठिपके",
      roots: "मुळे सडणे किंवा विळंबणे",
      rust: "पानांवर टोपटी रंगाची चकटी",
      smut: "कांद्या किंवा टॅसल्समध्ये काळे पावडर प्रमाण"
    }
  },
  hi: {
    diagnosisHeading: "मकई रोग निदान",
    symptomLabel: "लक्षण चुनें:",
    uploadLabel: "मकई की तस्वीर अपलोड करें:",
    symptoms: {
      yellow: "पीली पत्तियां और भूरे धब्बे",
      roots: "जड़ें मुरझाना या सड़ना",
      rust: "पत्तियों पर जंग के रंग के धब्बे",
      smut: "भुट्टे या टैसल में काला पाउडर"
    }
  }
};

// Initialize symptoms
function changeLanguage() {
  const lang = document.getElementById("languageSelect").value;
  document.getElementById("diagnosisHeading").innerText = translations[lang].diagnosisHeading;
  document.getElementById("symptomLabel").innerText = translations[lang].symptomLabel;
  document.getElementById("uploadLabel").innerText = translations[lang].uploadLabel;

  const select = document.getElementById("symptomSelect");
  select.innerHTML = '';
  for (const key in translations[lang].symptoms) {
    const opt = document.createElement("option");
    opt.value = key;
    opt.text = translations[lang].symptoms[key];
    select.add(opt);
  }
}

// Diagnose function
function diagnose() {
  const symptom = document.getElementById("symptomSelect").value;
  let disease = "", solution = "";
  switch(symptom){
    case "yellow": disease="Leaf Blight"; solution="Use fungicide and rotate crops."; break;
    case "roots": disease="Root Rot"; solution="Improve drainage and apply fungicide."; break;
    case "rust": disease="Common Rust"; solution="Use resistant varieties and fungicide."; break;
    case "smut": disease="Corn Smut"; solution="Remove infected plants and use fungicide."; break;
  }
  document.getElementById("result").innerHTML = `<h3>Disease Detected: ${disease}</h3><p>Solution: ${solution}</p>`;
}

// Download PDF
function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const resultDiv = document.getElementById("result");

  if(!resultDiv.innerText){ alert("Please diagnose first!"); return; }

  doc.text("CornGuard - Diagnosis Report",10,10);
  doc.text(resultDiv.innerText,10,20);

  const file = document.getElementById("imageUpload").files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = function(e){
      doc.addImage(e.target.result,"JPEG",10,40,80,60);
      doc.save("CornGuard_Report.pdf");
    }
    reader.readAsDataURL(file);
  } else {
    doc.save("CornGuard_Report.pdf");
  }
}

// Initialize default language
window.onload = changeLanguage;
