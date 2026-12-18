(function () {
  "use strict";

  var QR_URL = "https://devgurukul.org";
  var cardsObserver = null;
  var patchTimer = null;
  var isPatching = false;

  function clean(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function gradeFromPct(p) {
    if (p >= 91) return "A1";
    if (p >= 81) return "A2";
    if (p >= 71) return "B1";
    if (p >= 61) return "B2";
    if (p >= 51) return "C1";
    if (p >= 41) return "C2";
    if (p >= 33) return "D";
    return "E";
  }

  function parseRatio(txt) {
    var m = clean(txt).match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
    if (!m) return null;
    var a = parseFloat(m[1]), b = parseFloat(m[2]);
    if (!isFinite(a) || !isFinite(b) || b <= 0) return null;
    return { obt: a, max: b, pct: (a / b) * 100 };
  }

  function ensurePageRule() {
    var style = document.getElementById("dg-page-rule");
    if (!style) {
      style = document.createElement("style");
      style.id = "dg-page-rule";
      document.head.appendChild(style);
    }
    var printingOffice = document.body.classList.contains("printing-office-report");
    var hasDual = !!document.querySelector("#cardsContainer .rc-sheet.dual-sheet");
    if (printingOffice) {
      style.textContent = "@page { size: A4 portrait; margin: 0; }";
    } else if (hasDual) {
      style.textContent = "@page { size: A4 landscape; margin: 0; }";
    } else {
      style.textContent = "@page { size: A4 portrait; margin: 0; }";
    }
  }

  function injectCss() {
    var old = document.getElementById("dg-print-fix-v3-style");
    if (old) old.remove();
    var style = document.createElement("style");
    style.id = "dg-print-fix-v3-style";
    style.textContent = `
      /* ================= SCREEN PREVIEW ================= */
      .rc-sheet {
        max-width: 900px !important;
        margin: 0 auto 20px auto !important;
        padding: 10px !important;
      }
      .rc-sheet.dual-sheet {
        max-width: 1260px !important;
        display: grid !important;
        grid-template-columns: 1fr 1fr !important;
        gap: 16px !important;
        position: relative !important;
      }
      .rc-sheet.dual-sheet::after {
        content: "";
        position: absolute;
        top: 8px;
        bottom: 8px;
        left: 50%;
        border-left: 1.5px dashed #0f172a;
        transform: translateX(-50%);
        pointer-events: none;
        z-index: 10;
      }
      .rc-card {
        font-family: 'Inter', Arial, Helvetica, sans-serif !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: space-between !important;
        box-sizing: border-box !important;
        border: 2px solid #000000 !important;
        background: #ffffff !important;
      }

      /* Watermark: hamesha content ke peeche, bahut halka aur grey */
      .rc-watermark {
        position: absolute !important;
        top: 52% !important;
        left: 50% !important;
        transform: translate(-50%, -50%) !important;
        z-index: 0 !important;
        opacity: 0.035 !important;
        mix-blend-mode: normal !important;
        pointer-events: none !important;
      }
      .rc-watermark img {
        width: 220px !important;
        height: auto !important;
        max-width: 220px !important;
        max-height: 220px !important;
        opacity: 0.035 !important;
        filter: grayscale(100%) !important;
      }
      .rc-card > *:not(.rc-watermark) {
        position: relative !important;
        z-index: 2 !important;
      }

      /* Student info box */
      .rc-student-wrap {
        border: 1.5px solid #000000 !important;
        background: #ffffff !important;
        padding: 4px 6px !important;
        margin: 4px 0 !important;
      }
      .rc-student-info {
        width: 100% !important;
        border-collapse: collapse !important;
        border: 1px solid #000000 !important;
      }
      .rc-student-info td {
        border: 1px solid #334155 !important;
        padding: 2.5px 5px !important;
        font-size: 8.5px !important;
        color: #000000 !important;
      }
      .rc-student-info td.lbl {
        background: #f1f5f9 !important;
        color: #0f172a !important;
        font-weight: 800 !important;
        width: 18% !important;
        text-transform: uppercase !important;
        letter-spacing: 0.2px !important;
      }
      .rc-student-info td.val {
        background: #ffffff !important;
        color: #000000 !important;
        font-weight: 800 !important;
        width: 32% !important;
        text-transform: uppercase !important;
      }

      /* Section banner */
      .rc-section-banner {
        background: #dbeafe !important;
        color: #000000 !important;
        border: 1.5px solid #000000 !important;
        font-weight: 800 !important;
        text-align: center !important;
        padding: 2.5px 5px !important;
        margin-top: 4px !important;
        letter-spacing: 0.4px !important;
        text-transform: uppercase !important;
      }

      /* Sabhi tables: saaf black borders */
      .rc-card table {
        border-collapse: collapse !important;
        width: 100% !important;
      }
      .rc-card .rc-marks-table {
        border: 1.5px solid #000000 !important;
        table-layout: fixed !important;
        margin-top: 4px !important;
      }
      .rc-card .rc-marks-table th,
      .rc-card .rc-marks-table td {
        border: 1px solid #000000 !important;
        color: #000000 !important;
        vertical-align: middle !important;
        text-align: center !important;
        word-break: normal !important;
        overflow-wrap: anywhere !important;
        padding: 2px 2.5px !important;
      }
      .rc-card .rc-marks-table thead tr:first-child th {
        background: #bfdbfe !important;
        color: #000000 !important;
        font-weight: 800 !important;
        border-bottom: 1.5px solid #000000 !important;
      }
      .rc-card .rc-marks-table thead tr:nth-child(2) th {
        background: #e2e8f0 !important;
        color: #000000 !important;
        font-weight: 800 !important;
        font-size: 7px !important;
        line-height: 1.12 !important;
      }
      .rc-card .rc-marks-table thead tr:only-child th {
        background: #bfdbfe !important;
        color: #000000 !important;
        font-weight: 800 !important;
      }
      .rc-card .rc-marks-table tbody tr:nth-child(even) td {
        background: #f8fafc !important;
      }
      .rc-card .rc-marks-table tbody tr.total-row td {
        background: #dbeafe !important;
        font-weight: 800 !important;
        border-top: 2px solid #000000 !important;
        border-bottom: 1.5px solid #000000 !important;
      }
      .rc-card .rc-marks-table tbody tr.total-row td:first-child {
        text-align: right !important;
        padding-right: 6px !important;
      }
      /* Subject column left */
      .rc-card .rc-marks-table tbody td:nth-child(2) {
        text-align: left !important;
        font-weight: 700 !important;
        padding-left: 5px !important;
      }

      /* Grade pill: chhota, clear border */
      .dg-grade-pill {
        display: inline-block !important;
        padding: 0.5px 5px !important;
        border-radius: 999px !important;
        font-weight: 800 !important;
        font-size: 7.2px !important;
        line-height: 1.2 !important;
        border: 1px solid #000000 !important;
        background: #ffffff !important;
        color: #000000 !important;
      }
      .dg-grade-pill.g-a1, .dg-grade-pill.g-a2 { background: #dcfce7 !important; }
      .dg-grade-pill.g-b1, .dg-grade-pill.g-b2 { background: #e0e7ff !important; }
      .dg-grade-pill.g-c1, .dg-grade-pill.g-c2 { background: #fef3c7 !important; }
      .dg-grade-pill.g-d { background: #ffedd5 !important; }
      .dg-grade-pill.g-e { background: #fee2e2 !important; }

      /* Progress bar */
      .rc-perf-track {
        height: 2.5px !important;
        background: #cbd5e1 !important;
        border-radius: 2px !important;
        margin-top: 2px !important;
        overflow: hidden !important;
      }
      .rc-perf-fill {
        height: 100% !important;
        border-radius: 2px !important;
      }

      /* Result box */
      .rc-result-box {
        display: flex !important;
        flex-wrap: nowrap !important;
        justify-content: space-between !important;
        align-items: stretch !important;
        border: 1.5px solid #000000 !important;
        background: #f8fafc !important;
        padding: 2px 3px !important;
        margin-top: 4px !important;
        gap: 2px !important;
      }
      .rc-res-item {
        flex: 1 1 0 !important;
        min-width: 0 !important;
        text-align: center !important;
        border-right: 1px solid #64748b !important;
        padding: 1px 2px !important;
        overflow: hidden !important;
      }
      .rc-res-item:last-child { border-right: none !important; }
      .rc-res-item label {
        display: block !important;
        font-size: 6.5px !important;
        font-weight: 800 !important;
        color: #334155 !important;
        text-transform: uppercase !important;
        margin-bottom: 0.5px !important;
      }
      .rc-res-item span {
        font-size: 8.5px !important;
        font-weight: 800 !important;
        color: #000000 !important;
        white-space: nowrap !important;
      }

      /* Co-scholastic & grading scale */
      .rc-coscholastic,
      .rc-grading-scale {
        border-collapse: collapse !important;
        border: 1px solid #000000 !important;
        margin-top: 3px !important;
      }
      .rc-coscholastic td,
      .rc-grading-scale th,
      .rc-grading-scale td {
        border: 1px solid #000000 !important;
        color: #000000 !important;
        padding: 1px 3px !important;
        font-size: 6.8px !important;
        line-height: 1.1 !important;
        text-align: center !important;
        background: #ffffff !important;
      }
      .rc-coscholastic td:first-child {
        text-align: left !important;
        font-weight: 700 !important;
      }
      .rc-grading-scale th {
        background: #e2e8f0 !important;
        font-weight: 800 !important;
      }

      /* Signature + footer + QR */
      .rc-footer-grid {
        display: flex !important;
        justify-content: space-between !important;
        align-items: flex-end !important;
        gap: 4px !important;
        margin-top: 3px !important;
        padding-top: 2px !important;
      }
      .rc-sig-row {
        display: flex !important;
        justify-content: space-between !important;
        align-items: flex-end !important;
        gap: 4px !important;
        flex: 1 !important;
        margin-top: 2px !important;
      }
      .rc-sig-item {
        flex: 1 !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        min-width: 0 !important;
      }
      .rc-sig-media {
        min-height: 14px !important;
        margin-bottom: 1px !important;
        display: flex !important;
        align-items: flex-end !important;
        justify-content: center !important;
      }
      .rc-digital-sig, .rc-stamp-img {
        max-height: 18px !important;
        max-width: 42px !important;
        object-fit: contain !important;
      }
      .rc-sig-line {
        border-bottom: 1.2px solid #000000 !important;
        width: 92% !important;
        margin: 0 auto 1.5px auto !important;
      }
      .rc-sig-label {
        font-size: 6.2px !important;
        font-weight: 800 !important;
        color: #000000 !important;
        text-align: center !important;
        line-height: 1.05 !important;
        white-space: normal !important;
        min-height: 9px !important;
      }
      .rc-qr-wrap {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 1px !important;
        flex: 0 0 auto !important;
      }
      .rc-qr-box {
        width: 54px !important;
        height: 54px !important;
        background: #ffffff !important;
        border: 1px solid #000000 !important;
        padding: 1px !important;
        box-sizing: border-box !important;
      }
      .rc-qr-box svg {
        width: 100% !important;
        height: 100% !important;
        display: block !important;
      }
      .rc-qr-label {
        font-size: 5.6px !important;
        font-weight: 800 !important;
        color: #000000 !important;
        text-align: center !important;
        line-height: 1.05 !important;
      }
      .rc-footer-contact {
        border-top: 1.2px solid #000000 !important;
        background: #f1f5f9 !important;
        color: #000000 !important;
        font-size: 6.6px !important;
        line-height: 1.18 !important;
        padding: 1.5px 4px !important;
        margin-top: 2px !important;
        text-align: center !important;
        white-space: normal !important;
        word-break: break-word !important;
        font-weight: 700 !important;
      }

      /* ================= PRINT ================= */
      @media print {
        html, body {
          margin: 0 !important;
          padding: 0 !important;
          background: #ffffff !important;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .no-print, header, nav, #kpiStrip, #subjectAnalyticsPanel,
        #preflightBanner, .office-reports-controls, #toast, #clearModal {
          display: none !important;
        }
        main {
          margin: 0 !important;
          padding: 0 !important;
          max-width: none !important;
          width: 100% !important;
        }
        #tab-preview { display: block !important; padding: 0 !important; margin: 0 !important; }
        #cardsContainer { display: block !important; padding: 0 !important; margin: 0 !important; }

        /* LAYOUT 1: SINGLE PAGE (1 student = 1 A4 portrait) */
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) {
          width: 210mm !important;
          height: 297mm !important;
          max-width: 210mm !important;
          max-height: 297mm !important;
          padding: 3mm !important;
          margin: 0 !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
          page-break-after: always !important;
          break-after: page !important;
          page-break-inside: avoid !important;
          break-inside: avoid !important;
          display: block !important;
          box-shadow: none !important;
          border: none !important;
          border-radius: 0 !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet):last-child {
          page-break-after: auto !important;
          break-after: auto !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-card {
          width: 100% !important;
          height: 100% !important;
          min-height: 0 !important;
          max-height: 291mm !important;
          padding: 2.2mm !important;
          margin: 0 !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
          font-size: 8px !important;
          line-height: 1.14 !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-header-wrap {
          padding: 1.4mm 1.8mm !important;
          margin-bottom: 1mm !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-logo-box,
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-logo-box.rc-logo-right {
          width: 38px !important;
          height: 38px !important;
          flex: 0 0 38px !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-school-name { font-size: 13px !important; line-height: 1.06 !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-tagline { font-size: 6.8px !important; margin-top: 0.5px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-address { font-size: 6.4px !important; line-height: 1.15 !important; margin: 0.8px 0 !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-session-badge { font-size: 6.8px !important; padding: 0.4px 6px !important; margin: 0.8px 0 !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-doc-title { font-size: 8.8px !important; margin-top: 1px !important; padding-top: 1px !important; }

        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-student-wrap {
          margin: 0.9mm 0 !important;
          padding: 0.8mm 1.2mm !important;
          gap: 1.5mm !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-student-info td {
          padding: 1.2px 3px !important;
          font-size: 7.3px !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-student-photo {
          width: 38px !important;
          height: 46px !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-section-banner {
          font-size: 7.6px !important;
          padding: 1.2px 3px !important;
          margin-top: 0.6mm !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-marks-table {
          margin-top: 0.6mm !important;
          page-break-inside: avoid !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-marks-table th {
          font-size: 6.4px !important;
          padding: 1.2px 1.5px !important;
          line-height: 1.08 !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-marks-table thead tr:nth-child(2) th {
          font-size: 5.8px !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-marks-table td {
          font-size: 7.1px !important;
          padding: 1.3px 2px !important;
          line-height: 1.1 !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .dg-grade-pill {
          font-size: 6.2px !important;
          padding: 0.3px 4px !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-result-box {
          margin-top: 0.8mm !important;
          padding: 0.8mm 1mm !important;
          gap: 2px !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-res-item label { font-size: 5.8px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-res-item span { font-size: 7.6px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-coscholastic,
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-grading-scale {
          margin-top: 0.6mm !important;
          page-break-inside: avoid !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-coscholastic td,
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-grading-scale th,
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-grading-scale td {
          font-size: 6px !important;
          padding: 0.6px 2px !important;
          line-height: 1.06 !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-footer-grid {
          margin-top: 0.6mm !important;
          padding-top: 0.8mm !important;
          gap: 2px !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-sig-media { min-height: 11px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-digital-sig,
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-stamp-img { max-height: 14px !important; max-width: 34px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-sig-label { font-size: 5.8px !important; min-height: 8px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-qr-box { width: 46px !important; height: 46px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-qr-label { font-size: 5px !important; }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-footer-contact {
          font-size: 6px !important;
          line-height: 1.12 !important;
          padding: 0.8mm 1mm !important;
          margin-top: 0.6mm !important;
        }
        body:not(.printing-office-report) .rc-sheet:not(.dual-sheet) .rc-watermark img {
          width: 160px !important;
          height: auto !important;
          opacity: 0.03 !important;
        }

        /* LAYOUT 2: DOUBLE SIDE / 2-PER-PAGE (A4 Landscape, side-by-side) */
        body:not(.printing-office-report) .rc-sheet.dual-sheet {
          width: 297mm !important;
          height: 210mm !important;
          max-width: 297mm !important;
          max-height: 210mm !important;
          padding: 3mm !important;
          margin: 0 !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
          grid-template-rows: 1fr !important;
          gap: 4mm !important;
          page-break-after: always !important;
          break-after: page !important;
          page-break-inside: avoid !important;
          break-inside: avoid !important;
          position: relative !important;
          box-shadow: none !important;
          border: none !important;
          border-radius: 0 !important;
        }
        body:not(.printing-office-report) .rc-sheet.dual-sheet:last-child {
          page-break-after: auto !important;
          break-after: auto !important;
        }
        body:not(.printing-office-report) .rc-sheet.dual-sheet::after {
          content: "" !important;
          position: absolute !important;
          top: 2mm !important;
          bottom: 2mm !important;
          left: 50% !important;
          border-left: 1.2px dashed #000000 !important;
          transform: translateX(-50%) !important;
          z-index: 10 !important;
        }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-card {
          width: 100% !important;
          height: 100% !important;
          min-height: 0 !important;
          max-height: 204mm !important;
          padding: 1.8mm !important;
          margin: 0 !important;
          box-sizing: border-box !important;
          overflow: hidden !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
          font-size: 6.5px !important;
          line-height: 1.1 !important;
        }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-header-wrap { padding: 1.2mm 1.5mm !important; margin-bottom: 0.8mm !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-header { gap: 2px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-logo-box,
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-logo-box.rc-logo-right { width: 26px !important; height: 26px !important; flex: 0 0 26px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-school-name { font-size: 9px !important; line-height: 1.02 !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-tagline { font-size: 5px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-address { font-size: 4.8px !important; line-height: 1.08 !important; margin: 0.5px 0 !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-session-badge { font-size: 5.2px !important; padding: 0.3px 4px !important; margin: 0.5px 0 !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-doc-title { font-size: 6.6px !important; margin-top: 0.8px !important; padding-top: 0.8px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-student-wrap { margin: 0.7mm 0 !important; padding: 0.7mm 1mm !important; gap: 1.2mm !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-student-info td { padding: 0.8px 2px !important; font-size: 5.8px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-student-photo { width: 26px !important; height: 32px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-section-banner { font-size: 6.2px !important; padding: 0.8px 2px !important; margin-top: 0.5mm !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-marks-table th { font-size: 4.9px !important; padding: 0.7px 0.8px !important; line-height: 1.04 !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-marks-table thead tr:nth-child(2) th { font-size: 4.5px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-marks-table td { font-size: 5.6px !important; padding: 0.9px 1.1px !important; line-height: 1.06 !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .dg-grade-pill { font-size: 5px !important; padding: 0.2px 3px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-result-box { margin-top: 0.7mm !important; padding: 0.6mm !important; gap: 1.5px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-res-item label { font-size: 4.6px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-res-item span { font-size: 6px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-coscholastic td,
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-grading-scale th,
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-grading-scale td { font-size: 4.8px !important; padding: 0.4px 1.5px !important; line-height: 1.02 !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-footer-grid { margin-top: 0.5mm !important; padding-top: 0.6mm !important; gap: 2px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-sig-media { min-height: 9px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-digital-sig,
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-stamp-img { max-height: 11px !important; max-width: 26px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-sig-label { font-size: 4.8px !important; min-height: 7px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-qr-box { width: 38px !important; height: 38px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-qr-label { font-size: 4.2px !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-footer-contact { font-size: 4.8px !important; line-height: 1.08 !important; padding: 0.6mm 0.8mm !important; margin-top: 0.5mm !important; }
        body:not(.printing-office-report) .rc-sheet.dual-sheet .rc-watermark { display: none !important; }
      }
    `;
    document.head.appendChild(style);
  }

  function extractStudentInfo(card) {
    var info = { name: "", father: "", cls: "", roll: "", exam: "", session: "" };
    var sessionEl = card.querySelector(".rc-session-badge");
    if (sessionEl) info.session = clean(sessionEl.textContent).replace(/ACADEMIC SESSION\s*:?/i, "").trim();
    var rows = card.querySelectorAll(".rc-student-info tr");
    rows.forEach(function (tr) {
      var cells = Array.from(tr.querySelectorAll("td"));
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        var txt = clean(c.textContent);
        var isLbl = c.classList.contains("lbl") || /^(STUDENT'?S?\s*NAME|NAME|FATHER'?S?\s*NAME|MOTHER'?S?\s*NAME|CLASS\s*&?\s*SEC|CLASS|ROLL\s*NO\.?|ROLL|EXAM|D\.?O\.?B\.?|ADMISSION\s*NO\.?|ATTENDANCE)$/i.test(txt);
        if (!isLbl) continue;
        var val = "";
        if (c.classList.contains("lbl") && c.nextElementSibling && c.nextElementSibling.tagName === "TD") {
          val = clean(c.nextElementSibling.textContent);
          i++;
        } else if (!c.classList.contains("lbl") && i + 1 < cells.length && !cells[i + 1].classList.contains("lbl")) {
          val = clean(cells[i + 1].textContent);
          i++;
        }
        var U = txt.toUpperCase();
        if (U.indexOf("STUDENT") !== -1 || U === "NAME") info.name = val;
        else if (U.indexOf("FATHER") !== -1) info.father = val;
        else if (U.indexOf("CLASS") !== -1) info.cls = val;
        else if (U.indexOf("ROLL") !== -1) info.roll = val;
        else if (U.indexOf("EXAM") !== -1) info.exam = val;
      }
    });
    return info;
  }

  function ensureColgroup(table, colCount) {
    var existing = table.querySelector("colgroup");
    if (existing) return;
    var widths = [];
    if (colCount === 7) {
      widths = ["5%", "23%", "14%", "16%", "14%", "15%", "13%"];
    } else if (colCount === 6) {
      widths = ["6%", "28%", "17%", "17%", "17%", "15%"];
    } else if (colCount === 5) {
      widths = ["7%", "33%", "20%", "20%", "20%"];
    } else {
      for (var i = 0; i < colCount; i++) widths.push((100 / colCount).toFixed(1) + "%");
    }
    var cg = document.createElement("colgroup");
    widths.forEach(function (w) {
      var col = document.createElement("col");
      col.style.width = w;
      cg.appendChild(col);
    });
    table.insertBefore(cg, table.firstChild);
  }

  function styleGradeCell(td, shortGrade) {
    var cls = "g-" + (shortGrade || "").toLowerCase();
    var span = document.createElement("span");
    span.className = "dg-grade-pill " + cls;
    span.textContent = shortGrade || "";
    td.textContent = "";
    td.appendChild(span);
  }

  function patchMarksTable(card) {
    var table = card.querySelector(".rc-marks-table");
    if (!table) return;

    var subjectRows = Array.from(table.querySelectorAll("tbody tr")).filter(function (tr) {
      return !tr.classList.contains("total-row") && tr.querySelectorAll("td").length >= 4;
    });
    if (!subjectRows.length) return;

    var colCount = 0;
    subjectRows.forEach(function (tr) {
      colCount = Math.max(colCount, tr.querySelectorAll("td").length);
    });
    if (colCount < 5) return;

    ensureColgroup(table, colCount);
    table.style.tableLayout = "fixed";

    var headers = Array.from(table.querySelectorAll("thead th")).map(function (th) {
      return clean(th.textContent).toUpperCase();
    });
    var hasAvgCol = headers.some(function (h) { return h.indexOf("AVG") !== -1; });

    var totalObt = 0, totalMax = 0;
    var totalRow = table.querySelector("tr.total-row");

    subjectRows.forEach(function (tr) {
      var tds = Array.from(tr.querySelectorAll("td"));
      if (tds.length < 5) return;

      var subjectText = clean(tds[1] ? tds[1].textContent : tds[0].textContent);
      if (!subjectText) return;
      var isAdditional = /additional/i.test(subjectText) || clean(tds[0].textContent) === "+";

      var grand = null;
      for (var i = 2; i < tds.length; i++) {
        var r = parseRatio(tds[i].textContent);
        if (r && (!grand || r.max > grand.max)) grand = r;
      }

      var pct = grand ? grand.pct : 0;
      if (grand) {
        if (!isAdditional) {
          totalObt += grand.obt;
          totalMax += grand.max;
        }
        if (hasAvgCol && tds.length === colCount) {
          tds[colCount - 1].textContent = pct.toFixed(1) + "%";
        }
      }

      // Grade cell shorten
      for (var j = 4; j < tds.length; j++) {
        var gt = clean(tds[j].textContent);
        var gm = gt.match(/\b(A1|A2|B1|B2|C1|C2|D|E)\b/i);
        if (gm && !/TOTAL|MARKS|%/.test(gt)) {
          styleGradeCell(tds[j], gm[1].toUpperCase());
          break;
        }
      }

      // Progress bar update if present
      var track = tr.querySelector(".rc-perf-track");
      if (track && grand) {
        var fill = track.querySelector(".rc-perf-fill");
        if (fill) {
          fill.style.width = Math.max(0, Math.min(100, pct)).toFixed(0) + "%";
          fill.style.background = pct >= 71 ? "#16a34a" : (pct >= 41 ? "#d97706" : "#dc2626");
        }
      }
    });

    // If total row exists, trust its ratio if valid (excludes additional)
    var totalRatio = null;
    if (totalRow) {
      Array.from(totalRow.querySelectorAll("td")).forEach(function (td) {
        var r = parseRatio(td.textContent);
        if (r && (!totalRatio || r.max >= totalRatio.max)) totalRatio = r;
      });
    }
    if (!totalRatio && totalMax > 0) {
      totalRatio = { obt: totalObt, max: totalMax, pct: (totalObt / totalMax) * 100 };
    }
    if (!totalRatio) return;

    var overallPct = totalRatio.pct;
    var overallGrade = gradeFromPct(overallPct);

    if (!totalRow) {
      totalRow = document.createElement("tr");
      totalRow.className = "total-row";
      table.querySelector("tbody").appendChild(totalRow);
    }

    var cellsAfter = hasAvgCol ? 3 : 2;
    var labelSpan = Math.max(1, colCount - cellsAfter);
    totalRow.innerHTML = "";
    var cLabel = document.createElement("td");
    cLabel.colSpan = labelSpan;
    cLabel.textContent = "TOTAL MARKS";
    cLabel.style.textAlign = "right";
    totalRow.appendChild(cLabel);

    var cTotal = document.createElement("td");
    cTotal.textContent = totalRatio.obt + "/" + totalRatio.max + " (" + overallPct.toFixed(1) + "%)";
    totalRow.appendChild(cTotal);

    var cGrade = document.createElement("td");
    styleGradeCell(cGrade, overallGrade);
    totalRow.appendChild(cGrade);

    if (hasAvgCol && colCount >= 7) {
      var cAvg = document.createElement("td");
      cAvg.textContent = overallPct.toFixed(1) + "%";
      totalRow.appendChild(cAvg);
    }

    // Update result box
    var box = card.querySelector(".rc-result-box");
    if (box) {
      box.querySelectorAll(".rc-res-item").forEach(function (item) {
        var lblEl = item.querySelector("label");
        var span = item.querySelector("span");
        if (!lblEl || !span) return;
        var lbl = clean(lblEl.textContent).toUpperCase();
        if (lbl.indexOf("PERCENT") !== -1) {
          span.textContent = overallPct.toFixed(2) + "%";
        } else if (lbl.indexOf("TOTAL") !== -1) {
          span.textContent = totalRatio.obt + "/" + totalRatio.max;
        } else if (lbl.indexOf("GRADE") !== -1) {
          span.textContent = overallGrade;
        }
      });
    }
  }

  function patchCoscholastic(card) {
    card.querySelectorAll(".rc-coscholastic tr").forEach(function (tr) {
      var tds = tr.querySelectorAll("td");
      if (tds.length >= 2) {
        var lbl = clean(tds[0].textContent).toLowerCase();
        var val = clean(tds[1].textContent);
        if ((lbl.indexOf("discipline") !== -1 || lbl.indexOf("health") !== -1) && !val) {
          tds[1].textContent = "A";
        }
      }
    });
  }

  function buildQrPayload(card) {
    var st = extractStudentInfo(card);
    var subjShort = [];
    var totalRatio = null;
    var overallPct = 0;
    var overallGrade = "";

    card.querySelectorAll(".rc-marks-table tr").forEach(function (tr) {
      if (tr.closest("thead")) return;
      var tds = Array.from(tr.querySelectorAll("td"));
      if (!tds.length) return;
      if (tr.classList.contains("total-row") || /TOTAL\s*MARKS/i.test(tr.textContent)) {
        tds.forEach(function (td) {
          var r = parseRatio(td.textContent);
          if (r && (!totalRatio || r.max >= totalRatio.max)) totalRatio = r;
        });
        return;
      }
      var name = tds.length >= 2 ? clean(tds[1].textContent) : clean(tds[0].textContent);
      if (!name) return;
      var rowRatio = null;
      for (var i = 2; i < tds.length; i++) {
        var r = parseRatio(tds[i].textContent);
        if (r && (!rowRatio || r.max > rowRatio.max)) rowRatio = r;
      }
      var shortName = name.replace(/\(.*?\)/g, "").replace(/Additional/i, "").trim().slice(0, 10);
      if (rowRatio) subjShort.push(shortName + " " + rowRatio.obt + "/" + rowRatio.max);
    });

    if (totalRatio) {
      overallPct = totalRatio.pct;
      overallGrade = gradeFromPct(overallPct);
    }

    var lines = [
      "DEV GURUKUL, AMBALA (Genesis Classes)",
      "NH-444A Dinarpur Ambala | 9034440274/273/645",
      "devgurukul.org | genesisclasses.com",
      "--------------------------------",
      "NAME: " + (st.name || "-") + (st.father ? " S/O " + st.father : ""),
      "CLASS: " + (st.cls || "-") + " | ROLL: " + (st.roll || "-") + " | SESSION: " + (st.session || "-"),
      "EXAM: " + (st.exam || "-"),
      "MARKS: " + subjShort.slice(0, 8).join(", "),
      "TOTAL: " + (totalRatio ? totalRatio.obt + "/" + totalRatio.max : "-") +
        " | PCT: " + (totalRatio ? overallPct.toFixed(2) + "%" : "-") +
        " | GRADE: " + (overallGrade || "-"),
      "VERIFY: " + QR_URL + "/verify?roll=" + encodeURIComponent(st.roll || "")
    ];
    return lines.join("\n");
  }

  function drawQr(card) {
    var qrLib = (typeof qrcode !== "undefined") ? qrcode : (typeof window.qrcode === "function" ? window.qrcode : null);
    if (!qrLib) return;

    var qrWrap = card.querySelector(".rc-qr-wrap");
    if (!qrWrap) {
      qrWrap = document.createElement("div");
      qrWrap.className = "rc-qr-wrap";
      var footer = card.querySelector(".rc-footer-grid") || card.querySelector(".rc-footer-contact") || card;
      footer.appendChild(qrWrap);
    }
    if (!qrWrap.querySelector(".rc-qr-label")) {
      var lbl = document.createElement("div");
      lbl.className = "rc-qr-label";
      lbl.textContent = "VERIFY RESULT";
      qrWrap.appendChild(lbl);
    }
    var qrBox = qrWrap.querySelector(".rc-qr-box");
    if (!qrBox) {
      qrBox = document.createElement("div");
      qrBox.className = "rc-qr-box";
      qrWrap.insertBefore(qrBox, qrWrap.firstChild);
    }

    var payload = buildQrPayload(card);
    if (qrBox.dataset.payload === payload && qrBox.querySelector("svg")) return;

    try {
      var qr = qrLib(0, "L");
      qr.addData(payload);
      qr.make();
      qrBox.innerHTML = qr.createSvgTag(2, 1);
      qrBox.dataset.payload = payload;
      var svg = qrBox.querySelector("svg");
      if (svg) {
        svg.removeAttribute("width");
        svg.removeAttribute("height");
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        svg.style.width = "100%";
        svg.style.height = "100%";
        svg.style.display = "block";
      }
    } catch (e) {}
  }

  function updateBadge() {
    var badge = document.getElementById("printPageCounterBadge");
    if (!badge) return;
    var cards = document.querySelectorAll("#cardsContainer .rc-card").length;
    if (!cards) return;
    var dual = !!document.querySelector("#cardsContainer .rc-sheet.dual-sheet");
    badge.textContent = dual
      ? cards + " Students → " + Math.ceil(cards / 2) + " Sheet(s) [Double Side - Landscape]"
      : cards + " Students → " + cards + " Sheet(s) [Single Page - Portrait]";
  }

  function patchAllInternal() {
    var cards = document.querySelectorAll("#cardsContainer .rc-card");
    if (!cards.length) return;
    ensurePageRule();
    cards.forEach(function (card) {
      patchMarksTable(card);
      patchCoscholastic(card);
      drawQr(card);
      card.setAttribute("data-dg-fix", "v3");
    });
    updateBadge();
  }

  function pauseObserver() {
    if (cardsObserver) cardsObserver.disconnect();
  }

  function resumeObserver() {
    var container = document.getElementById("cardsContainer");
    if (cardsObserver && container) {
      cardsObserver.observe(container, { childList: true, subtree: true, characterData: true });
    }
  }

  function patchAll() {
    if (isPatching) return;
    isPatching = true;
    pauseObserver();
    try {
      injectCss();
      patchAllInternal();
    } finally {
      isPatching = false;
      setTimeout(resumeObserver, 0);
    }
  }

  function schedulePatch() {
    if (isPatching) return;
    if (patchTimer) clearTimeout(patchTimer);
    patchTimer = setTimeout(function () {
      patchTimer = null;
      patchAll();
    }, 80);
  }

  function init() {
    console.log("[DG Print Fix v3] active");
    var container = document.getElementById("cardsContainer");
    if (container) {
      cardsObserver = new MutationObserver(function () {
        schedulePatch();
      });
    }
    patchAll();

    var chk = document.getElementById("chkDualLayoutQuick");
    if (chk) {
      chk.addEventListener("change", function () {
        setTimeout(patchAll, 120);
      });
    }

    var btnPrint = document.getElementById("btnPrintCards");
    if (btnPrint) {
      btnPrint.addEventListener("click", function () {
        patchAll();
      }, true);
    }

    var btnQuick = document.getElementById("btnQuickPrint");
    if (btnQuick) {
      btnQuick.addEventListener("click", function () {
        patchAll();
      }, true);
    }

    window.addEventListener("beforeprint", function () {
      pauseObserver();
      injectCss();
      patchAllInternal();
      ensurePageRule();
      setTimeout(resumeObserver, 0);
    });

    window.addEventListener("afterprint", function () {
      ensurePageRule();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();