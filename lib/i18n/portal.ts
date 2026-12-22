import type { Locale } from "./types";

export interface PortalCopy {
  common: {
    brandPortal: string;
    brandHardware: string;
    companyName: string;
    online: string;
    offline: string;
    warning: string;
    unknown: string;
    justNow: string;
    minAgo: (n: number) => string;
    hrAgo: (n: number) => string;
    dAgo: (n: number) => string;
    stale: string;
    refresh: string;
    refreshing: string;
    retry: string;
    open: string;
    cancel: string;
    close: string;
    copy: string;
    copied: string;
    language: string;
    themeLight: string;
    themeDark: string;
    switchTheme: string;
    contactSupport: string;
  };
  login: {
    backHome: string;
    portalSubtitle: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    forgotPassword: string;
    showPassword: string;
    hidePassword: string;
    signIn: string;
    signingIn: string;
    needAccountTitle: string;
    needAccountBody: string;
    contactTeam: string;
    checkingSession: string;
    showcaseEyebrow: string;
    showcaseTitle: string;
    showcaseBody: string;
    showcaseDemoLabel: string;
    errors: {
      emptyEmail: string;
      emptyPassword: string;
      enterEmailFirst: string;
      invalidEmail: string;
      tooManyRequests: string;
      userNotFound: string;
      wrongPassword: string;
      genericInvalid: string;
      resetFailed: string;
    };
    resetSent: string;
  };
  shell: {
    workspace: string;
    overview: string;
    devices: string;
    customers: string;
    waitlist: string;
    account: string;
    signOut: string;
    openMenu: string;
    closeMenu: string;
    expandSidebar: string;
    collapseSidebar: string;
    mainNavLabel: string;
    breadcrumbLabel: string;
    accountMenuLabel: string;
    adminRoleFallback: string;
    inactiveTitle: string;
    inactiveBody: (email: string) => string;
  };
  overview: {
    eyebrow: string;
    adminEyebrow: string;
    title: string;
    subtitle: string;
    adminSubtitle: string;
    refreshData: string;
    healthSectionEyebrow: string;
    healthSectionTitle: string;
    updatedLabel: string;
    onPageLoad: string;
    statusUnavailable: string;
    statusUnavailableDetail: string;
    statusChecking: string;
    statusCheckingDetail: string;
    statusNoDevices: string;
    statusNoDevicesDetail: string;
    adminStatusNoDevicesDetail: string;
    statusAttention: (n: number) => string;
    statusAllOnline: string;
    adminStatusAllOnline: string;
    statusSummaryCounts: (online: number, offline: number, lowBatt: number) => string;
    viewAllDevices: string;
    inspectAttention: string;
    metrics: {
      total: { label: string; note: string; adminNote: (customersCount: number) => string };
      online: { label: string; note: string };
      offline: { label: string; note: string };
      lowBattery: { label: string; note: string };
    };
    devicesEyebrow: string;
    adminDevicesEyebrow: string;
    devicesTitle: string;
    devicesSubtitle: string;
    showingCount: (shown: number, total: number) => string;
    loadErrorTitle: string;
    loadErrorDesc: string;
    emptyTitle: string;
    emptyCustomerDesc: string;
    emptyNoCustomerDesc: string;
    emptyAdminDesc: string;
    updatedPrefix: string;
    unassignedCustomer: string;
    customersEyebrow: string;
    customersTitle: string;
    customersSubtitle: (count: number) => string;
    viewAllCustomers: string;
    devicesCountLabel: (n: number) => string;
    waitlistEyebrow: string;
    waitlistTitle: string;
    waitlistSubtitle: (count: number) => string;
    viewAllWaitlist: string;
    waitlistEmptyTitle: string;
    waitlistEmptyDesc: string;
    waitlistErrorDesc: string;
    unnamedSignup: string;
  };
  devices: {
    title: string;
    adminTitle: string;
    subtitle: string;
    adminSubtitle: string;
    searchPlaceholder: string;
    adminSearchPlaceholder: string;
    searchLabel: string;
    filterLabel: string;
    filters: { all: string; online: string; offline: string };
    columns: {
      id: string;
      owner: string;
      status: string;
      battery: string;
      telemetry: string;
      heartbeat: string;
      open: string;
    };
    sortBy: (col: string) => string;
    telemetryUpdated: string;
    lastHeartbeat: string;
    unassigned: string;
    noDevicesTitle: string;
    noDevicesDesc: string;
    adminNoDevicesDesc: string;
    noMatchesTitle: string;
    noMatchesDesc: string;
    clearFilters: string;
    loadErrorTitle: string;
    loadErrorDesc: string;
  };
  customers: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchLabel: string;
    filterLabel: string;
    filters: { all: string; assigned: string; unassigned: string };
    columns: {
      name: string;
      email: string;
      devices: string;
      status: string;
      joined: string;
    };
    activeStatus: string;
    inactiveStatus: string;
    noDevicesAssigned: string;
    noCustomersTitle: string;
    noCustomersDesc: string;
    noMatchesTitle: string;
    noMatchesDesc: string;
    clearFilters: string;
    accessDeniedTitle: string;
    accessDeniedBody: string;
    backToDashboard: string;
    devicesCount: (n: number) => string;
  };
  waitlist: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchLabel: string;
    exportCsv: string;
    columns: {
      name: string;
      email: string;
      joined: string;
      actions: string;
    };
    unnamed: string;
    deleteAction: string;
    deleteAria: (target: string) => string;
    deleteModal: {
      title: string;
      description: (target: string) => string;
      confirm: string;
      deleting: string;
      successToast: string;
      errorToast: string;
    };
    noEntriesTitle: string;
    noEntriesDesc: string;
    noMatchesTitle: string;
    noMatchesDesc: string;
    clearFilters: string;
    loadErrorTitle: string;
    loadErrorDesc: string;
    accessDeniedTitle: string;
    accessDeniedBody: string;
    backToDashboard: string;
    totalCount: (n: number) => string;
  };
  detail: {
    backToDevices: string;
    accessDeniedTitle: string;
    accessDeniedBody: (id: string) => string;
    backToDashboard: string;
    assignedCustomer: string;
    lastSeen: string;
    openMap: string;
    exportCsv: string;
    staleBanner: (age: string) => string;
    listenerWarning: string;
    updatedPrefix: string;
    vsPrevious: string;
    metrics: {
      temperature: string;
      moisture: string;
      ph: string;
      ec: string;
      n: string;
      p: string;
      k: string;
      battery: string;
    };
    tabs: {
      ariaLabel: string;
      charts: string;
      readings: string;
      summaries: string;
    };
    charts: {
      dailyTitle: string;
      dailyDesc: string;
      dateLabel: string;
      metricLabel: string;
      noPoints: string;
      chartAria: (label: string, unit: string) => string;
      monthlyTitle: (period: string) => string;
      yearlyTitle: (period: string) => string;
      summaryAxisNote: string;
      noSummaryData: string;
      currentMonth: string;
      currentYear: string;
      dayPrefix: string;
      monthPrefix: string;
    };
    readings: {
      title: string;
      dateLabel: string;
      allDates: string;
      limitLabel: string;
      rowsOption: (n: number) => string;
      empty: string;
      columns: {
        timestamp: string;
        temp: string;
        moisture: string;
        ph: string;
        ec: string;
        npk: string;
        battery: string;
      };
    };
    summaries: {
      dailyTitle: string;
      monthlyTitle: string;
      exportDailyCsv: string;
      noDaily: string;
      noMonthly: string;
      dailyDownloaded: string;
      columns: {
        date: string;
        month: string;
        temp: string;
        moisture: string;
        ph: string;
        ec: string;
        npk: string;
        readings: string;
      };
    };
    exportModal: {
      title: string;
      specific: string;
      range: string;
      all: string;
      dateLabel: string;
      startDateLabel: string;
      endDateLabel: string;
      download: string;
      exporting: string;
      successToast: string;
      errorToast: string;
      selectDatesError: string;
      noReadingsError: string;
    };
  };
  account: {
    title: string;
    subtitle: string;
    adminSubtitle: string;
    profileTitle: string;
    nameLabel: string;
    emailLabel: string;
    statusLabel: string;
    roleLabel: string;
    preferencesTitle: string;
    preferencesSubtitle: string;
    themeLabel: string;
    languageLabel: string;
    devicesTitle: string;
    managedFleetTitle: string;
    managedCustomersLabel: string;
    managedDevicesLabel: string;
    managedWaitlistLabel: string;
    viewCustomers: string;
    viewDevices: string;
    viewWaitlist: string;
    noDevices: string;
    securityTitle: string;
    securityDesc: (email: string) => string;
    sendReset: string;
    sending: string;
    resetSent: (email: string) => string;
    resetError: string;
    diagnosticsTitle: string;
    diagnosticsSubtitle: string;
    customerIdLabel: string;
    authUidLabel: string;
    notLinked: string;
  };
}

export const portalCopy: Record<Locale, PortalCopy> = {
  en: {
    common: {
      brandPortal: "AIM",
      brandHardware: "AIM",
      companyName: "Harit Vikas",
      online: "Online",
      offline: "Offline",
      warning: "Warning",
      unknown: "unknown",
      justNow: "just now",
      minAgo: (n) => `${n} min ago`,
      hrAgo: (n) => `${n} hr ago`,
      dAgo: (n) => `${n} d ago`,
      stale: "stale",
      refresh: "Refresh",
      refreshing: "Refreshing",
      retry: "Retry",
      open: "Open",
      cancel: "Cancel",
      close: "Close",
      copy: "Copy",
      copied: "Copied",
      language: "Language",
      themeLight: "Light",
      themeDark: "Dark",
      switchTheme: "Toggle color theme",
      contactSupport: "Contact support",
    },
    login: {
      backHome: "Back to AIM home",
      portalSubtitle: "AIM · Field telemetry portal",
      title: "Sign in to AIM",
      subtitle: "Access live AIM sensor telemetry, historical trends, and CSV records for your fields.",
      emailLabel: "Email address",
      emailPlaceholder: "name@example.com",
      passwordLabel: "Password",
      forgotPassword: "Forgot password?",
      showPassword: "Show password",
      hidePassword: "Hide password",
      signIn: "Sign in",
      signingIn: "Signing in…",
      needAccountTitle: "Don't have credentials yet?",
      needAccountBody: "Customer accounts are provisioned by Harit Vikas when your AIM device is assigned.",
      contactTeam: "Contact Harit Vikas",
      checkingSession: "Checking your session…",
      showcaseEyebrow: "AIM PLATFORM",
      showcaseTitle: "Your root-zone readings, always ready.",
      showcaseBody:
        "Monitor soil moisture, temperature, pH, EC, and NPK trends across every assigned AIM probe.",
      showcaseDemoLabel: "Illustrative field preview",
      errors: {
        emptyEmail: "Email address cannot be empty.",
        emptyPassword: "Password cannot be empty.",
        enterEmailFirst: "Enter your email address above first.",
        invalidEmail: "Please enter a valid email address.",
        tooManyRequests: "Too many failed attempts. Please try again later.",
        userNotFound: "No account found with this email address.",
        wrongPassword: "Incorrect password. Please try again.",
        genericInvalid: "Invalid email or password.",
        resetFailed: "Could not send password reset email. Please verify your email.",
      },
      resetSent: "Password reset link sent to your email address.",
    },
    shell: {
      workspace: "AIM WORKSPACE",
      overview: "Overview",
      devices: "My Devices",
      customers: "Customers",
      waitlist: "Waitlist",
      account: "Account",
      signOut: "Sign out",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      expandSidebar: "Expand sidebar",
      collapseSidebar: "Collapse sidebar",
      mainNavLabel: "Main navigation",
      breadcrumbLabel: "Breadcrumb",
      accountMenuLabel: "Open account settings",
      adminRoleFallback: "Admin",
      inactiveTitle: "Account Inactive",
      inactiveBody: (email) =>
        `Your customer account (${email}) is currently marked as inactive. Please contact Harit Vikas support to restore access.`,
    },
    overview: {
      eyebrow: "AIM / OVERVIEW",
      adminEyebrow: "AIM / ADMIN OVERVIEW",
      title: "Field overview",
      subtitle: "Operational health and latest readings from your assigned AIM devices.",
      adminSubtitle: "Operational health and latest readings across all fleet AIM devices and customers.",
      refreshData: "Refresh data",
      healthSectionEyebrow: "NETWORK HEALTH",
      healthSectionTitle: "At a glance",
      updatedLabel: "Updated",
      onPageLoad: "on page load",
      statusUnavailable: "Sensor status unavailable",
      statusUnavailableDetail: "Check your connection, then refresh the data.",
      statusChecking: "Checking sensor status",
      statusCheckingDetail: "Loading the latest readings from your assigned AIM devices.",
      statusNoDevices: "No sensors assigned yet",
      statusNoDevicesDetail: "Contact Harit Vikas support to link AIM devices to your account.",
      adminStatusNoDevicesDetail: "No AIM devices were found in the database.",
      statusAttention: (n) => `${n} ${n === 1 ? "device needs" : "devices need"} attention`,
      statusAllOnline: "All assigned devices are online",
      adminStatusAllOnline: "All fleet devices are online",
      statusSummaryCounts: (online, offline, lowBatt) =>
        `${online} online · ${offline} offline · ${lowBatt} low battery`,
      viewAllDevices: "View all devices",
      inspectAttention: "Inspect devices",
      metrics: {
        total: {
          label: "Total devices",
          note: "Assigned to your account",
          adminNote: (customersCount) => `Across ${customersCount} customers`,
        },
        online: { label: "Online now", note: "Currently connected" },
        offline: { label: "Offline", note: "Check power or signal" },
        lowBattery: { label: "Low battery", note: "Below 20% charge" },
      },
      devicesEyebrow: "YOUR SENSORS",
      adminDevicesEyebrow: "ALL SENSORS",
      devicesTitle: "Device activity",
      devicesSubtitle: "Prioritizing offline and low-battery probes first",
      showingCount: (shown, total) => `Showing ${shown} of ${total} devices`,
      loadErrorTitle: "Could not load devices",
      loadErrorDesc: "Check your connection and try again.",
      emptyTitle: "No devices assigned yet",
      emptyCustomerDesc: "Contact Harit Vikas support to assign an AIM device to your account.",
      emptyNoCustomerDesc: "No matching customer profile was found. Contact Harit Vikas support.",
      emptyAdminDesc: "No AIM devices exist in Firestore yet.",
      updatedPrefix: "Updated",
      unassignedCustomer: "Unassigned",
      customersEyebrow: "CUSTOMER ACCOUNTS",
      customersTitle: "Customers",
      customersSubtitle: (count) => `${count} registered customer records`,
      viewAllCustomers: "View all customers",
      devicesCountLabel: (n) => `${n} ${n === 1 ? "device" : "devices"}`,
      waitlistEyebrow: "LAUNCH INTEREST",
      waitlistTitle: "Waitlist signups",
      waitlistSubtitle: (count) => `${count} launch ${count === 1 ? "signup" : "signups"}`,
      viewAllWaitlist: "View waitlist",
      waitlistEmptyTitle: "No waitlist signups yet",
      waitlistEmptyDesc: "New signups from the AIM landing page will appear here.",
      waitlistErrorDesc: "Could not load waitlist entries right now.",
      unnamedSignup: "Unnamed",
    },
    devices: {
      title: "My Devices",
      adminTitle: "All Devices",
      subtitle: "AIM probes assigned to your account",
      adminSubtitle: "All AIM probes across customer accounts",
      searchPlaceholder: "Search device ID",
      adminSearchPlaceholder: "Search device ID or customer",
      searchLabel: "Search device ID",
      filterLabel: "Filter devices by status",
      filters: { all: "All", online: "Online", offline: "Offline" },
      columns: {
        id: "Device ID",
        owner: "Customer",
        status: "Status",
        battery: "Battery",
        telemetry: "Temp / Moisture",
        heartbeat: "Last heartbeat",
        open: "Action",
      },
      sortBy: (col) => `Sort by ${col}`,
      telemetryUpdated: "Telemetry",
      lastHeartbeat: "Heartbeat",
      unassigned: "Unassigned",
      noDevicesTitle: "No devices assigned yet",
      noDevicesDesc: "Contact Harit Vikas support to assign a device.",
      adminNoDevicesDesc: "No devices were found in the database.",
      noMatchesTitle: "No matching devices",
      noMatchesDesc: "Try clearing your search or switching the status filter.",
      clearFilters: "Clear filters",
      loadErrorTitle: "Could not load devices",
      loadErrorDesc: "Check your connection and try again.",
    },
    customers: {
      title: "Customers",
      subtitle: "Customer profiles and assigned AIM devices",
      searchPlaceholder: "Search customer, email, or device ID",
      searchLabel: "Search customers",
      filterLabel: "Filter customers by device assignment",
      filters: { all: "All", assigned: "With devices", unassigned: "No devices" },
      columns: {
        name: "Customer",
        email: "Email",
        devices: "Assigned devices",
        status: "Status",
        joined: "Joined",
      },
      activeStatus: "Active",
      inactiveStatus: "Inactive",
      noDevicesAssigned: "None",
      noCustomersTitle: "No customers found",
      noCustomersDesc: "No customer records exist in Firestore yet.",
      noMatchesTitle: "No matching customers",
      noMatchesDesc: "Try clearing your search or switching the filter.",
      clearFilters: "Clear filters",
      accessDeniedTitle: "Admin Access Required",
      accessDeniedBody: "Only administrator accounts can view the customer directory.",
      backToDashboard: "Back to Overview",
      devicesCount: (n) => `${n} ${n === 1 ? "device" : "devices"}`,
    },
    waitlist: {
      title: "Waitlist",
      subtitle: "Launch signups submitted on the AIM landing page",
      searchPlaceholder: "Search name or email",
      searchLabel: "Search waitlist",
      exportCsv: "Export CSV",
      columns: {
        name: "Name",
        email: "Email",
        joined: "Joined",
        actions: "Action",
      },
      unnamed: "—",
      deleteAction: "Remove from waitlist",
      deleteAria: (target) => `Remove ${target} from waitlist`,
      deleteModal: {
        title: "Remove from waitlist",
        description: (target) =>
          `Remove ${target} from the AIM waitlist? This deletes their signup record from Firestore.`,
        confirm: "Remove",
        deleting: "Removing…",
        successToast: "Waitlist signup removed.",
        errorToast: "Could not remove waitlist signup.",
      },
      noEntriesTitle: "No waitlist signups yet",
      noEntriesDesc: "People who join from the AIM landing page will appear here.",
      noMatchesTitle: "No matching signups",
      noMatchesDesc: "Try clearing your search query.",
      clearFilters: "Clear search",
      loadErrorTitle: "Could not load waitlist",
      loadErrorDesc: "Check your server credentials and try again.",
      accessDeniedTitle: "Admin Access Required",
      accessDeniedBody: "Only administrator accounts can view waitlist signups.",
      backToDashboard: "Back to Overview",
      totalCount: (n) => `${n} ${n === 1 ? "signup" : "signups"}`,
    },
    detail: {
      backToDevices: "Back to My Devices",
      accessDeniedTitle: "Access Denied",
      accessDeniedBody: (id) =>
        `Device ${id} is not assigned to your account. You can only view devices registered under your profile.`,
      backToDashboard: "Back to Overview",
      assignedCustomer: "Customer",
      lastSeen: "Last heartbeat",
      openMap: "Open in Maps",
      exportCsv: "Export CSV",
      staleBanner: (age) => `Telemetry data is stale · last updated ${age}`,
      listenerWarning: "Some live telemetry streams could not be loaded. Showing available data.",
      updatedPrefix: "Updated",
      vsPrevious: "vs prev",
      metrics: {
        temperature: "Temperature",
        moisture: "Soil moisture",
        ph: "pH",
        ec: "EC",
        n: "Nitrogen",
        p: "Phosphorus",
        k: "Potassium",
        battery: "Battery",
      },
      tabs: {
        ariaLabel: "Device telemetry views",
        charts: "Charts & Trends",
        readings: "Raw Readings",
        summaries: "Daily & Monthly Summaries",
      },
      charts: {
        dailyTitle: "Daily Sensor Trend",
        dailyDesc: "Inspect readings recorded across the selected day for the chosen metric.",
        dateLabel: "Chart date",
        metricLabel: "Metric",
        noPoints: "No sensor points recorded for this date.",
        chartAria: (label, unit) => `${label} trend${unit ? ` in ${unit}` : ""} over the selected day`,
        monthlyTitle: (period) => `Monthly Daily Summary (${period})`,
        yearlyTitle: (period) => `Yearly Monthly Summary (${period})`,
        summaryAxisNote: "Aggregated summary values recorded per period",
        noSummaryData: "No summary data available yet.",
        currentMonth: "Current Month",
        currentYear: "Current Year",
        dayPrefix: "Day",
        monthPrefix: "Month",
      },
      readings: {
        title: "Raw Readings",
        dateLabel: "Filter by date",
        allDates: "All Dates",
        limitLabel: "Row limit",
        rowsOption: (n) => `${n} rows`,
        empty: "No readings found for the selected filter.",
        columns: {
          timestamp: "Timestamp",
          temp: "Temp (°C)",
          moisture: "Moisture (%)",
          ph: "pH",
          ec: "EC (µS/cm)",
          npk: "N / P / K (mg/kg)",
          battery: "Battery (%)",
        },
      },
      summaries: {
        dailyTitle: "Daily Summaries",
        monthlyTitle: "Monthly Summaries",
        exportDailyCsv: "Export Daily CSV",
        noDaily: "No daily summaries available.",
        noMonthly: "No monthly summaries available.",
        dailyDownloaded: "Daily summaries downloaded.",
        columns: {
          date: "Date",
          month: "Month",
          temp: "Avg Temp (°C)",
          moisture: "Avg Moisture (%)",
          ph: "Avg pH",
          ec: "Avg EC (µS/cm)",
          npk: "Avg N / P / K",
          readings: "Readings",
        },
      },
      exportModal: {
        title: "Export Telemetry CSV",
        specific: "Specific Date",
        range: "Date Range",
        all: "All Readings",
        dateLabel: "Date",
        startDateLabel: "Start Date",
        endDateLabel: "End Date",
        download: "Download CSV",
        exporting: "Exporting…",
        successToast: "CSV downloaded.",
        errorToast: "Could not export readings.",
        selectDatesError: "Please select valid dates.",
        noReadingsError: "No readings found for the selected options.",
      },
    },
    account: {
      title: "Account",
      subtitle: "Profile, preferences, and assigned AIM devices",
      adminSubtitle: "Administrator profile, preferences, and fleet access",
      profileTitle: "Profile",
      nameLabel: "Name",
      emailLabel: "Email",
      statusLabel: "Account status",
      roleLabel: "Role",
      preferencesTitle: "Preferences",
      preferencesSubtitle: "Saved across the AIM portal and landing page",
      themeLabel: "Appearance",
      languageLabel: "Language",
      devicesTitle: "Assigned devices",
      managedFleetTitle: "Managed fleet access",
      managedCustomersLabel: "Customers",
      managedDevicesLabel: "Devices",
      managedWaitlistLabel: "Waitlist",
      viewCustomers: "View customers",
      viewDevices: "View devices",
      viewWaitlist: "View waitlist",
      noDevices: "No devices assigned yet.",
      securityTitle: "Security",
      securityDesc: (email) => `Send a password reset link to ${email}.`,
      sendReset: "Send password reset email",
      sending: "Sending…",
      resetSent: (email) => `Password reset link sent to ${email}.`,
      resetError: "Could not send the password reset email. Please try again.",
      diagnosticsTitle: "Support & Diagnostics",
      diagnosticsSubtitle: "Share these identifiers only if requested by Harit Vikas support.",
      customerIdLabel: "Customer record ID",
      authUidLabel: "Auth UID",
      notLinked: "Not linked",
    },
  },
  bn: {
    common: {
      brandPortal: "AIM",
      brandHardware: "AIM",
      companyName: "হরিৎ বিকাশ",
      online: "অনলাইন",
      offline: "অফলাইন",
      warning: "সতর্কতা",
      unknown: "অজানা",
      justNow: "এইমাত্র",
      minAgo: (n) => `${n} মিনিট আগে`,
      hrAgo: (n) => `${n} ঘণ্টা আগে`,
      dAgo: (n) => `${n} দিন আগে`,
      stale: "পুরনো",
      refresh: "রিফ্রেশ",
      refreshing: "রিফ্রেশ হচ্ছে",
      retry: "আবার চেষ্টা করুন",
      open: "খুলুন",
      cancel: "বাতিল",
      close: "বন্ধ করুন",
      copy: "কপি",
      copied: "কপি হয়েছে",
      language: "ভাষা",
      themeLight: "হালকা",
      themeDark: "গাঢ়",
      switchTheme: "রঙের থিম পরিবর্তন করুন",
      contactSupport: "সহায়তায় যোগাযোগ করুন",
    },
    login: {
      backHome: "AIM হোমে ফিরুন",
      portalSubtitle: "AIM · ফিল্ড টেলিমেট্রি পোর্টাল",
      title: "AIM-এ সাইন ইন করুন",
      subtitle: "আপনার মাঠের AIM সেন্সর রিডিং, ঐতিহাসিক ধারা ও CSV রেকর্ড দেখুন।",
      emailLabel: "ইমেল ঠিকানা",
      emailPlaceholder: "name@example.com",
      passwordLabel: "পাসওয়ার্ড",
      forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
      showPassword: "পাসওয়ার্ড দেখুন",
      hidePassword: "পাসওয়ার্ড লুকান",
      signIn: "সাইন ইন",
      signingIn: "সাইন ইন হচ্ছে…",
      needAccountTitle: "এখনো অ্যাকাউন্টের তথ্য পাননি?",
      needAccountBody: "আপনার AIM ডিভাইস যুক্ত করার সময় হরিৎ বিকাশ থেকে গ্রাহক অ্যাকাউন্ট তৈরি করে দেওয়া হয়।",
      contactTeam: "হরিৎ বিকাশের সঙ্গে যোগাযোগ করুন",
      checkingSession: "সেশন যাচাই করা হচ্ছে…",
      showcaseEyebrow: "AIM প্ল্যাটফর্ম",
      showcaseTitle: "মাটির প্রতিটি তথ্য, সবসময় হাতের নাগালে।",
      showcaseBody:
        "প্রতিটি নির্ধারিত AIM প্রোবের মাটির আর্দ্রতা, তাপমাত্রা, pH, EC এবং NPK ধারা পর্যবেক্ষণ করুন।",
      showcaseDemoLabel: "নমুনা মাঠের প্রিভিউ",
      errors: {
        emptyEmail: "ইমেল ঠিকানা খালি রাখা যাবে না।",
        emptyPassword: "পাসওয়ার্ড খালি রাখা যাবে না।",
        enterEmailFirst: "প্রথমে উপরে আপনার ইমেল ঠিকানা লিখুন।",
        invalidEmail: "অনুগ্রহ করে সঠিক ইমেল ঠিকানা দিন।",
        tooManyRequests: "অনেকবার ব্যর্থ চেষ্টা হয়েছে। পরে আবার চেষ্টা করুন।",
        userNotFound: "এই ইমেল ঠিকানায় কোনো অ্যাকাউন্ট পাওয়া যায়নি।",
        wrongPassword: "পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।",
        genericInvalid: "ইমেল বা পাসওয়ার্ড সঠিক নয়।",
        resetFailed: "পাসওয়ার্ড রিসেট ইমেল পাঠানো যায়নি। ইমেল যাচাই করুন।",
      },
      resetSent: "আপনার ইমেলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে।",
    },
    shell: {
      workspace: "AIM ওয়ার্কস্পেস",
      overview: "ওভারভিউ",
      devices: "আমার ডিভাইস",
      customers: "গ্রাহকবৃন্দ",
      waitlist: "অপেক্ষমাণ তালিকা",
      account: "অ্যাকাউন্ট",
      signOut: "সাইন আউট",
      openMenu: "নেভিগেশন মেনু খুলুন",
      closeMenu: "নেভিগেশন মেনু বন্ধ করুন",
      expandSidebar: "সাইডবার প্রসারিত করুন",
      collapseSidebar: "সাইডবার সংকুচিত করুন",
      mainNavLabel: "প্রধান নেভিগেশন",
      breadcrumbLabel: "ব্রেডক্রাম্ব",
      accountMenuLabel: "অ্যাকাউন্ট সেটিংস খুলুন",
      adminRoleFallback: "অ্যাডমিন",
      inactiveTitle: "অ্যাকাউন্ট নিষ্ক্রিয়",
      inactiveBody: (email) =>
        `আপনার গ্রাহক অ্যাকাউন্ট (${email}) বর্তমানে নিষ্ক্রিয় অবস্থায় আছে। অ্যাক্সেস পুনরুদ্ধার করতে হরিৎ বিকাশ সহায়তায় যোগাযোগ করুন।`,
    },
    overview: {
      eyebrow: "AIM / ওভারভিউ",
      adminEyebrow: "AIM / অ্যাডমিন ওভারভিউ",
      title: "মাঠের ওভারভিউ",
      subtitle: "আপনার নির্ধারিত AIM ডিভাইসগুলোর অবস্থা ও সাম্প্রতিক রিডিং।",
      adminSubtitle: "সমস্ত AIM ডিভাইস এবং গ্রাহক অ্যাকাউন্টের অবস্থা ও সাম্প্রতিক রিডিং।",
      refreshData: "তথ্য রিফ্রেশ করুন",
      healthSectionEyebrow: "নেটওয়ার্ক স্বাস্থ্য",
      healthSectionTitle: "এক নজরে",
      updatedLabel: "আপডেট",
      onPageLoad: "পৃষ্ঠা লোডের সময়",
      statusUnavailable: "সেন্সরের অবস্থা পাওয়া যাচ্ছে না",
      statusUnavailableDetail: "সংযোগ পরীক্ষা করে তথ্য রিফ্রেশ করুন।",
      statusChecking: "সেন্সরের অবস্থা যাচাই হচ্ছে",
      statusCheckingDetail: "আপনার AIM ডিভাইস থেকে সাম্প্রতিক রিডিং লোড হচ্ছে।",
      statusNoDevices: "এখনো কোনো সেন্সর যুক্ত নেই",
      statusNoDevicesDetail: "অ্যাকাউন্টে AIM ডিভাইস যুক্ত করতে হরিৎ বিকাশ সহায়তায় যোগাযোগ করুন।",
      adminStatusNoDevicesDetail: "ডেটাবেসে কোনো AIM ডিভাইস পাওয়া যায়নি।",
      statusAttention: (n) => `${n}টি ডিভাইসে নজর দেওয়া প্রয়োজন`,
      statusAllOnline: "সব নির্ধারিত ডিভাইস অনলাইন আছে",
      adminStatusAllOnline: "সমস্ত ডিভাইস অনলাইন আছে",
      statusSummaryCounts: (online, offline, lowBatt) =>
        `${online} অনলাইন · ${offline} অফলাইন · ${lowBatt} কম ব্যাটারি`,
      viewAllDevices: "সব ডিভাইস দেখুন",
      inspectAttention: "ডিভাইস পরীক্ষা করুন",
      metrics: {
        total: {
          label: "মোট ডিভাইস",
          note: "আপনার অ্যাকাউন্টে যুক্ত",
          adminNote: (customersCount) => `${customersCount} জন গ্রাহক জুড়ে`,
        },
        online: { label: "এখন অনলাইন", note: "বর্তমানে সংযুক্ত" },
        offline: { label: "অফলাইন", note: "পাওয়ার বা সংযোগ দেখুন" },
        lowBattery: { label: "কম ব্যাটারি", note: "২০%-এর কম চার্জ" },
      },
      devicesEyebrow: "আপনার সেন্সর",
      adminDevicesEyebrow: "সব সেন্সর",
      devicesTitle: "ডিভাইস কার্যক্রম",
      devicesSubtitle: "অফলাইন ও কম ব্যাটারির প্রোব প্রথমে দেখানো হচ্ছে",
      showingCount: (shown, total) => `${total}টির মধ্যে ${shown}টি ডিভাইস দেখানো হচ্ছে`,
      loadErrorTitle: "ডিভাইস লোড করা যায়নি",
      loadErrorDesc: "সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
      emptyTitle: "এখনো কোনো ডিভাইস যুক্ত নেই",
      emptyCustomerDesc: "অ্যাকাউন্টে AIM ডিভাইস যুক্ত করতে হরিৎ বিকাশ সহায়তায় যোগাযোগ করুন।",
      emptyNoCustomerDesc: "কোনো গ্রাহক প্রোফাইল পাওয়া যায়নি। হরিৎ বিকাশ সহায়তায় যোগাযোগ করুন।",
      emptyAdminDesc: "Firestore-এ এখনো কোনো AIM ডিভাইস নেই।",
      updatedPrefix: "আপডেট",
      unassignedCustomer: "নির্ধারিত নয়",
      customersEyebrow: "গ্রাহক অ্যাকাউন্ট",
      customersTitle: "গ্রাহকবৃন্দ",
      customersSubtitle: (count) => `${count}টি নিবন্ধিত গ্রাহক রেকর্ড`,
      viewAllCustomers: "সব গ্রাহক দেখুন",
      devicesCountLabel: (n) => `${n}টি ডিভাইস`,
      waitlistEyebrow: "লঞ্চ আগ্রহ",
      waitlistTitle: "অপেক্ষমাণ তালিকা",
      waitlistSubtitle: (count) => `${count}টি লঞ্চ সাইনআপ`,
      viewAllWaitlist: "তালিকা দেখুন",
      waitlistEmptyTitle: "এখনো কোনো অপেক্ষমাণ সাইনআপ নেই",
      waitlistEmptyDesc: "AIM মূল পৃষ্ঠা থেকে নতুন সাইনআপ এখানে দেখা যাবে।",
      waitlistErrorDesc: "এই মুহূর্তে অপেক্ষমাণ তালিকা লোড করা যায়নি।",
      unnamedSignup: "নামহীন",
    },
    devices: {
      title: "আমার ডিভাইস",
      adminTitle: "সব ডিভাইস",
      subtitle: "আপনার অ্যাকাউন্টে যুক্ত AIM প্রোবসমূহ",
      adminSubtitle: "সব গ্রাহক অ্যাকাউন্টের AIM প্রোবসমূহ",
      searchPlaceholder: "ডিভাইস ID খুঁজুন",
      adminSearchPlaceholder: "ডিভাইস ID বা গ্রাহক খুঁজুন",
      searchLabel: "ডিভাইস ID খুঁজুন",
      filterLabel: "অবস্থা অনুযায়ী ফিল্টার করুন",
      filters: { all: "সব", online: "অনলাইন", offline: "অফলাইন" },
      columns: {
        id: "ডিভাইস ID",
        owner: "গ্রাহক",
        status: "অবস্থা",
        battery: "ব্যাটারি",
        telemetry: "তাপমাত্রা / আর্দ্রতা",
        heartbeat: "সর্বশেষ হার্টবিট",
        open: "পদক্ষেপ",
      },
      sortBy: (col) => `${col} অনুযায়ী সাজান`,
      telemetryUpdated: "টেলিমেট্রি",
      lastHeartbeat: "হার্টবিট",
      unassigned: "নির্ধারিত নয়",
      noDevicesTitle: "এখনো কোনো ডিভাইস যুক্ত নেই",
      noDevicesDesc: "ডিভাইস যুক্ত করতে হরিৎ বিকাশ সহায়তায় যোগাযোগ করুন।",
      adminNoDevicesDesc: "ডেটাবেসে কোনো ডিভাইস পাওয়া যায়নি।",
      noMatchesTitle: "মিলছে এমন কোনো ডিভাইস নেই",
      noMatchesDesc: "অনুসন্ধান মুছে ফেলুন বা অবস্থার ফিল্টার পরিবর্তন করুন।",
      clearFilters: "ফিল্টার মুছুন",
      loadErrorTitle: "ডিভাইস লোড করা যায়নি",
      loadErrorDesc: "সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।",
    },
    customers: {
      title: "গ্রাহকবৃন্দ",
      subtitle: "গ্রাহক প্রোফাইল ও যুক্ত AIM ডিভাইস",
      searchPlaceholder: "গ্রাহক, ইমেল বা ডিভাইস ID খুঁজুন",
      searchLabel: "গ্রাহক খুঁজুন",
      filterLabel: "ডিভাইস সংযুক্তি অনুযায়ী ফিল্টার করুন",
      filters: { all: "সব", assigned: "ডিভাইসযুক্ত", unassigned: "ডিভাইস নেই" },
      columns: {
        name: "গ্রাহক",
        email: "ইমেল",
        devices: "যুক্ত ডিভাইস",
        status: "অবস্থা",
        joined: "যুক্ত হয়েছেন",
      },
      activeStatus: "সক্রিয়",
      inactiveStatus: "নিষ্ক্রিয়",
      noDevicesAssigned: "নেই",
      noCustomersTitle: "কোনো গ্রাহক পাওয়া যায়নি",
      noCustomersDesc: "Firestore-এ এখনো কোনো গ্রাহক রেকর্ড নেই।",
      noMatchesTitle: "মিলছে এমন কোনো গ্রাহক নেই",
      noMatchesDesc: "অনুসন্ধান মুছে ফেলুন বা ফিল্টার পরিবর্তন করুন।",
      clearFilters: "ফিল্টার মুছুন",
      accessDeniedTitle: "অ্যাডমিন অ্যাক্সেস প্রয়োজন",
      accessDeniedBody: "শুধুমাত্র অ্যাডমিন অ্যাকাউন্ট গ্রাহক তালিকা দেখতে পারবেন।",
      backToDashboard: "ওভারভিউতে ফিরুন",
      devicesCount: (n) => `${n}টি ডিভাইস`,
    },
    waitlist: {
      title: "অপেক্ষমাণ তালিকা",
      subtitle: "AIM মূল পৃষ্ঠা থেকে জমা দেওয়া লঞ্চ সাইনআপসমূহ",
      searchPlaceholder: "নাম বা ইমেল খুঁজুন",
      searchLabel: "অপেক্ষমাণ তালিকা খুঁজুন",
      exportCsv: "CSV রপ্তানি",
      columns: {
        name: "নাম",
        email: "ইমেল",
        joined: "যুক্ত হয়েছেন",
        actions: "পদক্ষেপ",
      },
      unnamed: "—",
      deleteAction: "তালিকা থেকে সরান",
      deleteAria: (target) => `${target}-কে অপেক্ষমাণ তালিকা থেকে সরান`,
      deleteModal: {
        title: "অপেক্ষমাণ তালিকা থেকে সরান",
        description: (target) =>
          `${target}-কে AIM অপেক্ষমাণ তালিকা থেকে সরাতে চান? এতে Firestore থেকে তথ্যটি মুছে যাবে।`,
        confirm: "সরিয়ে দিন",
        deleting: "সরানো হচ্ছে…",
        successToast: "অপেক্ষমাণ সাইনআপ সরানো হয়েছে।",
        errorToast: "অপেক্ষমাণ সাইনআপ সরানো যায়নি।",
      },
      noEntriesTitle: "এখনো কোনো সাইনআপ নেই",
      noEntriesDesc: "AIM মূল পৃষ্ঠা থেকে কেউ যুক্ত হলে এখানে দেখা যাবে।",
      noMatchesTitle: "মিলছে এমন কোনো সাইনআপ নেই",
      noMatchesDesc: "অনুসন্ধান মুছে আবার চেষ্টা করুন।",
      clearFilters: "অনুসন্ধান মুছুন",
      loadErrorTitle: "অপেক্ষমাণ তালিকা লোড করা যায়নি",
      loadErrorDesc: "সার্ভার ক্রেডেনশিয়াল পরীক্ষা করে আবার চেষ্টা করুন।",
      accessDeniedTitle: "অ্যাডমিন অ্যাক্সেস প্রয়োজন",
      accessDeniedBody: "শুধুমাত্র অ্যাডমিন অ্যাকাউন্ট অপেক্ষমাণ তালিকা দেখতে পারবেন।",
      backToDashboard: "ওভারভিউতে ফিরুন",
      totalCount: (n) => `${n}টি সাইনআপ`,
    },
    detail: {
      backToDevices: "আমার ডিভাইসে ফিরুন",
      accessDeniedTitle: "অ্যাক্সেস অনুমোদিত নয়",
      accessDeniedBody: (id) =>
        `${id} ডিভাইসটি আপনার অ্যাকাউন্টে যুক্ত নয়। আপনি কেবল আপনার প্রোফাইলের ডিভাইস দেখতে পারবেন।`,
      backToDashboard: "ওভারভিউতে ফিরুন",
      assignedCustomer: "গ্রাহক",
      lastSeen: "সর্বশেষ হার্টবিট",
      openMap: "মানচিত্রে খুলুন",
      exportCsv: "CSV রপ্তানি",
      staleBanner: (age) => `টেলিমেট্রি তথ্য পুরনো · সর্বশেষ আপডেট ${age}`,
      listenerWarning: "কিছু লাইভ টেলিমেট্রি স্ট্রিম লোড হয়নি। উপলব্ধ তথ্য দেখানো হচ্ছে।",
      updatedPrefix: "আপডেট",
      vsPrevious: "আগের চেয়ে",
      metrics: {
        temperature: "তাপমাত্রা",
        moisture: "মাটির আর্দ্রতা",
        ph: "pH",
        ec: "EC",
        n: "নাইট্রোজেন",
        p: "ফসফরাস",
        k: "পটাশিয়াম",
        battery: "ব্যাটারি",
      },
      tabs: {
        ariaLabel: "ডিভাইস টেলিমেট্রি ভিউ",
        charts: "চার্ট ও ধারা",
        readings: "কাঁচা রিডিং",
        summaries: "দৈনিক ও মাসিক সারসংক্ষেপ",
      },
      charts: {
        dailyTitle: "দৈনিক সেন্সর ধারা",
        dailyDesc: "নির্বাচিত তারিখে নির্দিষ্ট পরিমাপের সব রিডিং দেখুন।",
        dateLabel: "চার্টের তারিখ",
        metricLabel: "পরিমাপ",
        noPoints: "এই তারিখে কোনো সেন্সর পয়েন্ট পাওয়া যায়নি।",
        chartAria: (label, unit) => `নির্বাচিত দিনে ${label}${unit ? ` (${unit})` : ""}-এর ধারা`,
        monthlyTitle: (period) => `মাসিক দৈনিক সারসংক্ষেপ (${period})`,
        yearlyTitle: (period) => `বাৎসরিক মাসিক সারসংক্ষেপ (${period})`,
        summaryAxisNote: "প্রতি সময়কালে সংরক্ষিত সারসংক্ষেপ মান",
        noSummaryData: "এখনো কোনো সারসংক্ষেপ তথ্য নেই।",
        currentMonth: "চলতি মাস",
        currentYear: "চলতি বছর",
        dayPrefix: "দিন",
        monthPrefix: "মাস",
      },
      readings: {
        title: "কাঁচা রিডিং",
        dateLabel: "তারিখ অনুযায়ী ফিল্টার",
        allDates: "সব তারিখ",
        limitLabel: "সারির সংখ্যা",
        rowsOption: (n) => `${n} সারি`,
        empty: "নির্বাচিত ফিল্টারে কোনো রিডিং পাওয়া যায়নি।",
        columns: {
          timestamp: "সময়",
          temp: "তাপমাত্রা (°C)",
          moisture: "আর্দ্রতা (%)",
          ph: "pH",
          ec: "EC (µS/cm)",
          npk: "N / P / K (mg/kg)",
          battery: "ব্যাটারি (%)",
        },
      },
      summaries: {
        dailyTitle: "দৈনিক সারসংক্ষেপ",
        monthlyTitle: "মাসিক সারসংক্ষেপ",
        exportDailyCsv: "দৈনিক CSV রপ্তানি",
        noDaily: "কোনো দৈনিক সারসংক্ষেপ নেই।",
        noMonthly: "কোনো মাসিক সারসংক্ষেপ নেই।",
        dailyDownloaded: "দৈনিক সারসংক্ষেপ ডাউনলোড হয়েছে।",
        columns: {
          date: "তারিখ",
          month: "মাস",
          temp: "গড় তাপমাত্রা (°C)",
          moisture: "গড় আর্দ্রতা (%)",
          ph: "গড় pH",
          ec: "গড় EC (µS/cm)",
          npk: "গড় N / P / K",
          readings: "রিডিং",
        },
      },
      exportModal: {
        title: "টেলিমেট্রি CSV রপ্তানি",
        specific: "নির্দিষ্ট তারিখ",
        range: "তারিখের পরিসর",
        all: "সব রিডিং",
        dateLabel: "তারিখ",
        startDateLabel: "শুরুর তারিখ",
        endDateLabel: "শেষের তারিখ",
        download: "CSV ডাউনলোড করুন",
        exporting: "রপ্তানি হচ্ছে…",
        successToast: "CSV ডাউনলোড হয়েছে।",
        errorToast: "রিডিং রপ্তানি করা যায়নি।",
        selectDatesError: "অনুগ্রহ করে সঠিক তারিখ নির্বাচন করুন।",
        noReadingsError: "নির্বাচিত বিকল্পের জন্য কোনো রিডিং পাওয়া যায়নি।",
      },
    },
    account: {
      title: "অ্যাকাউন্ট",
      subtitle: "প্রোফাইল, পছন্দসমূহ এবং যুক্ত AIM ডিভাইস",
      adminSubtitle: "অ্যাডমিন প্রোফাইল, পছন্দসমূহ এবং ফ্লিট অ্যাক্সেস",
      profileTitle: "প্রোফাইল",
      nameLabel: "নাম",
      emailLabel: "ইমেল",
      statusLabel: "অ্যাকাউন্টের অবস্থা",
      roleLabel: "ভূমিকা",
      preferencesTitle: "পছন্দসমূহ",
      preferencesSubtitle: "AIM পোর্টাল এবং মূল পৃষ্ঠাজুড়ে সংরক্ষিত থাকে",
      themeLabel: "থিম",
      languageLabel: "ভাষা",
      devicesTitle: "যুক্ত ডিভাইস",
      managedFleetTitle: "পরিচালিত ফ্লিট অ্যাক্সেস",
      managedCustomersLabel: "গ্রাহক",
      managedDevicesLabel: "ডিভাইস",
      managedWaitlistLabel: "অপেক্ষমাণ তালিকা",
      viewCustomers: "গ্রাহক দেখুন",
      viewDevices: "ডিভাইস দেখুন",
      viewWaitlist: "তালিকা দেখুন",
      noDevices: "এখনো কোনো ডিভাইস যুক্ত নেই।",
      securityTitle: "নিরাপত্তা",
      securityDesc: (email) => `${email} ঠিকানায় পাসওয়ার্ড রিসেট লিংক পাঠান।`,
      sendReset: "পাসওয়ার্ড রিসেট ইমেল পাঠান",
      sending: "পাঠানো হচ্ছে…",
      resetSent: (email) => `${email} ঠিকানায় পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে।`,
      resetError: "পাসওয়ার্ড রিসেট ইমেল পাঠানো যায়নি। আবার চেষ্টা করুন।",
      diagnosticsTitle: "সহায়তা ও ডায়াগনস্টিক্স",
      diagnosticsSubtitle: "হরিৎ বিকাশ সহায়তা চাইলে তবেই এই আইডিগুলো শেয়ার করুন।",
      customerIdLabel: "গ্রাহক রেকর্ড ID",
      authUidLabel: "Auth UID",
      notLinked: "যুক্ত নয়",
    },
  },
  hi: {
    common: {
      brandPortal: "AIM",
      brandHardware: "AIM",
      companyName: "हरित विकास",
      online: "ऑनलाइन",
      offline: "ऑफ़लाइन",
      warning: "चेतावनी",
      unknown: "अज्ञात",
      justNow: "अभी",
      minAgo: (n) => `${n} मिनट पहले`,
      hrAgo: (n) => `${n} घंटे पहले`,
      dAgo: (n) => `${n} दिन पहले`,
      stale: "पुराना",
      refresh: "रिफ़्रेश",
      refreshing: "रिफ़्रेश हो रहा है",
      retry: "पुनः प्रयास करें",
      open: "खोलें",
      cancel: "रद्द करें",
      close: "बंद करें",
      copy: "कॉपी",
      copied: "कॉपी हो गया",
      language: "भाषा",
      themeLight: "लाइट",
      themeDark: "डार्क",
      switchTheme: "रंग थीम बदलें",
      contactSupport: "सहायता से संपर्क करें",
    },
    login: {
      backHome: "AIM होम पर वापस जाएँ",
      portalSubtitle: "AIM · फ़ील्ड टेलीमेट्री पोर्टल",
      title: "AIM में साइन इन करें",
      subtitle: "अपने खेतों के लाइव AIM सेंसर डेटा, ऐतिहासिक रुझान और CSV रिकॉर्ड देखें।",
      emailLabel: "ईमेल पता",
      emailPlaceholder: "name@example.com",
      passwordLabel: "पासवर्ड",
      forgotPassword: "पासवर्ड भूल गए?",
      showPassword: "पासवर्ड दिखाएँ",
      hidePassword: "पासवर्ड छिपाएँ",
      signIn: "साइन इन",
      signingIn: "साइन इन हो रहा है…",
      needAccountTitle: "क्या आपके पास अभी लॉगिन विवरण नहीं हैं?",
      needAccountBody: "जब आपका AIM डिवाइस आवंटित होता है, तो हरित विकास द्वारा आपका ग्राहक खाता बनाया जाता है।",
      contactTeam: "हरित विकास से संपर्क करें",
      checkingSession: "सत्र जाँचा जा रहा है…",
      showcaseEyebrow: "AIM प्लेटफ़ॉर्म",
      showcaseTitle: "आपकी मिट्टी की हर रिपोर्ट, हमेशा तैयार।",
      showcaseBody:
        "हर आवंटित AIM प्रोब के लिए मिट्टी की नमी, तापमान, pH, EC और NPK रुझानों की निगरानी करें।",
      showcaseDemoLabel: "उदाहरण खेत पूर्वावलोकन",
      errors: {
        emptyEmail: "ईमेल पता खाली नहीं हो सकता।",
        emptyPassword: "पासवर्ड खाली नहीं हो सकता।",
        enterEmailFirst: "कृपया पहले ऊपर अपना ईमेल पता लिखें।",
        invalidEmail: "कृपया मान्य ईमेल पता दर्ज करें।",
        tooManyRequests: "बहुत अधिक असफल प्रयास। कृपया बाद में पुनः प्रयास करें।",
        userNotFound: "इस ईमेल पते से कोई खाता नहीं मिला।",
        wrongPassword: "गलत पासवर्ड। कृपया पुनः प्रयास करें।",
        genericInvalid: "अमान्य ईमेल या पासवर्ड।",
        resetFailed: "पासवर्ड रीसेट ईमेल नहीं भेजा जा सका। कृपया अपना ईमेल जाँचें।",
      },
      resetSent: "आपके ईमेल पते पर पासवर्ड रीसेट लिंक भेज दिया गया है।",
    },
    shell: {
      workspace: "AIM कार्यक्षेत्र",
      overview: "ओवरव्यू",
      devices: "मेरे डिवाइस",
      customers: "ग्राहक",
      waitlist: "प्रतीक्षा सूची",
      account: "खाता",
      signOut: "साइन आउट",
      openMenu: "नेविगेशन मेनू खोलें",
      closeMenu: "नेविगेशन मेनू बंद करें",
      expandSidebar: "साइडबार खोलें",
      collapseSidebar: "साइडबार समेटें",
      mainNavLabel: "मुख्य नेविगेशन",
      breadcrumbLabel: "ब्रेडक्रम्ब",
      accountMenuLabel: "खाता सेटिंग्स खोलें",
      adminRoleFallback: "एडमिन",
      inactiveTitle: "खाता निष्क्रिय",
      inactiveBody: (email) =>
        `आपका ग्राहक खाता (${email}) वर्तमान में निष्क्रिय है। पहुँच बहाल करने के लिए कृपया हरित विकास सहायता से संपर्क करें।`,
    },
    overview: {
      eyebrow: "AIM / ओवरव्यू",
      adminEyebrow: "AIM / एडमिन ओवरव्यू",
      title: "खेत ओवरव्यू",
      subtitle: "आपके आवंटित AIM डिवाइस की स्थिति और ताज़ा रीडिंग।",
      adminSubtitle: "सभी AIM डिवाइस और ग्राहक खातों की स्थिति और ताज़ा रीडिंग।",
      refreshData: "डेटा रिफ़्रेश करें",
      healthSectionEyebrow: "नेटवर्क सेहत",
      healthSectionTitle: "एक नज़र में",
      updatedLabel: "अपडेट",
      onPageLoad: "पेज लोड पर",
      statusUnavailable: "सेंसर स्थिति उपलब्ध नहीं है",
      statusUnavailableDetail: "अपना कनेक्शन जाँचें और डेटा रिफ़्रेश करें।",
      statusChecking: "सेंसर स्थिति जाँची जा रही है",
      statusCheckingDetail: "आपके AIM डिवाइस से ताज़ा रीडिंग लोड हो रही हैं।",
      statusNoDevices: "अभी कोई सेंसर आवंटित नहीं है",
      statusNoDevicesDetail: "अपने खाते में AIM डिवाइस जोड़ने के लिए हरित विकास सहायता से संपर्क करें।",
      adminStatusNoDevicesDetail: "डेटाबेस में कोई AIM डिवाइस नहीं मिला।",
      statusAttention: (n) => `${n} डिवाइस पर ध्यान देना आवश्यक है`,
      statusAllOnline: "सभी आवंटित डिवाइस ऑनलाइन हैं",
      adminStatusAllOnline: "सभी डिवाइस ऑनलाइन हैं",
      statusSummaryCounts: (online, offline, lowBatt) =>
        `${online} ऑनलाइन · ${offline} ऑफ़लाइन · ${lowBatt} कम बैटरी`,
      viewAllDevices: "सभी डिवाइस देखें",
      inspectAttention: "डिवाइस जाँचें",
      metrics: {
        total: {
          label: "कुल डिवाइस",
          note: "आपके खाते से जुड़े",
          adminNote: (customersCount) => `${customersCount} ग्राहकों में`,
        },
        online: { label: "अभी ऑनलाइन", note: "वर्तमान में कनेक्टेड" },
        offline: { label: "ऑफ़लाइन", note: "पावर या सिग्नल जाँचें" },
        lowBattery: { label: "कम बैटरी", note: "20% से कम चार्ज" },
      },
      devicesEyebrow: "आपके सेंसर",
      adminDevicesEyebrow: "सभी सेंसर",
      devicesTitle: "डिवाइस गतिविधि",
      devicesSubtitle: "ऑफ़लाइन और कम बैटरी वाले प्रोब सबसे पहले दिखाए जा रहे हैं",
      showingCount: (shown, total) => `${total} में से ${shown} डिवाइस दिखाए जा रहे हैं`,
      loadErrorTitle: "डिवाइस लोड नहीं हो सके",
      loadErrorDesc: "अपना कनेक्शन जाँचें और पुनः प्रयास करें।",
      emptyTitle: "अभी कोई डिवाइस आवंटित नहीं है",
      emptyCustomerDesc: "AIM डिवाइस जोड़ने के लिए हरित विकास सहायता से संपर्क करें।",
      emptyNoCustomerDesc: "कोई मिलान करने वाला ग्राहक प्रोफ़ाइल नहीं मिला। हरित विकास सहायता से संपर्क करें।",
      emptyAdminDesc: "Firestore में अभी कोई AIM डिवाइस नहीं है।",
      updatedPrefix: "अपडेट",
      unassignedCustomer: "असाइन नहीं",
      customersEyebrow: "ग्राहक खाते",
      customersTitle: "ग्राहक",
      customersSubtitle: (count) => `${count} पंजीकृत ग्राहक रिकॉर्ड`,
      viewAllCustomers: "सभी ग्राहक देखें",
      devicesCountLabel: (n) => `${n} डिवाइस`,
      waitlistEyebrow: "लॉन्च रुचि",
      waitlistTitle: "प्रतीक्षा सूची साइनअप",
      waitlistSubtitle: (count) => `${count} लॉन्च साइनअप`,
      viewAllWaitlist: "पूरी सूची देखें",
      waitlistEmptyTitle: "अभी कोई प्रतीक्षा सूची साइनअप नहीं",
      waitlistEmptyDesc: "AIM होमपेज से नए साइनअप यहाँ दिखाई देंगे।",
      waitlistErrorDesc: "अभी प्रतीक्षा सूची लोड नहीं हो सकी।",
      unnamedSignup: "बिना नाम",
    },
    devices: {
      title: "मेरे डिवाइस",
      adminTitle: "सभी डिवाइस",
      subtitle: "आपके खाते से जुड़े AIM प्रोब",
      adminSubtitle: "सभी ग्राहक खातों के AIM प्रोब",
      searchPlaceholder: "डिवाइस ID खोजें",
      adminSearchPlaceholder: "डिवाइस ID या ग्राहक खोजें",
      searchLabel: "डिवाइस ID खोजें",
      filterLabel: "स्थिति के अनुसार फ़िल्टर करें",
      filters: { all: "सभी", online: "ऑनलाइन", offline: "ऑफ़लाइन" },
      columns: {
        id: "डिवाइस ID",
        owner: "ग्राहक",
        status: "स्थिति",
        battery: "बैटरी",
        telemetry: "तापमान / नमी",
        heartbeat: "अंतिम हार्टबीट",
        open: "कार्रवाई",
      },
      sortBy: (col) => `${col} के अनुसार क्रमबद्ध करें`,
      telemetryUpdated: "टेलीमेट्री",
      lastHeartbeat: "हार्टबीट",
      unassigned: "असाइन नहीं",
      noDevicesTitle: "अभी कोई डिवाइस आवंटित नहीं है",
      noDevicesDesc: "डिवाइस जोड़ने के लिए हरित विकास सहायता से संपर्क करें।",
      adminNoDevicesDesc: "डेटाबेस में कोई डिवाइस नहीं मिला।",
      noMatchesTitle: "कोई मिलता-जुलता डिवाइस नहीं",
      noMatchesDesc: "खोज साफ़ करें या स्थिति फ़िल्टर बदलें।",
      clearFilters: "फ़िल्टर साफ़ करें",
      loadErrorTitle: "डिवाइस लोड नहीं हो सके",
      loadErrorDesc: "अपना कनेक्शन जाँचें और पुनः प्रयास करें।",
    },
    customers: {
      title: "ग्राहक",
      subtitle: "ग्राहक प्रोफ़ाइल और आवंटित AIM डिवाइस",
      searchPlaceholder: "ग्राहक, ईमेल या डिवाइस ID खोजें",
      searchLabel: "ग्राहक खोजें",
      filterLabel: "डिवाइस आवंटन के अनुसार फ़िल्टर करें",
      filters: { all: "सभी", assigned: "डिवाइस सहित", unassigned: "कोई डिवाइस नहीं" },
      columns: {
        name: "ग्राहक",
        email: "ईमेल",
        devices: "आवंटित डिवाइस",
        status: "स्थिति",
        joined: "जुड़े",
      },
      activeStatus: "सक्रिय",
      inactiveStatus: "निष्क्रिय",
      noDevicesAssigned: "कोई नहीं",
      noCustomersTitle: "कोई ग्राहक नहीं मिला",
      noCustomersDesc: "Firestore में अभी कोई ग्राहक रिकॉर्ड नहीं है।",
      noMatchesTitle: "कोई मिलता-जुलता ग्राहक नहीं",
      noMatchesDesc: "खोज साफ़ करें या फ़िल्टर बदलें।",
      clearFilters: "फ़िल्टर साफ़ करें",
      accessDeniedTitle: "एडमिन पहुँच आवश्यक",
      accessDeniedBody: "केवल एडमिन खाते ही ग्राहक सूची देख सकते हैं।",
      backToDashboard: "ओवरव्यू पर वापस जाएँ",
      devicesCount: (n) => `${n} डिवाइस`,
    },
    waitlist: {
      title: "प्रतीक्षा सूची",
      subtitle: "AIM होमपेज से प्राप्त लॉन्च साइनअप",
      searchPlaceholder: "नाम या ईमेल खोजें",
      searchLabel: "प्रतीक्षा सूची खोजें",
      exportCsv: "CSV एक्सपोर्ट",
      columns: {
        name: "नाम",
        email: "ईमेल",
        joined: "जुड़े",
        actions: "कार्रवाई",
      },
      unnamed: "—",
      deleteAction: "प्रतीक्षा सूची से हटाएँ",
      deleteAria: (target) => `${target} को प्रतीक्षा सूची से हटाएँ`,
      deleteModal: {
        title: "प्रतीक्षा सूची से हटाएँ",
        description: (target) =>
          `क्या आप ${target} को AIM प्रतीक्षा सूची से हटाना चाहते हैं? इससे यह रिकॉर्ड Firestore से हट जाएगा।`,
        confirm: "हटाएँ",
        deleting: "हटाया जा रहा है…",
        successToast: "प्रतीक्षा सूची साइनअप हटा दिया गया।",
        errorToast: "प्रतीक्षा सूची साइनअप हटाया नहीं जा सका।",
      },
      noEntriesTitle: "अभी कोई साइनअप नहीं है",
      noEntriesDesc: "AIM होमपेज से जुड़ने वाले उपयोगकर्ता यहाँ दिखाई देंगे।",
      noMatchesTitle: "कोई मिलता-जुलता साइनअप नहीं",
      noMatchesDesc: "खोज साफ़ करके पुनः प्रयास करें।",
      clearFilters: "खोज साफ़ करें",
      loadErrorTitle: "प्रतीक्षा सूची लोड नहीं हो सकी",
      loadErrorDesc: "सर्वर क्रेडेंशियल जाँचें और पुनः प्रयास करें।",
      accessDeniedTitle: "एडमिन पहुँच आवश्यक",
      accessDeniedBody: "केवल एडमिन खाते ही प्रतीक्षा सूची देख सकते हैं।",
      backToDashboard: "ओवरव्यू पर वापस जाएँ",
      totalCount: (n) => `${n} साइनअप`,
    },
    detail: {
      backToDevices: "मेरे डिवाइस पर वापस जाएँ",
      accessDeniedTitle: "पहुँच अस्वीकृत",
      accessDeniedBody: (id) =>
        `डिवाइस ${id} आपके खाते से जुड़ा नहीं है। आप केवल अपने प्रोफ़ाइल में पंजीकृत डिवाइस देख सकते हैं।`,
      backToDashboard: "ओवरव्यू पर वापस जाएँ",
      assignedCustomer: "ग्राहक",
      lastSeen: "अंतिम हार्टबीट",
      openMap: "मैप्स में खोलें",
      exportCsv: "CSV एक्सपोर्ट",
      staleBanner: (age) => `टेलीमेट्री डेटा पुराना है · अंतिम अपडेट ${age}`,
      listenerWarning: "कुछ लाइव टेलीमेट्री स्ट्रीम लोड नहीं हो सकीं। उपलब्ध डेटा दिखाया जा रहा है।",
      updatedPrefix: "अपडेट",
      vsPrevious: "पिछले से",
      metrics: {
        temperature: "तापमान",
        moisture: "मिट्टी की नमी",
        ph: "pH",
        ec: "EC",
        n: "नाइट्रोजन",
        p: "फॉस्फोरस",
        k: "पोटैशियम",
        battery: "बैटरी",
      },
      tabs: {
        ariaLabel: "डिवाइस टेलीमेट्री दृश्य",
        charts: "चार्ट और रुझान",
        readings: "कच्ची रीडिंग",
        summaries: "दैनिक और मासिक सारांश",
      },
      charts: {
        dailyTitle: "दैनिक सेंसर रुझान",
        dailyDesc: "चुने गए दिन और पैरामीटर के लिए दर्ज सभी रीडिंग देखें।",
        dateLabel: "चार्ट तिथि",
        metricLabel: "पैरामीटर",
        noPoints: "इस तिथि के लिए कोई सेंसर बिंदु दर्ज नहीं है।",
        chartAria: (label, unit) => `चुने गए दिन में ${label}${unit ? ` (${unit})` : ""} का रुझान`,
        monthlyTitle: (period) => `मासिक दैनिक सारांश (${period})`,
        yearlyTitle: (period) => `वार्षिक मासिक सारांश (${period})`,
        summaryAxisNote: "प्रत्येक अवधि के लिए दर्ज समेकित सारांश मान",
        noSummaryData: "अभी कोई सारांश डेटा उपलब्ध नहीं है।",
        currentMonth: "वर्तमान महीना",
        currentYear: "वर्तमान वर्ष",
        dayPrefix: "दिन",
        monthPrefix: "माह",
      },
      readings: {
        title: "कच्ची रीडिंग",
        dateLabel: "तिथि से फ़िल्टर करें",
        allDates: "सभी तिथियाँ",
        limitLabel: "पंक्ति सीमा",
        rowsOption: (n) => `${n} पंक्तियाँ`,
        empty: "चुने गए फ़िल्टर के लिए कोई रीडिंग नहीं मिली।",
        columns: {
          timestamp: "समय",
          temp: "तापमान (°C)",
          moisture: "नमी (%)",
          ph: "pH",
          ec: "EC (µS/cm)",
          npk: "N / P / K (mg/kg)",
          battery: "बैटरी (%)",
        },
      },
      summaries: {
        dailyTitle: "दैनिक सारांश",
        monthlyTitle: "मासिक सारांश",
        exportDailyCsv: "दैनिक CSV एक्सपोर्ट",
        noDaily: "कोई दैनिक सारांश उपलब्ध नहीं है।",
        noMonthly: "कोई मासिक सारांश उपलब्ध नहीं है।",
        dailyDownloaded: "दैनिक सारांश डाउनलोड हो गया।",
        columns: {
          date: "तिथि",
          month: "माह",
          temp: "औसत तापमान (°C)",
          moisture: "औसत नमी (%)",
          ph: "औसत pH",
          ec: "औसत EC (µS/cm)",
          npk: "औसत N / P / K",
          readings: "रीडिंग",
        },
      },
      exportModal: {
        title: "टेलीमेट्री CSV एक्सपोर्ट",
        specific: "विशिष्ट तिथि",
        range: "तिथि सीमा",
        all: "सभी रीडिंग",
        dateLabel: "तिथि",
        startDateLabel: "प्रारंभ तिथि",
        endDateLabel: "अंतिम तिथि",
        download: "CSV डाउनलोड करें",
        exporting: "एक्सपोर्ट हो रहा है…",
        successToast: "CSV डाउनलोड हो गया।",
        errorToast: "रीडिंग एक्सपोर्ट नहीं हो सकी।",
        selectDatesError: "कृपया मान्य तिथियाँ चुनें।",
        noReadingsError: "चुने गए विकल्पों के लिए कोई रीडिंग नहीं मिली।",
      },
    },
    account: {
      title: "खाता",
      subtitle: "प्रोफ़ाइल, प्राथमिकताएँ और आवंटित AIM डिवाइस",
      adminSubtitle: "एडमिन प्रोफ़ाइल, प्राथमिकताएँ और फ़्लीट पहुँच",
      profileTitle: "प्रोफ़ाइल",
      nameLabel: "नाम",
      emailLabel: "ईमेल",
      statusLabel: "खाता स्थिति",
      roleLabel: "भूमिका",
      preferencesTitle: "प्राथमिकताएँ",
      preferencesSubtitle: "AIM पोर्टल और होमपेज दोनों में सहेजी जाती हैं",
      themeLabel: "थीम",
      languageLabel: "भाषा",
      devicesTitle: "आवंटित डिवाइस",
      managedFleetTitle: "प्रबंधित फ़्लीट पहुँच",
      managedCustomersLabel: "ग्राहक",
      managedDevicesLabel: "डिवाइस",
      managedWaitlistLabel: "प्रतीक्षा सूची",
      viewCustomers: "ग्राहक देखें",
      viewDevices: "डिवाइस देखें",
      viewWaitlist: "सूची देखें",
      noDevices: "अभी कोई डिवाइस आवंटित नहीं है।",
      securityTitle: "सुरक्षा",
      securityDesc: (email) => `${email} पर पासवर्ड रीसेट लिंक भेजें।`,
      sendReset: "पासवर्ड रीसेट ईमेल भेजें",
      sending: "भेजा जा रहा है…",
      resetSent: (email) => `${email} पर पासवर्ड रीसेट लिंक भेज दिया गया है।`,
      resetError: "पासवर्ड रीसेट ईमेल नहीं भेजा जा सका। कृपया पुनः प्रयास करें।",
      diagnosticsTitle: "सहायता और डायग्नोस्टिक्स",
      diagnosticsSubtitle: "ये पहचानकर्ता केवल हरित विकास सहायता द्वारा माँगने पर ही साझा करें।",
      customerIdLabel: "ग्राहक रिकॉर्ड ID",
      authUidLabel: "Auth UID",
      notLinked: "लिंक नहीं है",
    },
  },
};
