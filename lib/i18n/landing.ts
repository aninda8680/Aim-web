import type { Locale, MetricKey } from "./types";

export interface LandingCopy {
  nav: {
    skipToContent: string;
    hardware: string;
    specifications: string;
    saaya: string;
    workflow: string;
    signIn: string;
    menu: string;
    closeMenu: string;
    mainLabel: string;
    languageLabel: string;
    themeLabel: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    headlineLines?: string[];
    description: string;
    exploreAim: string;
    viewSaaya: string;
    signIn: string;
    probeAlt: string;
    probeIndex: string;
    probeCaption: string;
    discoverLabel: string;
    sensorStripLabel: string;
    sensorMetrics: { label: string; unit?: string }[];
    annotations: {
      oled: { title: string; detail: string };
      stem: { title: string; detail: string };
    };
    specs: { label: string; value: string }[];
  };
  hardware: {
    sectionIndex: string;
    title: string;
    lead: string;
    probeLabel: string;
    interactiveHint: string;
    zoneLabelPrefix: string;
    unitsLabel: string;
    telemetryOutputLabel: string;
    telemetryOutputValue: string;
    surfaceDatum: string;
    sampleReadoutLabel: string;
    inspectSpecsCta: string;
    prevLabel: string;
    nextLabel: string;
    chapters: {
      number: string;
      zoneLabel: string;
      title: string;
      description: string;
      units: string;
      sampleValue?: string;
    }[];
  };
  specs: {
    sectionIndex: string;
    title: string;
    lead: string;
    unitLabel: string;
    exampleLabel: string;
    purposeLabel: string;
    minLabel: string;
    maxLabel: string;
    timeAxis: [string, string, string];
    hoverHint: string;
    illustrativeNote: string;
    parameters: Record<
      MetricKey,
      {
        label: string;
        unit: string;
        exampleValue: string;
        minDisplay: string;
        maxDisplay: string;
        summary: string;
        purpose: string;
        series: number[];
        formattedSeries: string[];
      }
    >;
    pipeline: {
      step: string;
      title: string;
      detail: string;
    }[];
  };
  saaya: {
    sectionIndex: string;
    title: string;
    lead: string;
    themeLight: string;
    themeDark: string;
    viewOverview: string;
    viewTelemetry: string;
    demoBadge: string;
    sampleNote: string;
    previewPlotLabels: [string, string, string];
    previewUpdatedRecent: string;
    previewUpdatedLow: string;
    previewExportLabel: string;
    previewChartLabel: string;
    details: {
      title: string;
      description: string;
    }[];
  };
  workflow: {
    sectionIndex: string;
    title: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
    closing: {
      eyebrow: string;
      title: string;
      description: string;
      existingLabel: string;
      prospectiveLabel: string;
      signIn: string;
      contact: string;
    };
  };
  footer: {
    tagline: string;
    aimGroup: string;
    saayaGroup: string;
    companyGroup: string;
    links: {
      hardware: string;
      specs: string;
      workflow: string;
      saaya: string;
      signIn: string;
      about: string;
      contact: string;
      email: string;
    };
    languageLabel: string;
    copyright: string;
  };
}

export const landingCopy: Record<Locale, LandingCopy> = {
  en: {
    nav: {
      skipToContent: "Skip to main content",
      hardware: "Hardware",
      specifications: "Specifications",
      saaya: "Platform",
      workflow: "Workflow",
      signIn: "Sign in",
      menu: "Open menu",
      closeMenu: "Close menu",
      mainLabel: "Main navigation",
      languageLabel: "Language",
      themeLabel: "Color theme",
      themeLight: "Light",
      themeDark: "Dark",
    },
    hero: {
      eyebrow: "AIM",
      headline: "Intelligence beneath the surface.",
      headlineLines: ["Intelligence", "beneath the", "surface."],
      description:
        "Measure what matters beneath your crops. AIM captures soil conditions and connects your field to the AIM workspace.",
      exploreAim: "Explore AIM",
      viewSaaya: "View Platform",
      signIn: "Sign in",
      probeAlt: "AIM soil monitoring probe with hexagonal top enclosure, dual OLED screens, and ground stem",
      probeIndex: "01",
      probeCaption: "AIM Field Probe",
      sensorStripLabel: "Root-zone telemetry",
      sensorMetrics: [
        { label: "Soil Moisture", unit: "%" },
        { label: "Temperature", unit: "°C" },
        { label: "Soil pH" },
        { label: "EC", unit: "µS/cm" },
        { label: "NPK", unit: "mg/kg" },
      ],
      annotations: {
        oled: { title: "Dual OLED", detail: "Live field readout" },
        stem: { title: "Root-Zone Stem", detail: "Subsurface sensing" },
      },
      specs: [
        { label: "Soil parameters", value: "Moisture · Temp · pH · EC · NPK" },
        { label: "Field telemetry", value: "Battery % · Status · GPS coordinates" },
        { label: "Data export", value: "Daily curves · CSV records" },
      ],
      discoverLabel: "Discover the system",
    },
    hardware: {
      sectionIndex: "01 · AIM HARDWARE",
      title: "Engineered for the root zone.",
      lead: "One compact field probe captures soil chemistry, moisture, power, and location telemetry directly from the crop plot.",
      probeLabel: "AIM FIELD PROBE",
      interactiveHint: "Select a subsystem or step through modules",
      zoneLabelPrefix: "Active subsystem",
      unitsLabel: "Measurement units",
      telemetryOutputLabel: "Telemetry path",
      telemetryOutputValue: "AIM Probe → Portal",
      surfaceDatum: "SOIL SURFACE · 0 cm",
      sampleReadoutLabel: "Reference output",
      inspectSpecsCta: "Inspect measurement curves",
      prevLabel: "Previous module",
      nextLabel: "Next module",
      chapters: [
        {
          number: "01",
          zoneLabel: "Lower stem",
          title: "Soil moisture and temperature",
          description:
            "Follow water retention and thermal shifts below the surface across the day without manual sampling.",
          units: "% · °C",
          sampleValue: "42.5% · 26.4°C",
        },
        {
          number: "02",
          zoneLabel: "Sensor array",
          title: "pH balance and electrical conductivity",
          description:
            "Read soil acidity or alkalinity to two decimal places alongside electrical conductivity to monitor dissolved salts.",
          units: "pH · µS/cm",
          sampleValue: "6.85 pH · 1,420 µS/cm",
        },
        {
          number: "03",
          zoneLabel: "Nutrient module",
          title: "Nitrogen, phosphorus, and potassium",
          description:
            "Track N, P, and K concentrations together with moisture and pH over crop cycles.",
          units: "mg/kg",
          sampleValue: "65 · 42 · 81 mg/kg",
        },
        {
          number: "04",
          zoneLabel: "Top enclosure",
          title: "Battery health and field GPS",
          description:
            "Monitor battery percentage, online or offline state, freshness timestamps, and reported field coordinates.",
          units: "% · lat/lng",
          sampleValue: "92% · 22.57°N, 88.36°E",
        },
      ],
    },
    specs: {
      sectionIndex: "02 · SPECIFICATIONS",
      title: "What AIM measures.",
      lead: "Select any supported measurement to inspect its units, field purpose, and how AIM plots daily variation.",
      unitLabel: "Unit",
      exampleLabel: "Sample reading",
      purposeLabel: "Field use",
      minLabel: "Min",
      maxLabel: "Max",
      timeAxis: ["06:00", "14:00", "22:00"],
      hoverHint: "Hover or focus chart points for sample values",
      illustrativeNote: "Illustrative demonstration curve — not live customer telemetry.",
      parameters: {
        moisture: {
          label: "Soil Moisture",
          unit: "%",
          exampleValue: "42.5%",
          minDisplay: "35%",
          maxDisplay: "50%",
          summary: "Measures volumetric water presence in the root zone.",
          purpose: "Shows how quickly soil dries between irrigation or rainfall events.",
          series: [38, 39, 41, 44, 43.2, 42.8, 42.5],
          formattedSeries: ["38.0%", "39.0%", "41.0%", "44.0%", "43.2%", "42.8%", "42.5%"],
        },
        temperature: {
          label: "Soil Temperature",
          unit: "°C",
          exampleValue: "26.4°C",
          minDisplay: "20°C",
          maxDisplay: "32°C",
          summary: "Measures thermal conditions below the soil surface.",
          purpose: "Tracks daily warming and cooling cycles across the plot.",
          series: [23.1, 23.8, 25.0, 26.8, 27.2, 26.9, 26.4],
          formattedSeries: ["23.1°C", "23.8°C", "25.0°C", "26.8°C", "27.2°C", "26.9°C", "26.4°C"],
        },
        ph: {
          label: "Soil pH",
          unit: "pH",
          exampleValue: "6.85",
          minDisplay: "6.00",
          maxDisplay: "7.50",
          summary: "Measures soil acidity or alkalinity to two decimal places.",
          purpose: "Helps keep a longitudinal record of soil chemistry shifts.",
          series: [6.78, 6.8, 6.82, 6.86, 6.85, 6.84, 6.85],
          formattedSeries: ["6.78", "6.80", "6.82", "6.86", "6.85", "6.84", "6.85"],
        },
        ec: {
          label: "Electrical Conductivity",
          unit: "µS/cm",
          exampleValue: "1,420 µS/cm",
          minDisplay: "1,200",
          maxDisplay: "1,600",
          summary: "Measures soluble salt and ionic concentration.",
          purpose: "Indicates salinity changes following irrigation or fertilization.",
          series: [1340, 1365, 1390, 1450, 1440, 1425, 1420],
          formattedSeries: [
            "1,340 µS/cm",
            "1,365 µS/cm",
            "1,390 µS/cm",
            "1,450 µS/cm",
            "1,440 µS/cm",
            "1,425 µS/cm",
            "1,420 µS/cm",
          ],
        },
        n: {
          label: "Nitrogen (N)",
          unit: "mg/kg",
          exampleValue: "65 mg/kg",
          minDisplay: "50",
          maxDisplay: "80",
          summary: "Tracks estimated available nitrogen concentration.",
          purpose: "Supports structured comparison of nitrogen levels across dates.",
          series: [60, 61, 63, 66, 65, 65, 65],
          formattedSeries: ["60 mg/kg", "61 mg/kg", "63 mg/kg", "66 mg/kg", "65 mg/kg", "65 mg/kg", "65 mg/kg"],
        },
        p: {
          label: "Phosphorus (P)",
          unit: "mg/kg",
          exampleValue: "42 mg/kg",
          minDisplay: "30",
          maxDisplay: "55",
          summary: "Tracks estimated available phosphorus concentration.",
          purpose: "Records phosphorus stability across crop stages.",
          series: [40, 41, 41, 43, 42, 42, 42],
          formattedSeries: ["40 mg/kg", "41 mg/kg", "41 mg/kg", "43 mg/kg", "42 mg/kg", "42 mg/kg", "42 mg/kg"],
        },
        k: {
          label: "Potassium (K)",
          unit: "mg/kg",
          exampleValue: "81 mg/kg",
          minDisplay: "65",
          maxDisplay: "95",
          summary: "Tracks estimated available potassium concentration.",
          purpose: "Compares potassium trends across plots and monthly summaries.",
          series: [77, 78, 80, 82, 81, 81, 81],
          formattedSeries: ["77 mg/kg", "78 mg/kg", "80 mg/kg", "82 mg/kg", "81 mg/kg", "81 mg/kg", "81 mg/kg"],
        },
      },
      pipeline: [
        {
          step: "01",
          title: "Field Capture",
          detail: "AIM samples soil metrics, battery %, and GPS coordinates in the plot.",
        },
        {
          step: "02",
          title: "Timestamped Sync",
          detail: "Readings transmit with timestamps so stale or offline probes are flagged clearly.",
        },
        {
          step: "03",
          title: "AIM Workspace",
          detail: "Live readings, day curves, monthly averages, and CSV exports in one portal.",
        },
      ],
    },
    saaya: {
      sectionIndex: "03 · AIM PLATFORM",
      title: "The AIM workspace.",
      lead: "Designed for operational clarity: inspect device health at a glance, examine full-day trends, and export timestamped records.",
      themeLight: "Light",
      themeDark: "Dark",
      viewOverview: "Overview",
      viewTelemetry: "Device Telemetry",
      demoBadge: "Demonstration telemetry — sample workspace preview",
      sampleNote: "Illustrative data shown. Live customer readings appear after sign-in.",
      previewPlotLabels: ["North Plot · A1", "West Orchard · B4", "South Block · C2"],
      previewUpdatedRecent: "Updated 4 min ago",
      previewUpdatedLow: "Updated 12 min ago · Low battery",
      previewExportLabel: "Export CSV",
      previewChartLabel: "Daily Moisture Trend (%)",
      details: [
        {
          title: "Attention-first ordering",
          description:
            "Offline probes and units below 20% battery surface automatically at the top of your overview.",
        },
        {
          title: "Bounded day trends & summaries",
          description:
            "Inspect minute-level daily line charts, raw timestamped tables, and daily or monthly averages.",
        },
        {
          title: "CSV export & regional languages",
          description:
            "Download readings by specific date, date range, or summary in English, Bengali, or Hindi.",
        },
      ],
    },
    workflow: {
      sectionIndex: "04 · WORKFLOW",
      title: "From placement to daily records.",
      steps: [
        {
          number: "01",
          title: "Place AIM in the field",
          description:
            "Install your provisioned probe in the crop root zone and confirm its reported GPS coordinates.",
        },
        {
          number: "02",
          title: "Sync to your account",
          description:
            "Devices linked to your Harit Vikas profile appear automatically when you sign in to AIM.",
        },
        {
          number: "03",
          title: "Monitor and export",
          description:
            "Review live telemetry, check stale or battery warnings, and export CSV files anytime.",
        },
      ],
      closing: {
        eyebrow: "GET STARTED",
        title: "Built for active plots and new deployments.",
        description:
          "Existing Harit Vikas customers can sign in directly to AIM; agricultural teams evaluating AIM can contact us for field deployment.",
        existingLabel: "Existing portal users",
        prospectiveLabel: "New deployments & demos",
        signIn: "Sign in to AIM",
        contact: "Contact Harit Vikas",
      },
    },
    footer: {
      tagline: "Agricultural soil monitoring by Harit Vikas Technology Pvt Ltd.",
      aimGroup: "AIM",
      saayaGroup: "Platform",
      companyGroup: "Harit Vikas",
      links: {
        hardware: "Hardware",
        specs: "Specifications",
        workflow: "Workflow",
        saaya: "Platform",
        signIn: "Sign in",
        about: "About us",
        contact: "Contact",
        email: "info@harit-vikas.com",
      },
      languageLabel: "Language",
      copyright: "© 2026 Harit Vikas Technology Pvt Ltd",
    },
  },
  bn: {
    nav: {
      skipToContent: "মূল বিষয়বস্তুতে যান",
      hardware: "হার্ডওয়্যার",
      specifications: "পরিমাপ",
      saaya: "প্ল্যাটফর্ম",
      workflow: "কার্যপ্রণালী",
      signIn: "সাইন ইন",
      menu: "মেনু খুলুন",
      closeMenu: "মেনু বন্ধ করুন",
      mainLabel: "প্রধান নেভিগেশন",
      languageLabel: "ভাষা",
      themeLabel: "রঙের থিম",
      themeLight: "হালকা",
      themeDark: "গাঢ়",
    },
    hero: {
      eyebrow: "AIM",
      headline: "মাটির নিচের প্রকৃত তথ্য, হাতের নাগালে।",
      description:
        "ফসলের শিকড় অঞ্চলের প্রয়োজনীয় উপাদান পরিমাপ করুন। AIM মাটির অবস্থা সংগ্রহ করে আপনার জমিকে AIM পোর্টালের সাথে যুক্ত করে।",
      exploreAim: "AIM দেখুন",
      viewSaaya: "প্ল্যাটফর্ম দেখুন",
      signIn: "সাইন ইন",
      probeAlt: "ষড়ভুজ টপ হাউজিং, ডুয়াল OLED স্ক্রিন ও গ্রাউন্ড স্টেমসহ AIM মাটি পর্যবেক্ষণ প্রোব",
      probeIndex: "০১",
      probeCaption: "AIM ফিল্ড প্রোব",
      sensorStripLabel: "শিকড় অঞ্চলের পরিমাপ",
      sensorMetrics: [
        { label: "আর্দ্রতা", unit: "%" },
        { label: "তাপমাত্রা", unit: "°C" },
        { label: "মাটির pH" },
        { label: "EC", unit: "µS/cm" },
        { label: "NPK", unit: "mg/kg" },
      ],
      annotations: {
        oled: { title: "ডুয়াল OLED", detail: "মাঠেই সরাসরি রিডিং" },
        stem: { title: "রুট-জোন স্টেম", detail: "মাটির নিচে পরিমাপ" },
      },
      specs: [
        { label: "মাটির পরিমাপ", value: "আর্দ্রতা · তাপমাত্রা · pH · EC · NPK" },
        { label: "মাঠের তথ্য", value: "ব্যাটারি % · অবস্থা · GPS অবস্থান" },
        { label: "ডেটা রপ্তানি", value: "দৈনিক গ্রাফ · CSV রেকর্ড" },
      ],
      discoverLabel: "সিস্টেম দেখুন",
    },
    hardware: {
      sectionIndex: "০১ · AIM হার্ডওয়্যার",
      title: "শিকড়ের গভীরেই নিখুঁত পরিমাপ।",
      lead: "একটি কমপ্যাক্ট ফিল্ড প্রোব সরাসরি ফসলের জমি থেকে মাটি, পুষ্টি, ব্যাটারি ও অবস্থানের তথ্য সংগ্রহ করে।",
      probeLabel: "AIM ফিল্ড প্রোব",
      interactiveHint: "যেকোনো সাবসিস্টেম নির্বাচন করুন বা ধাপে দেখুন",
      zoneLabelPrefix: "সক্রিয় সাবসিস্টেম",
      unitsLabel: "পরিমাপের একক",
      telemetryOutputLabel: "টেলিমেট্রি পথ",
      telemetryOutputValue: "AIM প্রোব → পোর্টাল",
      surfaceDatum: "মাটির স্তর · ০ সেমি",
      sampleReadoutLabel: "নমুনা মান",
      inspectSpecsCta: "পরিমাপ গ্রাফ দেখুন",
      prevLabel: "পূর্ববর্তী মডিউল",
      nextLabel: "পরবর্তী মডিউল",
      chapters: [
        {
          number: "০১",
          zoneLabel: "নিচের স্টেম",
          title: "মাটির আর্দ্রতা ও তাপমাত্রা",
          description:
            "হাতে-কলমে নমুনা ছাড়াই সারাদিনে মাটির নিচের পানির উপস্থিতি ও তাপমাত্রার পরিবর্তন দেখুন।",
          units: "% · °C",
          sampleValue: "৪২.৫% · ২৬.৪°C",
        },
        {
          number: "০২",
          zoneLabel: "সেন্সর অ্যারে",
          title: "pH ভারসাম্য ও পরিবাহিতা",
          description:
            "দুই দশমিক স্থান পর্যন্ত মাটির pH এবং দ্রবণীয় লবণ বুঝতে EC পরিমাপ করুন।",
          units: "pH · µS/cm",
          sampleValue: "৬.৮৫ pH · ১,৪২০ µS/cm",
        },
        {
          number: "০৩",
          zoneLabel: "পুষ্টি মডিউল",
          title: "নাইট্রোজেন, ফসফরাস ও পটাশিয়াম",
          description:
            "ফসল মৌসুমজুড়ে আর্দ্রতা ও pH-এর পাশাপাশি N, P ও K-এর মাত্রা অনুসরণ করুন।",
          units: "mg/kg",
          sampleValue: "৬৫ · ৪২ · ৮১ mg/kg",
        },
        {
          number: "০৪",
          zoneLabel: "উপরের অংশ",
          title: "ব্যাটারি স্বাস্থ্য ও ফিল্ড GPS",
          description:
            "ব্যাটারির শতাংশ, অনলাইন বা অফলাইন অবস্থা, সর্বশেষ আপডেটের সময় ও GPS স্থানাঙ্ক নজরে রাখুন।",
          units: "% · অক্ষাংশ/দ্রাঘিমাংশ",
          sampleValue: "৯২% · ২২.৫৭°N, ৮৮.৩৬°E",
        },
      ],
    },
    specs: {
      sectionIndex: "০২ · পরিমাপ তালিকা",
      title: "AIM যা পরিমাপ করে।",
      lead: "প্রতিটি পরিমাপের একক, মাঠের ব্যবহার এবং AIM-এ দৈনিক পরিবর্তন দেখতে বেছে নিন।",
      unitLabel: "একক",
      exampleLabel: "নমুনা মান",
      purposeLabel: "মাঠের ব্যবহার",
      minLabel: "সর্বনিম্ন",
      maxLabel: "সর্বোচ্চ",
      timeAxis: ["০৬:০০", "১৪:০০", "২২:০০"],
      hoverHint: "নমুনা মান দেখতে বিন্দুতে মাউস রাখুন বা ফোকাস করুন",
      illustrativeNote: "দৃষ্টান্তমূলক উদাহরণ রেখাচিত্র — এটি কোনো গ্রাহকের লাইভ তথ্য নয়।",
      parameters: {
        moisture: {
          label: "মাটির আর্দ্রতা",
          unit: "%",
          exampleValue: "৪২.৫%",
          minDisplay: "৩৫%",
          maxDisplay: "৫০%",
          summary: "শিকড় অঞ্চলে মাটির আর্দ্রতার পরিমাণ মাপে।",
          purpose: "সেচ বা বৃষ্টির পর মাটি কত দ্রুত শুকিয়ে যাচ্ছে তা বুঝতে সাহায্য করে।",
          series: [38, 39, 41, 44, 43.2, 42.8, 42.5],
          formattedSeries: ["৩৮.০%", "৩৯.০%", "৪১.০%", "৪৪.০%", "৪৩.২%", "৪২.৮%", "৪২.৫%"],
        },
        temperature: {
          label: "মাটির তাপমাত্রা",
          unit: "°C",
          exampleValue: "২৬.৪°C",
          minDisplay: "২০°C",
          maxDisplay: "৩২°C",
          summary: "মাটির নিচের স্তরের তাপমাত্রা পরিমাপ করে।",
          purpose: "জমিতে দিনের তাপমাত্রা বাড়া-কমার ধারা দেখায়।",
          series: [23.1, 23.8, 25.0, 26.8, 27.2, 26.9, 26.4],
          formattedSeries: ["২৩.১°C", "২৩.৮°C", "২৫.০°C", "২৬.৮°C", "২৭.২°C", "২৬.৯°C", "২৬.৪°C"],
        },
        ph: {
          label: "মাটির pH",
          unit: "pH",
          exampleValue: "৬.৮৫",
          minDisplay: "৬.০০",
          maxDisplay: "৭.৫০",
          summary: "দুই দশমিক পর্যন্ত মাটির অম্লতা বা ক্ষারত্ব মাপে।",
          purpose: "সময়ের সঙ্গে মাটির রাসায়নিক পরিবর্তনের রেকর্ড রাখতে সাহায্য করে।",
          series: [6.78, 6.8, 6.82, 6.86, 6.85, 6.84, 6.85],
          formattedSeries: ["৬.৭৮", "৬.৮০", "৬.৮২", "৬.৮৬", "৬.৮৫", "৬.৮৪", "৬.৮৫"],
        },
        ec: {
          label: "ইলেকট্রিক্যাল কনডাক্টিভিটি",
          unit: "µS/cm",
          exampleValue: "১,৪২০ µS/cm",
          minDisplay: "১,২০০",
          maxDisplay: "১,৬০০",
          summary: "মাটিতে দ্রবণীয় লবণ ও আয়নের মাত্রা পরিমাপ করে।",
          purpose: "সেচ বা সার প্রয়োগের পর লবণাক্ততার পরিবর্তন বুঝতে সাহায্য করে।",
          series: [1340, 1365, 1390, 1450, 1440, 1425, 1420],
          formattedSeries: [
            "১,৩৪০ µS/cm",
            "১,৩৬৫ µS/cm",
            "১,৩৯০ µS/cm",
            "১,৪৫০ µS/cm",
            "১,৪৪০ µS/cm",
            "১,৪২৫ µS/cm",
            "১,৪২০ µS/cm",
          ],
        },
        n: {
          label: "নাইট্রোজেন (N)",
          unit: "mg/kg",
          exampleValue: "৬৫ mg/kg",
          minDisplay: "৫০",
          maxDisplay: "৮০",
          summary: "মাটিতে আনুমানিক সহজলভ্য নাইট্রোজেনের মাত্রা মাপে।",
          purpose: "বিভিন্ন তারিখে নাইট্রোজেন স্তরের তুলনা করতে সাহায্য করে।",
          series: [60, 61, 63, 66, 65, 65, 65],
          formattedSeries: ["৬০ mg/kg", "৬১ mg/kg", "৬৩ mg/kg", "৬৬ mg/kg", "৬৫ mg/kg", "৬৫ mg/kg", "৬৫ mg/kg"],
        },
        p: {
          label: "ফসফরাস (P)",
          unit: "mg/kg",
          exampleValue: "৪২ mg/kg",
          minDisplay: "৩০",
          maxDisplay: "৫৫",
          summary: "মাটিতে আনুমানিক সহজলভ্য ফসফরাসের মাত্রা মাপে।",
          purpose: "ফসলের বিভিন্ন ধাপে ফসফরাসের রেকর্ড সংরক্ষণ করে।",
          series: [40, 41, 41, 43, 42, 42, 42],
          formattedSeries: ["৪০ mg/kg", "৪১ mg/kg", "৪১ mg/kg", "৪৩ mg/kg", "৪২ mg/kg", "৪২ mg/kg", "৪২ mg/kg"],
        },
        k: {
          label: "পটাশিয়াম (K)",
          unit: "mg/kg",
          exampleValue: "৮১ mg/kg",
          minDisplay: "৬৫",
          maxDisplay: "৯৫",
          summary: "মাটিতে আনুমানিক সহজলভ্য পটাশিয়ামের মাত্রা মাপে।",
          purpose: "জমি ও মাসিক সারসংক্ষেপে পটাশিয়ামের ধারা তুলনা করে।",
          series: [77, 78, 80, 82, 81, 81, 81],
          formattedSeries: ["৭৭ mg/kg", "৭৮ mg/kg", "৮০ mg/kg", "৮২ mg/kg", "৮১ mg/kg", "৮১ mg/kg", "৮১ mg/kg"],
        },
      },
      pipeline: [
        {
          step: "০১",
          title: "মাঠ থেকে সংগ্রহ",
          detail: "AIM জমি থেকেই মাটির তথ্য, ব্যাটারি % ও GPS স্থানাঙ্ক সংগ্রহ করে।",
        },
        {
          step: "০২",
          title: "সময়চিহ্নিত সিঙ্ক",
          detail: "সময়ের তথ্যসহ ডেটা আপলোড হয়, যাতে পুরনো বা অফলাইন ডিভাইস সহজে বোঝা যায়।",
        },
        {
          step: "০৩",
          title: "AIM ওয়ার্কস্পেস",
          detail: "সরাসরি রিডিং, দৈনিক চার্ট, মাসিক গড় ও CSV রপ্তানি এক পোর্টালে।",
        },
      ],
    },
    saaya: {
      sectionIndex: "০৩ · AIM প্ল্যাটফর্ম",
      title: "আপনার পুরো মাঠ, এক পর্দায়।",
      lead: "কাজের সুবিধার জন্য তৈরি: এক নজরে ডিভাইসের অবস্থা দেখুন, পূর্ণ দিনের চার্ট পরীক্ষা করুন ও CSV নামিয়ে নিন।",
      themeLight: "হালকা",
      themeDark: "গাঢ়",
      viewOverview: "ওভারভিউ",
      viewTelemetry: "ডিভাইস টেলিমেট্রি",
      demoBadge: "নমুনা টেলিমেট্রি — প্রদর্শনী ওয়ার্কস্পেস প্রিভিউ",
      sampleNote: "প্রদর্শনীর জন্য নমুনা তথ্য দেখানো হয়েছে; সাইন ইন করলে আপনার লাইভ রিডিং দেখা যাবে।",
      previewPlotLabels: ["উত্তর প্লট · A1", "পশ্চিম বাগান · B4", "দক্ষিণ ব্লক · C2"],
      previewUpdatedRecent: "৪ মিনিট আগে আপডেট",
      previewUpdatedLow: "১২ মিনিট আগে · কম ব্যাটারি",
      previewExportLabel: "CSV রপ্তানি",
      previewChartLabel: "দৈনিক আর্দ্রতার ধারা (%)",
      details: [
        {
          title: "মনোযোগ-কেন্দ্রিক বিন্যাস",
          description:
            "অফলাইন এবং ২০%-এর কম ব্যাটারির প্রোব স্বয়ংক্রিয়ভাবে তালিকার প্রথমে থাকে।",
        },
        {
          title: "দৈনিক চার্ট ও সারসংক্ষেপ",
          description:
            "নির্বাচিত দিনের মিনিট-ভিত্তিক গ্রাফ, কাঁচা ডেটা টেবিল ও দৈনিক/মাসিক গড় দেখুন।",
        },
        {
          title: "CSV রপ্তানি ও আঞ্চলিক ভাষা",
          description:
            "ইংরেজি, বাংলা ও হিন্দিতে ব্যবহার করুন এবং নির্দিষ্ট তারিখ বা পরিসরের CSV নামান।",
        },
      ],
    },
    workflow: {
      sectionIndex: "০৪ · কর্মপ্রবাহ",
      title: "স্থাপন থেকে প্রতিদিনের রেকর্ড।",
      steps: [
        {
          number: "০১",
          title: "মাঠে AIM বসান",
          description:
            "ফসলের শিকড় অঞ্চলে আপনার প্রোব স্থাপন করুন এবং রিপোর্ট করা GPS অবস্থান যাচাই করুন।",
        },
        {
          number: "০২",
          title: "অ্যাকাউন্টে সিঙ্ক করুন",
          description:
            "হরিৎ বিকাশ প্রোফাইলের সঙ্গে যুক্ত ডিভাইসগুলো AIM-এ সাইন ইন করলেই দেখা যাবে।",
        },
        {
          number: "০৩",
          title: "পর্যবেক্ষণ ও রপ্তানি",
          description:
            "সরাসরি টেলিমেট্রি দেখুন, ব্যাটারি বা সংযোগ সতর্কতা বুঝুন ও প্রয়োজনে CSV ডাউনলোড করুন।",
        },
      ],
      closing: {
        eyebrow: "শুরু করুন",
        title: "চলমান জমি ও নতুন স্থাপনার জন্য প্রস্তুত।",
        description:
          "বিদ্যমান গ্রাহকরা সরাসরি AIM-এ সাইন ইন করুন; নতুন ফিল্ড স্থাপনার জন্য হরিৎ বিকাশ টিমের সাথে যোগাযোগ করুন।",
        existingLabel: "বিদ্যমান পোর্টাল ব্যবহারকারী",
        prospectiveLabel: "নতুন স্থাপনা ও ডেমো",
        signIn: "AIM-এ সাইন ইন করুন",
        contact: "হরিৎ বিকাশে যোগাযোগ",
      },
    },
    footer: {
      tagline: "হরিৎ বিকাশ টেকনোলজি প্রাঃ লিঃ-এর কৃষি মাটি পর্যবেক্ষণ ব্যবস্থা।",
      aimGroup: "AIM",
      saayaGroup: "প্ল্যাটফর্ম",
      companyGroup: "হরিৎ বিকাশ",
      links: {
        hardware: "হার্ডওয়্যার",
        specs: "পরিমাপ",
        workflow: "কর্মপ্রবাহ",
        saaya: "প্ল্যাটফর্ম",
        signIn: "সাইন ইন",
        about: "পরিচিতি",
        contact: "যোগাযোগ",
        email: "info@harit-vikas.com",
      },
      languageLabel: "ভাষা",
      copyright: "© ২০২৬ Harit Vikas Technology Pvt Ltd",
    },
  },
  hi: {
    nav: {
      skipToContent: "मुख्य सामग्री पर जाएँ",
      hardware: "हार्डवेयर",
      specifications: "पैरामीटर",
      saaya: "प्लेटफ़ॉर्म",
      workflow: "कार्यप्रणाली",
      signIn: "साइन इन",
      menu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
      mainLabel: "मुख्य नेविगेशन",
      languageLabel: "भाषा",
      themeLabel: "रंग थीम",
      themeLight: "लाइट",
      themeDark: "डार्क",
    },
    hero: {
      eyebrow: "AIM",
      headline: "ज़मीन की सतह के नीचे की सटीक समझ।",
      description:
        "अपनी फ़सलों के नीचे जो मायने रखता है उसे मापें। AIM मिट्टी की स्थिति कैप्चर करता है और आपके खेत को AIM पोर्टल से जोड़ता है।",
      exploreAim: "AIM देखें",
      viewSaaya: "प्लेटफ़ॉर्म देखें",
      signIn: "साइन इन",
      probeAlt: "हेक्सागोनल टॉप हाउसिंग, डुअल OLED स्क्रीन और ग्राउंड स्टेम वाला AIM मिट्टी निगरानी प्रोब",
      probeIndex: "०१",
      probeCaption: "AIM फ़ील्ड प्रोब",
      sensorStripLabel: "जड़ क्षेत्र के पैरामीटर",
      sensorMetrics: [
        { label: "नमी", unit: "%" },
        { label: "तापमान", unit: "°C" },
        { label: "मिट्टी pH" },
        { label: "EC", unit: "µS/cm" },
        { label: "NPK", unit: "mg/kg" },
      ],
      annotations: {
        oled: { title: "डुअल OLED", detail: "खेत पर लाइव रीडिंग" },
        stem: { title: "रूट-ज़ोन स्टेम", detail: "ज़मीन के नीचे मापन" },
      },
      specs: [
        { label: "मिट्टी पैरामीटर", value: "नमी · तापमान · pH · EC · NPK" },
        { label: "फ़ील्ड ट्रैकिंग", value: "बैटरी % · स्थिति · GPS लोकेशन" },
        { label: "डेटा एक्सपोर्ट", value: "दैनिक ग्राफ़ · CSV रिकॉर्ड" },
      ],
      discoverLabel: "सिस्टम देखें",
    },
    hardware: {
      sectionIndex: "०१ · AIM हार्डवेयर",
      title: "फसल की जड़ों के लिए ख़ास डिज़ाइन।",
      lead: "एक कॉम्पैक्ट फ़ील्ड प्रोब सीधे प्लॉट से मिट्टी, पोषक तत्व, बैटरी और लोकेशन की जानकारी एकत्र करता है।",
      probeLabel: "AIM फ़ील्ड प्रोब",
      interactiveHint: "कोई सबसिस्टम चुनें या क्रम से देखें",
      zoneLabelPrefix: "सक्रिय सबसिस्टम",
      unitsLabel: "मापन इकाइयाँ",
      telemetryOutputLabel: "टेलीमेट्री पथ",
      telemetryOutputValue: "AIM प्रोब → पोर्टल",
      surfaceDatum: "मिट्टी की सतह · ० सेमी",
      sampleReadoutLabel: "नमूना आउटपुट",
      inspectSpecsCta: "मापन ग्राफ़ देखें",
      prevLabel: "पिछला मॉड्यूल",
      nextLabel: "अगला मॉड्यूल",
      chapters: [
        {
          number: "०१",
          zoneLabel: "निचला स्टेम",
          title: "मिट्टी की नमी और तापमान",
          description:
            "बिना मैन्युअल सैंपल लिए पूरे दिन सतह के नीचे पानी की उपलब्धता और तापमान के बदलाव देखें।",
          units: "% · °C",
          sampleValue: "४२.५% · २६.४°C",
        },
        {
          number: "०२",
          zoneLabel: "सेंसर ऐरे",
          title: "pH संतुलन और चालकता",
          description:
            "दो दशमलव स्थान तक मिट्टी का pH और घुलनशील लवणों को समझने के लिए EC मापें।",
          units: "pH · µS/cm",
          sampleValue: "६.८५ pH · १,४२० µS/cm",
        },
        {
          number: "०३",
          zoneLabel: "पोषण मॉड्यूल",
          title: "नाइट्रोजन, फॉस्फोरस और पोटैशियम",
          description:
            "फ़सल चक्र के दौरान नमी और pH के साथ-साथ N, P और K की सांद्रता पर नज़र रखें।",
          units: "mg/kg",
          sampleValue: "६५ · ४२ · ८१ mg/kg",
        },
        {
          number: "०४",
          zoneLabel: "ऊपरी हिस्सा",
          title: "बैटरी सेहत और फ़ील्ड GPS",
          description:
            "बैटरी प्रतिशत, ऑनलाइन/ऑफ़लाइन स्थिति, अपडेट समय और रिपोर्ट किए गए GPS निर्देशांक देखें।",
          units: "% · अक्षांश/देशांतर",
          sampleValue: "९२% · २२.५७°N, ८८.३६°E",
        },
      ],
    },
    specs: {
      sectionIndex: "०२ · पैरामीटर सूची",
      title: "AIM क्या मापता है।",
      lead: "इकाई, खेत में उपयोग और AIM में दैनिक बदलाव कैसे दिखते हैं यह देखने के लिए कोई भी पैरामीटर चुनें।",
      unitLabel: "इकाई",
      exampleLabel: "नमूना मान",
      purposeLabel: "खेत में उपयोग",
      minLabel: "न्यूनतम",
      maxLabel: "अधिकतम",
      timeAxis: ["०६:००", "१४:००", "२२:००"],
      hoverHint: "मान देखने के लिए चार्ट बिंदुओं पर जाएँ या फ़ोकस करें",
      illustrativeNote: "उदाहरण वक्र — यह किसी ग्राहक का लाइव डेटा नहीं है।",
      parameters: {
        moisture: {
          label: "मिट्टी की नमी",
          unit: "%",
          exampleValue: "४२.५%",
          minDisplay: "३५%",
          maxDisplay: "५०%",
          summary: "जड़ क्षेत्र में पानी की मात्रा मापता है।",
          purpose: "सिंचाई या बारिश के बीच मिट्टी कितनी जल्दी सूखती है, यह दिखाता है।",
          series: [38, 39, 41, 44, 43.2, 42.8, 42.5],
          formattedSeries: ["३८.०%", "३९.०%", "४१.०%", "४४.०%", "४३.२%", "४२.८%", "४२.५%"],
        },
        temperature: {
          label: "मिट्टी का तापमान",
          unit: "°C",
          exampleValue: "२६.४°C",
          minDisplay: "२०°C",
          maxDisplay: "३२°C",
          summary: "मिट्टी की सतह के नीचे की तापीय स्थिति मापता है।",
          purpose: "प्लॉट में दैनिक तापमान बढ़ने और घटने का चक्र दिखाता है।",
          series: [23.1, 23.8, 25.0, 26.8, 27.2, 26.9, 26.4],
          formattedSeries: ["२३.१°C", "२३.८°C", "२५.०°C", "२६.८°C", "२७.२°C", "२६.९°C", "२६.४°C"],
        },
        ph: {
          label: "मिट्टी का pH",
          unit: "pH",
          exampleValue: "६.८५",
          minDisplay: "६.००",
          maxDisplay: "७.५०",
          summary: "दो दशमलव स्थान तक मिट्टी की अम्लता या क्षारीयता मापता है।",
          purpose: "समय के साथ मिट्टी के रासायनिक बदलाव का रिकॉर्ड रखने में मदद करता है।",
          series: [6.78, 6.8, 6.82, 6.86, 6.85, 6.84, 6.85],
          formattedSeries: ["६.७८", "६.८०", "६.८२", "६.८६", "६.८५", "६.८४", "६.८५"],
        },
        ec: {
          label: "इलेक्ट्रिकल कंडक्टिविटी",
          unit: "µS/cm",
          exampleValue: "१,४२० µS/cm",
          minDisplay: "१,२००",
          maxDisplay: "१,६००",
          summary: "घुलनशील लवण और आयनिक सांद्रता मापता है।",
          purpose: "सिंचाई या खाद के बाद लवणता में आने वाले बदलाव दिखाता है।",
          series: [1340, 1365, 1390, 1450, 1440, 1425, 1420],
          formattedSeries: [
            "१,३४० µS/cm",
            "१,३६५ µS/cm",
            "१,३९० µS/cm",
            "१,४५० µS/cm",
            "१,४४० µS/cm",
            "१,४२५ µS/cm",
            "१,४२० µS/cm",
          ],
        },
        n: {
          label: "नाइट्रोजन (N)",
          unit: "mg/kg",
          exampleValue: "६५ mg/kg",
          minDisplay: "५०",
          maxDisplay: "८०",
          summary: "अनुमानित उपलब्ध नाइट्रोजन स्तर मापता है।",
          purpose: "विभिन्न तिथियों में नाइट्रोजन स्तर की तुलना करने में सहायक।",
          series: [60, 61, 63, 66, 65, 65, 65],
          formattedSeries: ["६० mg/kg", "६१ mg/kg", "६३ mg/kg", "६६ mg/kg", "६५ mg/kg", "६५ mg/kg", "६५ mg/kg"],
        },
        p: {
          label: "फॉस्फोरस (P)",
          unit: "mg/kg",
          exampleValue: "४२ mg/kg",
          minDisplay: "३०",
          maxDisplay: "५५",
          summary: "अनुमानित उपलब्ध फॉस्फोरस स्तर मापता है।",
          purpose: "फ़सल के चरणों में फॉस्फोरस की स्थिरता का रिकॉर्ड रखता है।",
          series: [40, 41, 41, 43, 42, 42, 42],
          formattedSeries: ["४० mg/kg", "४१ mg/kg", "४१ mg/kg", "४३ mg/kg", "४२ mg/kg", "४२ mg/kg", "४२ mg/kg"],
        },
        k: {
          label: "पोटैशियम (K)",
          unit: "mg/kg",
          exampleValue: "८१ mg/kg",
          minDisplay: "६५",
          maxDisplay: "९५",
          summary: "अनुमानित उपलब्ध पोटैशियम स्तर मापता है।",
          purpose: "विभिन्न प्लॉट और मासिक सारांशों में पोटैशियम के रुझान की तुलना करता है।",
          series: [77, 78, 80, 82, 81, 81, 81],
          formattedSeries: ["७७ mg/kg", "७८ mg/kg", "८० mg/kg", "८२ mg/kg", "८१ mg/kg", "८१ mg/kg", "८१ mg/kg"],
        },
      },
      pipeline: [
        {
          step: "०१",
          title: "खेत से माप",
          detail: "AIM प्लॉट में मिट्टी के पैरामीटर, बैटरी % और GPS निर्देशांक एकत्र करता है।",
        },
        {
          step: "०२",
          title: "समय-चिह्नित सिंक",
          detail: "डेटा टाइमस्टैम्प के साथ अपलोड होता है ताकि पुराने या ऑफ़लाइन प्रोब साफ़ दिखें।",
        },
        {
          step: "०३",
          title: "AIM कार्यक्षेत्र",
          detail: "एक ही पोर्टल में लाइव रीडिंग, दैनिक ग्राफ़, मासिक औसत और CSV एक्सपोर्ट।",
        },
      ],
    },
    saaya: {
      sectionIndex: "०३ · AIM प्लेटफ़ॉर्म",
      title: "आपके पूरे खेत का कार्यक्षेत्र।",
      lead: "काम की स्पष्टता के लिए निर्मित: एक नज़र में प्रोब की सेहत देखें, पूरे दिन के ग्राफ़ जाँचें और CSV डाउनलोड करें।",
      themeLight: "लाइट",
      themeDark: "डार्क",
      viewOverview: "ओवरव्यू",
      viewTelemetry: "डिवाइस टेलीमेट्री",
      demoBadge: "नमूना टेलीमेट्री — डेमो कार्यक्षेत्र पूर्वावलोकन",
      sampleNote: "प्रदर्शन के लिए नमूना डेटा दिखाया गया है; साइन इन करने पर आपका लाइव डेटा दिखेगा।",
      previewPlotLabels: ["उत्तरी प्लॉट · A1", "पश्चिमी बाग़ · B4", "दक्षिणी ब्लॉक · C2"],
      previewUpdatedRecent: "४ मिनट पहले अपडेट",
      previewUpdatedLow: "१२ मिनट पहले · कम बैटरी",
      previewExportLabel: "CSV एक्सपोर्ट",
      previewChartLabel: "दैनिक नमी रुझान (%)",
      details: [
        {
          title: "प्राथमिकता आधारित क्रम",
          description:
            "ऑफ़लाइन प्रोब और २०% से कम बैटरी वाले डिवाइस ओवरव्यू में अपने आप सबसे ऊपर दिखते हैं।",
        },
        {
          title: "पूर्ण दिन के रुझान व सारांश",
          description:
            "चुने गए दिन के मिनट-स्तरीय लाइन चार्ट, कच्ची टाइमस्टैम्प तालिका और दैनिक/मासिक औसत देखें।",
        },
        {
          title: "CSV एक्सपोर्ट और क्षेत्रीय भाषाएँ",
          description:
            "अंग्रेज़ी, बांग्ला या हिन्दी में उपयोग करें और किसी भी तिथि या सीमा की CSV डाउनलोड करें।",
        },
      ],
    },
    workflow: {
      sectionIndex: "०४ · कार्यप्रणाली",
      title: "स्थापना से दैनिक रिकॉर्ड तक।",
      steps: [
        {
          number: "०१",
          title: "खेत में AIM लगाएँ",
          description:
            "फसल के जड़ क्षेत्र में अपना प्रोब लगाएँ और रिपोर्ट की गई GPS लोकेशन की पुष्टि करें।",
        },
        {
          number: "०२",
          title: "खाते से सिंक करें",
          description:
            "हरित विकास प्रोफ़ाइल से जुड़े डिवाइस AIM में साइन इन करते ही अपने आप दिखाई देते हैं।",
        },
        {
          number: "०३",
          title: "निगरानी और एक्सपोर्ट",
          description:
            "लाइव डेटा देखें, बैटरी या सिग्नल चेतावनी जाँचें और कभी भी CSV फ़ाइल डाउनलोड करें।",
        },
      ],
      closing: {
        eyebrow: "शुरुआत करें",
        title: "सक्रिय खेतों और नए परिनियोजन के लिए निर्मित।",
        description:
          "मौजूदा ग्राहक सीधे AIM में साइन इन करें; नए फ़ील्ड परिनियोजन या डेमो के लिए हरित विकास से संपर्क करें।",
        existingLabel: "मौजूदा पोर्टल उपयोगकर्ता",
        prospectiveLabel: "नया परिनियोजन व डेमो",
        signIn: "AIM में साइन इन करें",
        contact: "हरित विकास से संपर्क करें",
      },
    },
    footer: {
      tagline: "हरित विकास टेक्नोलॉजी प्रा. लि. द्वारा कृषि मिट्टी निगरानी प्रणाली।",
      aimGroup: "AIM",
      saayaGroup: "प्लेटफ़ॉर्म",
      companyGroup: "हरित विकास",
      links: {
        hardware: "हार्डवेयर",
        specs: "पैरामीटर",
        workflow: "कार्यप्रणाली",
        saaya: "प्लेटफ़ॉर्म",
        signIn: "साइन इन",
        about: "हमारे बारे में",
        contact: "संपर्क",
        email: "info@harit-vikas.com",
      },
      languageLabel: "भाषा",
      copyright: "© २०२६ Harit Vikas Technology Pvt Ltd",
    },
  },
};
