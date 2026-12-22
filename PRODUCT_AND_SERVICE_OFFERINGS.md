# Product and Service Offerings

Harit Vikas Technology Pvt Ltd

## 1. Existing Product Overview

- **AIM** is a field probe designed to measure soil conditions in the crop root zone.
- **SAAYA** is the online customer portal for monitoring assigned AIM probes, reviewing soil trends, and downloading field records.
- **Target customers** include growers, farm managers, agronomy teams, and agricultural organizations that monitor crop plots.
- **Field decisions** are easier to support when teams can see how moisture, temperature, and soil chemistry change between field visits.
- **Device oversight** helps teams identify disconnected probes, low batteries, and readings that have stopped updating.

## 2. SaaS Offerings

### Existing SAAYA capabilities

- **Customer portal** with email sign-in, password reset, account details, and access to assigned probes. New customers can contact Harit Vikas for deployment enquiries.
- **Device overview** with online and offline counts, battery levels, and last-seen times. The overview prioritizes offline and low-battery probes, and the device list supports search, filters, and sorting.
- **Live soil readings** on each probe page as new data arrives. Measurements include moisture, temperature, pH, electrical conductivity, and estimated nitrogen, phosphorus, and potassium levels.
- **Data freshness and location** show when each probe last reported and flag stale readings. Reported coordinates can be opened in Google Maps.
- **Historical analysis** includes interactive daily charts, date-filtered raw readings, daily and monthly averages with reading counts, and summary charts for the current month and year.
- **Spreadsheet-ready downloads** cover a single day, a date range, or all available readings for a probe. Recent daily summaries can also be downloaded.
- **Field access** through desktop and mobile browsers, with an English, Bengali, and Hindi interface.

### Subscription packaging ideas

- **Soil monitoring by probe count.** Bundle SAAYA access, device health, live soil readings, and history for a set number of assigned probes.
- **Reporting bundle.** Package historical charts, summary views, and CSV downloads for teams that keep regular field records.

### Potential SaaS additions requiring development

- **Proactive notifications.** Send alerts when a probe goes offline, its battery is low, or a reading crosses a customer-defined threshold.
- **Scheduled reports.** Deliver weekly or monthly summaries to farm managers and advisors.
- **Multi-site workspaces.** Group probes by farm or plot, show them on a shared map, and compare conditions across sites.
- **Partner data access.** Develop an API so approved partners can bring readings into their own farm management or reporting systems.

## 3. Software Development Services

- **Web and mobile-friendly development.** Build responsive customer portals, field dashboards, and interactive product websites for desktop and mobile browsers.
- **Custom account workflows.** Develop account-linked equipment views, customer profile pages, and password recovery flows.
- **IoT monitoring software.** Build interfaces that display connected-device readings, battery status, and the age of the latest data.
- **Dashboards and reporting.** Build interactive charts, searchable records, period summaries, and CSV downloads suited to the client's workflow.
- **Location features.** Display device coordinates and link field teams to the reported location in Google Maps.
- **Cloud data and integration.** Connect web applications to Firebase for account sign-in, cloud data access, and live updates.
- **Rules-based automation.** Build dashboard workflows that surface offline equipment, low batteries, or stale data automatically.
- **Multilingual and accessible interfaces.** Build language switching, regional-script support, keyboard navigation, and reduced-motion options.

## 4. Technical Capabilities

- **Web development.** TypeScript, React, and Next.js for the application, with Tailwind CSS and CSS for responsive layouts.
- **Cloud database and identity.** Firebase Authentication and Cloud Firestore for customer accounts, device records, timestamped readings, and live updates.
- **Data presentation.** Recharts for line and bar charts, Motion for interface animation, and CSV generation for spreadsheet use.
- **Data integration.** The portal reads existing device feeds and stored summaries through Firebase. Device data ingestion and summary generation are upstream dependencies.

## 5. Industry-Specific Solutions

- **Crop farms and orchards.** Track how root-zone moisture changes between watering and rainfall, and use temperature trends to inform field checks.
- **Horticulture and nurseries.** Review moisture, pH, and electrical conductivity at monitored sites to help identify where a closer inspection is needed.
- **Agronomy and irrigation advisory.** Use timestamped readings and summaries to review trends with growers and support irrigation planning.
- **Agricultural research and field trials.** Export readings and daily averages from individual probes for comparison across trial plots and dates.
- **Agricultural cooperatives and field programs.** Give participants access to their assigned probes and use downloaded records during advisory visits.
