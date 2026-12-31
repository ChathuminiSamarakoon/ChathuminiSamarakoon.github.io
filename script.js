/* ==========================================================================
   Chathumini Samarakoon — Geospatial Portfolio Scripts
   ========================================================================== */

(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  /* 1. Sticky header border & shadow */
  const onScroll = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 12);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 2. Mobile navigation drawer */
  if (navToggle && siteNav) {
    const closeMenu = () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("open")) {
        closeMenu();
      }
    });
  }

  /* 3. Active navigation link tracking (single active section) */
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const updateActiveNav = () => {
    if (window.scrollY < 160) {
      navLinks.forEach((link) => link.classList.remove("active"));
      return;
    }
    const marker = window.scrollY + 140;
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= marker) {
        current = `#${section.id}`;
      }
    });
    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === current && !link.classList.contains("nav-cta");
      link.classList.toggle("active", match);
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* 4. Progressive scroll reveal */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  /* 5. Selected Work category filtering */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const workCards = Array.from(document.querySelectorAll(".work-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("active", item === btn));

      workCards.forEach((card) => {
        const tags = (card.dataset.tags || "").split(/\s+/);
        const show = filter === "all" || tags.includes(filter);
        card.hidden = !show;
        if (show) {
          card.classList.add("visible");
        }
      });
    });
  });

  /* 6. Project detail modal */
  const workDetails = {
    cyclone110: {
      kicker: "UAV LiDAR · 110 Sites · 6 Districts",
      title: "Post-Cyclone LiDAR Surveys for Mitigation Design",
      desc: "Following damage from the Ditwah cyclone, I contributed to conducting UAV LiDAR drone surveys across 110 mitigation sites spanning Matale, Kandy, Kurunegala, Kegalle, Nuwara Eliya, and Badulla districts. These surveys supported mitigation design works for the Road Development Authority (RDA) and Sri Lanka Railways.",
      images: [
        { src: "assets/gallery/image4.jpeg", caption: "Norwood 13 Digital Elevation Model (DEM) & contour generation" },
        { src: "assets/gallery/image6.jpeg", caption: "Nuwaraeliya 38 Mitigation Site reference map (SLD99)" },
        { src: "assets/postcyclone/kandy-3.jpg", caption: "Kandy 3 Mitigation Site reference map & cross-sections (SLD99)" },
        { src: "assets/postcyclone/nuwaraeliya-31.jpg", caption: "Nuwaraeliya 31 Mitigation Site reference map & cross-sections (SLD99)" },
        { src: "assets/postcyclone/badulla-2-3.jpg", caption: "Badulla 2 & 3 Mitigation Site reference map (SLD99)" },
        { src: "assets/postcyclone/hanguranketha-9.jpg", caption: "Hanguranketha 9 Mitigation Site reference map (SLD99)" },
        { src: "assets/postcyclone/hanguranketha-21.jpg", caption: "Hanguranketha 21 Mitigation Site reference map (SLD99)" },
        { src: "assets/postcyclone/hanguranketha-23-24.jpg", caption: "Hanguranketha 23 & 24 Mitigation Site reference map (SLD99)" },
        { src: "assets/postcyclone/norwood-13.jpg", caption: "Norwood 13 Mitigation Site reference map (SLD99)" },
        { src: "assets/gallery/image5.jpeg", caption: "3D contour terrain model & cross-sectional profiles" },
        { src: "assets/hero-cross-section.jpg", caption: "Topographic contour & cross-section alignment map (01–04)" },
        { src: "assets/gallery/image1.jpeg", caption: "Badulla 28.3 LiDAR point cloud processing in DJI Terra" },
        { src: "assets/gallery/image3.jpeg", caption: "Kandasala 16A/16B ground-classified point cloud" }
      ],
      deliverables: [
        "Orthomosaic imagery & ground-classified LAS point clouds",
        "High-resolution Digital Terrain Models (DTMs) & contour layers",
        "3D models and 3D tile models delivered to decision-makers",
        "Reference maps, Ground Control Points (GCPs) & static survey coordinates",
        "AutoCAD base drawings & cross-sectional terrain profiles for 110 sites"
      ],
      equipment: [
        "DJI Matrice 350 RTK",
        "Zenmuse L2",
        "GNSS"
      ],
      software: [
        "DJI Terra",
        "TerraSolid",
        "Agisoft Metashape",
        "ArcGIS Pro",
        "Global Mapper",
        "AutoCAD"
      ]
    },
    damageReports: {
      kicker: "Disaster Risk · Nov 2025 – May 2026",
      title: "District-Wide Landslide Damage Assessments",
      desc: "Responding to requests from NBRI District Offices, the Road Development Authority, and Sri Lanka Railways, I conducted LiDAR and multispectral photogrammetry drone surveys between 22 November 2025 and 15 May 2026 across Kandy, Matale, Kegalle, Badulla, Nuwara Eliya, and Kurunegala to compile comprehensive district damage assessment reports.",
      images: [
        { src: "assets/gallery/image9.jpeg", caption: "Kandy District — 2025 Landslide Damage Assessment" },
        { src: "assets/gallery/image10.jpeg", caption: "Badulla District — 2025 Landslide Damage Assessment" },
        { src: "assets/gallery/image11.jpeg", caption: "Matale District — 2025 Landslide Damage Assessment" },
        { src: "assets/gallery/image12.jpeg", caption: "Kegalle District — 2025 Landslide Damage Assessment" },
        { src: "assets/gallery/image13.jpeg", caption: "Nuwara Eliya District — 2025 Landslide Damage Assessment" },
        { src: "assets/gallery/image14.jpeg", caption: "Kurunegala District — 2025 Landslide Damage Assessment" }
      ],
      deliverables: [
        "Incident details and mapped landslide damage boundaries",
        "Fatalities, injuries, and fully/partially damaged building inventories",
        "Spatial, longitudinal, and cross-sectional landslide profiles",
        "Site- and district-level economic loss assessments for recovery planning"
      ],
      reports: [
        {
          label: "Kandy District — Landslide Damage Assessment Report",
          url: "https://onedrive.live.com/?id=CEA1D624C344D16C%21sfc94cf88a6974656b3acdf983c9ca2f2&cid=cea1d624c344d16c&ithint=file%2Cpdf&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy9DRUExRDYyNEMzNDREMTZDL0lRQ0l6NVQ4bDZaV1JyT3MzNWc4bktMeUFkcTVnci1BUmZtQTNqTHFwWG1YM1M4P2U9VXJJdktq&parId=CEA1D624C344D16C%21sc67cae8e046345298a6d57d1532b6745&o=OneUp"
        },
        {
          label: "Badulla District — Landslide Damage Assessment Report",
          url: "https://onedrive.live.com/?cid=cea1d624c344d16c&id=CEA1D624C344D16C%21s300c49c4a08b4eb6aeebef21fb36c5ae&resid=CEA1D624C344D16C%21s300c49c4a08b4eb6aeebef21fb36c5ae&ithint=file%2Cpdf&e=TnPlMH&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy9DRUExRDYyNEMzNDREMTZDL0lRREVTUXd3aTZDMlRxN3I3eUg3TnNXdUFjU0dHNk5EeGE3bmZPODNCQlo2Ql9nP2U9VG5QbE1I&v=validatepermission"
        },
        {
          label: "Matale District — Landslide Damage Assessment Report",
          url: "https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy9DRUExRDYyNEMzNDREMTZDL0lRQmZwMEs5d3ZMY1M0d3JKaVAtSVlCN0FSVGhCZGh3azJiNGRLOGJxRnpKM0NvP2U9RlYySUdr&cid=CEA1D624C344D16C&id=CEA1D624C344D16C%21sbd42a75ff2c24bdc8c2b2623fe21807b&parId=CEA1D624C344D16C%21sc67cae8e046345298a6d57d1532b6745&o=OneUp"
        },
        {
          label: "Kegalle District — Landslide Damage Assessment Report",
          url: "https://onedrive.live.com/?id=CEA1D624C344D16C%21s2ddea6e9cd824188a50c2faca1f50989&cid=cea1d624c344d16c&ithint=file%2Cpdf&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy9DRUExRDYyNEMzNDREMTZDL0lRRHBwdDR0Z3MySVFhVU1MNnloOVFtSkFhU1NZNlBfbVVzb1ViWWpCbXBnT1BNP2U9MW9TbU1K&parId=CEA1D624C344D16C%21sc67cae8e046345298a6d57d1532b6745&o=OneUp"
        },
        {
          label: "Nuwara Eliya District — Landslide Damage Assessment Report",
          url: "https://onedrive.live.com/?redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy9DRUExRDYyNEMzNDREMTZDL0lRRDlVSFhDeHEwZlNJeVhQdXRmR2FEa0FmM0swRjBBSldBbHZuLXZ0cWtudUxNP2U9d0pDOWVU&cid=CEA1D624C344D16C&id=CEA1D624C344D16C%21sc27550fdadc6481f8c973eeb5f19a0e4&parId=CEA1D624C344D16C%21sc67cae8e046345298a6d57d1532b6745&o=OneUp"
        },
        {
          label: "Kurunegala District — Landslide Damage Assessment Report",
          url: "https://onedrive.live.com/?cid=cea1d624c344d16c&id=CEA1D624C344D16C%21s149a12f69d12464ba81a2d4b2a14ebaf&resid=CEA1D624C344D16C%21s149a12f69d12464ba81a2d4b2a14ebaf&ithint=file%2Cpdf&e=OQ4nhv&migratedtospo=true&redeem=aHR0cHM6Ly8xZHJ2Lm1zL2IvYy9DRUExRDYyNEMzNDREMTZDL0lRRDJFcG9VRXAxTFJxZ2FMVXNxRk91dkFldUpxQWtTU2JVWnVRdVc4LXotem5rP2U9T1E0bmh2&v=validatepermission"
        }
      ],
      equipment: [
        "DJI Matrice 350 RTK",
        "Zenmuse L2",
        "DJI Mavic 3M",
        "Toknav T30 Pro GNSS"
      ],
      software: [
        "ArcGIS Pro",
        "QGIS"
      ]
    },
    ihpResettlement: {
      kicker: "UAV LiDAR · Resettlement",
      title: "Indian Housing Resettlement Project",
      desc: "Under NBRI's technical consultancy for the Indian Housing Resettlement Project (implemented with Sumathi Information Technologies, the Ministry of Plantation & Community Infrastructure, and PHDT), high-resolution UAV LiDAR surveys were carried out across highland resettlement sites including Kandahena (Badulla); Radella, Albion, Annfield, and Stockholm (Nuwara Eliya); and Loolkandura, Hanthana, Rangala, Kelebokka, and Midland (Kandy).",
      images: [
        { src: "assets/gallery/image19.jpeg", caption: "3D perspective model & elevation profile of housing site" },
        { src: "assets/gallery/image15.jpeg", caption: "Orthomosaic with Ground Control Point (GCP) network" },
        { src: "assets/gallery/image17.jpeg", caption: "Cut/fill volumetric analysis (16.46 m³ cut / 132.44 m³ fill)" },
        { src: "assets/gallery/image18.jpeg", caption: "Point cloud accuracy & control report verification" },
        { src: "assets/gallery/image16.jpeg", caption: "Resettlement housing layout & GCP distribution" }
      ],
      deliverables: [
        "High-resolution Digital Terrain Models (DTMs) across highland resettlement sites",
        "Geotechnical & slope stabilisation planning base data",
        "Cut/fill volumetric analysis & housing layout support",
        "Access road & settlement infrastructure elevation profiles"
      ],
      equipment: [
        "DJI Matrice 300 RTK",
        "Zenmuse L1",
        "Zenmuse P1"
      ],
      software: [
        "TerraSolid",
        "ArcGIS Pro"
      ]
    },
    karadiyanaThermal: {
      kicker: "Radiometric Thermal UAV · April 2026",
      title: "Radiometric Thermal Assessment: Karadiyana Site",
      desc: "Following the fire incident at the Karadiyana Waste Management Site, multi-temporal radiometric thermal drone surveys were conducted on 18, 20, and 22 April 2026 (at 07:00 AM under consistent conditions) to identify subsurface combustion hotspots, map elevated temperature zones, and support safe fire management and site stabilisation.",
      images: [
        { src: "assets/gallery/image48.jpeg", caption: "Day 01 Radiometric Thermal Analysis Map" },
        { src: "assets/gallery/image47.jpeg", caption: "Matrice 350 RTK + Zenmuse H20T thermal survey flight" },
        { src: "assets/gallery/image46.jpeg", caption: "Aerial orthophoto overview of the Karadiyana site" }
      ],
      deliverables: [
        "Multi-temporal radiometric thermal orthomosaics for hotspot identification",
        "Temperature-based classification of landfill fire intensity zones",
        "Time-series thermal mapping to monitor cooling and site stabilisation"
      ],
      equipment: [
        "DJI Matrice 350 RTK",
        "Zenmuse H20T"
      ],
      software: [
        "Pix4D",
        "ArcGIS Pro",
        "Radiometric Thermal Analysis"
      ]
    },
    maOyaBathymetric: {
      kicker: "Aerial LiDAR + Bathymetry · Ma Oya",
      title: "Integrated Aerial & Bathymetric DTM: Ma Oya",
      desc: "For the Geotechnical Investigation and Riverbank Protection project at the Ma Oya Bambukuliya Water Treatment Plant, I stitched high-resolution aerial UAV LiDAR terrain data with underwater bathymetric survey points (collected by GIS Solutions Pvt Ltd) into one unified terrain model.",
      images: [
        { src: "assets/gallery/image34.jpeg", caption: "Unified 3D aerial LiDAR + underwater bathymetric contour model" },
        { src: "assets/gallery/image36.jpeg", caption: "Bambukuliya Mitigation Site — Integrated DEM map" },
        { src: "assets/gallery/image35.jpeg", caption: "Bambukuliya Mitigation Site — Contour & GCP layout" },
        { src: "assets/gallery/image37.jpeg", caption: "Bambukuliya Mitigation Site — High-resolution UAV orthophoto" }
      ],
      deliverables: [
        "Seamless merged aerial DTM + underwater bathymetric point dataset",
        "Riverbank cross-profiles and volumetric calculations",
        "Hydrological flood modelling inputs",
        "Engineering base maps for riverbank protection design"
      ],
      equipment: [
        "DJI Matrice 350 RTK",
        "Zenmuse L2",
        "CHCNAV Apache 3 Pro USV",
        "Toknav T30 Pro GNSS"
      ],
      software: [
        "Global Mapper"
      ]
    },
    qgisCourse: {
      kicker: "Technical Training · 62 Participants",
      title: "QGIS Short-Term Certificate Course (Lecturer)",
      desc: "I contributed as a lecturer in a 12-hour, 4-day QGIS Short-Term Certificate Course for 62 participants at NBRI, delivering practical demonstrations and hands-on GIS exercises alongside fellow instructors under Plnr. Chinthaka Rathnasiri.",
      images: [
        { src: "assets/gallery/image21.jpeg", caption: "QGIS Short-Term Certificate Course banner" }
      ],
      deliverables: [
        "QGIS environment, spatial data types & coordinate systems",
        "Digitizing, geoprocessing tools, raster analysis & map layouts",
        "Mobile field data collection with QField & QGIS Cloud integration"
      ],
      reportsTitle: "Course Materials",
      reports: [
        {
          label: "QGIS Short-Term Certificate Course — Training Materials (Google Drive)",
          url: "https://drive.google.com/drive/folders/17H1SLZ4trjlPPhyTAR-RLRLvxp3MMF3Y?usp=sharing"
        }
      ],
      equipment: [],
      software: [
        "QGIS",
        "QField",
        "QGIS Cloud"
      ]
    },
    drrCapacity: {
      kicker: "Capacity Building · Dec 2024",
      title: "GIS for Disaster Risk Reduction Planning",
      desc: "I lectured in a 2-day capacity-building programme (18–19 Dec 2024) for 30+ officers from District Secretariat Offices, Divisional Secretariat Offices, the Disaster Management Center (DMC), and NDRSC, supported by USAID BHA, Save the Children in Sri Lanka, and the Distance Learning Center.",
      images: [
        { src: "assets/gallery/image26.jpeg", caption: "GIS for Disaster Risk Reduction Planning workshop participants" }
      ],
      deliverables: [
        "Applied GIS workflows for disaster preparedness & mitigation",
        "Hands-on QGIS, Google My Maps, and Google Earth Pro sessions",
        "Open spatial data discovery for local decision-making"
      ],
      equipment: [],
      software: [
        "QGIS",
        "Google Earth Pro",
        "Google My Maps",
        "Open Data"
      ]
    },
    kandyMonitoring: {
      kicker: "UAV LiDAR · 3D Site Surveying",
      title: "3D Site Surveying & Construction Monitoring",
      desc: "In Kandy, I conducted UAV LiDAR surveys paired with GNSS ground control to capture detailed point clouds and aerial views for active site surveying and construction progress monitoring.",
      images: [
        { src: "assets/proj-kandy-monitoring.png", caption: "Aerial drone view of active construction site monitoring in Kandy" },
        { src: "assets/proj-kandy-progress.jpg", caption: "Multi-temporal UAV orthomosaic time-series tracking construction progress from earthworks to completion" }
      ],
      deliverables: [
        "High-resolution 3D models and Digital Terrain Models (DTMs)",
        "Detailed elevation profiles for construction planning",
        "Real-time tracking of site construction progress"
      ],
      equipment: [
        "DJI Matrice 350 RTK",
        "Zenmuse L2",
        "Toknav T30 Pro GNSS"
      ],
      software: []
    },
    conceptualSubdivision: {
      kicker: "Spatial Planning & GIS · Nuwara Eliya & Badulla Districts",
      title: "Conceptual Land Subdivision & Resettlement Planning",
      desc: "Under NBRI's Human Settlements Planning & Training Division technical consultancy for the Indian Housing Project (Phase IV, Stage II) with the Ministry of Plantation & Community Infrastructure and PHDT, field investigations, UAV drone surveys, and GIS terrain assessments were carried out across proposed estate resettlement lands in Nuwara Eliya and Badulla districts to prepare Conceptual Land Subdivision Plans for disaster-resilient settlements.",
      images: [
        { src: "assets/gallery/subdiv-plan-1.jpg", caption: "Conceptual Land Subdivision Plan over UAV orthomosaic — Badulla District" },
        { src: "assets/gallery/subdiv-slope.jpg", caption: "GIS Slope Classification Map derived from drone DEM — Badulla District" },
        { src: "assets/gallery/subdiv-drainage.jpg", caption: "Surface Drainage & Water Flow Accumulation Analysis — Badulla District" },
        { src: "assets/gallery/subdiv-hazard.jpg", caption: "Landslide Hazard Zonation Overlay — Badulla District" },
        { src: "assets/gallery/subdiv-plan-2.jpg", caption: "Conceptual Land Subdivision Plan (Plots, Access & Reservations) — Nuwara Eliya District" },
        { src: "assets/gallery/subdiv-plan-3.jpg", caption: "Conceptual Land Subdivision & Drainage Layout — Nuwara Eliya District" }
      ],
      deliverables: [
        "UAV orthomosaics & Digital Surface Models (DSMs) for hilly terrain evaluation",
        "GIS slope classification, surface drainage & water flow accumulation maps",
        "Landslide hazard zonation review & road/stream reservation delineation",
        "Conceptual Land Subdivision Plans with housing plots, access roads & disaster-resilient planning recommendations"
      ],
      reports: [
        {
          label: "Maussakele — Conceptual Land Subdivision Report",
          url: "https://1drv.ms/w/c/CEA1D624C344D16C/IQB7eXeqRekHRqPQ1gY0HO8YAYPgb6_-ED6vo0tmlxIj4_E?e=TjAnGo"
        },
        {
          label: "Sandrigham — Conceptual Land Subdivision Report",
          url: "https://1drv.ms/w/c/CEA1D624C344D16C/IQDoP80aoOvQSbZ3ZqEHsXjDASEy2yrvoYc8Hmh6F1v-qm8?e=uCabLB"
        },
        {
          label: "Wewelhinna — Conceptual Land Subdivision Report",
          url: "https://1drv.ms/w/c/CEA1D624C344D16C/IQCqOKxlyeowQYVK6AU7CqEJAUSGo5hQwS1udnXR-k7rp4w?e=sMFum4"
        }
      ],
      equipment: [
        "UAV Survey Drone"
      ],
      software: [
        "ArcGIS Pro",
        "QGIS",
        "Global Wind Atlas"
      ]
    }
  };

  const modalBackdrop = document.getElementById("work-modal");
  const modalClose = modalBackdrop ? modalBackdrop.querySelector(".modal-close") : null;
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalGallery = document.getElementById("modal-gallery");
  const modalMainImg = document.getElementById("modal-main-img");
  const modalImgCaption = document.getElementById("modal-img-caption");
  const modalThumbs = document.getElementById("modal-thumbs");
  const modalDesc = document.getElementById("modal-desc");
  const modalDeliverables = document.getElementById("modal-deliverables");
  const modalReportsGroup = document.getElementById("modal-reports-group");
  const modalReportsHeading = document.getElementById("modal-reports-heading");
  const modalReports = document.getElementById("modal-reports");
  const modalEquipmentGroup = document.getElementById("modal-equipment-group");
  const modalEquipment = document.getElementById("modal-equipment");
  const modalSoftwareGroup = document.getElementById("modal-software-group");
  const modalSoftware = document.getElementById("modal-software");
  let lastFocused = null;

  const setActiveGalleryImage = (images, index) => {
    const item = images[index];
    if (!item || !modalMainImg) return;
    modalMainImg.src = item.src;
    modalMainImg.alt = item.caption || "";
    if (modalImgCaption) modalImgCaption.textContent = item.caption || "";
    if (modalThumbs) {
      modalThumbs.querySelectorAll(".modal-thumb").forEach((btn, i) => {
        btn.classList.toggle("active", i === index);
      });
    }
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  };

  const openModal = (id) => {
    const info = workDetails[id];
    if (!info || !modalBackdrop) return;
    lastFocused = document.activeElement;
    modalKicker.textContent = info.kicker;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modalDeliverables.innerHTML = info.deliverables.map((item) => `<li>${item}</li>`).join("");

    const reportsList = info.reports || [];
    if (modalReportsGroup && modalReports) {
      modalReportsGroup.hidden = reportsList.length === 0;
      if (modalReportsHeading) {
        modalReportsHeading.textContent = info.reportsTitle || "Assessment Reports";
      }
      modalReports.innerHTML = reportsList
        .map((rep) => {
          if (rep.url) {
            return `<a class="modal-report-link" href="${rep.url}" target="_blank" rel="noopener noreferrer"><span>${rep.label}</span><span class="report-status">Open &rarr;</span></a>`;
          }
          return `<div class="modal-report-link is-pending"><span>${rep.label}</span><span class="report-status">Link coming soon</span></div>`;
        })
        .join("");
    }

    const equipList = info.equipment || [];
    const softList = info.software || [];
    if (modalEquipmentGroup && modalEquipment) {
      modalEquipmentGroup.hidden = equipList.length === 0;
      modalEquipment.innerHTML = equipList.map((item) => `<span>${item}</span>`).join("");
    }
    if (modalSoftwareGroup && modalSoftware) {
      modalSoftwareGroup.hidden = softList.length === 0;
      modalSoftware.innerHTML = softList.map((item) => `<span>${item}</span>`).join("");
    }

    const images = info.images || [];
    if (modalGallery && images.length > 0) {
      modalGallery.hidden = false;
      if (modalThumbs) {
        modalThumbs.hidden = images.length <= 1;
        modalThumbs.innerHTML = images
          .map(
            (img, i) =>
              `<button class="modal-thumb${i === 0 ? " active" : ""}" type="button" aria-label="View image ${i + 1}"><img src="${img.src}" alt="" /></button>`
          )
          .join("");
        modalThumbs.querySelectorAll(".modal-thumb").forEach((btn, i) => {
          btn.addEventListener("click", () => setActiveGalleryImage(images, i));
        });
      }
      setActiveGalleryImage(images, 0);
    } else if (modalGallery) {
      modalGallery.hidden = true;
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  };

  workCards.forEach((card) => {
    const id = card.dataset.modalId;
    card.addEventListener("click", () => openModal(id));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal(id);
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      closeModal();
    }
  });

  /* 7. Copy email button */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value} to clipboard`);
      } catch {
        showToast(`Email: ${value}`);
      }
    });
  });

  /* 8. Graceful CV download fallback before PDF is added to assets/ */
  document.querySelectorAll("[data-cv-link]").forEach((link) => {
    link.addEventListener("click", async (event) => {
      if (!window.location.protocol.startsWith("http")) return;
      event.preventDefault();
      const href = link.getAttribute("href");
      try {
        const res = await fetch(href, { method: "HEAD" });
        if (res.ok) {
          const temp = document.createElement("a");
          temp.href = href;
          temp.download = "S_M_Chathumini_Samarakoon_CV.pdf";
          document.body.appendChild(temp);
          temp.click();
          temp.remove();
          return;
        }
      } catch {
        // Fall through to friendly message
      }
      showToast("Add your CV PDF to assets/S_M_Chathumini_Samarakoon_CV.pdf to enable download.");
    });
  });
  /* 9. Hero work showcase carousel */
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroThumbs = Array.from(document.querySelectorAll(".hero-thumb"));
  const heroPrev = document.querySelector(".hero-prev");
  const heroNext = document.querySelector(".hero-next");
  const heroStage = document.querySelector(".hero-stage");
  const heroCaptionTitle = document.getElementById("hero-caption-title");
  const heroCaptionSub = document.getElementById("hero-caption-sub");
  const heroCounter = document.getElementById("hero-counter");

  if (heroSlides.length > 0) {
    let slideIndex = 0;
    let slideTimer = null;

    const showSlide = (idx) => {
      slideIndex = (idx + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((slide, i) => slide.classList.toggle("active", i === slideIndex));
      heroThumbs.forEach((thumb, i) => thumb.classList.toggle("active", i === slideIndex));

      const activeSlide = heroSlides[slideIndex];
      if (heroCaptionTitle && activeSlide) {
        heroCaptionTitle.textContent = activeSlide.dataset.caption || "Featured Geospatial Output";
      }
      if (heroCaptionSub && activeSlide) {
        heroCaptionSub.textContent = activeSlide.dataset.coord || "";
      }
      if (heroCounter) {
        const cur = String(slideIndex + 1).padStart(2, "0");
        const tot = String(heroSlides.length).padStart(2, "0");
        heroCounter.textContent = `${cur} / ${tot}`;
      }
    };

    const startAutoplay = () => {
      clearInterval(slideTimer);
      slideTimer = setInterval(() => showSlide(slideIndex + 1), 4500);
    };

    heroThumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        showSlide(Number(thumb.dataset.slide || 0));
        startAutoplay();
      });
    });

    if (heroPrev) {
      heroPrev.addEventListener("click", () => {
        showSlide(slideIndex - 1);
        startAutoplay();
      });
    }

    if (heroNext) {
      heroNext.addEventListener("click", () => {
        showSlide(slideIndex + 1);
        startAutoplay();
      });
    }

    if (heroStage) {
      heroStage.addEventListener("mouseenter", () => clearInterval(slideTimer));
      heroStage.addEventListener("mouseleave", startAutoplay);
    }

    showSlide(0);
    startAutoplay();
  }
})();
