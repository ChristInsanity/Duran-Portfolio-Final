function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  if (!menu || !icon) return;
  menu.classList.toggle("open");
  icon.classList.toggle("open");
  icon.setAttribute("aria-expanded", icon.classList.contains("open") ? "true" : "false");
}

function initNavbarEffects() {
  const navbars = document.querySelectorAll("#desktop-nav, #hamburger-nav");
  const navLinks = document.querySelectorAll("[data-page-link]");
  const currentPage = document.body.dataset.page || "home";

  function updateScrolledState() {
    navbars.forEach((nav) => {
      nav.classList.toggle("nav-scrolled", window.scrollY > 20);
    });
  }

  function updateActiveLink() {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.pageLink === currentPage);
    });
  }

  updateScrolledState();
  updateActiveLink();
  window.addEventListener("scroll", () => {
    updateScrolledState();
  }, { passive: true });

  document.querySelectorAll(".menu-links a").forEach((link) => {
    link.addEventListener("click", () => {
      const menu = document.querySelector(".menu-links");
      const icon = document.querySelector(".hamburger-icon");
      if (!menu || !icon || !menu.classList.contains("open")) return;
      menu.classList.remove("open");
      icon.classList.remove("open");
      icon.setAttribute("aria-expanded", "false");
    });
  });
}

function initHeroTyping() {
  const typedTarget = document.querySelector("#typed-text");
  if (!typedTarget || typeof Typed === "undefined") return;

  new Typed("#typed-text", {
    strings: [
      "Hi, I'm Christian Dave Duran",
      "Aspiring Web Developer",
      "A 3rd-Year BSIT Student from DNSC"
    ],
    typeSpeed: 72,
    backSpeed: 42,
    backDelay: 1400,
    loop: true,
    showCursor: false
  });
}

function initRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("reveal-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: "0px 0px -8% 0px",
    threshold: 0.01
  });

  revealItems.forEach((item) => observer.observe(item));
}

function prepareRevealItems() {
  document
    .querySelectorAll(".about-info-card, .tech-category-card, .contact-card, .contact-form, .contact-video-card")
    .forEach((item) => item.classList.add("reveal"));
}

const projectSections = [
  {
    label: "FOUNDATION PROJECTS",
    title: "First Year Projects",
    projects: [
      {
        id: "photography-website",
        number: "01",
        category: "First Year Projects",
        title: "Photography Website",
        image: "./assets/Photography.png",
        description: "A Google Sites photo album website built around composition techniques and introductory computing outputs.",
        overview: "A Google Sites photo album website built around composition techniques and introductory computing outputs.",
        features: ["Presented photography outputs in a structured web album", "Applied introductory web publishing concepts", "Organized visual work around composition techniques"],
        technologies: ["Google Sites", "Photography", "IT111"],
        links: [{ label: "Visit Project", url: "https://sites.google.com/dnsc.edu.ph/7-pics-11-works/home?authuser=2" }]
      },
      {
        id: "short-film",
        number: "02",
        category: "First Year Projects",
        title: "Short Film",
        image: "./assets/Blood-Drive-Poster.png",
        description: "Suspense-themed multimedia production project developed for introductory computing and creative media activities.",
        overview: "Suspense-themed multimedia production project developed for introductory computing and creative media activities.",
        features: ["Planned a creative multimedia concept", "Produced visual materials for the project presentation", "Practiced storytelling through digital media"],
        technologies: ["Video Production", "Canva", "IT111"],
        links: [{ label: "Watch Video", url: "https://drive.google.com/drive/folders/1Rh3dyNtpz3bse1VNP77jhs_1emPEiLgj?fbclid=IwZXh0bgNhZW0CMTAAAR3g5PYeb0tTTMUEui13Y_G1o4yVZvSjGN_ka3P3wAYQHEUNS4i0yp-gLlw_aem_AfZQVCQEq1Gfc8GD_HwNMfNtfXhGg0C7BvL_BbrnZMy1e3SLbPFMHzgWnw3Q0Ulhcg4jI9LuwSmIHItU9ukuwNUR" }]
      },
      {
        id: "cp1-crud-system",
        number: "03",
        category: "First Year Projects",
        title: "Computer Programming 1 CRUD System",
        image: "./assets/crud_1.0.png",
        description: "Desktop CRUD application demonstrating foundational programming concepts.",
        overview: "Desktop CRUD application demonstrating foundational programming concepts.",
        features: ["Created basic create, read, update, and delete operations", "Practiced input handling and program flow", "Applied foundational data management logic"],
        technologies: ["CRUD", "Programming Fundamentals", "CP1"],
        links: [{ label: "Visit Project", url: "https://github.com/" }]
      },
      {
        id: "cp2-crud-system",
        number: "04",
        category: "First Year Projects",
        title: "Computer Programming 2 CRUD System",
        image: "./assets/Prog2_CRUD.png",
        description: "Java Swing CRUD application with improved functionality and event handling.",
        overview: "Java Swing CRUD application with improved functionality and event handling.",
        features: ["Built a desktop interface using Java Swing", "Connected user events to CRUD actions", "Improved structure from earlier programming outputs"],
        technologies: ["Java", "Java Swing", "CRUD"],
        links: [{ label: "Visit Project", url: "https://drive.google.com/drive/folders/1yPpLFJwp4YjRmC9hcB_5741AWQjTWn9T?usp=drive_link" }]
      },
      {
        id: "java-swing-project",
        number: "05",
        category: "First Year Projects",
        title: "Java Swing Project",
        image: "./assets/Java Swing (1).png",
        description: "Desktop application developed using Java Swing, demonstrating graphical user interface design, event handling, and CRUD functionality.",
        overview: "Desktop application developed using Java Swing, demonstrating graphical user interface design, event handling, and CRUD functionality.",
        features: ["Graphical user interface design placeholder", "Event handling placeholder", "CRUD functionality placeholder"],
        technologies: ["Java", "Java Swing", "Event Handling", "CRUD"],
        links: [{ label: "Project Link", url: "https://drive.google.com/drive/folders/1yPpLFJwp4YjRmC9hcB_5741AWQjTWn9T?usp=drive_link" }]
      },
      {
        id: "spots-website",
        number: "06",
        category: "First Year Projects",
        title: "SPOTS Website",
        image: "./assets/SPOTS1 (1).png",
        description: "Responsive web design project developed for Web Systems and Technologies.",
        overview: "Responsive web design project developed for Web Systems and Technologies.",
        features: ["Designed responsive website pages", "Applied front-end layout and styling concepts", "Built a complete web systems project output"],
        technologies: ["HTML", "CSS", "JavaScript"],
        links: [{ label: "Visit Project", url: "https://pejays.github.io/spots/?fbclid=IwZXh0bgNhZW0CMTAAAR16K9NY_bp5jof5fCmYcjDtM8Nr4nzDzW61tuTpBVUt0KMzwsIK7t0eQcQ_aem_AfZphypzAh2UfVz7nnlhU_UMG2usotRAwlzuR2kTIf0gaFyTxfut1HibTut-UPhLQcNXqaPtqnEAjDr5xJ-JzRch" }]
      }
    ]
  },
  {
    label: "DEVELOPMENT PROJECTS",
    title: "Second Year Projects",
    projects: [
      {
        id: "dnsc-e-request",
        number: "01",
        category: "Second Year Projects",
        title: "DNSC E-Request System",
        image: "./assets/E-request.png",
        description: "Student document request management platform.",
        overview: "Student document request management platform.",
        features: ["Student request workflow placeholder", "Document management placeholder", "Admin processing placeholder"],
        technologies: ["PHP", "MySQL", "Bootstrap"],
        links: []
      },
      {
        id: "supplybridge",
        number: "02",
        category: "Second Year Projects",
        title: "SupplyBridge",
        image: "./assets/supply.png",
        description: "Inventory and e-commerce management system.",
        overview: "Inventory and e-commerce management system.",
        features: ["Inventory tracking placeholder", "E-commerce management placeholder", "Reporting workflow placeholder"],
        technologies: ["PHP", "MySQL", "Laravel"],
        links: []
      },
      {
        id: "FireAlarmSystem",
        number: "03",
        category: "Second Year Projects",
        title: "Fire Alarm System",
        image: "./assets/iot.png",
        description: "An Arduino-powered fire safety system that provides automated smoke detection, manual alarm activation, and real-time room location monitoring through a centralized control panel..",
        overview: "An Arduino-based fire safety monitoring system designed to detect smoke and fire hazards across multiple rooms. The system combines automated smoke detection, manual alarm controls, and a centralized control panel that identifies the location of triggered alarms, enabling faster emergency response and improved safety monitoring.",
        features: ["Automatically detects hazardous smoke levels and activates alarms without human intervention.", "Allows users to manually activate or deactivate alarms during emergency situations.", "Displays the exact location of triggered alarms through a centralized monitoring panel."],
        technologies: ["Arduino Uno", "MQ Smoke Sensor","Buzzer Alarm System","Arduino IDE"],
        links: []
      },
      {
        id: "MediTrack",
        number: "04",
        category: "Second Year Projects",
        title: "MediTrack",
        image: "./assets/medimadi.jpg",
        description: "MediTrack is a mobile medicine reminder application designed to help users maintain medication adherence through alarm notifications, dose tracking, and personalized health analytics.",
        overview: "The system enables users to manage medicine schedules, monitor adherence performance, and receive timely reminders, supporting better health management and treatment consistency..",
        features: ["Provides medicine management tools for adding, editing, and organizing medication schedules, dosages, and instructions.", "Delivers real-time alarm notifications for upcoming, due, and overdue medication doses.", "Visualizes medication adherence through analytics, charts, streak tracking, and personalized insights."],
        technologies: ["Flutter", "Dart", "Firebase"],
        links: []
      }
    ]
  },
  {
    label: "ADVANCED PROJECTS",
    title: "Third Year Projects",
    projects: [
      {
        id: "jurisguard",
        number: "01",
        category: "Third Year Projects",
        title: "JurisGuard",
        image: "./assets/jurist.jpg",
        description: "JurisGuard is an intelligent legal case management system designed to streamline the storage, organization, and retrieval of legal documents and case records. The system integrates Optical Character Recognition (OCR) and Natural Language Processing (NLP) technologies to automate document digitization, improve search accuracy, and enhance legal workflow efficiency for legal organizations and staff.",
        overview: "Legal case management system with OCR and NLP integration.",
        features: ["Extracts and digitizes information from legal documents using OCR technology for faster data entry and record management.", "Utilizes NLP-powered search and classification to improve document retrieval and case information accessibility.", "Centralizes legal case records, client information, and document management within a secure platform."],
        technologies: ["OCR", "NLP", "PostgreSQL","Python","ReactJS","FastAPI"],
        links: []
      },
      {
        id: "MapMyFuture",
        number: "02",
        category: "Third Year Projects",
        title: "Map My Future",
        image: "./assets/mapmyfuture.png",
        description: "MapMyFuture is an AI-powered career guidance and mentorship platform designed to help students discover suitable career paths, identify skill gaps, track career readiness, and connect with mentors and employment opportunities. By analyzing students’ skills, interests, assessments, and goals, the system generates personalized career roadmaps that support long-term professional development and employability.",
        overview: "MapMyFuture is an AI-powered career guidance and mentorship platform designed to help students discover suitable career paths.",
        features: ["Generates personalized career recommendations and learning roadmaps based on student assessments, skills, and career goals.", "dentifies skill gaps by comparing a student's current competencies with industry-required skills and recommends targeted learning activities.", "Tracks career readiness through analytics, mentor guidance, progress monitoring, and AI-powered job matching."],
        technologies: ["Tailwind CSS", "JavaScript", "PHP", "FastAPI", "PostgreSQL", "Python"],
        links: []
      },
      {
        id: "HospitalRecordManagementSystem",
        number: "03",
        category: "Third Year Projects",
        title: "Hospital Record Management System",
        image: "./assets/hostt.png",
        description: "A web-based Hospital Management System designed to digitize patient record management and streamline administrative workflows for healthcare staff. The system provides secure role-based access for administrators, doctors, and staff, enabling efficient patient information management, doctor assignment, and record retrieval.",
        overview: "Placeholder description.",
        features: ["Provides secure user registration, authentication, and role-based access control for administrators, doctors, and staff.", "Enables efficient patient record management through centralized viewing, updating, and tracking of patient information.", "Supports healthcare workflow management by facilitating doctor assignments and discharge confirmations."],
        technologies: ["JavaScript", "PHP", "MySQL", "XAMPP"],
        links: []
      }
    ]
  },
  {
    label: "4TH YEAR, 1ST SEMESTER",
    title: "Fourth Year Projects",
    projects: [
      {
        id: "fourth-year-project-1",
        number: "01",
        category: "Fourth Year Projects",
        title: "RegistrarDocs AI — Academic Document Request & Release Portal",
        image: "./assets/forproject1.jpg",
        description: "A full-stack web portal for Davao del Norte State College (DNSC) that streamlines academic document requests, request status tracking, staff verification, and multilingual AI-assisted guidance.",
        overview: "RegistrarDocs AI is a role-based Academic Document Request and Release Management System piloted for Davao del Norte State College (DNSC). Built with Next.js App Router, TypeScript, and Supabase, it replaces manual paper slips with an online workflow covering requester registration with Student ID verification, document request submission and lifecycle tracking, staff review and preparation queues, administrative auditing and reporting, academic calendar reminders, and a grounded multilingual AI Registrar Assistant supporting English, Filipino, and Cebuano/Bisaya.",
        features: [
          "Role-Based Access Control & Account Verification: Supports requester, staff, and admin roles with server-side role-based access control, Supabase SSR sessions for authentication, validated Student ID image uploads in private storage, and administrative account approval and correction workflows.",
          "End-to-End Document Request Lifecycle: Allows requesters to submit and track academic document requests (including Transcript of Records, Certificate of Enrollment, and Diploma), and provides staff with verification checklists, preparation queues, attachment uploads, and release instructions.",
          "Grounded Multilingual AI Assistant: Supports registrar inquiries in English, Filipino, and Cebuano/Bisaya using the Google Gemini API, strictly grounded against an admin-managed DNSC Knowledge Base with source citations and fallback matching for relevant inquiries.",
          "Admin Management, Reports & AI Feedback Analyzer: Supports staff onboarding emails with forced first-login password changes, administrative audit logs, monthly demand and trend reports with export functionality, and AI-powered feedback theme analysis.",
          "Registrar Calendar & Notifications: Manages registrar schedules, announcements, and custom event reminders with in-app and email notifications using Resend."
        ],
        technologies: [
          "Next.js 16 (App Router)",
          "React 19",
          "TypeScript",
          "Tailwind CSS v4",
          "Supabase (PostgreSQL, Auth SSR, Storage, RLS)",
          "Google Gemini API",
          "Resend Email API",
          "Role-Based Access Control (RBAC)"
        ],
        links: [{ label: "View Project", url: "https://registrar-docs-ai-project.vercel.app/" }]
      },
      {
        id: "jurisguard-pre-deployment",
        number: "02",
        category: "Fourth Year Projects",
        title: "JurisGuard — Pre-Deployment",
        image: "./assets/jurisguard-pre-deployment.jpg",
        description: "JurisGuard is an intelligent legal case management system designed to streamline the storage, organization, and retrieval of legal documents and case records. The system integrates Optical Character Recognition (OCR) and Natural Language Processing (NLP) technologies to automate document digitization, improve search accuracy, and enhance legal workflow efficiency for legal organizations and staff.",
        overview: "Legal case management system with OCR and NLP integration.",
        features: ["Extracts and digitizes information from legal documents using OCR technology for faster data entry and record management.", "Utilizes NLP-powered search and classification to improve document retrieval and case information accessibility.", "Centralizes legal case records, client information, and document management within a secure platform."],
        technologies: ["OCR", "NLP", "PostgreSQL","Python","ReactJS","FastAPI"],
        links: []
      },
      {
        id: "fourth-year-project-3",
        number: "03",
        category: "Fourth Year Projects",
        title: "Sari-Sari — Offline-First Store Management & Local POS",
        image: "./assets/forproject3.jpg",
        description: "An offline-first mobile store management application for Filipino sari-sari stores featuring multi-store inventory tracking, barcode-assisted POS and restocking, receipt OCR, sales analytics, and local-network QR customer ordering.",
        overview: "Sari-Sari is an offline-first mobile store management application built with Flutter and designed for Filipino sari-sari stores. It runs entirely on-device using a local SQLite database via Drift, ensuring that inventory tracking, walk-in point-of-sale checkout, restocking, purchasing, and sales reporting all remain fully operational without an internet connection. The application supports multiple isolated local stores, on-device barcode registration and scanning, offline receipt-assisted restocking with PaddleOCR/ONNX Runtime, and an embedded local-network HTTP storefront that lets nearby customers browse products and submit orders from a mobile browser via QR codes while the owner manages fulfillment, stock reservations, and final cash payment directly inside the POS.",
        features: [
          "Multi-Store Management & Customization: Manage multiple independent stores with isolated data, customizable layouts, themes, and English, Filipino, and Bisaya language support.",
          "Product & Inventory Tracking: Manage products, categories, photos, and stock levels with support for piece and kilogram measurements, inventory logs, and low-stock monitoring.",
          "Offline Barcode Scanning: Register multiple barcodes per product and scan supported barcode formats directly on-device for faster product lookup and restocking.",
          "Point of Sale & Sales Management: Process cash transactions, calculate totals and change, manage stock reservations, generate receipts, and review sales history.",
          "Restocking & Receipt OCR: Create restock plans, scan receipts using on-device OCR, and perform barcode-assisted restocking with cost calculations and inventory updates.",
          "Local QR Customer Ordering: Allow nearby customers to browse products and submit orders through a QR-accessed mobile storefront over local Wi-Fi or hotspot, with stock reservation and POS-based payment confirmation.",
          "Sales Reports & Optional Cloud Integration: Review sales summaries, purchase records, and inventory offline, with optional Supabase authentication and store synchronization support."
        ],
        technologies: [
          "Flutter",
          "Dart",
          "SQLite",
          "PaddleOCR & ONNX Runtime",
          "Kotlin",
          "Supabase"
        ],
        links: []
      },
      {
        id: "fourth-year-project-4",
        number: "04",
        category: "Fourth Year Projects",
        title: "Sari-Sari Web Platform",
        image: "./assets/forproject4.jpg",
        description: "A full-stack product website, customer licensing portal, and administrative management platform for the Sari-Sari offline-first store management Android application.",
        overview: "Sari-Sari Web Platform is an independent, full-stack web application built to market, distribute, and manage the Sari-Sari store management Android app. It combines a public product website with a protected customer portal for purchasing licenses through manual GCash payment verification, downloading authorized APK releases, tracking license status, and submitting feedback or customization inquiries. It also includes a dedicated administrator dashboard for verifying payments, issuing licenses, managing APK releases, publishing announcements, and editing website content and media through Supabase.",
        features: [
          "Public Product Website & Content Management: Presents the Sari-Sari application through product information, features, pricing, downloads, help documentation, updates, feedback, and contact pages with database-managed content.",
          "Customer Account Portal: Provides authenticated customers with purchase history, checkout management, license status, authorized downloads, feedback tracking, notifications, and profile settings.",
          "GCash Payment Verification & License Issuance: Allows customers to submit GCash transaction references and payment receipts while administrators verify payments and issue licenses through a dedicated management workflow.",
          "Secure APK Release & Download Management: Supports private APK uploads with SHA-256 checksum validation and Google Drive download links, with access restricted to authorized customers and download logging.",
          "Administrator Management Dashboard: Provides centralized administration for customers, purchases, payments, licenses, APK releases, feedback, announcements, website content, inquiries, media, settings, and audit logs.",
          "Notification System: Provides database-backed customer and administrator notifications for purchases, payments, licenses, releases, and announcements.",
          "Help Center & Customer Feedback: Includes searchable help documentation, bug reports, feature suggestions, business customization inquiries, and contact form integration."
        ],
        technologies: [
          "TypeScript",
          "Next.js 16",
          "React 19",
          "Tailwind CSS v4",
          "Supabase",
          "SQL"
        ],
        links: []
      }
    ]
  }
];

const projectMap = new Map(projectSections.flatMap((section) => section.projects.map((project) => [project.id, project])));

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function createImageMarkup(project, large = false) {
  if (project.image) {
    const imgSrc = escapeHTML(project.image);
    const title = escapeHTML(project.title);
    const imgClass = large ? "modal-project-img" : "project-img";
    return `<button type="button" class="project-image-trigger" data-expand-image="${imgSrc}" data-image-title="${title}" aria-label="Expand ${title} preview"><img src="${imgSrc}" alt="${title} preview" class="${imgClass}" /></button>`;
  }

  return `<div class="${large ? "modal-image-placeholder" : "project-image-placeholder"}">Placeholder Image</div>`;
}

function renderProjectCards() {
  const container = document.querySelector("#projects-container");
  if (!container) return;

  container.innerHTML = projectSections.map((section) => `
    <div class="project-group">
      <div class="project-group-header">
        <p class="project-group-label">${escapeHTML(section.label)}</p>
        <h2 class="experience-sub-title project-group-title">${escapeHTML(section.title)}</h2>
      </div>
      <div class="project-grid">
        ${section.projects.map((project) => `
          <article class="details-container color-container project-card reveal">
            <div class="project-image-wrap">
              ${createImageMarkup(project)}
            </div>
            <div class="project-card-body">
              <div class="project-badge-row">
                <span>${escapeHTML(project.number)}</span>
                <p>${escapeHTML(project.category)}</p>
              </div>
              <h3 class="project-title">${escapeHTML(project.title)}</h3>
              <p class="project-description">${escapeHTML(project.description)}</p>
              <div class="project-card-actions">
                <button class="btn btn-color-2 project-btn" type="button" data-project-id="${escapeHTML(project.id)}">View Details</button>
                ${project.links && project.links.length ? `<a class="btn btn-color-1 project-btn" href="${escapeHTML(project.links[0].url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.links[0].label)}</a>` : ""}
              </div>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function createFeatureList(items) {
  if (!items.length) return "<p>No features added yet.</p>";
  return `<ul class="modal-feature-list">${items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
}

function createTechnologyTags(items) {
  if (!items.length) return "<p>No technologies added yet.</p>";
  return `<div class="modal-tech-tags">${items.map((item) => `<span>${escapeHTML(item)}</span>`).join("")}</div>`;
}

function createModalLinks(links) {
  if (!links.length) return "";
  return `<div class="modal-links">${links.map((link) => `<a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}</a>`).join("")}</div>`;
}

function openProjectModal(projectId) {
  const project = projectMap.get(projectId);
  const modal = document.querySelector("#project-modal");
  const modalTitle = document.querySelector("#modal-title");
  const modalCategory = document.querySelector("#modal-category");
  const modalBody = document.querySelector("#modal-body");

  if (!project || !modal || !modalTitle || !modalCategory || !modalBody) return;

  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category.toUpperCase();
  modalBody.innerHTML = `
    <div class="modal-content-grid">
      <div class="modal-image-wrap">${createImageMarkup(project, true)}</div>
      <div class="modal-details-column">
        <div class="modal-section">
          <h3>OVERVIEW</h3>
          <p>${escapeHTML(project.overview)}</p>
        </div>
        <div class="modal-section">
          <h3>KEY FEATURES</h3>
          ${createFeatureList(project.features)}
        </div>
        ${createModalLinks(project.links)}
      </div>
    </div>
    <div class="modal-bottom-section">
      <h3>TECHNOLOGIES AND CONCEPTS</h3>
      ${createTechnologyTags(project.technologies)}
    </div>
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  const modal = document.querySelector("#project-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  const imageModal = document.querySelector("#image-modal");
  if (!imageModal || !imageModal.classList.contains("open")) {
    document.body.classList.remove("modal-open");
  }
}

function openImageModal(src, title) {
  const modal = document.querySelector("#image-modal");
  const img = document.querySelector("#image-modal-img");
  const caption = document.querySelector("#image-modal-caption");
  if (!modal || !img || !caption || !src) return;

  img.src = src;
  img.alt = title ? `${title} expanded preview` : "Expanded project preview";
  caption.textContent = title || "";

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeImageModal() {
  const modal = document.querySelector("#image-modal");
  const img = document.querySelector("#image-modal-img");
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (img) {
    img.src = "";
    img.alt = "";
  }

  const projectModal = document.querySelector("#project-modal");
  if (!projectModal || !projectModal.classList.contains("open")) {
    document.body.classList.remove("modal-open");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initNavbarEffects();
  initHeroTyping();
  renderProjectCards();
  prepareRevealItems();
  initRevealAnimations();

  document.addEventListener("click", (event) => {
    const expandTrigger = event.target.closest("[data-expand-image]");
    if (expandTrigger) {
      openImageModal(expandTrigger.dataset.expandImage, expandTrigger.dataset.imageTitle);
      return;
    }

    if (event.target.closest("[data-close-image-modal]")) {
      closeImageModal();
      return;
    }

    const projectButton = event.target.closest("[data-project-id]");
    if (projectButton) {
      openProjectModal(projectButton.dataset.projectId);
      return;
    }

    if (event.target.closest("[data-close-modal]")) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const imageModal = document.querySelector("#image-modal");
    if (imageModal && imageModal.classList.contains("open")) {
      closeImageModal();
      return;
    }
    closeProjectModal();
  });
});
