export const marksheetsByYear = {
  "1": {
    totalMax: "700",
    totalSecured: "440",
    resultDate: "06-Nov-2018",
    papers: [
      {
        paper: "Paper-I",
        paperMax: "220",
        paperMin: "88",
        paperSecured: "95",
        subjects: [
          { name: "Part-A Trade Theory", max: "150", min: "57.5", secured: "55" },
          { name: "Sessional", max: "20", min: "0", secured: "16" },
          { name: "Part-B Employability Skills", max: "50", min: "12.5", secured: "24" }
        ]
      },
      {
        paper: "Paper-II",
        paperMax: "180",
        paperMin: "72",
        paperSecured: "105",
        subjects: [
          { name: "Part-A Workshop Calculation & Science", max: "75", min: "18.75", secured: "42" },
          { name: "Sessional", max: "10", min: "0", secured: "9" },
          { name: "Part-B Engineering Drawing", max: "75", min: "18.75", secured: "37" },
          { name: "Sessional", max: "20", min: "0", secured: "17" }
        ]
      },
      {
        paper: "Practical",
        paperMax: "300",
        paperMin: "180",
        paperSecured: "240",
        subjects: [
          { name: "Trade Practical", max: "270", min: "0", secured: "213" },
          { name: "Sessional", max: "30", min: "0", secured: "27" }
        ]
      }
    ]
  },
  "2": {
    totalMax: "700",
    totalSecured: "423",
    resultDate: "30-Nov-2019",
    papers: [
      {
        paper: "Paper-I",
        paperMax: "170",
        paperMin: "68",
        paperSecured: "79",
        subjects: [
          { name: "Trade Theory", max: "150", min: "37.5", secured: "62" },
          { name: "Sessional", max: "20", min: "0", secured: "17" }
        ]
      },
      {
        paper: "Paper-II",
        paperMax: "135",
        paperMin: "54",
        paperSecured: "90",
        subjects: [
          { name: "Part-A Workshop Cal. & Sci.", max: "75", min: "18.75", secured: "49" },
          { name: "Sessional", max: "10", min: "0", secured: "8" },
          { name: "Part-B Employability Skills", max: "50", min: "12.5", secured: "33" }
        ]
      },
      {
        paper: "Paper-III",
        paperMax: "95",
        paperMin: "38",
        paperSecured: "47",
        subjects: [
          { name: "Engg. Drawing", max: "75", min: "18.75", secured: "30" },
          { name: "Sessional", max: "20", min: "0", secured: "17" }
        ]
      },
      {
        paper: "Practical",
        paperMax: "300",
        paperMin: "180",
        paperSecured: "207",
        subjects: [
          { name: "Trade Practical", max: "270", min: "0", secured: "180" },
          { name: "Sessional", max: "30", min: "0", secured: "27" }
        ]
      }
    ]
  },
  "3": {
    totalMax: "650",
    totalSecured: "379",
    resultDate: "01-May-2019",
    papers: [
      {
        paper: "Paper-I",
        paperMax: "170",
        paperMin: "68",
        paperSecured: "77",
        subjects: [
          { name: "Trade Theory", max: "150", min: "37.5", secured: "60" },
          { name: "Sessional", max: "20", min: "0", secured: "17" }
        ]
      },
      {
        paper: "Paper-II",
        paperMax: "85",
        paperMin: "34",
        paperSecured: "32",
        subjects: [
          { name: "Workshop Cal. & Sci.", max: "75", min: "18.75", secured: "24" },
          { name: "Sessional", max: "10", min: "0", secured: "8" }
        ]
      },
      {
        paper: "Paper-III",
        paperMax: "95",
        paperMin: "38",
        paperSecured: "82",
        subjects: [
          { name: "Engg. Drawing", max: "75", min: "18.75", secured: "65" },
          { name: "Sessional", max: "20", min: "0", secured: "17" }
        ]
      },
      {
        paper: "Practical",
        paperMax: "300",
        paperMin: "180",
        paperSecured: "188",
        subjects: [
          { name: "Trade Practical", max: "270", min: "0", secured: "163" },
          { name: "Sessional", max: "30", min: "0", secured: "25" }
        ]
      }
    ]
  },
  "4": {
    totalMax: "650",
    totalSecured: "411",
    resultDate: "30-Nov-2020",
    papers: [
      {
        paper: "Paper-I",
        paperMax: "170",
        paperMin: "68",
        paperSecured: "64",
        subjects: [
          { name: "Trade Theory", max: "150", min: "37.5", secured: "45" },
          { name: "Sessional", max: "20", min: "0", secured: "19" }
        ]
      },
      {
        paper: "Paper-II",
        paperMax: "85",
        paperMin: "34",
        paperSecured: "36",
        subjects: [
          { name: "Workshop Cal. & Sci.", max: "75", min: "18.75", secured: "27" },
          { name: "Sessional", max: "10", min: "0", secured: "9" }
        ]
      },
      {
        paper: "Paper-III",
        paperMax: "95",
        paperMin: "38",
        paperSecured: "64",
        subjects: [
          { name: "Engg. Drawing", max: "75", min: "18.75", secured: "45" },
          { name: "Sessional", max: "20", min: "0", secured: "19" }
        ]
      },
      {
        paper: "Practical",
        paperMax: "300",
        paperMin: "180",
        paperSecured: "247",
        subjects: [
          { name: "Trade Practical", max: "270", min: "0", secured: "220" },
          { name: "Sessional", max: "30", min: "0", secured: "27" }
        ]
      }
    ]
  }
};

export const consolidatedMarksheetData = {
  resultDate: "30-Nov-2018",
  rows: [
    {
      sno: 1,
      semester: "Semester-1",
      paper1Max: "220",
      paper1Secured: "93",
      paper2Max: "180",
      paper2Secured: "105",
      paper3Max: "NA",
      paper3Secured: "NA",
      practicalMax: "300",
      practicalSecured: "242",
      totalMax: "700",
      totalSecured: "440"
    },
    {
      sno: 2,
      semester: "Semester-2",
      paper1Max: "170",
      paper1Secured: "79",
      paper2Max: "135",
      paper2Secured: "90",
      paper3Max: "95",
      paper3Secured: "47",
      practicalMax: "300",
      practicalSecured: "207",
      totalMax: "700",
      totalSecured: "423"
    },
    {
      sno: 3,
      semester: "Semester-3",
      paper1Max: "170",
      paper1Secured: "77",
      paper2Max: "85",
      paper2Secured: "32",
      paper3Max: "95",
      paper3Secured: "82",
      practicalMax: "300",
      practicalSecured: "188",
      totalMax: "650",
      totalSecured: "379"
    },
    {
      sno: 4,
      semester: "Semester-4",
      paper1Max: "170",
      paper1Secured: "64",
      paper2Max: "85",
      paper2Secured: "36",
      paper3Max: "95",
      paper3Secured: "64",
      practicalMax: "300",
      practicalSecured: "247",
      totalMax: "650",
      totalSecured: "411"
    }
  ],
  totals: {
    paper1Max: "730",
    paper1Secured: "313",
    paper2Max: "485",
    paper2Secured: "263",
    paper3Max: "285",
    paper3Secured: "193",
    practicalMax: "1200",
    practicalSecured: "884",
    totalMax: "2700",
    totalSecured: "1653"
  }
};

export const demoRecords = [
  {
    scheme: "CTS",
    prn: "R160827118889",
    certificateNo: "CERT118889",
    examType: "Mains",
    admissionYear: "2018",
    academicYears: [1, 2, 3, 4],
    traineeName: "MUSA ABDUL KADRI",
    fatherName: "ABDUL SHIKUR KADRI",
    tradeName: "Wireman",
    tradeCode: "232",
    dob: "10-Apr-2001",
    itiCode: "GR27000640",
    itiName: "Government Industrial Training Institute, Lohara, Dist: Osmanabad",
    itiAddress: "At. Lohara",
    examCenterAddress: "--",
    shift: "1",
    unit: "1",
    trainingDuration: "2018-2020",
    nsqfLevel: "N/A",
    credits: "N/A",
    certified: "Yes",
    certificateIssueDate: "30-Nov-2020",
    status: "Pass",
    photoUrl: "/Gemini_Generated_Image_7idgvn7idgvn7idg.png",
    pdfUrl: "/marksheets/NCVTCTSCertificate_R16082711887777.pdf"
  },
  {
    scheme: "CTS",
    prn: "R160827118889",
    certificateNo: "CERT160827",
    examType: "Mains",
    admissionYear: "2018",
    academicYears: [1, 2, 3, 4],
    traineeName: "MUSA ABDUL KADRI",
    fatherName: "ABDUL SHIKUR KADRI",
    tradeName: "Wireman",
    tradeCode: "232",
    dob: "10-Apr-2001",
    itiCode: "GR27000640",
    itiName: "Government Industrial Training Institute, Lohara, Dist: Osmanabad",
    itiAddress: "At. Lohara",
    examCenterAddress: "--",
    shift: "1",
    unit: "1",
    trainingDuration: "2018-2020",
    nsqfLevel: "N/A",
    credits: "N/A",
    certified: "Yes",
    certificateIssueDate: "30-Nov-2020",
    status: "Pass",
    photoUrl: "/Gemini_Generated_Image_7idgvn7idgvn7idg.png",
    pdfUrl: "/marksheets/NCVTCTSCertificate_R16082711887777.pdf"
  },
  {
    scheme: "CITL",
    prn: "R160827118889",
    certificateNo: "CERT234567",
    examType: "Mains",
    admissionYear: "2018",
    academicYears: [1, 2],
    traineeName: "MUSA KADRI",
    fatherName: "ABDUL KADRI",
    tradeName: "Electrician",
    tradeCode: "231",
    dob: "15-May-2001",
    itiCode: "GR27000412",
    itiName: "Government Industrial Training Institute, Pune",
    itiAddress: "Aundh, Pune",
    examCenterAddress: "--",
    shift: "1",
    unit: "1",
    trainingDuration: "2018-2020",
    nsqfLevel: "Level 5",
    credits: "N/A",
    certified: "Yes",
    certificateIssueDate: "18-Dec-2020",
    status: "Pass",
    photoUrl: "/Gemini_Generated_Image_7idgvn7idgvn7idg.png",
    pdfUrl: "/marksheets/NCVTCTSCertificate_R16082711887777.pdf"
  },
  {
    scheme: "RPL",
    prn: "R160827118889",
    certificateNo: "CERT345678",
    examType: "Mains",
    admissionYear: "2018",
    academicYears: [1],
    traineeName: "MUSA KADRI",
    fatherName: "ABDUL KADRI",
    tradeName: "COPA",
    tradeCode: "242",
    dob: "11-Aug-2001",
    itiCode: "GR27000518",
    itiName: "Government Industrial Training Institute, Nashik",
    itiAddress: "Satpur, Nashik",
    examCenterAddress: "--",
    shift: "1",
    unit: "1",
    trainingDuration: "2019-2020",
    nsqfLevel: "Level 4",
    credits: "N/A",
    certified: "Yes",
    certificateIssueDate: "10-Nov-2020",
    status: "Pass",
    photoUrl: "/Gemini_Generated_Image_7idgvn7idgvn7idg.png",
    pdfUrl: "/marksheets/NCVTCTSCertificate_R16082711887777.pdf"
  },
  {
    scheme: "DST Before 2018",
    prn: "R160827118889",
    certificateNo: "CERT456789",
    examType: "Mains",
    admissionYear: "2017",
    academicYears: [1, 2],
    traineeName: "MUSA KADRI",
    fatherName: "ABDUL KADRI",
    tradeName: "Fitter",
    tradeCode: "227",
    dob: "22-Jan-2000",
    itiCode: "GR27000309",
    itiName: "Government Industrial Training Institute, Nagpur",
    itiAddress: "Shraddhanandpeth, Nagpur",
    examCenterAddress: "--",
    shift: "1",
    unit: "1",
    trainingDuration: "2017-2019",
    nsqfLevel: "N/A",
    credits: "N/A",
    certified: "Yes",
    certificateIssueDate: "25-Oct-2019",
    status: "Pass",
    photoUrl: "/Gemini_Generated_Image_7idgvn7idgvn7idg.png",
    pdfUrl: "/marksheets/NCVTCTSCertificate_R16082711887777.pdf"
  }
];
