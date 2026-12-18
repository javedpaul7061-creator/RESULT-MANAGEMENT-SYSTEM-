const STORAGE_KEY = 'dev_gurukul_report_card_pro_v5_professional';
const PENDING_SQLITE_SAVE_KEY = `${STORAGE_KEY}_pending_sqlite`;

    const DEFAULT_GRADE_SCALE = [
      { min: 91, grade: 'A1' },
      { min: 81, grade: 'A2' },
      { min: 71, grade: 'B1' },
      { min: 61, grade: 'B2' },
      { min: 51, grade: 'C1' },
      { min: 41, grade: 'C2' },
      { min: 33, grade: 'D' },
      { min: 0, grade: 'E(Needs Improvement)' }
    ];

    function todayFormatted() {
      const d = new Date();
      return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
    }

    const DEFAULT_STATE = {
      config: {
        school_name: 'Dev Gurukul, Ambala',
        tagline: 'Powered by GENESIS CLASSES',
        school_address: 'NH-444 A, SAHA-SHAHABAD ROAD, DINARPUR, DISTT. AMBALA,\nCALL: 9034440273, 9034440274, 9034440275\nE-MAIL: devgurukulambala@gmail.com | Website: www.devgurukul.org',
        doc_title: 'ANNUAL REPORT CARD',
        promotion_text: 'Promoted to Next Class',
        issue_date: todayFormatted(),
        signatures: 'SIGNATURE OF CLASS TEACHER,SIGNATURE OF PARENT,SIGNATURE OF PRINCIPAL',
        co_label_1: 'Health and Physical Education',
        co_label_2: 'Discipline',
        primary_color: '#1a365d',
        accent_color: '#f6ad55',
        border_color: '#000000',
        card_background_mode: 'light',
        card_background_color: '#ffffff',
        category_colors: {},
        category_font_scales: {},
        border_width: 2,
        inner_border_width: 2,
        show_outer_border: true,
        show_inner_border: true,
        show_class_info: true,
        combine_class_section: true,
        show_stream: true,
        hide_left_students: true,
        show_section_banner: true,
        section_banner_text: 'Part A: Scholastic Performance',
        show_zebra_rows: true,
        show_grand_total: true,
        show_cutline: true,
        info_font_size: 12,
        card_padding: 18,
        tagline_fs: 10.5,
        address_fs: 10,
        session_fs: 11.5,
        title_fs: 15.5,
        banner_fs: 12,
        cosch_fs: 11,
        remarks_fs: 12,
        sig_label_fs: 9.5,
        footer_contact_fs: 9.5,
        session_prefix: 'ACADEMIC SESSION :',
        remarks_prefix: "Class Teacher's Remarks :",
        issue_prefix: 'Date of Issue :',
        qr_label: 'STUDENT RESULT',
        qr_info_fields: {
          school_details: true, school_address: true, session_exam: true,
          student_name: true, father_name: false, mother_name: false,
          class_section: true, roll_no: true, admission_no: false, dob: false, unique_id: true,
          result_status: true, total_marks: true, percentage: true, overall_grade: true, class_rank: true,
          subject_marks: true, subject_grades: false, attendance: false, co_scholastic: false, teacher_remarks: false
        },
        co_heading: 'Co-Scholastic Areas (A–C) Grading Scale',
        school_font_size: 26,
        table_font_size: 11,
        logo_left_size: 74,
        logo_right_size: 74,
        photo_size: 78,
        sig_size: 40,
        watermark_size: 320,
        watermark_opacity: 9,
        watermark_top: 56,
        show_logo_bg: false,
        logo_bg_color: '#ffffff',
        watermark_overlay: false,
        report_card_visual_version: 1,
        report_card_theme_version: 2,
        grade_scale_fs: 9.5,
        result_box_scale: 100,
        show_unique_id: true,
        show_exam_in_info: true,
        show_test_meta: true,
        show_footer_contact: true,
        footer_contact: 'CONTACT NO: RECEPTION - 9034440274, PRINCIPAL - 9034440273, DIRECTOR - 9034027645\nhttps://devgurukul.org, www.genesisclasses.com',
        high_contrast_print: true,
        passing_percentage: 33,
        compartment_limit: 2,
        grace_marks: 0,
        term1_label: 'PT / Internal',
        term1_max: 20,
        term2_label: 'Term / Annual',
        term2_max: 80,
        theme: 'studio',
        show_logo_left: true,
        show_logo_right: true,
        show_tagline: true,
        show_address: true,
        show_session_badge: true,
        show_doc_title: true,
        show_watermark: true,
        show_photo: true,
        show_dob: true,
        show_father: true,
        show_mother: true,
        show_admission_no: true,
        show_roll_no: true,
        show_attend: true,
        show_sno: true,
        show_subject_grade: true,
        show_marks_out_of: true,
        show_additional_marks_out_of: true,
        multi_term_mode: true,
        show_additional: true,
        add_subj_to_total: false,
        show_result_box: true,
        show_percentage: true,
        show_total_marks: true,
        show_overall_grade: true,
        show_rank: true,
        show_result_status: true,
        show_promotion: true,
        show_coscholastic: true,
        show_cbse_addl_grades: true,
        show_discipline_5pt: true,
        show_remarks: true,
        auto_remarks: true,
        show_issue_date: true,
        show_grading_scale: true,
        show_signatures: true,
        show_digital_sigs: true,
        show_stamp: true,
        show_qr: true,
        show_subject_analytics: true,
        show_preflight: true,
        auto_fit_print: true,
        show_perf_bars: true,
        show_class_avg: true,
        show_merit_badge: true,
        exam_locked: false,
        dual_layout: false,
        grade_scale: JSON.parse(JSON.stringify(DEFAULT_GRADE_SCALE))
      },
      logos: { left: '', right: '', photo: '', stamp: '', sigTeacher: '', sigPrincipal: '', watermark: '' },
      sessions: [{ id: 'sess_1', name: '2025-2026', active: true }],
      activeExamBySession: {},
      exams: [
        {
          id: 'exam_1',
          sessionId: 'sess_1',
          name: 'ANNUAL REPORT CARD',
          cls: '10th',
          section: 'A',
          date: '2026-03-15',
          paperType: 'Subjective',
          reportFormat: 'standard',
          subjects: [
            { name: 'English', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Mathematics', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Science', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Social Science', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Hindi', max: 100, theoryMax: 80, pracMax: 20 }
          ],
          students: [
            {
              roll_no: '101',
              name: 'Aarav Sharma',
              father_name: 'Rajesh Sharma',
              mother_name: 'Sunita Sharma',
              class: '10th',
              section: 'A',
              dob: '14-05-2011',
              admission_no: 'DG-2021-101',
              attendance: '188/200 (94%)',
              remarks: '',
              co_health: 'A',
              co_discipline: 'A',
              photo: '',
              marks: { English: 92, Mathematics: 96.5, Science: 89, 'Social Science': 85, Hindi: 91 },
              termMarks: {
                English: { t1: 19, t2: 73 },
                Mathematics: { t1: 20, t2: 76.5 },
                Science: { t1: 18, t2: 71 },
                'Social Science': { t1: 17, t2: 68 },
                Hindi: { t1: 19, t2: 72 }
              },
              addl_name: 'Computer Applications',
              addl_max: 100,
              addl_obt: 95
            },
            {
              roll_no: '102',
              name: 'Ananya Verma',
              father_name: 'Vikram Verma',
              mother_name: 'Meena Verma',
              class: '10th',
              section: 'A',
              dob: '22-08-2011',
              admission_no: 'DG-2021-102',
              attendance: '182/200 (91%)',
              remarks: '',
              co_health: 'A',
              co_discipline: 'A',
              photo: '',
              marks: { English: 88, Mathematics: 84, Science: 86.5, 'Social Science': 90, Hindi: 87 },
              termMarks: {
                English: { t1: 18, t2: 70 },
                Mathematics: { t1: 17, t2: 67 },
                Science: { t1: 18, t2: 68.5 },
                'Social Science': { t1: 19, t2: 71 },
                Hindi: { t1: 18, t2: 69 }
              },
              addl_name: 'Computer Applications',
              addl_max: 100,
              addl_obt: 91
            }
          ]
        },
        {
          id: 'exam_cbse_9th',
          sessionId: 'sess_1',
          name: 'ANNUAL REPORT CARD (TERM 1 + TERM 2)',
          cls: '9th',
          section: 'A',
          date: '2026-03-20',
          paperType: 'Subjective',
          reportFormat: 'cbse_term1_term2',
          subjects: [
            { name: 'English', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Hindi', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Mathematics', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Science', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Social Science', max: 100, theoryMax: 80, pracMax: 20 }
          ],
          students: [
            {
              roll_no: '2099',
              name: 'Abhishek Chauhan',
              father_name: 'Sh. Kuldeep Singh',
              mother_name: 'Smt. Luxmi',
              class: '9th',
              section: 'A',
              dob: '03-01-2012',
              admission_no: '2099',
              attendance: '',
              remarks: 'Well done.',
              co_health: 'A',
              co_health_t2: 'A',
              co_discipline: 'A',
              co_discipline_t2: 'A',
              disc_5pt_t1: 'A',
              disc_5pt_t2: 'A',
              cbseAddlGrades: [
                { name: 'Sanskrit', t1: 'A', t2: 'A' },
                { name: 'Computer', t1: 'A', t2: 'A' }
              ],
              photo: '',
              marks: { English: 86, Hindi: 92, Mathematics: 20, Science: 87, 'Social Science': 91 },
              cbseTermMarks: {
                English: { t1Th: 56, t1Pr: 20, t2Th: 5, t2Pr: 5 },
                Hindi: { t1Th: 62, t1Pr: 20, t2Th: 5, t2Pr: 5 },
                Mathematics: { t1Th: 5, t1Pr: 5, t2Th: 5, t2Pr: 5 },
                Science: { t1Th: 57, t1Pr: 20, t2Th: 5, t2Pr: 5 },
                'Social Science': { t1Th: 61, t1Pr: 20, t2Th: 5, t2Pr: 5 }
              }
            }
          ]
        },
        {
          id: 'exam_cbse_11th',
          sessionId: 'sess_1',
          name: 'ANNUAL EXAMINATION (11TH ARTS)',
          cls: '11th-Arts',
          section: '',
          date: '2026-03-22',
          paperType: 'Subjective',
          reportFormat: 'cbse_annual_split',
          subjects: [
            { name: 'English', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Hindi', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'History', max: 100, theoryMax: 80, pracMax: 20 },
            { name: 'Music Vocal', max: 100, theoryMax: 30, pracMax: 70 },
            { name: 'Painting', max: 100, theoryMax: 30, pracMax: 70 },
            { name: 'Physical Education', max: 100, theoryMax: 70, pracMax: 30 },
            { name: 'Political Science', max: 100, theoryMax: 80, pracMax: 20 }
          ],
          students: [
            {
              roll_no: '2359',
              name: 'Arjun Singh',
              father_name: 'Mr. Suder Panwar',
              mother_name: 'Mrs. Megha Devi',
              class: '11th-Arts',
              section: '',
              dob: '02-04-2010',
              admission_no: '2359',
              attendance: '',
              remarks: 'Well done.',
              co_health: 'A',
              co_health_t2: 'A',
              co_discipline: 'A',
              co_discipline_t2: 'A',
              disc_5pt_t1: 'A',
              disc_5pt_t2: 'A',
              photo: '',
              marks: { English: 40, Hindi: 40, History: 40, 'Music Vocal': 40, Painting: 40, 'Physical Education': 40, 'Political Science': 40 },
              splitMarks: {
                English: { th: 20, pr: 20 },
                Hindi: { th: 20, pr: 20 },
                History: { th: 20, pr: 20 },
                'Music Vocal': { th: 20, pr: 20 },
                Painting: { th: 20, pr: 20 },
                'Physical Education': { th: 20, pr: 20 },
                'Political Science': { th: 20, pr: 20 }
              }
            }
          ]
        }
      ],
      activeExamId: 'exam_1'
    };

    const CATEGORY_COLOR_DEFAULTS = {
      header: { background: '#183451', text: '#ffffff', line: '#30b3a8' },
      student: { background: '#f8fafc', text: '#1d2b3d', line: '#cbd6e2' },
      scholastic: { background: '#f5f8fb', text: '#25364a', line: '#94a3b8' },
      summary: { background: '#f8fafc', text: '#172a40', line: '#d4dee8' },
      coscholastic: { background: '#edf3f7', text: '#25364a', line: '#d2dce6' },
      grading: { background: '#edf3f7', text: '#25364a', line: '#c6d3df' },
      notes: { background: '#fffdf8', text: '#34465a', line: '#d4dee8' },
      footer: { background: '#ffffff', text: '#52677f', line: '#cbd6e2' },
      badges: { background: '#fff8e8', text: '#745516', line: '#e6c985' }
    };
    const CATEGORY_FONT_SCOPES = {
      header: ['.rc-header-wrap', '.rc-studio-title-row'],
      student: ['.rc-studio-profile-heading', '.rc-student-wrap'],
      scholastic: ['.rc-section-banner', '.rc-marks-table'],
      summary: ['.rc-studio-summary-heading', '.rc-result-box'],
      coscholastic: ['.rc-coscholastic'],
      grading: ['.rc-grading-scale'],
      notes: ['.rc-remarks-box', '.rc-promotion-banner', '.rc-issue-date', '.rc-grace-note'],
      footer: ['.rc-footer-grid', '.rc-footer-contact'],
      badges: ['.rc-session-badge', '.rc-studio-session', '.rc-grade-pill', '.rc-merit-ribbon', '.rc-status-text']
    };
    const categoryFontBaseSizes = new WeakMap();
    const categoryFontOriginalInline = new WeakMap();
    let categoryFontManagedElements = new Set();
    const isHexColor = value => /^#[0-9a-f]{6}$/i.test(value || '');
    let categoryColorInputUndoCaptured = false;
    let categoryColorSaveTimer = null;
    let categoryFontInputUndoCaptured = false;
    let categoryFontSaveTimer = null;

    function syncCategoryColorControls() {
      const targetEl = document.getElementById('cfgCategoryColorTarget');
      if (!targetEl) return;
      const key = targetEl.value || 'header';
      const saved = state.config.category_colors?.[key];
      const defaults = CATEGORY_COLOR_DEFAULTS[key] || CATEGORY_COLOR_DEFAULTS.header;
      document.getElementById('cfgCategoryColorBg').value = isHexColor(saved?.background) ? saved.background : defaults.background;
      document.getElementById('cfgCategoryColorText').value = isHexColor(saved?.text) ? saved.text : defaults.text;
      document.getElementById('cfgCategoryColorLine').value = isHexColor(saved?.line) ? saved.line : defaults.line;
      const status = document.getElementById('categoryColorStatus');
      if (status) status.textContent = saved
        ? `Custom palette active — background ${saved.background}, text ${saved.text}, lines ${saved.line}`
        : 'No custom palette is saved for this section yet.';
    }
    function getCategoryFontScale(key) {
      const raw = Number(state.config.category_font_scales?.[key]);
      return Number.isFinite(raw) ? Math.max(75, Math.min(130, Math.round(raw / 5) * 5)) : 100;
    }
    function syncCategoryFontControl() {
      const key = document.getElementById('cfgCategoryColorTarget')?.value || 'header';
      const slider = document.getElementById('cfgCategoryFontScale');
      const label = document.getElementById('lblCategoryFontScale');
      if (!slider || !CATEGORY_FONT_SCOPES[key]) return;
      const scale = getCategoryFontScale(key);
      slider.value = String(scale);
      if (label) label.textContent = `${scale}%`;
    }
    function restoreCategoryFontOverrides() {
      categoryFontManagedElements.forEach(el => {
        if (!el.isConnected) return;
        const original = categoryFontOriginalInline.get(el);
        if (original?.value) el.style.setProperty('font-size', original.value, original.priority);
        else el.style.removeProperty('font-size');
      });
      categoryFontManagedElements.clear();
    }
    function applyCategoryFontScalesToRenderedCards(useCurrentStyleAsBase = false) {
      const scales = state.config.category_font_scales && typeof state.config.category_font_scales === 'object'
        ? state.config.category_font_scales
        : {};
      categoryFontManagedElements.forEach(el => { if (!el.isConnected) categoryFontManagedElements.delete(el); });
      document.querySelectorAll('.rc-card').forEach(card => {
        const assignedCategory = new Map();
        // Later, narrower categories take precedence when sections overlap (e.g. badges in a table).
        Object.keys(CATEGORY_FONT_SCOPES).forEach(key => {
          if (!Object.prototype.hasOwnProperty.call(scales, key)) return;
          CATEGORY_FONT_SCOPES[key].forEach(selector => {
            card.querySelectorAll(selector).forEach(root => {
              assignedCategory.set(root, key);
              root.querySelectorAll('*').forEach(el => assignedCategory.set(el, key));
            });
          });
        });
        const updates = [];
        assignedCategory.forEach((key, el) => {
          const ownsText = Array.from(el.childNodes).some(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
          if (!ownsText) return;
          if (!categoryFontOriginalInline.has(el)) {
            categoryFontOriginalInline.set(el, {
              value: el.style.getPropertyValue('font-size'),
              priority: el.style.getPropertyPriority('font-size')
            });
          }
          let base = useCurrentStyleAsBase ? NaN : categoryFontBaseSizes.get(el);
          if (!Number.isFinite(base)) {
            base = parseFloat(getComputedStyle(el).fontSize) || 12;
            if (!useCurrentStyleAsBase) categoryFontBaseSizes.set(el, base);
          }
          categoryFontManagedElements.add(el);
          updates.push([el, base, getCategoryFontScale(key)]);
        });
        updates.forEach(([el, base, scale]) => {
          el.style.setProperty('font-size', `${(base * scale / 100).toFixed(2)}px`, 'important');
        });
      });
    }
    function saveSelectedCategoryFontScale(commit = false) {
      const key = document.getElementById('cfgCategoryColorTarget')?.value;
      const slider = document.getElementById('cfgCategoryFontScale');
      if (!CATEGORY_FONT_SCOPES[key] || !slider) return false;
      const scale = Math.max(75, Math.min(130, Math.round(Number(slider.value) / 5) * 5));
      if (!categoryFontInputUndoCaptured) {
        pushUndo();
        categoryFontInputUndoCaptured = true;
      }
      if (!state.config.category_font_scales || typeof state.config.category_font_scales !== 'object' || Array.isArray(state.config.category_font_scales)) state.config.category_font_scales = {};
      state.config.category_font_scales[key] = scale;
      const label = document.getElementById('lblCategoryFontScale');
      if (label) label.textContent = `${scale}%`;
      applyCategoryFontScalesToRenderedCards();
      applyAutoFitToCards();
      clearTimeout(categoryFontSaveTimer);
      if (commit) {
        categoryFontSaveTimer = null;
        persistState();
        renderAll();
        categoryFontInputUndoCaptured = false;
      } else {
        categoryFontSaveTimer = setTimeout(() => {
          categoryFontSaveTimer = null;
          persistState();
        }, 300);
      }
      return true;
    }
    function applyCategoryColorsToRenderedCards(key, colors) {
      const cards = document.querySelectorAll('.rc-card');
      cards.forEach(card => {
        card.classList.add('rc-cat-' + key);
        card.style.setProperty('--cat-' + key + '-bg', colors.background);
        card.style.setProperty('--cat-' + key + '-text', colors.text);
        card.style.setProperty('--cat-' + key + '-line', colors.line);
      });
    }
    function saveSelectedCategoryColors(commit = false) {
      const key = document.getElementById('cfgCategoryColorTarget')?.value;
      if (!CATEGORY_COLOR_DEFAULTS[key]) return false;
      const colors = {
        background: document.getElementById('cfgCategoryColorBg').value,
        text: document.getElementById('cfgCategoryColorText').value,
        line: document.getElementById('cfgCategoryColorLine').value
      };
      if (!Object.values(colors).every(isHexColor)) return false;
      if (!categoryColorInputUndoCaptured) {
        pushUndo();
        categoryColorInputUndoCaptured = true;
      }
      if (!state.config.category_colors || typeof state.config.category_colors !== 'object' || Array.isArray(state.config.category_colors)) state.config.category_colors = {};
      state.config.category_colors[key] = colors;
      // Update the visible report immediately while the native color picker is open.
      // A full render here can replace controls/preview nodes during color selection.
      applyCategoryColorsToRenderedCards(key, colors);
      const status = document.getElementById('categoryColorStatus');
      if (status) status.textContent = `Applied — background ${colors.background}, text ${colors.text}, lines ${colors.line}`;

      clearTimeout(categoryColorSaveTimer);
      if (commit) {
        categoryColorSaveTimer = null;
        persistState();
        renderAll();
        categoryColorInputUndoCaptured = false;
      } else {
        categoryColorSaveTimer = setTimeout(() => {
          categoryColorSaveTimer = null;
          persistState();
        }, 350);
      }
      return true;
    }
    let state = loadState();
    let activeTab = 'preview';
    let selectedStudentFilter = 'ALL';
    let selectedStatusFilter = 'ALL';
    let selectedStreamFilter = 'ALL';
    let testsDirModeFilter = 'ALL';
    let studentSearchQuery = '';
    let pendingStudentPhoto = '';
    let undoStack = [];
    let editsSinceBackup = 0;
    let editingSessionId = null;
    let editingSubjectIdx = null;

    function pushUndo() {
      try {
        undoStack.push(JSON.stringify(state));
        if (undoStack.length > 20) undoStack.shift();
        editsSinceBackup++;
        const btn = document.getElementById('btnUndo');
        if (btn) btn.disabled = false;
      } catch (e) {}
    }

    let PC_SQLITE_CONNECTED = false;
    let PC_RESTORE_LOCKED = false;
    let localEditsMadeWhileDisconnected = false;
    let LAST_DB_INFO = null;

    function mergeWithDefaults(parsed) {
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)
        || !parsed.config || typeof parsed.config !== 'object' || Array.isArray(parsed.config)
        || !Array.isArray(parsed.sessions) || !Array.isArray(parsed.exams)
        || parsed.sessions.some(session => !session || typeof session !== 'object')
        || parsed.exams.some(exam => !exam || typeof exam !== 'object')) return null;
      const updateReportCardVisuals = Number(parsed.config.report_card_visual_version || 0) < 1;
      const updateReportCardTheme = Number(parsed.config.report_card_theme_version || 0) < 2;
      parsed.config = { ...DEFAULT_STATE.config, ...parsed.config };
      parsed.config.qr_info_fields = {
        ...DEFAULT_STATE.config.qr_info_fields,
        ...(parsed.config.qr_info_fields && typeof parsed.config.qr_info_fields === 'object' ? parsed.config.qr_info_fields : {})
      };
      if (updateReportCardVisuals) parsed.config.watermark_overlay = false;
      parsed.config.report_card_visual_version = 1;
      if (updateReportCardTheme) parsed.config.theme = 'studio';
      parsed.config.report_card_theme_version = 2;
      if (parsed.config.qr_label === 'Verify Result') parsed.config.qr_label = DEFAULT_STATE.config.qr_label;
      parsed.logos = { ...DEFAULT_STATE.logos, ...(parsed.logos || {}) };
      if (!parsed.sessions.length) parsed.sessions = [{ ...DEFAULT_STATE.sessions[0] }];
      const activeSession = parsed.sessions.find(s => s.active) || parsed.sessions[0];
      parsed.sessions.forEach(s => { s.active = s.id === activeSession.id; });
      const activeSessId = activeSession.id;
      if (!parsed.activeExamBySession || typeof parsed.activeExamBySession !== 'object' || Array.isArray(parsed.activeExamBySession)) parsed.activeExamBySession = {};
      // Starter exams are included in DEFAULT_STATE for first launch. Do not
      // reinsert them during a merge, because users must be able to delete them.
      if (!Array.isArray(parsed.studentMaster)) parsed.studentMaster = [];
      parsed.exams = parsed.exams.map(ex => ({
        ...ex,
        subjects: Array.isArray(ex.subjects) ? ex.subjects : [],
        students: Array.isArray(ex.students) ? ex.students : []
      }));
      if (!parsed.exams.some(e => e.id === parsed.activeExamId)) {
        const firstInSess = parsed.exams.find(e => e.sessionId === activeSessId) || parsed.exams[0];
        parsed.activeExamId = firstInSess ? firstInSess.id : '';
      }
      return parsed;
    }

    function updateStorageMeter() {
      try {
        const bar = document.getElementById('storageMeterBar');
        const txt = document.getElementById('storageMeterText');
        const rem = document.getElementById('storageReminderText');
        if (PC_RESTORE_LOCKED) {
          if (txt) txt.textContent = 'Restart required';
          if (bar) {
            bar.style.width = '100%';
            bar.className = 'bg-amber-500 h-full rounded-full';
          }
          if (rem) {
            rem.textContent = '⚠️ Database restore is complete. Close and restart the app before making changes.';
            rem.className = 'text-[11px] font-semibold text-amber-700';
          }
          return;
        }
        if (PC_SQLITE_CONNECTED && LAST_DB_INFO) {
          if (sqliteSaveFailureNotified) {
            if (txt) txt.textContent = 'SQLite save pending';
            if (bar) {
              bar.style.width = '100%';
              bar.className = 'bg-amber-500 h-full rounded-full';
            }
            if (rem) {
              rem.textContent = sqliteRecoveryCopyStored
                ? '⚠️ Latest changes are not in the database yet. A local recovery copy is kept while the app retries.'
                : '⚠️ Database save failed and local recovery storage is full. Download Backup JSON now.';
              rem.className = 'text-[11px] font-semibold text-amber-700';
            }
            return;
          }
          const kb = (LAST_DB_INFO.db_bytes / 1024).toFixed(1);
          if (txt) txt.textContent = `SQLite PC DB: ${kb} KB (Unlimited Hard Disk)`;
          if (bar) {
            bar.style.width = '12%';
            bar.className = 'bg-emerald-500 h-full rounded-full';
          }
          if (rem) {
            rem.textContent = `✅ Auto-saved to ${LAST_DB_INFO.db_file} (${LAST_DB_INFO.backup_count} daily backup(s) in backups/ folder)`;
            rem.className = 'text-[11px] font-semibold text-emerald-700';
          }
          return;
        }
        const raw = localStorage.getItem(STORAGE_KEY) || JSON.stringify(state);
        const bytes = new Blob([raw]).size;
        const kb = (bytes / 1024).toFixed(1);
        const pct = Math.min(100, (bytes / (5 * 1024 * 1024)) * 100);
        if (txt) txt.textContent = `${kb} KB / 5,120 KB (${pct.toFixed(1)}%)`;
        if (bar) {
          bar.style.width = `${Math.max(2, pct)}%`;
          bar.className = pct > 75 ? 'bg-red-500 h-full rounded-full' : (pct > 45 ? 'bg-amber-500 h-full rounded-full' : 'bg-emerald-500 h-full rounded-full');
        }
        if (rem && localEditsMadeWhileDisconnected) {
          rem.textContent = '⚠️ PC database is not connected. Changes are in this browser only; download Backup JSON before reloading.';
          rem.className = 'text-[11px] font-semibold text-red-700';
        } else if (rem && editsSinceBackup >= 8) {
          rem.textContent = '💡 Tip: You have made several edits — click "Backup JSON" to save a safe copy.';
          rem.className = 'text-[11px] font-semibold text-amber-700';
        }
      } catch (e) {}
    }

    function loadState() {
      for (const key of [PENDING_SQLITE_SAVE_KEY, STORAGE_KEY]) {
        try {
          const raw = localStorage.getItem(key);
          if (raw) {
            const merged = mergeWithDefaults(JSON.parse(raw));
            if (merged) return merged;
          }
        } catch (e) {}
      }
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }

    function loadPendingSqliteState() {
      try {
        const raw = localStorage.getItem(PENDING_SQLITE_SAVE_KEY);
        return raw ? mergeWithDefaults(JSON.parse(raw)) : null;
      } catch (e) {
        return null;
      }
    }

    let saveTimer = null;
    let bridgeRetryTimer = null;
    let bridgeRetryDelay = 3000;
    let bridgeFailureNotified = false;
    let sqliteRetryTimer = null;
    let sqliteRetryDelay = 3000;
    let sqliteSaveInFlight = false;
    let sqliteSaveQueued = false;
    let sqliteSaveFailureNotified = false;
    let sqliteRecoveryCopyStored = false;

    function schedulePcBridgeRetry() {
      if (location.protocol === 'file:' || bridgeRetryTimer) return;
      bridgeRetryTimer = setTimeout(() => {
        bridgeRetryTimer = null;
        initPcSqliteBridge();
      }, bridgeRetryDelay);
      bridgeRetryDelay = Math.min(bridgeRetryDelay * 2, 30000);
    }

    function scheduleSqliteRetry() {
      clearTimeout(sqliteRetryTimer);
      sqliteRetryTimer = setTimeout(() => {
        sqliteRetryTimer = null;
        syncToSqliteNow();
      }, sqliteRetryDelay);
      sqliteRetryDelay = Math.min(sqliteRetryDelay * 2, 30000);
    }

    function syncToSqliteNow() {
      if (!PC_SQLITE_CONNECTED) return;
      if (sqliteSaveInFlight) {
        sqliteSaveQueued = true;
        return;
      }
      const payload = JSON.stringify(state);
      sqliteSaveInFlight = true;
      fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload
      }).then(async response => {
        let info;
        try {
          info = await response.json();
        } catch (e) {
          throw new Error('The database server returned an unreadable response.');
        }
        if (!response.ok || !info || !info.ok) {
          const error = new Error((info && info.error) || `Database save failed (${response.status}).`);
          error.status = response.status;
          throw error;
        }
        LAST_DB_INFO = info;
        sqliteRetryDelay = 3000;
        clearTimeout(sqliteRetryTimer);
        sqliteRetryTimer = null;
        let localSnapshotSaved = false;
        try {
          localStorage.setItem(STORAGE_KEY, payload);
          localSnapshotSaved = true;
        } catch (e) {}
        if (localSnapshotSaved) {
          try { localStorage.removeItem(PENDING_SQLITE_SAVE_KEY); } catch (e) {}
        }
        sqliteRecoveryCopyStored = false;
        if (sqliteSaveFailureNotified) {
          showToast('✅ Database connection restored. Your latest changes are saved.');
          sqliteSaveFailureNotified = false;
        }
        if (bridgeFailureNotified) {
          showToast('✅ Connection to the local database is restored.');
          bridgeFailureNotified = false;
        }
        updateStorageMeter();
      }).catch(error => {
        if (error.status === 503 && /restart/i.test(error.message)) {
          PC_RESTORE_LOCKED = true;
          PC_SQLITE_CONNECTED = false;
          localEditsMadeWhileDisconnected = false;
          sqliteSaveQueued = false;
          clearTimeout(saveTimer);
          clearTimeout(sqliteRetryTimer);
          sqliteRetryTimer = null;
          try {
            localStorage.removeItem(PENDING_SQLITE_SAVE_KEY);
            localStorage.removeItem(STORAGE_KEY);
          } catch (e) {}
          sqliteSaveFailureNotified = false;
          showToast('⚠️ Database restored. Close and restart the app before continuing.');
          updateStorageMeter();
          return;
        }
        let recoveryCopySaved = false;
        try {
          localStorage.setItem(PENDING_SQLITE_SAVE_KEY, payload);
          recoveryCopySaved = true;
        } catch (e) {}
        sqliteRecoveryCopyStored = recoveryCopySaved;
        if (!sqliteSaveFailureNotified) {
          showToast(recoveryCopySaved
            ? '⚠️ Database save failed. A local recovery copy was kept; retrying.'
            : '⚠️ Database save failed. Download Backup JSON now; local storage is full.');
          sqliteSaveFailureNotified = true;
        }
        updateStorageMeter();
        console.error('SQLite save failed:', error);
        scheduleSqliteRetry();
      }).finally(() => {
        sqliteSaveInFlight = false;
        if (sqliteSaveQueued) {
          sqliteSaveQueued = false;
          clearTimeout(sqliteRetryTimer);
          sqliteRetryTimer = null;
          clearTimeout(saveTimer);
          saveTimer = setTimeout(syncToSqliteNow, 0);
        }
      });
    }

    function persistState() {
      if (PC_RESTORE_LOCKED) {
        showToast('⚠️ Database restored. Close and restart the app before making changes.');
        updateStorageMeter();
        return;
      }
      if (PC_SQLITE_CONNECTED) {
        let hasPendingRecovery = sqliteSaveFailureNotified || sqliteSaveInFlight;
        try {
          hasPendingRecovery = hasPendingRecovery || Boolean(localStorage.getItem(PENDING_SQLITE_SAVE_KEY));
        } catch (e) {}
        if (hasPendingRecovery) {
          try {
            localStorage.setItem(PENDING_SQLITE_SAVE_KEY, JSON.stringify(state));
            sqliteRecoveryCopyStored = true;
          } catch (e) {}
        }
        clearTimeout(saveTimer);
        clearTimeout(sqliteRetryTimer);
        sqliteRetryTimer = null;
        saveTimer = setTimeout(syncToSqliteNow, 150);
      } else {
        try {
          const payload = JSON.stringify(state);
          localStorage.setItem(STORAGE_KEY, payload);
          if (localStorage.getItem(PENDING_SQLITE_SAVE_KEY)) {
            localStorage.setItem(PENDING_SQLITE_SAVE_KEY, payload);
          }
          localEditsMadeWhileDisconnected = true;
        } catch (e) {
          showToast('Storage full — run via run_app.bat on PC for unlimited SQLite storage.');
        }
      }
      populatePromoteDropdown();
      populateDossierSelectors();
      renderTestsDirectory();
      updateStorageMeter();
    }

    async function initPcSqliteBridge() {
      try {
        const res = await fetch('/api/state', { cache: 'no-store' });
        const pendingState = loadPendingSqliteState();
        if (!res.ok) {
          if (pendingState && res.status >= 500) {
            state = pendingState;
            PC_SQLITE_CONNECTED = true;
            renderAll();
            showToast('⚠️ Loaded a local recovery copy. Trying to save it to the database.');
            syncToSqliteNow();
          } else if (res.status >= 500) {
            if (!bridgeFailureNotified) {
              showToast('⚠️ Saved data could not be loaded. The database was left unchanged.');
              bridgeFailureNotified = true;
            }
            schedulePcBridgeRetry();
          }
          return;
        }
        const data = await res.json();
        if (!data || !data.ok || !Object.prototype.hasOwnProperty.call(data, 'state')) {
          showToast('⚠️ The database returned an invalid response. Existing data was left unchanged.');
          return;
        }
        if (data.restore_locked) {
          PC_RESTORE_LOCKED = true;
          clearTimeout(saveTimer);
          clearTimeout(sqliteRetryTimer);
          sqliteRetryTimer = null;
          sqliteSaveQueued = false;
          try {
            localStorage.removeItem(PENDING_SQLITE_SAVE_KEY);
            localStorage.removeItem(STORAGE_KEY);
          } catch (e) {}
          const restoredState = data.state
            ? mergeWithDefaults(data.state)
            : JSON.parse(JSON.stringify(DEFAULT_STATE));
          if (!restoredState) {
            showToast('⚠️ Restored data has an unsupported format. Restart the app before continuing.');
            return;
          }
          state = restoredState;
          PC_SQLITE_CONNECTED = false;
          localEditsMadeWhileDisconnected = false;
          renderAll();
          showToast('⚠️ Database restored. Close and restart the app before making more changes.');
          return;
        }
        clearTimeout(bridgeRetryTimer);
        bridgeRetryTimer = null;
        bridgeRetryDelay = 3000;
        if (bridgeFailureNotified) {
          showToast('✅ Connection to the local database is restored.');
          bridgeFailureNotified = false;
        }
        if (data.db_info) LAST_DB_INFO = data.db_info;
        if (pendingState) {
          state = pendingState;
        } else if (data.state !== null && data.state !== undefined) {
          if (localEditsMadeWhileDisconnected) {
            showToast('⚠️ Database reconnected. Your browser edits were kept separate; download Backup JSON before reloading.');
            return;
          }
          const merged = mergeWithDefaults(data.state);
          if (!merged) {
            showToast('⚠️ Saved data has an unsupported format. The database was left unchanged.');
            return;
          }
          state = merged;
        }
        PC_SQLITE_CONNECTED = true;
        localEditsMadeWhileDisconnected = false;
        renderAll();
        if (pendingState || data.state === null || data.state === undefined) {
          syncToSqliteNow();
        } else {
          updateStorageMeter();
        }
      } catch (e) {
        PC_SQLITE_CONNECTED = false;
        if (!bridgeFailureNotified) {
          showToast('⚠️ Local database is unavailable. Changes are being kept in this browser.');
          bridgeFailureNotified = true;
        }
        schedulePcBridgeRetry();
      }
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(el._timer);
      el._timer = setTimeout(() => el.classList.add('hidden'), 2800);
    }

    function esc(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
    function escapeHtml(str) { return esc(str); }

    function fmtNum(val) {
      if (String(val).trim().toUpperCase() === 'AB') return 'AB';
      const n = Number(val);
      if (Number.isNaN(n)) return String(val ?? '');
      return Number.isInteger(n) ? String(n) : Number(n.toFixed(2)).toString();
    }

    function formatExcelDate(val) {
      if (val === '' || val === null || val === undefined) return '';
      if (typeof val === 'number' && val > 20000 && val < 80000) {
        const utcDays = Math.floor(val - 25569);
        const d = new Date(utcDays * 86400 * 1000);
        return `${String(d.getUTCDate()).padStart(2, '0')}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${d.getUTCFullYear()}`;
      }
      const str = String(val).trim();
      const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (isoMatch) return `${isoMatch[3]}-${isoMatch[2]}-${isoMatch[1]}`;
      return str;
    }

    // Google-style WebP auto-compression (PNG fallback for transparency/compatibility)
    function compressImageToDataUrl(file, maxDim, preserveAlpha, callback) {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          let dataUrl = '';
          try {
            if (preserveAlpha) {
              dataUrl = canvas.toDataURL('image/png');
            } else {
              dataUrl = canvas.toDataURL('image/jpeg', 0.95);
            }
          } catch (e) {
            dataUrl = canvas.toDataURL('image/png');
          }
          callback(dataUrl);
        };
        img.onerror = () => callback(ev.target.result);
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }

    function makeQrSvg(text) {
      if (typeof window.qrcode !== 'function') return '';
      try {
        const qr = window.qrcode(0, 'L');
        const utf8Encoder = window.qrcode.stringToBytesFuncs && window.qrcode.stringToBytesFuncs['UTF-8'];
        if (utf8Encoder) window.qrcode.stringToBytes = utf8Encoder;
        qr.addData(String(text || ''));
        qr.make();
        return qr.createSvgTag({ cellSize: 3, margin: 4, scalable: true });
      } catch (e) {
        return '';
      }
    }

    function gradeCalc(pct) {
      const sorted = [...state.config.grade_scale].sort((a, b) => Number(b.min) - Number(a.min));
      for (const row of sorted) {
        if (pct >= Number(row.min)) return row.grade;
      }
      return 'E';
    }

    function getActiveSession() {
      return state.sessions.find(s => s.active) || state.sessions[0];
    }

    function getSessionExams() {
      const sess = getActiveSession();
      if (!sess) return [];
      return state.exams.filter(e => e.sessionId === sess.id);
    }

    function getActiveExam() {
      const sess = getActiveSession();
      const exams = getSessionExams();
      let ex = exams.find(e => e.id === state.activeExamId)
        || exams.find(e => e.id === state.activeExamBySession?.[sess?.id]);
      if (!ex && exams.length) {
        ex = exams[0];
        state.activeExamId = ex.id;
      }
      if (ex && sess) {
        state.activeExamId = ex.id;
        state.activeExamBySession = state.activeExamBySession || {};
        state.activeExamBySession[sess.id] = ex.id;
      }
      return ex || null;
    }

    function parseMark(rawVal, maxM) {
      const str = String(rawVal ?? '').trim().toUpperCase();
      if (str === 'AB' || str === 'ABSENT') {
        return { isAbsent: true, numeric: 0, display: 'AB' };
      }
      let num = Number(rawVal);
      if (!Number.isFinite(num) || num < 0) num = 0;
      if (maxM > 0 && num > maxM) num = maxM;
      return { isAbsent: false, numeric: num, display: fmtNum(num) };
    }

    function sumMarkValues(...values) {
      return values.reduce((sum, value) => {
        const numeric = Number(value);
        return sum + (Number.isFinite(numeric) ? numeric : 0);
      }, 0);
    }

    function generateSmartRemark(student, summary) {
      const valid = summary.rows.filter(r => r.max > 0 && !r.isAbsent);
      if (!valid.length) return 'Regular attendance and consistent effort are advised.';

      const sorted = [...valid].sort((a, b) => (b.obt / b.max) - (a.obt / a.max));
      const best = sorted[0].subject;
      const weakest = sorted[sorted.length - 1];
      const weakPct = (weakest.obt / weakest.max) * 100;

      if (summary.status === 'COMPARTMENT' || summary.status === 'FAIL') {
        const failedNames = summary.rows.filter(r => r.isFail).map(r => r.subject).slice(0, 2).join(' & ');
        return `Needs focused revision in ${failedNames || weakest.subject}. Regular practice and extra guidance are strongly advised.`;
      }
      if (summary.perc >= 90) {
        return `Outstanding performance! Excels in ${best}${weakPct < 88 ? `; a little extra attention in ${weakest.subject} will make it even stronger` : ' across all subjects'}. Keep it up!`;
      }
      if (summary.perc >= 75) {
        return `Very good performance with strong command in ${best}. More practice in ${weakest.subject} will push the overall grade higher.`;
      }
      if (summary.perc >= 60) {
        return `Good effort, especially in ${best}. Consistent daily study in ${weakest.subject} is encouraged.`;
      }
      return `Satisfactory progress. Needs regular practice and closer attention in ${weakest.subject} to improve further.`;
    }

    function getExamFormat(exam) {
      return (exam && exam.reportFormat) ? exam.reportFormat : 'standard';
    }

    function getSubjSplit(subj) {
      const th = (subj && subj.theoryMax !== undefined && subj.theoryMax !== '') ? Number(subj.theoryMax) : 80;
      const pr = (subj && subj.pracMax !== undefined && subj.pracMax !== '') ? Number(subj.pracMax) : 20;
      const tot = (th + pr) > 0 ? (th + pr) : (Number(subj?.max) || 100);
      return { thMax: th, prMax: pr, totMax: tot };
    }

    function parseCbseAddlGradesStr(str) {
      return String(str || '').split(',').map(part => {
        const segs = part.split(':').map(x => x.trim());
        if (!segs[0]) return null;
        return { name: segs[0], t1: segs[1] || 'A', t2: segs[2] || segs[1] || 'A' };
      }).filter(Boolean);
    }

    function formatCbseAddlGradesStr(arr) {
      if (!Array.isArray(arr) || !arr.length) return '';
      return arr.map(x => `${x.name}:${x.t1 || 'A'}:${x.t2 || 'A'}`).join(', ');
    }

    function calcStudentSummary(student, exam) {
      const cfg = state.config;
      const fmt = getExamFormat(exam);
      const passPct = Number(cfg.passing_percentage) || 33;
      const compLimit = Number(cfg.compartment_limit) || 0;
      const maxGrace = Number(cfg.grace_marks) || 0;
      const hasAnyTermMarks = !!(student.termMarks && Object.keys(student.termMarks).length > 0);
      const isSingleTestMode = (exam.paperType === 'Objective') || (!!exam.examPattern && exam.examPattern !== 'School Board' && !hasAnyTermMarks);
      const multiTerm = !!cfg.multi_term_mode && !isSingleTestMode;
      const t1Max = Number(cfg.term1_max) || 20;
      const t2Max = Number(cfg.term2_max) || 80;

      let calcObt = 0;
      let calcTot = 0;
      const rows = [];

      const showOutOf = cfg.show_marks_out_of !== false;
      const showAdditionalOutOf = cfg.show_additional_marks_out_of !== false;
      const fmtMark = (disp, maxVal, isAbs, useOutOf = showOutOf) => (isAbs || !useOutOf) ? disp : `${disp}/${fmtNum(maxVal)}`;

      for (const subj of exam.subjects) {
        const _stuRole = (student.subjectRoles && student.subjectRoles[subj.name]) || (subj.isAdditional ? 'additional' : 'main');
        const fmtSubjectMark = (disp, maxVal, isAbs) => fmtMark(disp, maxVal, isAbs, _stuRole === 'additional' ? showAdditionalOutOf : showOutOf);
        if (_stuRole === 'skip') continue;
        const _prevRowLen = rows.length;
        if (fmt === 'cbse_term1_term2') {
          const { thMax, prMax, totMax } = getSubjSplit(subj);
          const cm = student.cbseTermMarks?.[subj.name];
          const p1Th = parseMark(cm ? (cm.t1Th ?? 0) : 0, thMax);
          const p1Pr = parseMark(cm ? (cm.t1Pr ?? 0) : 0, prMax);
          const p2Th = parseMark(cm ? (cm.t2Th ?? 0) : 0, thMax);
          const p2Pr = parseMark(cm ? (cm.t2Pr ?? 0) : 0, prMax);
          const t1Abs = p1Th.isAbsent && p1Pr.isAbsent;
          const t2Abs = p2Th.isAbsent && p2Pr.isAbsent;
          const t1Tot = p1Th.numeric + p1Pr.numeric;
          const t2Tot = p2Th.numeric + p2Pr.numeric;
          const overallTot = t1Tot + t2Tot;
          const overallMax = totMax * 2;
          const isAbsent = t1Abs && t2Abs;
          const t1Grade = t1Abs ? 'AB' : gradeCalc(totMax > 0 ? (t1Tot / totMax) * 100 : 0);
          const t2Grade = t2Abs ? 'AB' : gradeCalc(totMax > 0 ? (t2Tot / totMax) * 100 : 0);
          rows.push({
            subject: subj.name,
            max: overallMax,
            thMax,
            prMax,
            termMax: totMax,
            t1ThDisplay: fmtSubjectMark(p1Th.display, thMax, p1Th.isAbsent),
            t1PrDisplay: fmtSubjectMark(p1Pr.display, prMax, p1Pr.isAbsent),
            t1TotDisplay: t1Abs ? 'AB' : fmtSubjectMark(fmtNum(t1Tot), totMax, false),
            t1Grade,
            t2ThDisplay: fmtSubjectMark(p2Th.display, thMax, p2Th.isAbsent),
            t2PrDisplay: fmtSubjectMark(p2Pr.display, prMax, p2Pr.isAbsent),
            t2TotDisplay: t2Abs ? 'AB' : fmtSubjectMark(fmtNum(t2Tot), totMax, false),
            t2Grade,
            obt: overallTot,
            displayObt: isAbsent ? 'AB' : fmtSubjectMark(fmtNum(overallTot), overallMax, false),
            isAbsent,
            graceApplied: 0
          });
        } else if (fmt === 'cbse_annual_split') {
          const { thMax, prMax, totMax } = getSubjSplit(subj);
          const sm = student.splitMarks?.[subj.name];
          let pTh, pPr;
          if (sm && (sm.th !== undefined || sm.pr !== undefined)) {
            pTh = parseMark(sm.th ?? 0, thMax);
            pPr = parseMark(sm.pr ?? 0, prMax);
          } else {
            const single = parseMark(student.marks?.[subj.name] ?? 0, totMax);
            if (single.isAbsent) {
              pTh = { isAbsent: true, numeric: 0, display: 'AB' };
              pPr = { isAbsent: true, numeric: 0, display: 'AB' };
            } else {
              const ratio = totMax > 0 ? single.numeric / totMax : 0;
              const estTh = Math.round(ratio * thMax);
              pTh = parseMark(estTh, thMax);
              pPr = parseMark(Math.max(0, single.numeric - estTh), prMax);
            }
          }
          const isAbsent = pTh.isAbsent && pPr.isAbsent;
          const sumObt = pTh.numeric + pPr.numeric;
          const customSplit = (thMax !== 80 || prMax !== 20);
          rows.push({
            subject: subj.name,
            max: totMax,
            thMax,
            prMax,
            thDisplay: pTh.isAbsent ? 'AB' : ((_stuRole === 'additional' ? showAdditionalOutOf : showOutOf) || (customSplit && _stuRole !== 'additional') ? `${pTh.display}/${fmtNum(thMax)}` : pTh.display),
            prDisplay: pPr.isAbsent ? 'AB' : ((_stuRole === 'additional' ? showAdditionalOutOf : showOutOf) || (customSplit && _stuRole !== 'additional') ? `${pPr.display}/${fmtNum(prMax)}` : pPr.display),
            obt: sumObt,
            displayObt: isAbsent ? 'AB' : fmtSubjectMark(fmtNum(sumObt), totMax, false),
            isAbsent,
            graceApplied: 0
          });
        } else if (multiTerm) {
          const totalMax = t1Max + t2Max;
          const tm = student.termMarks?.[subj.name];
          let p1, p2;
          if (tm && (tm.t1 !== undefined || tm.t2 !== undefined)) {
            p1 = parseMark(tm.t1 ?? 0, t1Max);
            p2 = parseMark(tm.t2 ?? 0, t2Max);
          } else {
            const single = parseMark(student.marks?.[subj.name] ?? 0, Number(subj.max) || 100);
            if (single.isAbsent) {
              p1 = { isAbsent: true, numeric: 0, display: 'AB' };
              p2 = { isAbsent: true, numeric: 0, display: 'AB' };
            } else {
              const ratio = (Number(subj.max) || 100) > 0 ? single.numeric / (Number(subj.max) || 100) : 0;
              const est1 = Math.round(ratio * t1Max * 2) / 2;
              const est2 = Math.round((ratio * totalMax - est1) * 2) / 2;
              p1 = parseMark(est1, t1Max);
              p2 = parseMark(est2, t2Max);
            }
          }
          const isAbsent = p1.isAbsent && p2.isAbsent;
          const sumObt = p1.numeric + p2.numeric;
          rows.push({
            subject: subj.name,
            max: totalMax,
            t1Display: fmtSubjectMark(p1.display, t1Max, p1.isAbsent),
            t2Display: fmtSubjectMark(p2.display, t2Max, p2.isAbsent),
            obt: sumObt,
            displayObt: isAbsent ? 'AB' : fmtSubjectMark(fmtNum(sumObt), totalMax, false),
            isAbsent,
            graceApplied: 0
          });
        } else {
          const maxM = Number(subj.max) || 0;
          const parsed = parseMark(student.marks?.[subj.name] ?? 0, maxM);
          rows.push({
            subject: subj.name,
            max: maxM,
            t1Display: '',
            t2Display: '',
            obt: parsed.numeric,
            displayObt: fmtSubjectMark(parsed.display, maxM, parsed.isAbsent),
            isAbsent: parsed.isAbsent,
            graceApplied: 0
          });
        }
        for (let _ri = _prevRowLen; _ri < rows.length; _ri++) {
          rows[_ri].isAdditional = (_stuRole === 'additional');
        }
      }

      let totalGraceUsed = 0;
      if (maxGrace > 0) {
        const failedCandidates = rows.filter(r => !r.isAdditional && !r.isAbsent && r.max > 0 && (r.obt / r.max) * 100 < passPct);
        if (failedCandidates.length === 1) {
          const cand = failedCandidates[0];
          const needed = Math.ceil((passPct / 100) * cand.max - cand.obt);
          if (needed > 0 && needed <= maxGrace) {
            cand.obt += needed;
            cand.graceApplied = needed;
            cand.displayObt = showOutOf ? `${fmtNum(cand.obt)}*/${fmtNum(cand.max)}` : `${fmtNum(cand.obt)}*`;
            totalGraceUsed = needed;
          }
        }
      }

      const mainRows = rows.filter(r => !r.isAdditional);
      const extraAddlRows = rows.filter(r => r.isAdditional);

      let failedSubjects = 0;
      for (const r of mainRows) {
        const pct = r.max > 0 ? (r.obt / r.max) * 100 : 0;
        r.isFail = r.isAbsent || (r.max > 0 && pct < passPct);
        if (r.isFail) failedSubjects++;
        r.grade = r.isAbsent ? 'AB' : gradeCalc(pct);
        calcTot += r.max;
        calcObt += r.obt;
      }
      for (const r of extraAddlRows) {
        const pct = r.max > 0 ? (r.obt / r.max) * 100 : 0;
        r.isFail = r.isAbsent || (r.max > 0 && pct < passPct);
        r.grade = r.isAbsent ? 'AB' : gradeCalc(pct);
        if (cfg.add_subj_to_total) {
          calcTot += r.max;
          calcObt += r.obt;
        }
      }

      let addlRow = null;
      if (student.addl_name && student.addl_obt !== '' && student.addl_obt !== undefined && student.addl_obt !== null) {
        const aMax = Number(student.addl_max) || 100;
        const parsedA = parseMark(student.addl_obt, aMax);
        const aPct = aMax > 0 ? (parsedA.numeric / aMax) * 100 : 0;
        addlRow = {
          subject: student.addl_name,
          max: aMax,
          obt: parsedA.numeric,
          displayObt: fmtMark(parsedA.display, aMax, parsedA.isAbsent, showAdditionalOutOf),
          grade: parsedA.isAbsent ? 'AB' : gradeCalc(aPct)
        };
        if (cfg.add_subj_to_total) {
          calcTot += aMax;
          calcObt += parsedA.numeric;
        }
      }

      const perc = calcTot > 0 ? (calcObt / calcTot) * 100 : 0;
      const overallGrade = gradeCalc(perc);

      let status = 'PASS';
      if (failedSubjects > 0) {
        if (compLimit > 0 && failedSubjects <= compLimit) status = 'COMPARTMENT';
        else status = 'FAIL';
      } else if (perc < passPct) {
        status = 'FAIL';
      }

      return { rows: mainRows, extraAddlRows, addlRow, calcObt, calcTot, perc, overallGrade, status, totalGraceUsed };
    }

    function computeClassRanks(exam) {
      const rankMap = {};
      if (!exam || !exam.students.length) return rankMap;
      const scored = exam.students.map(st => ({ roll: st.roll_no, sum: calcStudentSummary(st, exam) }));
      const passing = scored.filter(x => x.sum.status === 'PASS').sort((a, b) => b.sum.perc - a.sum.perc);
      let currentRank = 0;
      let prevPct = null;
      passing.forEach((item, idx) => {
        const rounded = Number(item.sum.perc.toFixed(4));
        if (prevPct === null || rounded < prevPct) {
          currentRank = idx + 1;
          prevPct = rounded;
        }
        rankMap[item.roll] = currentRank;
      });
      return rankMap;
    }

    function ordinal(n) {
      if (!n) return '—';
      const s = ['th', 'st', 'nd', 'rd'];
      const v = n % 100;
      return n + (s[(v - 20) % 10] || s[v] || s[0]);
    }

    // Google-Style Pre-Flight Typo & Error Scanner
    function renderPreflightCheck(exam) {
      const banner = document.getElementById('preflightBanner');
      if (!state.config.show_preflight || !exam || !exam.students.length) {
        banner.classList.add('hidden');
        return;
      }

      const warnings = [];
      const seenRolls = new Set();
      exam.students.forEach(st => {
        const rollKey = String(st.roll_no || '').trim().toLowerCase();
        if (rollKey && seenRolls.has(rollKey)) {
          warnings.push(`Duplicate Roll No detected: ${st.roll_no}`);
        }
        if (rollKey) seenRolls.add(rollKey);

        const missingProfileFields = [];
        if (!String(st.name || '').trim()) missingProfileFields.push('Student Name');
        if (!String(st.roll_no || '').trim()) missingProfileFields.push('Roll No.');
        if (!String(st.father_name || '').trim()) missingProfileFields.push("Father's Name");
        if (!String(st.dob || '').trim()) missingProfileFields.push('D.O.B.');
        if (missingProfileFields.length) {
          warnings.push(`Roll ${st.roll_no || '—'} (${st.name || 'Unnamed'}): Missing ${missingProfileFields.join(', ')}.`);
        }

        const validateMark = (raw, max, subject, part, required = false) => {
          if (raw === null || raw === undefined || String(raw).trim() === '') {
            if (required) warnings.push(`Missing mark — Roll ${st.roll_no || '—'} (${st.name || 'Unnamed'}), ${subject} ${part}.`);
            return;
          }
          const value = String(raw).trim().toUpperCase();
          if (value === 'AB' || value === 'ABSENT') return;
          const numeric = Number(value);
          if (!Number.isFinite(numeric)) {
            warnings.push(`Invalid mark — Roll ${st.roll_no} (${st.name}), ${subject} ${part}: "${value}".`);
          } else if (numeric < 0 || numeric > max) {
            warnings.push(`Mark out of range — Roll ${st.roll_no} (${st.name}), ${subject} ${part}: ${numeric}/${max}.`);
          }
        };
        const examFormat = getExamFormat(exam);
        const hasTermMarks = !!(st.termMarks && Object.keys(st.termMarks).length > 0);
        const singleTestMode = exam.paperType === 'Objective'
          || (!!exam.examPattern && exam.examPattern !== 'School Board' && !hasTermMarks);
        const usesMultiTermMarks = !!state.config.multi_term_mode && !singleTestMode;
        (exam.subjects || []).forEach(subj => {
          const role = (st.subjectRoles && st.subjectRoles[subj.name]) || (subj.isAdditional ? 'additional' : 'main');
          if (role === 'skip') return;
          if (examFormat === 'cbse_annual_split') {
            const { thMax: theoryMax, prMax: practicalMax, totMax } = getSubjSplit(subj);
            const split = st.splitMarks?.[subj.name];
            if (split && (split.th !== undefined || split.pr !== undefined)) {
              validateMark(split.th, theoryMax, subj.name, 'theory', role !== 'additional' && theoryMax > 0);
              validateMark(split.pr, practicalMax, subj.name, 'practical', role !== 'additional' && practicalMax > 0);
            } else {
              validateMark(st.marks?.[subj.name], totMax, subj.name, 'total', role !== 'additional');
            }
          } else if (examFormat === 'cbse_term1_term2') {
            const { thMax: theoryMax, prMax: practicalMax } = getSubjSplit(subj);
            const marks = st.cbseTermMarks?.[subj.name];
            ['t1', 't2'].forEach(term => {
              validateMark(marks?.[`${term}Th`], theoryMax, subj.name, `${term} theory`, role !== 'additional' && theoryMax > 0);
              validateMark(marks?.[`${term}Pr`], practicalMax, subj.name, `${term} practical`, role !== 'additional' && practicalMax > 0);
            });
          } else if (usesMultiTermMarks) {
            const marks = st.termMarks?.[subj.name];
            if (marks && (marks.t1 !== undefined || marks.t2 !== undefined)) {
              validateMark(marks.t1, Number(state.config.term1_max) || 20, subj.name, 'term 1', role !== 'additional');
              validateMark(marks.t2, Number(state.config.term2_max) || 80, subj.name, 'term 2', role !== 'additional');
            } else {
              validateMark(st.marks?.[subj.name], Number(subj.max) || 100, subj.name, 'total', role !== 'additional');
            }
          } else {
            validateMark(st.marks?.[subj.name], Number(subj.max) || 100, subj.name, 'mark', role !== 'additional');
          }
        });
        if (String(st.addl_name || '').trim()) {
          validateMark(st.addl_obt, Number(st.addl_max) || 100, st.addl_name, 'additional mark', true);
        }

        const sum = calcStudentSummary(st, exam);
        const nonAbsent = sum.rows.filter(r => !r.isAbsent && r.max > 0);
        if (nonAbsent.length >= 3) {
          nonAbsent.forEach(r => {
            const others = nonAbsent.filter(x => x.subject !== r.subject);
            const otherAvg = others.reduce((a, b) => a + (b.obt / b.max) * 100, 0) / others.length;
            const thisPct = (r.obt / r.max) * 100;
            if (otherAvg >= 75 && thisPct < 25) {
              warnings.push(`Possible typo — Roll ${st.roll_no} (${st.name}): ${r.subject} is ${r.displayObt}/${r.max} while other subjects average ${otherAvg.toFixed(0)}%`);
            }
          });
        }
      });

      banner.classList.remove('hidden');
      if (!warnings.length) {
        banner.className = 'no-print rounded-xl border border-emerald-200 bg-emerald-50/80 text-emerald-900 p-3 mb-4 text-xs flex items-center justify-between gap-2';
        banner.innerHTML = `<span>✅ <strong>Pre-Flight Check Passed:</strong> No missing required details, marks, duplicate roll numbers, invalid marks, or out-of-range scores detected across ${exam.students.length} student(s).</span>`;
      } else {
        banner.className = 'no-print rounded-xl border border-amber-300 bg-amber-50 text-amber-950 p-3.5 mb-4 text-xs space-y-1';
        banner.innerHTML = `<div class="font-bold">⚠️ Pre-Flight Alerts (${warnings.length} item${warnings.length > 1 ? 's' : ''} to verify before printing):</div>`
          + warnings.slice(0, 5).map(w => `<div>• ${esc(w)}</div>`).join('')
          + (warnings.length > 5 ? `<div class="text-amber-700">+ ${warnings.length - 5} more alerts</div>` : '');
      }
    }

    function computeSubjectAverages(exam) {
      const avgMap = {};
      if (!exam || !exam.students.length) return avgMap;
      const summaries = exam.students.map(st => calcStudentSummary(st, exam));
      const classAverage = summaries.reduce((total, summary) => total + summary.perc, 0) / summaries.length;
      avgMap.__classOverall = `${classAverage.toFixed(1)}%`;
      exam.subjects.forEach(subj => {
        let percentTotal = 0, cnt = 0;
        summaries.forEach(sum => {
          const r = sum.rows.find(x => x.subject === subj.name) || (sum.extraAddlRows || []).find(x => x.subject === subj.name);
          if (r && !r.isAbsent && r.max > 0) {
            percentTotal += (r.obt / r.max) * 100;
            cnt++;
          }
        });
        avgMap[subj.name] = cnt > 0 ? `${(percentTotal / cnt).toFixed(1)}%` : '—';
      });
      return avgMap;
    }

    function renderCardHtml(student, exam, rankMap, subjectAvgMap) {
      const cfg = state.config;
      const isStudioTheme = cfg.theme === 'studio';
      const sess = getActiveSession();
      const summary = calcStudentSummary(student, exam);
      const statusColor = summary.status === 'PASS' ? '#15803d' : (summary.status === 'COMPARTMENT' ? '#b45309' : '#b91c1c');
      const classDisplay = student.section ? `${student.class || exam.cls} - ${student.section}` : (student.class || exam.cls);
      const rankVal = rankMap[student.roll_no];
      const fmt = getExamFormat(exam);
      const multiTerm = !!cfg.multi_term_mode;
      const assessmentName = String(exam.name || '').trim();
      const configuredTitle = String(cfg.doc_title || '').trim();
      const usesDefaultAnnualTitle = /^annual report card$/i.test(configuredTitle);
      const reportTitle = usesDefaultAnnualTitle && assessmentName && !/annual|year/i.test(assessmentName)
        ? `${assessmentName} Report Card`
        : (configuredTitle || `${assessmentName || 'Student'} Report Card`);
      const pillCls = (g, isFail) => (isFail || g === 'AB' || String(g).startsWith('E')) ? 'rc-gp-low' : (String(g).startsWith('A') ? 'rc-gp-high' : (String(g).startsWith('B') ? 'rc-gp-mid' : 'rc-gp-avg'));
      let theadHtml = '';
      let marksRows = '';
      const tableWideClass = fmt === 'cbse_term1_term2' ? 'rc-wide-table' : '';

      if (fmt === 'cbse_term1_term2') {
        theadHtml = `
          <tr>
            ${cfg.show_sno ? '<th rowspan="2" class="rc-group-th">S.No</th>' : ''}
            <th rowspan="2" class="rc-group-th">SUBJECTS</th>
            <th colspan="4" class="rc-group-th">TERM 1</th>
            <th colspan="4" class="rc-group-th">TERM 2</th>
            <th colspan="${cfg.show_subject_grade ? 2 : 1}" class="rc-group-th">TERM 1 + TERM 2</th>
            ${cfg.show_class_avg ? '<th rowspan="2" class="rc-group-th">CLASS AVG %</th>' : ''}
          </tr>
          <tr>
            <th class="rc-sub-th">THEORY MARKS</th>
            <th class="rc-sub-th">PRACTICAL / INTERNAL MARKS</th>
            <th class="rc-sub-th">TERM TOTAL</th>
            <th class="rc-sub-th">GRADE</th>
            <th class="rc-sub-th">THEORY MARKS</th>
            <th class="rc-sub-th">PRACTICAL / INTERNAL MARKS</th>
            <th class="rc-sub-th">TERM TOTAL</th>
            <th class="rc-sub-th">GRADE</th>
            <th class="rc-sub-th">OVERALL</th>
            ${cfg.show_subject_grade ? '<th class="rc-sub-th">GRADE</th>' : ''}
          </tr>`;
        marksRows = summary.rows.map((r, idx) => {
          const barPct = r.max > 0 ? Math.min(100, Math.round((r.obt / r.max) * 100)) : 0;
          const barClr = r.isFail ? '#dc2626' : (barPct >= 80 ? '#16a34a' : (barPct >= 60 ? '#2563eb' : '#d97706'));
          const perfBar = cfg.show_perf_bars ? `<div class="rc-perf-track"><div class="rc-perf-fill" style="width:${barPct}%; background:${barClr};"></div></div>` : '';
          return `<tr>
            ${cfg.show_sno ? `<td>${idx + 1}</td>` : ''}
            <td style="text-align:left; font-weight:bold;"><div>${esc(r.subject)}</div>${perfBar}</td>
            <td>${esc(r.t1ThDisplay)}</td>
            <td>${esc(r.t1PrDisplay)}</td>
            <td><strong>${esc(r.t1TotDisplay)}</strong></td>
            <td><span class="rc-grade-pill ${pillCls(r.t1Grade, r.t1Grade === 'AB' || String(r.t1Grade).startsWith('E'))}">${esc(r.t1Grade)}</span></td>
            <td>${esc(r.t2ThDisplay)}</td>
            <td>${esc(r.t2PrDisplay)}</td>
            <td><strong>${esc(r.t2TotDisplay)}</strong></td>
            <td><span class="rc-grade-pill ${pillCls(r.t2Grade, r.t2Grade === 'AB' || String(r.t2Grade).startsWith('E'))}">${esc(r.t2Grade)}</span></td>
            <td class="${r.isFail ? 'rc-fail-cell' : ''}"><strong>${esc(r.displayObt)}</strong></td>
            ${cfg.show_subject_grade ? `<td class="${r.isFail ? 'rc-fail-cell' : ''}"><span class="rc-grade-pill ${pillCls(r.grade, r.isFail)}">${esc(r.grade)}</span></td>` : ''}
            ${cfg.show_class_avg ? `<td style="color:#475569;">${esc((subjectAvgMap && subjectAvgMap[r.subject]) || '—')}</td>` : ''}
          </tr>`;
        }).join('');
        const leftSpan = (cfg.show_sno ? 1 : 0) + 9;
        marksRows += `<tr class="total-row"><td colspan="${leftSpan}" style="text-align:right;">TOTAL MARKS</td><td>${fmtNum(summary.calcObt)}/${fmtNum(summary.calcTot)}</td>${cfg.show_subject_grade ? `<td>${esc(summary.overallGrade)}</td>` : ''}${cfg.show_class_avg ? `<td>${esc((subjectAvgMap && subjectAvgMap.__classOverall) || '—')}</td>` : ''}</tr>`;
        if (cfg.show_additional && (summary.extraAddlRows || []).length) {
          marksRows += summary.extraAddlRows.map((r, idx) => {
            const avgRaw = subjectAvgMap[r.subject];
            const avgCell = cfg.show_class_avg ? `<td>${avgRaw ? esc(avgRaw) : '—'}</td>` : '';
            return `<tr style="background:#fffbeb;">${cfg.show_sno ? `<td>+</td>` : ''}<td style="text-align:left;font-weight:700;">${esc(r.subject)} <span style="font-size:0.85em;color:#b45309;">(Additional)</span></td><td>${esc(r.t1ThDisplay)}</td><td>${esc(r.t1PrDisplay)}</td><td>${esc(r.t1TotDisplay)}</td><td>${esc(r.t1Grade)}</td><td>${esc(r.t2ThDisplay)}</td><td>${esc(r.t2PrDisplay)}</td><td>${esc(r.t2TotDisplay)}</td><td>${esc(r.t2Grade)}</td><td><strong>${esc(r.displayObt)}</strong></td>${cfg.show_subject_grade ? `<td><span class="rc-grade-pill">${esc(r.grade)}</span></td>` : ''}${avgCell}</tr>`;
          }).join('');
        }
      } else if (fmt === 'cbse_annual_split') {
        const annualSpan = 3 + (cfg.show_subject_grade ? 1 : 0);
        theadHtml = `
          <tr>
            ${cfg.show_sno ? '<th rowspan="2" class="rc-group-th">S.No</th>' : ''}
            <th rowspan="2" class="rc-group-th">SUBJECTS</th>
            <th colspan="${annualSpan}" class="rc-group-th">${esc(assessmentName || 'ANNUAL EXAMINATION')}</th>
            ${cfg.show_class_avg ? '<th rowspan="2" class="rc-group-th">CLASS AVG %</th>' : ''}
          </tr>
          <tr>
            <th class="rc-sub-th">THEORY MARKS</th>
            <th class="rc-sub-th">PRACTICAL / INTERNAL</th>
            <th class="rc-sub-th">GRAND TOTAL</th>
            ${cfg.show_subject_grade ? '<th class="rc-sub-th">GRADE</th>' : ''}
          </tr>`;
        marksRows = summary.rows.map((r, idx) => {
          const barPct = r.max > 0 ? Math.min(100, Math.round((r.obt / r.max) * 100)) : 0;
          const barClr = r.isFail ? '#dc2626' : (barPct >= 80 ? '#16a34a' : (barPct >= 60 ? '#2563eb' : '#d97706'));
          const perfBar = cfg.show_perf_bars ? `<div class="rc-perf-track"><div class="rc-perf-fill" style="width:${barPct}%; background:${barClr};"></div></div>` : '';
          return `<tr>
            ${cfg.show_sno ? `<td>${idx + 1}</td>` : ''}
            <td style="text-align:left; font-weight:bold;"><div>${esc(r.subject)}</div>${perfBar}</td>
            <td>${esc(r.thDisplay)}</td>
            <td>${esc(r.prDisplay)}</td>
            <td class="${r.isFail ? 'rc-fail-cell' : ''}"><strong>${esc(r.displayObt)}</strong></td>
            ${cfg.show_subject_grade ? `<td class="${r.isFail ? 'rc-fail-cell' : ''}"><span class="rc-grade-pill ${pillCls(r.grade, r.isFail)}">${esc(r.grade)}</span></td>` : ''}
            ${cfg.show_class_avg ? `<td style="color:#475569;">${esc((subjectAvgMap && subjectAvgMap[r.subject]) || '—')}</td>` : ''}
          </tr>`;
        }).join('');
        const leftSpan = (cfg.show_sno ? 1 : 0) + 3;
        marksRows += `<tr class="total-row"><td colspan="${leftSpan}" style="text-align:right;">TOTAL MARKS</td><td>${fmtNum(summary.calcObt)}/${fmtNum(summary.calcTot)}</td>${cfg.show_subject_grade ? `<td>${esc(summary.overallGrade)}</td>` : ''}${cfg.show_class_avg ? `<td>${esc((subjectAvgMap && subjectAvgMap.__classOverall) || '—')}</td>` : ''}</tr>`;
        if (cfg.show_additional && (summary.extraAddlRows || []).length) {
          marksRows += summary.extraAddlRows.map(r => {
            const avgRaw = subjectAvgMap[r.subject];
            const avgCell = cfg.show_class_avg ? `<td>${avgRaw ? esc(avgRaw) : '—'}</td>` : '';
            return `<tr style="background:#fffbeb;">${cfg.show_sno ? `<td>+</td>` : ''}<td style="text-align:left;font-weight:700;">${esc(r.subject)} <span style="font-size:0.85em;color:#b45309;">(Additional)</span></td><td>${esc(r.thDisplay)}</td><td>${esc(r.prDisplay)}</td><td><strong>${esc(r.displayObt)}</strong></td>${cfg.show_subject_grade ? `<td><span class="rc-grade-pill">${esc(r.grade)}</span></td>` : ''}${avgCell}</tr>`;
          }).join('');
        }
      } else {
        theadHtml = '<tr>';
        if (cfg.show_sno) theadHtml += '<th>S.No</th>';
        theadHtml += '<th style="text-align:left;padding-left:10px;">SUBJECTS</th>';
        if (multiTerm) {
          theadHtml += `<th>${esc(cfg.term1_label)} (${cfg.term1_max})</th><th>${esc(cfg.term2_label)} (${cfg.term2_max})</th><th>TOTAL (${Number(cfg.term1_max) + Number(cfg.term2_max)})</th>`;
        } else {
          theadHtml += '<th>MAX</th><th>OBTAINED</th>';
        }
        if (cfg.show_class_avg) theadHtml += '<th>CLASS AVG %</th>';
        if (cfg.show_subject_grade) theadHtml += '<th>GRADE</th>';
        theadHtml += '</tr>';

        marksRows = summary.rows.map((r, idx) => {
          let tr = '<tr>';
          if (cfg.show_sno) tr += `<td>${idx + 1}</td>`;
          const barPct = r.max > 0 ? Math.min(100, Math.round((r.obt / r.max) * 100)) : 0;
          const barClr = r.isFail ? '#dc2626' : (barPct >= 80 ? '#16a34a' : (barPct >= 60 ? '#2563eb' : '#d97706'));
          const perfBar = cfg.show_perf_bars ? `<div class="rc-perf-track"><div class="rc-perf-fill" style="width:${barPct}%; background:${barClr};"></div></div>` : '';
          tr += `<td style="text-align:left; font-weight:bold;"><div>${esc(r.subject)}</div>${perfBar}</td>`;
          if (multiTerm) {
            tr += `<td>${esc(r.t1Display)}</td><td>${esc(r.t2Display)}</td><td class="${r.isFail ? 'rc-fail-cell' : ''}"><strong>${esc(r.displayObt)}</strong></td>`;
          } else {
            tr += `<td>${fmtNum(r.max)}</td><td class="${r.isFail ? 'rc-fail-cell' : ''}">${esc(r.displayObt)}</td>`;
          }
          if (cfg.show_class_avg) {
            tr += `<td style="color:#475569;">${esc((subjectAvgMap && subjectAvgMap[r.subject]) || '—')}</td>`;
          }
          if (cfg.show_subject_grade) {
            tr += `<td class="${r.isFail ? 'rc-fail-cell' : ''}"><span class="rc-grade-pill ${pillCls(r.grade, r.isFail)}">${esc(r.grade)}</span></td>`;
          }
          tr += '</tr>';
          return tr;
        }).join('');

        const leftCols = (cfg.show_sno ? 1 : 0) + 1;
        const pctAvgCell = cfg.show_class_avg ? `<td>${esc((subjectAvgMap && subjectAvgMap.__classOverall) || '—')}</td>` : '';
        if (multiTerm) {
          marksRows += `<tr class="total-row"><td colspan="${leftCols + 2}" style="text-align:right;">GRAND TOTAL</td><td>${fmtNum(summary.calcObt)}/${fmtNum(summary.calcTot)}</td>${pctAvgCell}${cfg.show_subject_grade ? `<td>${esc(summary.overallGrade)}</td>` : ''}</tr>`;
        } else {
          marksRows += `<tr class="total-row"><td colspan="${leftCols}" style="text-align:right;">GRAND TOTAL</td><td>${fmtNum(summary.calcTot)}</td><td>${fmtNum(summary.calcObt)}</td>${pctAvgCell}${cfg.show_subject_grade ? `<td>${esc(summary.overallGrade)}</td>` : ''}</tr>`;
        }

        if (cfg.show_additional && (summary.extraAddlRows || []).length) {
          marksRows += summary.extraAddlRows.map(r => {
            const avgRaw = subjectAvgMap[r.subject];
            const avgCell = cfg.show_class_avg ? `<td>${avgRaw ? esc(avgRaw) : '—'}</td>` : '';
            let rowH = `<tr style="background:#fffbeb;">`;
            if (cfg.show_sno) rowH += '<td>+</td>';
            rowH += `<td style="text-align:left;font-weight:700;">${esc(r.subject)} <span style="font-size:0.85em;color:#b45309;">(Additional)</span></td>`;
            if (multiTerm) rowH += `<td>${esc(r.t1Display)}</td><td>${esc(r.t2Display)}</td><td><strong>${esc(r.displayObt)}</strong></td>`;
            else rowH += `<td>${fmtNum(r.max)}</td><td><strong>${esc(r.displayObt)}</strong></td>`;
            rowH += avgCell;
            if (cfg.show_subject_grade) rowH += `<td><span class="rc-grade-pill">${esc(r.grade)}</span></td>`;
            rowH += '</tr>';
            return rowH;
          }).join('');
        }
        if (cfg.show_additional && summary.addlRow) {
          let ar = '<tr>';
          if (cfg.show_sno) ar += '<td></td>';
          ar += `<td style="text-align:left;">${esc(summary.addlRow.subject)} (Additional)</td>`;
          if (multiTerm) {
            ar += `<td>—</td><td>Max ${fmtNum(summary.addlRow.max)}</td><td>${esc(summary.addlRow.displayObt)}</td>`;
          } else {
            ar += `<td>${fmtNum(summary.addlRow.max)}</td><td>${esc(summary.addlRow.displayObt)}</td>`;
          }
          if (cfg.show_class_avg) ar += '<td>—</td>';
          if (cfg.show_subject_grade) ar += `<td>${esc(summary.addlRow.grade)}</td>`;
          ar += '</tr>';
          marksRows += ar;
        }
      }

      const graceNoteHtml = summary.totalGraceUsed > 0
        ? `<div class="rc-grace-note">* Includes ${summary.totalGraceUsed} grace mark(s) applied as per school promotion policy.</div>`
        : '';

      const infoPairs = [{ lbl: "Student's Name", val: `<strong>${esc(student.name)}</strong>` }];
      if (cfg.show_dob) infoPairs.push({ lbl: 'D.O.B.', val: esc(student.dob) });
      if (cfg.show_father) infoPairs.push({ lbl: "Father's Name", val: esc(student.father_name) });
      if (cfg.show_class_info !== false) {
        if (cfg.combine_class_section !== false) {
          infoPairs.push({ lbl: 'Class & Sec', val: esc(classDisplay) });
        } else {
          infoPairs.push({ lbl: 'Class', val: esc(student.class || exam.cls || '') });
          infoPairs.push({ lbl: 'Section', val: esc(student.section || exam.section || '') });
        }
      }
      if (cfg.show_stream !== false && student.stream) infoPairs.push({ lbl: 'Stream', val: esc(student.stream) });
      if (cfg.show_mother) infoPairs.push({ lbl: "Mother's Name", val: esc(student.mother_name) });
      if (cfg.show_admission_no) infoPairs.push({ lbl: 'Admission No.', val: esc(student.admission_no) });
      if (cfg.show_unique_id && student.unique_id) infoPairs.push({ lbl: 'Unique ID', val: `<span style="font-family:monospace;font-weight:700;">${esc(student.unique_id)}</span>` });
      if (cfg.show_roll_no) infoPairs.push({ lbl: 'Roll No.', val: esc(student.roll_no) });
      if (cfg.show_exam_in_info && exam && exam.name) infoPairs.push({ lbl: 'Exam', val: esc(exam.name) });
      if (cfg.show_test_meta && exam) {
        if (exam.date) infoPairs.push({ lbl: 'Test Date', val: esc(exam.date) });
        const patLabel = [exam.examPattern, exam.paperType].filter(Boolean).join(' • ');
        if (patLabel) infoPairs.push({ lbl: 'Pattern', val: esc(patLabel) });
      }
      if (cfg.show_attend && student.attendance) infoPairs.push({ lbl: 'Attendance', val: esc(student.attendance) });

      let studentRowsHtml = '';
      for (let i = 0; i < infoPairs.length; i += 2) {
        const a = infoPairs[i];
        const b = infoPairs[i + 1];
        studentRowsHtml += `<tr><td class="lbl">${a.lbl}</td><td class="val">${a.val}</td><td class="lbl">${b ? b.lbl : ''}</td><td class="val">${b ? b.val : ''}</td></tr>`;
      }

      let resItems = '';
      if (cfg.show_percentage) resItems += `<div class="rc-res-item"><label>PERCENTAGE</label><span>${summary.perc.toFixed(2)}%</span></div>`;
      if (cfg.show_total_marks) resItems += `<div class="rc-res-item"><label>TOTAL MARKS</label><span>${fmtNum(summary.calcObt)}/${fmtNum(summary.calcTot)}</span></div>`;
      if (cfg.show_overall_grade) resItems += `<div class="rc-res-item"><label>OVERALL GRADE</label><span>${esc(summary.overallGrade)}</span></div>`;
      if (cfg.show_rank) resItems += `<div class="rc-res-item"><label>CLASS RANK</label><span>${rankVal ? ordinal(rankVal) : '—'}</span></div>`;
      const resultStatusHtml = `<div class="rc-res-item"><label>RESULT</label><span class="rc-status-text" style="color:${statusColor};">${summary.status}</span></div>`;
      if (cfg.show_result_status) resItems += resultStatusHtml;
      const resultBoxHtml = cfg.show_result_box && resItems
        ? `<div class="rc-result-box">${resItems}</div>`
        : '';

      const promotionHtml = (cfg.show_promotion && summary.status === 'PASS' && cfg.promotion_text)
        ? `<div class="rc-promotion-banner">★ ${esc(cfg.promotion_text)} ★</div>`
        : '';

      const isTwoTermCbse = fmt === 'cbse_term1_term2';
      const cbseAddlList = Array.isArray(student.cbseAddlGrades) ? student.cbseAddlGrades : [];
      const cbseAddlHtml = (cfg.show_cbse_addl_grades && cbseAddlList.length) ? `
        <table class="rc-coscholastic">
          <tr>
            <td style="width:52%; font-weight:bold; background:#f8fafc; text-align:left;">Additional Subjects</td>
            ${isTwoTermCbse
              ? '<td style="font-weight:bold; background:#f8fafc;">TERM 1</td><td style="font-weight:bold; background:#f8fafc;">TERM 2</td>'
              : `<td style="font-weight:bold; background:#f8fafc;">${esc(assessmentName || 'ANNUAL EXAMINATION')}</td>`}
          </tr>
          ${cbseAddlList.map(a => `
            <tr>
              <td style="text-align:left;">${esc(a.name)}</td>
              ${isTwoTermCbse
                ? `<td style="font-weight:bold;">${esc(a.t1 || 'A')}</td><td style="font-weight:bold;">${esc(a.t2 || 'A')}</td>`
                : `<td style="font-weight:bold;">${esc(a.t1 || 'A')}</td>`}
            </tr>
          `).join('')}
        </table>
      ` : '';

      const coscholasticHtml = cfg.show_coscholastic ? `
        <table class="rc-coscholastic">
          <tr>
            <td style="width:52%; font-weight:bold; background:#f8fafc; text-align:left;">${esc(cfg.co_heading || 'Co-Scholastic Areas (A–C) Grading Scale')}</td>
            ${isTwoTermCbse
              ? '<td style="font-weight:bold; background:#f8fafc;">TERM 1</td><td style="font-weight:bold; background:#f8fafc;">TERM 2</td>'
              : `<td style="font-weight:bold; background:#f8fafc;">${fmt === 'cbse_annual_split' ? esc(assessmentName || 'ANNUAL EXAMINATION') : 'GRADE'}</td>`}
          </tr>
          <tr>
            <td style="text-align:left;">${esc(cfg.co_label_1 || 'Health and Physical Education')}</td>
            ${isTwoTermCbse
              ? `<td style="font-weight:bold;">${esc(student.co_health || 'A')}</td><td style="font-weight:bold;">${esc(student.co_health_t2 || student.co_health || 'A')}</td>`
              : `<td style="font-weight:bold;">${esc(student.co_health || 'A')}</td>`}
          </tr>
          <tr>
            <td style="text-align:left;">${esc(cfg.co_label_2 || 'Discipline')}</td>
            ${isTwoTermCbse
              ? `<td style="font-weight:bold;">${esc(student.co_discipline || 'A')}</td><td style="font-weight:bold;">${esc(student.co_discipline_t2 || student.co_discipline || 'A')}</td>`
              : `<td style="font-weight:bold;">${esc(student.co_discipline || 'A')}</td>`}
          </tr>
        </table>
      ` : '';

      const disc5ptHtml = (cfg.show_discipline_5pt && (fmt === 'cbse_term1_term2' || fmt === 'cbse_annual_split')) ? `
        <table class="rc-coscholastic">
          <tr>
            <td style="width:52%; font-weight:bold; background:#f8fafc; text-align:left;">Discipline [on a 5-point (A–E) grading scale]</td>
            ${isTwoTermCbse
              ? '<td style="font-weight:bold; background:#f8fafc;">TERM 1</td><td style="font-weight:bold; background:#f8fafc;">TERM 2</td>'
              : `<td style="font-weight:bold; background:#f8fafc;">${esc(assessmentName || 'ANNUAL EXAMINATION')}</td>`}
          </tr>
          <tr>
            <td style="text-align:left;">Discipline [on a 5-point (A–E) grading scale]</td>
            ${isTwoTermCbse
              ? `<td style="font-weight:bold;">${esc(student.disc_5pt_t1 || 'A')}</td><td style="font-weight:bold;">${esc(student.disc_5pt_t2 || student.disc_5pt_t1 || 'A')}</td>`
              : `<td style="font-weight:bold;">${esc(student.disc_5pt_t1 || 'A')}</td>`}
          </tr>
        </table>
      ` : '';

      const effectiveRemark = (student.remarks && student.remarks.trim())
        ? student.remarks.trim()
        : (cfg.auto_remarks ? generateSmartRemark(student, summary) : '');

      const remarksHtml = (cfg.show_remarks && effectiveRemark)
        ? `<div class="rc-remarks-box"><strong>${esc(cfg.remarks_prefix || "Class Teacher's Remarks :")}</strong> ${esc(effectiveRemark)}</div>`
        : '';

      const studioLowerHasCo = Boolean(coscholasticHtml || disc5ptHtml);
      const studioLowerHtml = (studioLowerHasCo || remarksHtml) ? `
        <div class="rc-studio-lower-grid ${!remarksHtml ? 'is-left-full' : ''} ${!studioLowerHasCo ? 'is-right-full' : ''}">
          <div class="rc-studio-lower-left">${coscholasticHtml}${disc5ptHtml}</div>
          <div class="rc-studio-lower-right">${remarksHtml}</div>
        </div>
      ` : '';

      const issueDateHtml = (cfg.show_issue_date && cfg.issue_date)
        ? `<div class="rc-issue-date">${esc(cfg.issue_prefix || 'Date of Issue :')} ${esc(cfg.issue_date)}</div>`
        : '';

      const sortedGrades = [...cfg.grade_scale].sort((a, b) => Number(b.min) - Number(a.min));
      const gradingRows = sortedGrades.map((g, i) => {
        const maxVal = i === 0 ? 100 : Number(sortedGrades[i - 1].min) - 1;
        return `<tr><td>${g.min}-${maxVal}</td><td>${esc(g.grade)}</td></tr>`;
      }).join('');

      const gradingHtml = cfg.show_grading_scale ? `
        <table class="rc-grading-scale">
          <tr><th colspan="2">Scholastic Grading Scale</th></tr>
          <tr><td style="font-weight:bold;">MARKS RANGE</td><td style="font-weight:bold;">GRADE</td></tr>
          ${gradingRows}
        </table>
      ` : '';
      const studioGradingHtml = cfg.show_grading_scale ? `
        <table class="rc-grading-scale rc-grading-horizontal">
          <tr><th colspan="${Math.max(1, sortedGrades.length)}">Scholastic Grading Scale</th></tr>
          <tr>${sortedGrades.map(g => `<th>${esc(g.grade)}</th>`).join('')}</tr>
          <tr>${sortedGrades.map((g, i) => {
            const maxVal = i === 0 ? 100 : Number(sortedGrades[i - 1].min) - 1;
            return `<td>${g.min}-${maxVal}</td>`;
          }).join('')}</tr>
        </table>
      ` : '';

      const sigs = cfg.signatures.split(',').map(s => s.trim()).filter(Boolean);
      const sigHtml = cfg.show_signatures ? `
        <div class="rc-sig-row">
          ${sigs.map((s, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === sigs.length - 1;
            let media = '';
            if (isFirst && cfg.show_digital_sigs && state.logos.sigTeacher) {
              media += `<img src="${state.logos.sigTeacher}" class="rc-digital-sig" alt="Teacher Signature" />`;
            }
            if (isLast) {
              if (cfg.show_stamp && state.logos.stamp) {
                media += `<img src="${state.logos.stamp}" class="rc-stamp-img" alt="Stamp" />`;
              }
              if (cfg.show_digital_sigs && state.logos.sigPrincipal) {
                media += `<img src="${state.logos.sigPrincipal}" class="rc-digital-sig" alt="Principal Signature" />`;
              }
            }
            return `<div class="rc-sig-item"><div class="rc-sig-media">${media}</div><div class="rc-sig-line"></div><div class="rc-sig-label">${esc(s)}</div></div>`;
          }).join('')}
        </div>
      ` : '';

      const qrInfo = { ...DEFAULT_STATE.config.qr_info_fields, ...(cfg.qr_info_fields || {}) };
      const _qrText = value => {
        const text = String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/(?:https?:\/\/|www\.)[^\s|,]+/gi, ' ');
        return text
          .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, ' ')
          .replace(/(?:[a-z0-9-]+\.)+(?:com|org|net|in|edu|gov|co|school|academy)(?:\/[^\s|,]*)?/gi, (host, offset, source) => source[offset - 1] === '@' ? host : ' ')
          .replace(/\s+/g, ' ')
          .trim();
      };
      const _qrClip = (value, maxLength) => {
        const clean = _qrText(value);
        const chars = Array.from(clean);
        return chars.length > maxLength ? chars.slice(0, maxLength - 3).join('') + '...' : clean;
      };
      const _qrSafeSchoolText = (value, maxLength) => _qrClip(String(value ?? '')
        .replace(/(?<!\d)(?:\+?91[\s-]?)?[6-9](?:[\s-]?\d){9}(?!\d)/g, ' '), maxLength);
      const _qrSubject = value => _qrClip(value, 18);
      const _qrMark = (row, isAdditional = false) => {
        const subject = _qrSubject(row.subject);
        const mark = row.isAbsent || String(row.displayObt || '').toUpperCase() === 'AB'
          ? 'AB'
          : fmtNum(row.obt) + '/' + fmtNum(row.max);
        return subject + (isAdditional ? '+' : '') + ':' + mark;
      };
      const qrSubjectRows = [
        ...(summary.rows || []),
        ...(cfg.show_additional !== false ? (summary.extraAddlRows || []) : []),
        ...(cfg.show_additional !== false && summary.addlRow ? [summary.addlRow] : [])
      ];
      const _qrSchoolLines = String(cfg.school_address || '').split(/\r?\n/).map(_qrText).filter(Boolean);
      const _qrSchoolAddress = _qrSafeSchoolText((_qrSchoolLines[0] || '')
        .replace(/\b(?:call|contact|mobile|phone|telephone|tel)\b\s*:?/gi, ' '), 120);
      const qrLines = [];
      if (qrInfo.school_details) {
        const schoolTitle = [_qrSafeSchoolText(cfg.school_name || 'Dev Gurukul, Ambala', 80), _qrSafeSchoolText(cfg.tagline || 'Powered by Genesis Classes', 80)].filter(Boolean).join(' | ');
        if (schoolTitle) qrLines.push(schoolTitle);
      }
      if (qrInfo.school_address && _qrSchoolAddress) qrLines.push('Address: ' + _qrSchoolAddress);
      if (qrInfo.session_exam) {
        const sessionExam = [sess?.name ? 'Session: ' + _qrClip(sess.name, 50) : '', exam.name ? 'Exam: ' + _qrClip(exam.name, 60) : ''].filter(Boolean);
        if (sessionExam.length) qrLines.push(sessionExam.join(' | '));
      }
      const qrStudentFields = [];
      if (qrInfo.student_name && student.name) qrStudentFields.push('Student: ' + _qrClip(student.name, 60));
      if (qrInfo.father_name && student.father_name) qrStudentFields.push("Father: " + _qrClip(student.father_name, 60));
      if (qrInfo.mother_name && student.mother_name) qrStudentFields.push("Mother: " + _qrClip(student.mother_name, 60));
      if (qrInfo.class_section && classDisplay) qrStudentFields.push('Class: ' + _qrClip(classDisplay, 32));
      if (qrInfo.roll_no && student.roll_no) qrStudentFields.push('Roll: ' + _qrClip(student.roll_no, 24));
      if (qrInfo.admission_no && student.admission_no) qrStudentFields.push('Admission No: ' + _qrClip(student.admission_no, 32));
      if (qrInfo.dob && student.dob) qrStudentFields.push('DOB: ' + _qrClip(student.dob, 24));
      if (qrInfo.unique_id && cfg.show_unique_id !== false && student.unique_id) qrStudentFields.push('UID: ' + _qrClip(student.unique_id, 40));
      if (qrStudentFields.length) qrLines.push(qrStudentFields.join(' | '));
      const qrResultFields = [];
      if (qrInfo.result_status) qrResultFields.push('Result: ' + summary.status);
      if (qrInfo.total_marks) qrResultFields.push('Total: ' + fmtNum(summary.calcObt) + '/' + fmtNum(summary.calcTot));
      if (qrInfo.percentage) qrResultFields.push('Percentage: ' + summary.perc.toFixed(1) + '%');
      if (qrInfo.overall_grade) qrResultFields.push('Grade: ' + summary.overallGrade);
      if (qrInfo.class_rank && rankVal) qrResultFields.push('Rank: ' + ordinal(rankVal));
      if (qrResultFields.length) qrLines.push(qrResultFields.join(' | '));
      if (qrInfo.subject_marks && qrSubjectRows.length) qrLines.push('Subject marks: ' + qrSubjectRows.map(row => _qrMark(row, !!row.isAdditional || row === summary.addlRow)).join(', '));
      if (qrInfo.subject_grades && qrSubjectRows.length) qrLines.push('Subject grades: ' + qrSubjectRows.map(row => _qrSubject(row.subject) + (row.isAdditional || row === summary.addlRow ? '+' : '') + ':' + (row.grade || '—')).join(', '));
      if (qrInfo.attendance && student.attendance) qrLines.push('Attendance: ' + _qrClip(student.attendance, 50));
      if (qrInfo.co_scholastic) {
        const coFields = [student.co_health ? 'Health: ' + _qrClip(student.co_health, 12) : '', student.co_discipline ? 'Discipline: ' + _qrClip(student.co_discipline, 12) : ''].filter(Boolean);
        if (coFields.length) qrLines.push('Co-Scholastic: ' + coFields.join(' | '));
      }
      if (qrInfo.teacher_remarks && student.remarks) {
        const safeRemarks = _qrSafeSchoolText(student.remarks, 180);
        if (safeRemarks) qrLines.push('Teacher remarks: ' + safeRemarks);
      }
      const qrPayload = qrLines.join('\n');
      const qrSvg = cfg.show_qr && qrPayload ? makeQrSvg(qrPayload) : '';
      const qrHtml = cfg.show_qr
        ? '<div class="rc-qr-wrap"><div class="rc-qr-box">' + (qrSvg || '<div class="rc-qr-error">' + (qrPayload ? 'QR could not be generated' : 'Select QR information') + '</div>') + '</div><div class="rc-qr-label">' + esc(cfg.qr_label || 'STUDENT RESULT') + '</div></div>'
        : '';

      const logoL = (cfg.show_logo_left && state.logos.left) ? `<img src="${state.logos.left}" alt="School Logo" />` : '';
      const logoR = (cfg.show_logo_right && state.logos.right) ? `<img src="${state.logos.right}" alt="Secondary Logo" />` : '';
      const activeWatermark = state.logos.watermark || state.logos.left;
      const wmClass = cfg.watermark_overlay === false ? 'rc-watermark wm-behind' : 'rc-watermark';
      const watermark = (!isStudioTheme && cfg.show_watermark && activeWatermark) ? `<div class="${wmClass}"><img src="${activeWatermark}" alt="" /></div>` : '';
      const meritRibbon = (cfg.show_merit_badge && rankVal && rankVal <= 3)
        ? `<div class="rc-merit-ribbon rc-merit-${rankVal}">${rankVal === 1 ? '🥇 1st Rank — Class Topper' : (rankVal === 2 ? '🥈 2nd Rank — Merit Holder' : '🥉 3rd Rank — Merit Holder')}</div>`
        : '';
      const studioTitleRow = isStudioTheme ? `
        <div class="rc-studio-title-row">
          <div class="rc-studio-title-left">
            ${cfg.show_session_badge ? `<div class="rc-studio-session">${esc(cfg.session_prefix || 'ACADEMIC SESSION :')} ${esc(sess ? sess.name : '')}</div>` : ''}
            ${cfg.show_doc_title ? `<h2 class="rc-doc-title">${esc(reportTitle)}</h2>` : ''}
          </div>
          <div class="rc-studio-title-right">${meritRibbon}</div>
        </div>
      ` : '';
      const studioSummaryHeading = isStudioTheme && cfg.show_result_box && resItems
        ? '<div class="rc-studio-summary-heading">OVERALL PERFORMANCE</div>' : '';
      const activePhoto = student.photo || state.logos.photo;
      const photoBlock = (cfg.show_photo && activePhoto) ? `<div class="rc-photo-box"><img src="${activePhoto}" class="rc-student-photo" alt="Student Photo" /></div>` : '';

      const themeClass = isStudioTheme ? 'theme-studio' : (cfg.theme === 'devgurukul' ? 'theme-devgurukul' : (cfg.theme === 'modern' ? 'theme-modern' : (cfg.theme === 'swiss' ? 'theme-swiss' : (cfg.theme === 'minimal' ? 'theme-minimal' : 'theme-classic'))));
      const compactClass = (cfg.auto_fit_print && (exam.subjects.length >= 7 || cfg.dual_layout)) ? 'rc-compact' : '';
      const printRichClass = cfg.high_contrast_print !== false ? 'rc-print-rich' : '';
      const logoBgClass = cfg.show_logo_bg ? 'rc-logo-bg-on' : '';
      const extraFlags = [
        cfg.show_outer_border === false ? 'rc-no-outer-border' : '',
        cfg.show_inner_border === false ? 'rc-no-inner-border' : '',
        cfg.show_zebra_rows === false ? 'rc-no-zebra' : '',
        cfg.show_grand_total === false ? 'rc-no-grand-total' : ''
      ].filter(Boolean).join(' ');
      const logoBgVal = cfg.show_logo_bg ? (cfg.logo_bg_color || '#ffffff') : 'transparent';
      const cardBgMode = ['light', 'dark', 'custom'].includes(cfg.card_background_mode) ? cfg.card_background_mode : 'light';
      const bgCandidate = cardBgMode === 'dark' ? '#172a40' : (cardBgMode === 'custom' ? cfg.card_background_color : '#ffffff');
      const cardBackground = /^#[0-9a-f]{6}$/i.test(bgCandidate || '') ? bgCandidate : '#ffffff';
      const bgRgb = cardBackground.slice(1).match(/.{2}/g).map(v => parseInt(v, 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
      const isDarkBackground = (0.2126 * bgRgb[0] + 0.7152 * bgRgb[1] + 0.0722 * bgRgb[2]) < 0.42;
      const cardForeground = isDarkBackground ? '#f8fafc' : '#0f172a';
      const cardBackgroundClass = [cardBgMode === 'custom' ? 'rc-card-bg-custom' : '', isDarkBackground ? 'rc-card-bg-dark' : ''].filter(Boolean).join(' ');
      const categoryColors = cfg.category_colors && typeof cfg.category_colors === 'object' ? cfg.category_colors : {};
      const categoryColorKeys = Object.keys(CATEGORY_COLOR_DEFAULTS).filter(key => categoryColors[key] && typeof categoryColors[key] === 'object');
      const categoryColorClass = categoryColorKeys.map(key => 'rc-cat-' + key).join(' ');
      const categoryColorVars = categoryColorKeys.map(key => {
        const value = categoryColors[key];
        const defaults = CATEGORY_COLOR_DEFAULTS[key];
        const bg = isHexColor(value.background) ? value.background : defaults.background;
        const fg = isHexColor(value.text) ? value.text : defaults.text;
        const line = isHexColor(value.line) ? value.line : defaults.line;
        return '--cat-' + key + '-bg:' + bg + ';--cat-' + key + '-text:' + fg + ';--cat-' + key + '-line:' + line + ';';
      }).join('');
      const styleVars = `${categoryColorVars}--rc-card-bg:${cardBackground};--rc-card-fg:${cardForeground};--rc-primary:${cfg.primary_color};--rc-accent:${cfg.accent_color};--rc-border-color:${cfg.border_color};--rc-border-w:${cfg.border_width}px;--rc-inner-border-w:${cfg.inner_border_width ?? 2}px;--rc-school-fs:${cfg.school_font_size}px;--rc-table-fs:${cfg.table_font_size}px;--rc-info-fs:${cfg.info_font_size || 12}px;--rc-card-pad:${cfg.card_padding ?? 18}px;--rc-tagline-fs:${cfg.tagline_fs || 10.5}px;--rc-address-fs:${cfg.address_fs || 10}px;--rc-session-fs:${cfg.session_fs || 11.5}px;--rc-title-fs:${cfg.title_fs || 15.5}px;--rc-banner-fs:${cfg.banner_fs || 12}px;--rc-cosch-fs:${cfg.cosch_fs || 11}px;--rc-remarks-fs:${cfg.remarks_fs || 12}px;--rc-sig-label-fs:${cfg.sig_label_fs || 9.5}px;--rc-footer-contact-fs:${cfg.footer_contact_fs || 9.5}px;--rc-logo-left-size:${cfg.logo_left_size || 74}px;--rc-logo-right-size:${cfg.logo_right_size || 74}px;--rc-logo-bg:${logoBgVal};--rc-photo-size:${cfg.photo_size || 78}px;--rc-sig-size:${cfg.sig_size || 40}px;--rc-watermark-size:${cfg.watermark_size || 320}px;--rc-watermark-opacity:${((cfg.watermark_opacity ?? 9) / 100).toFixed(2)};--rc-watermark-top:${cfg.watermark_top ?? 56}%;--rc-grade-scale-fs:${cfg.grade_scale_fs || 9.5}px;--rc-result-scale:${((cfg.result_box_scale || 100) / 100).toFixed(2)};`;

      const showFooter = cfg.show_signatures || cfg.show_grading_scale || cfg.show_qr;

      return `
        <div class="rc-card ${themeClass} ${compactClass} ${printRichClass} ${logoBgClass} ${cardBackgroundClass} ${categoryColorClass} ${extraFlags}" style="${styleVars}">
          ${watermark}
          <div class="rc-header-wrap">
            <div class="rc-header">
              ${cfg.show_logo_left ? `<div class="rc-logo-box rc-logo-left">${logoL}</div>` : ''}
              <div class="rc-header-center">
                <h1 class="rc-school-name">${esc(cfg.school_name)}</h1>
                ${(cfg.show_tagline && cfg.tagline) ? `<div class="rc-tagline">${esc(cfg.tagline)}</div>` : ''}
                ${cfg.show_address ? `<div class="rc-address">${esc(cfg.school_address)}</div>` : ''}
                ${!isStudioTheme && cfg.show_session_badge ? `<div class="rc-session-badge">${esc(cfg.session_prefix || 'ACADEMIC SESSION :')} ${esc(sess ? sess.name : '')}</div>` : ''}
                ${!isStudioTheme && cfg.show_doc_title ? `<h2 class="rc-doc-title">${esc(reportTitle)}</h2>` : ''}
                ${!isStudioTheme ? meritRibbon : ''}
              </div>
              ${cfg.show_logo_right ? `<div class="rc-logo-box rc-logo-right">${logoR}</div>` : ''}
            </div>
          </div>

          ${studioTitleRow}

          ${isStudioTheme ? '<div class="rc-studio-profile-heading">STUDENT DETAILS</div>' : ''}
          <div class="rc-student-wrap">
            <table class="rc-student-info">${studentRowsHtml}</table>
            ${photoBlock}
          </div>

          ${studioSummaryHeading}
          ${isStudioTheme ? resultBoxHtml : ''}

          ${cfg.show_section_banner !== false ? `<div class="rc-section-banner">${esc(cfg.section_banner_text || 'Part A: Scholastic Performance')}</div>` : ''}

          <table class="rc-marks-table ${tableWideClass}">
            <thead>${theadHtml}</thead>
            <tbody>${marksRows}</tbody>
          </table>
          ${graceNoteHtml}

          ${isStudioTheme ? '' : resultBoxHtml}
          ${promotionHtml}
          ${cbseAddlHtml}
          ${isStudioTheme ? studioGradingHtml : ''}
          ${isStudioTheme ? studioLowerHtml : `${coscholasticHtml}${disc5ptHtml}${remarksHtml}`}
          ${issueDateHtml}

          ${showFooter ? `
            <div class="rc-footer-grid ${isStudioTheme ? 'rc-studio-footer' : ''}">
              <div style="flex:1;">${sigHtml}</div>
              ${qrHtml}
              ${!isStudioTheme && cfg.show_grading_scale ? `<div style="width:32%;">${gradingHtml}</div>` : ''}
            </div>
          ` : ''}
          ${(cfg.show_footer_contact && cfg.footer_contact) ? `<div class="rc-footer-contact">${esc(cfg.footer_contact)}</div>` : ''}
        </div>
      `;
    }

    function renderSubjectAnalytics(exam) {
      const panel = document.getElementById('subjectAnalyticsPanel');
      const grid = document.getElementById('subjectAnalyticsGrid');
      if (!state.config.show_subject_analytics || !exam || !exam.students.length || !exam.subjects.length) {
        panel.classList.add('hidden');
        return;
      }
      panel.classList.remove('hidden');

      const summaries = exam.students.map(st => calcStudentSummary(st, exam));
      grid.innerHTML = exam.subjects.map(subj => {
        let sumPct = 0, maxScore = 0, maxPossible = 100, averageCount = 0, passCnt = 0, failCnt = 0;
        summaries.forEach(s => {
          const r = s.rows.find(x => x.subject === subj.name)
            || (s.extraAddlRows || []).find(x => x.subject === subj.name);
          if (!r) return;
          maxPossible = r.max || 100;
          if (!r.isAbsent && maxPossible > 0) {
            sumPct += (r.obt / maxPossible) * 100;
            averageCount++;
          }
          if (r.obt > maxScore) maxScore = r.obt;
          if (r.isFail) failCnt++;
          else passCnt++;
        });
        const avgPct = averageCount ? (sumPct / averageCount) : 0;
        const barColor = avgPct >= 75 ? 'bg-emerald-500' : (avgPct >= 50 ? 'bg-indigo-500' : 'bg-amber-500');
        return `
          <div class="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div class="flex items-center justify-between gap-1">
              <span class="text-xs font-bold text-slate-800 truncate">${esc(subj.name)}</span>
              <span class="text-xs font-extrabold text-indigo-700">${avgPct.toFixed(1)}%</span>
            </div>
            <div class="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden my-1.5">
              <div class="${barColor} h-full rounded-full" style="width:${Math.min(100, avgPct)}%"></div>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-600">
              <span>High: <strong>${fmtNum(maxScore)}/${maxPossible}</strong></span>
              <span>P: <strong class="text-emerald-700">${passCnt}</strong> / F: <strong class="text-red-600">${failCnt}</strong></span>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderGradingScaleEditor() {
      const wrap = document.getElementById('gradingScaleEditor');
      wrap.innerHTML = state.config.grade_scale.map((g, idx) => `
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-2 space-y-1">
          <div class="text-[10px] font-bold text-slate-500 uppercase">Tier ${idx + 1}</div>
          <div class="flex gap-1">
            <input type="number" min="0" max="100" data-gidx="${idx}" data-gfield="min" value="${g.min}" class="w-14 border border-slate-300 rounded px-1.5 py-1 text-xs bg-white" title="Min %" />
            <input type="text" data-gidx="${idx}" data-gfield="grade" value="${esc(g.grade)}" class="flex-1 min-w-0 border border-slate-300 rounded px-1.5 py-1 text-xs bg-white" title="Grade" />
          </div>
        </div>
      `).join('');
    }

    function renderAll() {
      const sess = getActiveSession();
      const exams = getSessionExams();
      const exam = getActiveExam();
      const rankMap = computeClassRanks(exam);
      const subjectAvgMap = computeSubjectAverages(exam);
      const cfg = state.config;
      const isLocked = !!cfg.exam_locked;

      // Sync Header Lock button & Quick Grid lock badge
      const lockBtn = document.getElementById('btnToggleLockHeader');
      if (lockBtn) {
        lockBtn.textContent = isLocked ? '🔒 Exam Locked' : '🔓 Unlocked';
        lockBtn.className = isLocked
          ? 'bg-amber-400/25 hover:bg-amber-400/35 text-amber-200 border border-amber-400/50 font-semibold text-xs sm:text-sm px-2.5 py-2 rounded-lg transition cursor-pointer'
          : 'bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs sm:text-sm px-2.5 py-2 rounded-lg transition cursor-pointer';
      }
      const undoBtn = document.getElementById('btnUndo');
      if (undoBtn) undoBtn.disabled = undoStack.length === 0;
      const qLock = document.getElementById('quickGridLockNote');
      if (qLock) qLock.classList.toggle('hidden', !isLocked);

      const headerSessionSelect = document.getElementById('headerSessionSelect');
      if (headerSessionSelect) {
        headerSessionSelect.innerHTML = (state.sessions || []).map(s => `<option value="${esc(s.id)}">${esc(s.name)}${s.active ? ' • Active' : ''}</option>`).join('') || '<option value="">No session</option>';
        headerSessionSelect.value = sess?.id || '';
      }
      const headerExamContext = document.getElementById('headerExamContext');
      if (headerExamContext) headerExamContext.textContent = exam ? `${exam.name} (${exam.cls}${exam.section ? ' ' + exam.section : ''})` : 'No Exam in this session';

      if (exam && exam.students.length) {
        const summaries = exam.students.map(st => ({ st, sum: calcStudentSummary(st, exam) }));
        const total = summaries.length;
        const passed = summaries.filter(x => x.sum.status === 'PASS').length;
        const comp = summaries.filter(x => x.sum.status === 'COMPARTMENT').length;
        const failed = summaries.filter(x => x.sum.status === 'FAIL').length;
        const avgPct = summaries.reduce((acc, x) => acc + x.sum.perc, 0) / total;
        const top = [...summaries].sort((a, b) => b.sum.perc - a.sum.perc)[0];

        document.getElementById('kpiTotal').textContent = String(total);
        document.getElementById('kpiPassRate').textContent = `${passed}P • ${comp}C • ${failed}F (${Math.round((passed / total) * 100)}%)`;
        document.getElementById('kpiAvg').textContent = `${avgPct.toFixed(1)}%`;
        document.getElementById('kpiTopper').textContent = `${top.st.name} (${top.sum.perc.toFixed(1)}%)`;
      } else {
        document.getElementById('kpiTotal').textContent = '0';
        document.getElementById('kpiPassRate').textContent = '0%';
        document.getElementById('kpiAvg').textContent = '0%';
        document.getElementById('kpiTopper').textContent = '—';
      }

      renderPreflightCheck(exam);
      renderSubjectAnalytics(exam);

      const examOpts = exams.map(e => {
        const meta = [e.date, e.examPattern].filter(Boolean).join(' • ');
        return `<option value="${e.id}" ${exam && e.id === exam.id ? 'selected' : ''}>${esc(e.name)} — ${esc(e.cls)}${e.section ? ' ' + esc(e.section) : ''}${meta ? ` [${esc(meta)}]` : ''}</option>`;
      }).join('');
      document.getElementById('previewExamSelect').innerHTML = examOpts || '<option value="">No exams in session</option>';
      document.getElementById('examManageSelect').innerHTML = examOpts || '<option value="">No exams in session</option>';
      const fmtSelect = document.getElementById('previewFormatSelect');
      if (fmtSelect && exam) fmtSelect.value = getExamFormat(exam);
      document.getElementById('previewThemeSelect').value = cfg.theme || 'studio';
      document.getElementById('chkDualLayoutQuick').checked = !!cfg.dual_layout;

      const filterEl = document.getElementById('previewStudentFilter');
      if (exam && exam.students.length) {
        const opts = ['<option value="ALL">All Students (' + exam.students.length + ')</option>']
          .concat(exam.students.map(s => `<option value="${esc(s.roll_no)}" ${selectedStudentFilter === s.roll_no ? 'selected' : ''}>Roll ${esc(s.roll_no)} — ${esc(s.name)}</option>`));
        filterEl.innerHTML = opts.join('');
      } else {
        filterEl.innerHTML = '<option value="ALL">No students yet</option>';
      }

      const cardsWrap = document.getElementById('cardsContainer');
      if (!exam || !exam.students.length) {
        cardsWrap.innerHTML = `<div class="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">No students found in this exam. Go to <strong>Students &amp; Excel</strong> to add or upload results.</div>`;
      } else {
        let list = selectedStudentFilter === 'ALL' ? [...exam.students] : exam.students.filter(s => s.roll_no === selectedStudentFilter);
        if (selectedStatusFilter === 'TOP5') {
          list = list.filter(s => rankMap[s.roll_no] && rankMap[s.roll_no] <= 5).sort((a, b) => rankMap[a.roll_no] - rankMap[b.roll_no]);
        } else if (selectedStatusFilter !== 'ALL') {
          list = list.filter(s => calcStudentSummary(s, exam).status === selectedStatusFilter);
        }
        if (selectedStreamFilter && selectedStreamFilter !== 'ALL') {
          list = list.filter(st => String(st.stream || 'General').toLowerCase() === selectedStreamFilter.toLowerCase());
        }
        if (cfg.hide_left_students !== false) {
          list = list.filter(st => (st.status || 'Active') !== 'Left');
        }
        const pcBadge = document.getElementById('printPageCounterBadge');
        if (pcBadge) {
          const sheets = cfg.dual_layout ? Math.ceil(list.length / 2) : list.length;
          pcBadge.textContent = `${list.length} Student${list.length === 1 ? '' : 's'} → ${sheets} Sheet${sheets === 1 ? '' : 's'}${cfg.dual_layout ? ' (2/pg)' : ''}`;
        }
        if (!list.length) {
          cardsWrap.innerHTML = `<div class="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">No active students match the selected filter (${esc(selectedStatusFilter)}).</div>`;
        } else if (cfg.dual_layout) {
          let html = '';
          for (let i = 0; i < list.length; i += 2) {
            html += `<div class="rc-sheet dual-sheet ${cfg.show_cutline === false ? 'rc-no-cutline' : ''}"><span class="rc-dual-scissor" title="Cut line">✂</span>${renderCardHtml(list[i], exam, rankMap, subjectAvgMap)}${list[i + 1] ? renderCardHtml(list[i + 1], exam, rankMap, subjectAvgMap) : '<div></div>'}</div>`;
          }
          cardsWrap.innerHTML = html;
          applyCategoryFontScalesToRenderedCards();
          applyAutoFitToCards();
        } else {
          cardsWrap.innerHTML = list.map(st => `<div class="rc-sheet">${renderCardHtml(st, exam, rankMap, subjectAvgMap)}</div>`).join('');
          applyCategoryFontScalesToRenderedCards();
          applyAutoFitToCards();
        }
      }

      if (exam) {
        const fmt = getExamFormat(exam);
        const baseCols = ['Roll No', 'Name', "Father's Name", "Mother's Name", 'Class', 'Section', 'DOB', 'Admission No', 'Attendance', 'Remarks'];
        let subjCols;
        if (fmt === 'cbse_term1_term2') {
          subjCols = exam.subjects.flatMap(s => [`${s.name}_T1_Th`, `${s.name}_T1_Pr`, `${s.name}_T2_Th`, `${s.name}_T2_Pr`]);
        } else if (fmt === 'cbse_annual_split') {
          subjCols = exam.subjects.flatMap(s => [`${s.name}_Theory`, `${s.name}_Practical`]);
        } else {
          subjCols = cfg.multi_term_mode
            ? exam.subjects.flatMap(s => [`${s.name}_T1`, `${s.name}_T2`])
            : exam.subjects.map(s => `${s.name}_Obt`);
        }
        const cols = baseCols.concat(subjCols);
        if (fmt === 'cbse_term1_term2') cols.push('Addl_Grades');
        cols.push('Addl_Subj_Name', 'Addl_Subj_Max', 'Addl_Subj_Obt');
        document.getElementById('expectedColsBox').innerHTML = `<strong>Expected Excel/CSV Columns:</strong> ${esc(cols.join(', '))}`;

        const marksWrap = document.getElementById('subjectMarksInputs');
        const prevVals = {};
        marksWrap.querySelectorAll('input[data-subj]').forEach(inp => {
          prevVals[`${inp.dataset.subj}::${inp.dataset.part}`] = inp.value;
        });

        if (fmt === 'cbse_term1_term2') {
          document.getElementById('marksSectionLabel').textContent = 'CBSE Term 1 + Term 2 Marks (Theory + Practical per Term, or "AB")';
          marksWrap.innerHTML = exam.subjects.map(s => {
            const { thMax, prMax } = getSubjSplit(s);
            return `
              <div class="bg-slate-50 border border-slate-200 rounded-lg p-2">
                <div class="text-xs font-bold text-slate-700 mb-1.5">${esc(s.name)} <span class="font-normal text-slate-500">(${thMax}+${prMax})</span></div>
                <div class="grid grid-cols-2 gap-1.5">
                  <input type="text" data-subj="${esc(s.name)}" data-part="t1Th" data-max="${thMax}" value="${esc(prevVals[`${s.name}::t1Th`] ?? '')}" placeholder="T1 Th (/${thMax})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
                  <input type="text" data-subj="${esc(s.name)}" data-part="t1Pr" data-max="${prMax}" value="${esc(prevVals[`${s.name}::t1Pr`] ?? '')}" placeholder="T1 Pr (/${prMax})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
                  <input type="text" data-subj="${esc(s.name)}" data-part="t2Th" data-max="${thMax}" value="${esc(prevVals[`${s.name}::t2Th`] ?? '')}" placeholder="T2 Th (/${thMax})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
                  <input type="text" data-subj="${esc(s.name)}" data-part="t2Pr" data-max="${prMax}" value="${esc(prevVals[`${s.name}::t2Pr`] ?? '')}" placeholder="T2 Pr (/${prMax})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
                </div>
              </div>`;
          }).join('');
        } else if (fmt === 'cbse_annual_split') {
          document.getElementById('marksSectionLabel').textContent = 'Annual Exam Marks (Subject-Specific Theory + Practical, or "AB")';
          marksWrap.innerHTML = exam.subjects.map(s => {
            const { thMax, prMax } = getSubjSplit(s);
            return `
              <div class="bg-slate-50 border border-slate-200 rounded-lg p-2">
                <div class="text-xs font-bold text-slate-700 mb-1.5">${esc(s.name)} <span class="font-normal text-slate-500">(${thMax}+${prMax})</span></div>
                <div class="grid grid-cols-2 gap-1.5">
                  <input type="text" data-subj="${esc(s.name)}" data-part="th" data-max="${thMax}" value="${esc(prevVals[`${s.name}::th`] ?? '')}" placeholder="Theory (/${thMax})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
                  <input type="text" data-subj="${esc(s.name)}" data-part="pr" data-max="${prMax}" value="${esc(prevVals[`${s.name}::pr`] ?? '')}" placeholder="Practical (/${prMax})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
                </div>
              </div>`;
          }).join('');
        } else if (cfg.multi_term_mode) {
          document.getElementById('marksSectionLabel').textContent = `Multi-Term Marks (${cfg.term1_label} /${cfg.term1_max} + ${cfg.term2_label} /${cfg.term2_max} or "AB")`;
          marksWrap.innerHTML = exam.subjects.map(s => `
            <div class="bg-slate-50 border border-slate-200 rounded-lg p-2">
              <div class="text-xs font-bold text-slate-700 mb-1.5">${esc(s.name)}</div>
              <div class="grid grid-cols-2 gap-1.5">
                <input type="text" data-subj="${esc(s.name)}" data-part="t1" data-max="${cfg.term1_max}" value="${esc(prevVals[`${s.name}::t1`] ?? '')}" placeholder="${esc(cfg.term1_label)} (/${cfg.term1_max})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
                <input type="text" data-subj="${esc(s.name)}" data-part="t2" data-max="${cfg.term2_max}" value="${esc(prevVals[`${s.name}::t2`] ?? '')}" placeholder="${esc(cfg.term2_label)} (/${cfg.term2_max})" class="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white" />
              </div>
            </div>
          `).join('');
        } else {
          document.getElementById('marksSectionLabel').textContent = 'Subject Marks (Number ya "AB" for Absent)';
          marksWrap.innerHTML = exam.subjects.map(s => `
            <div>
              <label class="block text-xs font-medium text-slate-600 mb-1">${esc(s.name)} (Max ${s.max})</label>
              <input type="text" data-subj="${esc(s.name)}" data-part="single" data-max="${s.max}" value="${esc(prevVals[`${s.name}::single`] ?? '')}" placeholder="0–${s.max} or AB" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-sm" />
            </div>
          `).join('');
        }

        const tbody = document.getElementById('studentsTableBody');
        const q = studentSearchQuery.toLowerCase();
        ensureAllUniqueIds();
        const filteredStudents = exam.students.filter(st => !q || st.name.toLowerCase().includes(q) || st.roll_no.toLowerCase().includes(q) || (st.unique_id || '').toLowerCase().includes(q) || (st.admission_no || '').toLowerCase().includes(q));
        if (!filteredStudents.length) {
          tbody.innerHTML = '<tr><td colspan="7" class="p-4 text-center text-slate-500">No matching students found.</td></tr>';
        } else {
          tbody.innerHTML = filteredStudents.map(st => {
            const sum = calcStudentSummary(st, exam);
            const rnk = rankMap[st.roll_no];
            const badgeCls = sum.status === 'PASS' ? 'bg-emerald-100 text-emerald-800' : (sum.status === 'COMPARTMENT' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800');
            return `
              <tr class="border-b hover:bg-slate-50">
                <td class="p-2.5 font-bold text-indigo-700">${rnk ? ordinal(rnk) : '—'}</td>
                <td class="p-2.5 font-semibold">${esc(st.roll_no)}</td>
                <td class="p-2.5"><div>${esc(st.name)} ${st.photo ? '<span title="Photo attached">📷</span>' : ''} ${(st.status === 'Left') ? '<span class="ml-1 px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 text-[10px] font-bold">LEFT/TC</span>' : ''}</div><div class="text-[10px] flex flex-wrap gap-1.5 items-center">${st.unique_id ? `<span class="font-mono text-indigo-600">${esc(st.unique_id)}</span>` : ''}${st.stream ? `<span class="px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-semibold">${esc(st.stream)}</span>` : ''}</div></td>
                <td class="p-2.5">${fmtNum(sum.calcObt)} / ${fmtNum(sum.calcTot)}</td>
                <td class="p-2.5">${sum.perc.toFixed(1)}% (${esc(sum.overallGrade)})</td>
                <td class="p-2.5"><span class="px-2 py-0.5 rounded-full text-xs font-bold ${badgeCls}">${sum.status}</span></td>
                <td class="p-2.5 text-right whitespace-nowrap space-x-2">
                  <button type="button" data-action="stu-subjects" data-roll="${esc(st.roll_no)}" class="text-amber-700 hover:underline text-xs font-semibold cursor-pointer">➕ Addl</button>
                  <button type="button" data-action="edit-student" data-roll="${esc(st.roll_no)}" class="text-indigo-700 hover:underline text-xs font-semibold cursor-pointer">Edit</button>
                  <button type="button" data-action="del-student" data-roll="${esc(st.roll_no)}" class="text-red-600 hover:underline text-xs font-semibold cursor-pointer">Delete</button>
                </td>
              </tr>
            `;
          }).join('');
        }

        document.getElementById('subjectsList').innerHTML = exam.subjects.map((s, idx) => {
          const sp = getSubjSplit(s);
          const isEd = editingSubjectIdx === idx;
          const isAddl = !!s.isAdditional;
          return `
          <span class="inline-flex items-center gap-1.5 ${isEd ? 'bg-indigo-100 border-indigo-400' : (isAddl ? 'bg-amber-50 border-amber-300' : 'bg-slate-100 border-slate-300')} border text-slate-800 text-xs font-medium px-3 py-1.5 rounded-full">
            ${esc(s.name)} <span class="text-slate-500">(Max ${s.max} • Th ${sp.thMax}/Pr ${sp.prMax})</span>
            <button type="button" data-action="toggle-addl-subj" data-idx="${idx}" class="text-[10px] font-bold px-1.5 py-0.5 rounded-full cursor-pointer ${isAddl ? 'bg-amber-500 text-white' : 'bg-white text-slate-600 border border-slate-300 hover:bg-amber-100'}" title="Main / Additional toggle karein">${isAddl ? '➕ Additional' : '⭐ Main'}</button>
            <button type="button" data-action="edit-subj" data-idx="${idx}" class="text-indigo-700 font-bold hover:text-indigo-900 cursor-pointer" title="Edit Subject">✏️</button>
            <button type="button" data-action="del-subj" data-idx="${idx}" class="text-red-600 font-bold hover:text-red-800 cursor-pointer" title="Remove">×</button>
          </span>`;
        }).join('');

        // Populate Edit Active Exam form
        document.getElementById('editExName').value = exam.name || '';
        document.getElementById('editExClass').value = exam.cls || '';
        document.getElementById('editExSection').value = exam.section || '';
        document.getElementById('editExDate').value = exam.date || '';
        document.getElementById('editExType').value = exam.paperType || 'Subjective';
        document.getElementById('editExFormat').value = getExamFormat(exam);
      }

      document.getElementById('sessionsList').innerHTML = state.sessions.map(s => {
        if (editingSessionId === s.id) {
          return `
            <div class="flex items-center gap-1.5 p-2 rounded-lg border border-indigo-400 bg-indigo-50/70">
              <input type="text" data-sess-edit-input="${s.id}" value="${esc(s.name)}" class="flex-1 border border-slate-300 rounded px-2.5 py-1 text-sm bg-white" />
              <button type="button" data-action="save-sess" data-id="${s.id}" class="text-xs bg-emerald-600 text-white font-semibold px-2.5 py-1.5 rounded cursor-pointer">Save</button>
              <button type="button" data-action="cancel-sess" class="text-xs bg-slate-200 text-slate-700 font-semibold px-2 py-1.5 rounded cursor-pointer">Cancel</button>
            </div>`;
        }
        return `
          <div class="flex items-center justify-between gap-2 p-2.5 rounded-lg border ${s.active ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200'}">
            <span class="text-sm font-semibold">${esc(s.name)} ${s.active ? '<span class="text-xs text-indigo-700 ml-1">(Active)</span>' : ''}</span>
            <div class="flex items-center gap-1.5">
              ${s.active ? '' : `<button type="button" data-action="activate-sess" data-id="${s.id}" class="text-xs bg-slate-900 text-white px-2.5 py-1 rounded cursor-pointer">Set Active</button>`}
              <button type="button" data-action="edit-sess" data-id="${s.id}" class="text-xs bg-white hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold px-2 py-1 rounded cursor-pointer" title="Rename Session">✏️ Edit</button>
              ${state.sessions.length > 1 ? `<button type="button" data-action="del-sess" data-id="${s.id}" class="text-xs bg-white hover:bg-red-100 text-red-600 border border-red-200 font-semibold px-2 py-1 rounded cursor-pointer" title="Delete Session">🗑️</button>` : ''}
            </div>
          </div>`;
      }).join('');

      document.getElementById('cfgSchoolName').value = cfg.school_name;
      document.getElementById('cfgTagline').value = cfg.tagline || '';
      document.getElementById('cfgSchoolAddress').value = cfg.school_address;
      document.getElementById('cfgDocTitle').value = cfg.doc_title;
      const sbEl = document.getElementById('cfgSectionBanner');
      if (sbEl) sbEl.value = cfg.section_banner_text || 'Part A: Scholastic Performance';
      document.getElementById('cfgPromotionText').value = cfg.promotion_text || '';
      document.getElementById('cfgIssueDate').value = cfg.issue_date || '';
      document.getElementById('cfgSignatures').value = cfg.signatures;
      const fcEl = document.getElementById('cfgFooterContact');
      if (fcEl) fcEl.value = cfg.footer_contact || '';
      document.getElementById('cfgCoLabel1').value = cfg.co_label_1 || 'Health and Physical Education';
      document.getElementById('cfgCoLabel2').value = cfg.co_label_2 || 'Discipline';
      document.getElementById('cfgTerm1Label').value = cfg.term1_label || 'PT / Internal';
      document.getElementById('cfgTerm1Max').value = cfg.term1_max || 20;
      document.getElementById('cfgTerm2Label').value = cfg.term2_label || 'Term / Annual';
      document.getElementById('cfgTerm2Max').value = cfg.term2_max || 80;
      document.getElementById('cfgPrimaryColor').value = cfg.primary_color;
      document.getElementById('cfgAccentColor').value = cfg.accent_color || '#f6ad55';
      document.getElementById('cfgBorderColor').value = cfg.border_color;
      const cardBgMode = ['light', 'dark', 'custom'].includes(cfg.card_background_mode) ? cfg.card_background_mode : 'light';
      document.getElementById('cfgCardBackgroundMode').value = cardBgMode;
      document.getElementById('cfgCardBackgroundColor').value = cardBgMode === 'custom' ? (cfg.card_background_color || '#ffffff') : (cardBgMode === 'dark' ? '#172a40' : '#ffffff');
      syncCategoryColorControls();
      syncCategoryFontControl();
      document.getElementById('cfgPassingPct').value = cfg.passing_percentage;
      document.getElementById('cfgCompLimit').value = cfg.compartment_limit ?? 2;
      document.getElementById('cfgGraceMarks').value = cfg.grace_marks ?? 0;
      document.getElementById('cfgBorderWidth').value = cfg.border_width;
      document.getElementById('cfgSchoolFs').value = cfg.school_font_size;
      document.getElementById('cfgTableFs').value = cfg.table_font_size;
      const syncSlider = (id, lblId, val, unit) => {
        const el = document.getElementById(id);
        const lb = document.getElementById(lblId);
        if (el) el.value = val;
        if (lb) lb.textContent = `${val}${unit}`;
      };
      syncSlider('cfgLogoLeftSize', 'lblLogoLeftSize', cfg.logo_left_size || 74, 'px');
      syncSlider('cfgLogoRightSize', 'lblLogoRightSize', cfg.logo_right_size || 74, 'px');
      syncSlider('cfgPhotoSize', 'lblPhotoSize', cfg.photo_size || 78, 'px');
      syncSlider('cfgSigSize', 'lblSigSize', cfg.sig_size || 40, 'px');
      syncSlider('cfgWatermarkSize', 'lblWatermarkSize', cfg.watermark_size || 320, 'px');
      syncSlider('cfgWatermarkOpacity', 'lblWatermarkOpacity', cfg.watermark_opacity ?? 9, '%');
      syncSlider('cfgWatermarkTop', 'lblWatermarkTop', cfg.watermark_top ?? 56, '%');
      syncSlider('cfgGradeScaleFs', 'lblGradeScaleFs', cfg.grade_scale_fs || 9.5, 'px');
      syncSlider('cfgResultScale', 'lblResultScale', cfg.result_box_scale || 100, '%');
      syncSlider('cfgOuterBorderSlider', 'lblOuterBorderW', cfg.border_width ?? 2, 'px');
      syncSlider('cfgInnerBorderSlider', 'lblInnerBorderW', cfg.inner_border_width ?? 2, 'px');
      syncSlider('cfgInfoFsSlider', 'lblInfoFs', cfg.info_font_size || 12, 'px');
      syncSlider('cfgCardPadSlider', 'lblCardPad', cfg.card_padding ?? 18, 'px');
      syncSlider('cfgSchoolFsSlider', 'lblSchoolFsSlider', cfg.school_font_size || 26, 'px');
      syncSlider('cfgTaglineFs', 'lblTaglineFs', cfg.tagline_fs || 10.5, 'px');
      syncSlider('cfgAddressFs', 'lblAddressFs', cfg.address_fs || 10, 'px');
      syncSlider('cfgSessionFs', 'lblSessionFs', cfg.session_fs || 11.5, 'px');
      syncSlider('cfgTitleFs', 'lblTitleFs', cfg.title_fs || 15.5, 'px');
      syncSlider('cfgTableFsSlider', 'lblTableFsSlider', cfg.table_font_size || 11, 'px');
      syncSlider('cfgBannerFs', 'lblBannerFs', cfg.banner_fs || 12, 'px');
      syncSlider('cfgCoschFs', 'lblCoschFs', cfg.cosch_fs || 11, 'px');
      syncSlider('cfgRemarksFs', 'lblRemarksFs', cfg.remarks_fs || 12, 'px');
      syncSlider('cfgSigLabelFs', 'lblSigLabelFs', cfg.sig_label_fs || 9.5, 'px');
      syncSlider('cfgFooterContactFs', 'lblFooterContactFs', cfg.footer_contact_fs || 9.5, 'px');
      const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      setVal('cfgSessionPrefix', cfg.session_prefix ?? 'ACADEMIC SESSION :');
      setVal('cfgRemarksPrefix', cfg.remarks_prefix ?? "Class Teacher's Remarks :");
      setVal('cfgIssuePrefix', cfg.issue_prefix ?? 'Date of Issue :');
      setVal('cfgQrLabel', cfg.qr_label ?? 'STUDENT RESULT');
      setVal('cfgCoHeading', cfg.co_heading ?? 'Co-Scholastic Areas (A–C) Grading Scale');
      const lbgEl = document.getElementById('cfgLogoBgColor');
      if (lbgEl) lbgEl.value = cfg.logo_bg_color || '#ffffff';
      const thumbMap = [
        ['prevLogoLeft', state.logos.left],
        ['prevLogoRight', state.logos.right],
        ['prevSigTeacher', state.logos.sigTeacher],
        ['prevSigPrincipal', state.logos.sigPrincipal],
        ['prevStamp', state.logos.stamp],
        ['prevPhoto', state.logos.photo],
        ['prevWatermark', state.logos.watermark]
      ];
      for (const [imgId, src] of thumbMap) {
        const imgEl = document.getElementById(imgId);
        if (!imgEl) continue;
        if (src) { imgEl.src = src; imgEl.classList.remove('hidden'); }
        else { imgEl.src = ''; imgEl.classList.add('hidden'); }
      }

      document.querySelectorAll('input[data-toggle]').forEach(chk => {
        chk.checked = !!cfg[chk.dataset.toggle];
      });
      document.querySelectorAll('input[data-qr-info]').forEach(chk => {
        chk.checked = cfg.qr_info_fields?.[chk.dataset.qrInfo] !== false;
      });
      renderGradingScaleEditor();
      renderQuickGrid(exam, isLocked);
      if (typeof renderTestsDirectory === 'function') renderTestsDirectory();
      if (typeof populatePromoteDropdown === 'function') populatePromoteDropdown();
      if (typeof populateDossierSelectors === 'function') populateDossierSelectors();
      updateStorageMeter();
    }

    function renderQuickGrid(exam, isLocked) {
      const thead = document.getElementById('quickGridHead');
      const tbody = document.getElementById('quickGridBody');
      if (!thead || !tbody) return;
      if (!exam || !exam.students.length || !exam.subjects.length) {
        thead.innerHTML = '';
        tbody.innerHTML = '<tr><td class="p-3 text-slate-500">Add students and subjects to use the Quick Marks Grid.</td></tr>';
        return;
      }
      const fmt = getExamFormat(exam);
      const multi = !!state.config.multi_term_mode;
      let th = '<tr class="bg-slate-100 text-slate-700 uppercase"><th class="p-2 border">Roll</th><th class="p-2 border">Student</th>';
      exam.subjects.forEach(subj => {
        const { thMax, prMax } = getSubjSplit(subj);
        if (fmt === 'cbse_term1_term2') {
          th += `<th class="p-2 border text-center">${esc(subj.name)}<br><span class="text-[10px] font-normal">T1(${thMax}+${prMax}) • T2(${thMax}+${prMax})</span></th>`;
        } else if (fmt === 'cbse_annual_split') {
          th += `<th class="p-2 border text-center">${esc(subj.name)}<br><span class="text-[10px] font-normal">Th(${thMax}) + Pr(${prMax})</span></th>`;
        } else if (multi) {
          th += `<th class="p-2 border text-center">${esc(subj.name)}<br><span class="text-[10px] font-normal">(${state.config.term1_max} + ${state.config.term2_max})</span></th>`;
        } else {
          th += `<th class="p-2 border text-center">${esc(subj.name)} (/${subj.max})</th>`;
        }
      });
      th += '</tr>';
      thead.innerHTML = th;

      tbody.innerHTML = exam.students.map(st => {
        let tr = `<tr class="border-b hover:bg-slate-50"><td class="p-1.5 border font-bold">${esc(st.roll_no)}</td><td class="p-1.5 border font-medium whitespace-nowrap">${esc(st.name)}</td>`;
        exam.subjects.forEach(subj => {
          const { thMax, prMax } = getSubjSplit(subj);
          if (fmt === 'cbse_term1_term2') {
            const cm = st.cbseTermMarks?.[subj.name] || {};
            tr += `<td class="p-1 border"><div class="flex gap-0.5 justify-center">
              <input ${isLocked ? 'disabled' : ''} title="T1 Theory" type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="t1Th" data-qmax="${thMax}" value="${esc(cm.t1Th ?? '')}" class="w-10 border border-slate-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" />
              <input ${isLocked ? 'disabled' : ''} title="T1 Practical" type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="t1Pr" data-qmax="${prMax}" value="${esc(cm.t1Pr ?? '')}" class="w-10 border border-slate-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" />
              <input ${isLocked ? 'disabled' : ''} title="T2 Theory" type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="t2Th" data-qmax="${thMax}" value="${esc(cm.t2Th ?? '')}" class="w-10 border border-indigo-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" />
              <input ${isLocked ? 'disabled' : ''} title="T2 Practical" type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="t2Pr" data-qmax="${prMax}" value="${esc(cm.t2Pr ?? '')}" class="w-10 border border-indigo-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" />
            </div></td>`;
          } else if (fmt === 'cbse_annual_split') {
            const sm = st.splitMarks?.[subj.name] || {};
            tr += `<td class="p-1 border"><div class="flex gap-1 justify-center">
              <input ${isLocked ? 'disabled' : ''} title="Theory" type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="th" data-qmax="${thMax}" value="${esc(sm.th ?? '')}" class="w-12 border border-slate-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" />
              <input ${isLocked ? 'disabled' : ''} title="Practical" type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="pr" data-qmax="${prMax}" value="${esc(sm.pr ?? '')}" class="w-12 border border-slate-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" />
            </div></td>`;
          } else if (multi) {
            const t1 = st.termMarks?.[subj.name]?.t1 ?? '';
            const t2 = st.termMarks?.[subj.name]?.t2 ?? '';
            tr += `<td class="p-1 border"><div class="flex gap-1 justify-center"><input ${isLocked ? 'disabled' : ''} type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="t1" data-qmax="${state.config.term1_max}" value="${esc(t1)}" class="w-12 border border-slate-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" /><input ${isLocked ? 'disabled' : ''} type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="t2" data-qmax="${state.config.term2_max}" value="${esc(t2)}" class="w-12 border border-slate-300 rounded px-1 py-0.5 text-center disabled:bg-slate-100" /></div></td>`;
          } else {
            const val = st.marks?.[subj.name] ?? '';
            tr += `<td class="p-1 border text-center"><input ${isLocked ? 'disabled' : ''} type="text" data-qroll="${esc(st.roll_no)}" data-qsubj="${esc(subj.name)}" data-qpart="single" data-qmax="${subj.max}" value="${esc(val)}" class="w-16 border border-slate-300 rounded px-1.5 py-0.5 text-center disabled:bg-slate-100" /></td>`;
          }
        });
        tr += '</tr>';
        return tr;
      }).join('');
    }

    // Grading scale live editing
    document.getElementById('gradingScaleEditor').addEventListener('change', e => {
      const inp = e.target;
      if (inp.dataset.gidx === undefined) return;
      const idx = Number(inp.dataset.gidx);
      const field = inp.dataset.gfield;
      if (field === 'min') state.config.grade_scale[idx].min = Number(inp.value) || 0;
      else state.config.grade_scale[idx].grade = inp.value.trim() || 'E';
      persistState();
      renderAll();
      showToast('Grading scale updated');
    });

    document.getElementById('btnResetGradingScale').addEventListener('click', () => {
      state.config.grade_scale = JSON.parse(JSON.stringify(DEFAULT_GRADE_SCALE));
      persistState();
      renderAll();
      showToast('CBSE 8-Point Grading Scale restored');
    });

    // Clear All Students Modal
    document.getElementById('btnOpenClearStudents').addEventListener('click', () => {
      document.getElementById('clearModal').classList.remove('hidden');
    });
    document.getElementById('btnCancelClear').addEventListener('click', () => {
      document.getElementById('clearModal').classList.add('hidden');
    });
    document.getElementById('btnConfirmClear').addEventListener('click', () => {
      if (state.config.exam_locked) { document.getElementById('clearModal').classList.add('hidden'); showToast('🔒 Exam is locked! Unlock first.'); return; }
      const exam = getActiveExam();
      if (exam) {
        pushUndo();
        exam.students = [];
        selectedStudentFilter = 'ALL';
        persistState();
        renderAll();
      }
      document.getElementById('clearModal').classList.add('hidden');
      showToast('All student records cleared');
    });

    // Auto-Fill Smart Remarks for all students in active exam
    document.getElementById('btnAutoFillAllRemarks').addEventListener('click', () => {
      if (state.config.exam_locked) { showToast('🔒 Exam is locked! Unlock first.'); return; }
      const exam = getActiveExam();
      if (!exam || !exam.students.length) return;
      pushUndo();
      exam.students.forEach(st => {
        const sum = calcStudentSummary(st, exam);
        st.remarks = generateSmartRemark(st, sum);
      });
      persistState();
      renderAll();
      showToast(`Smart remarks generated for ${exam.students.length} students!`);
    });

    // Instant live toggle binding
    document.querySelectorAll('input[data-toggle]').forEach(chk => {
      chk.addEventListener('change', () => {
        state.config[chk.dataset.toggle] = chk.checked;
        persistState();
        renderAll();
      });
    });

    document.querySelectorAll('input[data-qr-info]').forEach(chk => {
      chk.addEventListener('change', () => {
        state.config.qr_info_fields = { ...DEFAULT_STATE.config.qr_info_fields, ...(state.config.qr_info_fields || {}) };
        state.config.qr_info_fields[chk.dataset.qrInfo] = chk.checked;
        persistState();
        renderAll();
      });
    });

    document.getElementById('btnAllTogglesOn').addEventListener('click', () => {
      document.querySelectorAll('input[data-toggle]').forEach(chk => {
        if (chk.dataset.toggle !== 'add_subj_to_total') state.config[chk.dataset.toggle] = true;
      });
      persistState();
      renderAll();
      showToast('All card elements enabled');
    });

    document.getElementById('btnMinimalToggles').addEventListener('click', () => {
      const keepOn = new Set([
        'show_logo_left', 'show_address', 'show_session_badge', 'show_doc_title',
        'show_father', 'show_roll_no', 'show_sno', 'show_subject_grade',
        'show_result_box', 'show_percentage', 'show_total_marks', 'show_overall_grade',
        'show_result_status', 'show_signatures', 'auto_fit_print'
      ]);
      document.querySelectorAll('input[data-toggle]').forEach(chk => {
        state.config[chk.dataset.toggle] = keepOn.has(chk.dataset.toggle);
      });
      persistState();
      renderAll();
      showToast('Clean Minimal toggles applied');
    });

    // Sidebar tabs and responsive mobile drawer
    const appSidebar = document.getElementById('appSidebar');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');
    const sidebarToggle = document.getElementById('btnToggleSidebar');

    function closeSidebar() {
      appSidebar?.classList.remove('is-open');
      sidebarBackdrop?.classList.remove('is-open');
      sidebarToggle?.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('sidebar-open');
    }

    sidebarToggle?.addEventListener('click', () => {
      const shouldOpen = !appSidebar?.classList.contains('is-open');
      appSidebar?.classList.toggle('is-open', shouldOpen);
      sidebarBackdrop?.classList.toggle('is-open', shouldOpen);
      sidebarToggle.setAttribute('aria-expanded', String(shouldOpen));
      document.body.classList.toggle('sidebar-open', shouldOpen);
    });
    sidebarBackdrop?.addEventListener('click', closeSidebar);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeSidebar();
    });

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(tab => {
          const on = tab.dataset.tab === activeTab;
          tab.classList.toggle('is-active', on);
          tab.setAttribute('aria-selected', String(on));
        });
        document.querySelectorAll('.tab-panel').forEach(panel => {
          panel.classList.toggle('hidden', panel.id !== 'tab-' + activeTab);
        });
        closeSidebar();
      });
    });

    function triggerPrint() {
      if (activeTab !== 'preview') document.querySelector('.tab-btn[data-tab="preview"]').click();
      applyAutoFitToCards();
      setTimeout(() => window.print(), 120);
    }
    document.getElementById('btnQuickPrint').addEventListener('click', triggerPrint);
    document.getElementById('btnPrintCards').addEventListener('click', triggerPrint);

    document.getElementById('btnExportClassExcel').addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam || !exam.students.length) {
        showToast('No students to export');
        return;
      }
      const rankMap = computeClassRanks(exam);
      const rows = exam.students.map(st => {
        const sum = calcStudentSummary(st, exam);
        const obj = {
          Rank: rankMap[st.roll_no] || '',
          'Roll No': st.roll_no,
          Name: st.name,
          "Father's Name": st.father_name || '',
          Class: st.section ? `${st.class} - ${st.section}` : st.class
        };
        sum.rows.forEach(r => { obj[`${r.subject} (${r.max})`] = r.displayObt; });
        obj['Total Obtained'] = Number(fmtNum(sum.calcObt));
        obj['Max Total'] = Number(fmtNum(sum.calcTot));
        obj['Percentage'] = Number(sum.perc.toFixed(2));
        obj['Grade'] = sum.overallGrade;
        obj['Result'] = sum.status;
        return obj;
      });
      if (window.XLSX) {
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Class_Results');
        XLSX.writeFile(wb, `${exam.name.replace(/\s+/g, '_')}_Summary.xlsx`);
        showToast('Class result Excel downloaded!');
      } else {
        showToast('Excel library unavailable offline');
      }
    });

    // Bulk Photo Auto-Match Upload (WebP Compressed)
    document.getElementById('bulkPhotosInput').addEventListener('change', e => {
      const files = Array.from(e.target.files || []);
      const exam = getActiveExam();
      const statusEl = document.getElementById('bulkPhotoStatus');
      if (!files.length || !exam) return;

      let processed = 0, matched = 0, unmatched = 0;
      files.forEach(file => {
        const base = file.name.replace(/\.[^.]+$/, '').trim().toLowerCase();
        const student = exam.students.find(st =>
          st.roll_no.trim().toLowerCase() === base ||
          (st.admission_no && st.admission_no.trim().toLowerCase() === base) ||
          (st.unique_id && st.unique_id.trim().toLowerCase() === base)
        );
        if (!student) {
          unmatched++;
          processed++;
          if (processed === files.length) {
            statusEl.textContent = `✅ Matched ${matched} photos (${unmatched} unmatched)`;
            showToast(`Matched ${matched} student photos`);
          }
          return;
        }
        compressImageToDataUrl(file, 220, false, dataUrl => {
          student.photo = dataUrl;
          matched++;
          processed++;
          if (processed === files.length) {
            persistState();
            renderAll();
            statusEl.textContent = `✅ Matched ${matched} photos (${unmatched} unmatched)`;
            showToast(`Matched ${matched} student photos!`);
          }
        });
      });
    });

    document.getElementById('previewExamSelect').addEventListener('change', e => {
      state.activeExamId = e.target.value;
      selectedStudentFilter = 'ALL';
      persistState();
      renderAll();
    });
    document.getElementById('examManageSelect').addEventListener('change', e => {
      state.activeExamId = e.target.value;
      selectedStudentFilter = 'ALL';
      persistState();
      renderAll();
    });
    document.getElementById('previewStudentFilter').addEventListener('change', e => {
      selectedStudentFilter = e.target.value;
      renderAll();
    });
    document.getElementById('previewFormatSelect').addEventListener('change', e => {
      const exam = getActiveExam();
      if (!exam) return;
      pushUndo();
      exam.reportFormat = e.target.value;
      persistState();
      renderAll();
      showToast('Report format switched!');
    });
    document.getElementById('previewThemeSelect').addEventListener('change', e => {
      state.config.theme = e.target.value;
      persistState();
      renderAll();
    });
    document.getElementById('chkDualLayoutQuick').addEventListener('change', e => {
      state.config.dual_layout = e.target.checked;
      persistState();
      renderAll();
    });
    document.getElementById('studentSearchInput').addEventListener('input', e => {
      studentSearchQuery = e.target.value.trim();
      renderAll();
    });

    document.getElementById('btnAddSession').addEventListener('click', () => {
      const inp = document.getElementById('newSessionInput');
      const name = inp.value.trim();
      if (!name) return;
      if (state.sessions.some(s => String(s.name || '').trim().toLowerCase() === name.toLowerCase())) {
        showToast('🛡️ Duplicate Session prevented — ye session pehle se maujood hai!');
        return;
      }
      state.sessions.unshift({ id: 'sess_' + Date.now(), name, active: false });
      inp.value = '';
      persistState();
      renderAll();
      showToast(`Session "${name}" created`);
    });

    document.getElementById('sessionsList').addEventListener('click', e => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const act = btn.dataset.action;
      const id = btn.dataset.id;
      if (act === 'activate-sess') {
        state.sessions.forEach(s => { s.active = (s.id === id); });
        selectedStudentFilter = 'ALL';
        persistState();
        renderAll();
        showToast('Active session switched');
      } else if (act === 'edit-sess') {
        editingSessionId = id;
        renderAll();
      } else if (act === 'cancel-sess') {
        editingSessionId = null;
        renderAll();
      } else if (act === 'save-sess') {
        const inp = document.querySelector(`input[data-sess-edit-input="${id}"]`);
        const newName = inp ? inp.value.trim() : '';
        if (!newName) { showToast('Session name cannot be empty'); return; }
        if (state.sessions.some(s => s.id !== id && s.name.toLowerCase() === newName.toLowerCase())) {
          showToast('Another session already has this name');
          return;
        }
        pushUndo();
        const target = state.sessions.find(s => s.id === id);
        if (target) target.name = newName;
        editingSessionId = null;
        persistState();
        renderAll();
        showToast(`Session renamed to "${newName}"`);
      } else if (act === 'del-sess') {
        if (state.sessions.length <= 1) { showToast('At least one session is required'); return; }
        const deleteTarget = state.sessions.find(s => s.id === id);
        const examsToDelete = state.exams.filter(ex => ex.sessionId === id).length;
        if (!confirm(`Delete academic session "${deleteTarget?.name || ''}" and its ${examsToDelete} exam(s)? This will permanently remove its marks and report cards.`)) return;
        pushUndo();
        const wasActive = deleteTarget?.active;
        state.sessions = state.sessions.filter(s => s.id !== id);
        state.exams = state.exams.filter(ex => ex.sessionId !== id);
        if (state.activeExamBySession) delete state.activeExamBySession[id];
        if (wasActive && state.sessions.length) state.sessions[0].active = true;
        selectedStudentFilter = 'ALL';
        persistState();
        renderAll();
        showToast('Session deleted');
      }
    });

    document.getElementById('headerSessionSelect')?.addEventListener('change', e => {
      const targetId = e.target.value;
      const targetSession = state.sessions.find(s => s.id === targetId);
      if (!targetSession) return;
      state.sessions.forEach(s => { s.active = s.id === targetId; });
      selectedStudentFilter = 'ALL';
      selectedStatusFilter = 'ALL';
      selectedStreamFilter = 'ALL';
      persistState();
      renderAll();
      showToast(`Active session: ${targetSession.name}`);
    });

    document.getElementById('btnHeaderManageSessions')?.addEventListener('click', () => {
      document.querySelector('.tab-btn[data-tab="exams"]')?.click();
      setTimeout(() => {
        document.querySelector('#examsCatPills button[data-ecat="sessions"]')?.click();
        document.getElementById('sessionManagementCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    });

    document.getElementById('editExamForm').addEventListener('submit', e => {
      e.preventDefault();
      const exam = getActiveExam();
      if (!exam) return;
      pushUndo();
      exam.name = document.getElementById('editExName').value.trim() || exam.name;
      exam.cls = document.getElementById('editExClass').value.trim() || exam.cls;
      exam.section = document.getElementById('editExSection').value.trim();
      exam.date = document.getElementById('editExDate').value || exam.date;
      exam.paperType = document.getElementById('editExType').value || 'Subjective';
      exam.reportFormat = document.getElementById('editExFormat').value || 'standard';
      persistState();
      renderAll();
      showToast(`Updated exam "${exam.name}"!`);
    });

    document.getElementById('btnDeleteActiveExam').addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam) return;
      if (state.exams.length <= 1) { showToast('At least one exam must remain'); return; }
      pushUndo();
      state.exams = state.exams.filter(ex => ex.id !== exam.id);
      state.activeExamId = state.exams[0]?.id || '';
      selectedStudentFilter = 'ALL';
      editingSubjectIdx = null;
      persistState();
      renderAll();
      showToast(`Deleted exam "${exam.name}"`);
    });

    const EXAM_PATTERN_BLUEPRINTS = {
      'JEE Main': { type: 'Objective', fmt: 'standard', bp: 'Physics:100, Chemistry:100, Mathematics:100' },
      'NEET': { type: 'Objective', fmt: 'standard', bp: 'Physics:180, Chemistry:180, Botany:180, Zoology:180' },
      'NEET UG': { type: 'Objective', fmt: 'standard', bp: 'Physics:180, Chemistry:180, Botany:180, Zoology:180' },
      'JEE Advanced': { type: 'Objective', fmt: 'standard', bp: 'Physics:120, Chemistry:120, Mathematics:120' },
      'Olympiad': { type: 'Objective', fmt: 'standard', bp: 'Mathematics:50, Science:50, Reasoning:50' },
      'School Board': { type: 'Subjective', fmt: 'cbse_annual_split', bp: 'English:80+20, Physics:70+30, Chemistry:70+30, Mathematics:80+20' },
      'Other': { type: 'Objective', fmt: 'standard', bp: 'Physics:100, Chemistry:100, Mathematics:100' }
    };

    document.getElementById('exPattern')?.addEventListener('change', e => {
      const val = e.target.value;
      const customWrap = document.getElementById('exPatternCustomWrap');
      if (customWrap) customWrap.classList.toggle('hidden', val !== 'Other');
      const preset = EXAM_PATTERN_BLUEPRINTS[val];
      if (preset) {
        document.getElementById('exType').value = preset.type;
        document.getElementById('exFormat').value = preset.fmt;
        const bpEl = document.getElementById('exSubjectsBlueprint');
        if (bpEl) bpEl.value = preset.bp;
      }
    });

    function parseSubjectsBlueprint(str) {
      const items = String(str || '').split(/[,\n]+/).map(s => s.trim()).filter(Boolean);
      const out = [];
      for (const item of items) {
        const parts = item.split(':');
        const name = (parts[0] || '').trim();
        if (!name) continue;
        const spec = (parts[1] || '100').trim();
        if (spec.includes('+')) {
          const [thStr, prStr] = spec.split('+');
          const th = Math.max(0, Number(thStr) || 80);
          const pr = Math.max(0, Number(prStr) || 20);
          out.push({ name, max: th + pr, theoryMax: th, pracMax: pr, max_theory: th, max_practical: pr });
        } else {
          const m = Math.max(1, Number(spec) || 100);
          out.push({ name, max: m, theoryMax: m, pracMax: 0, max_theory: m, max_practical: 0 });
        }
      }
      if (!out.length) {
        return [
          { name: 'Physics', max: 100, theoryMax: 100, pracMax: 0 },
          { name: 'Chemistry', max: 100, theoryMax: 100, pracMax: 0 },
          { name: 'Mathematics', max: 100, theoryMax: 100, pracMax: 0 }
        ];
      }
      return out;
    }

    document.getElementById('examForm').addEventListener('submit', e => {
      e.preventDefault();
      const sess = getActiveSession();
      if (!sess) return;
      const baseName = document.getElementById('exName').value.trim();
      const rawClasses = document.getElementById('exClass').value.split(',').map(s => s.trim()).filter(Boolean);
      const defaultSec = document.getElementById('exSection').value.trim();
      const testDate = document.getElementById('exDate').value || new Date().toISOString().slice(0, 10);
      const paperType = document.getElementById('exType').value;
      const rawFmt = document.getElementById('exFormat').value || 'standard';
      const customFormatLabel = rawFmt === 'manual' ? (document.getElementById('exFormatCustom')?.value.trim() || 'Manual Custom') : '';
      const reportFormat = rawFmt === 'manual' ? (document.getElementById('exFormatManualSplit')?.checked ? 'cbse_annual_split' : 'standard') : rawFmt;
      const patSel = document.getElementById('exPattern')?.value || 'JEE Main';
      const examPattern = patSel === 'Other' ? (document.getElementById('exPatternCustom')?.value.trim() || 'Custom Test') : patSel;
      const blueprintSubjects = parseSubjectsBlueprint(document.getElementById('exSubjectsBlueprint')?.value);

      const createdIds = [];
      let dupSkipped = 0;
      let firstExistingId = null;
      rawClasses.forEach((clsToken, idx) => {
        let clsName = clsToken;
        let secName = defaultSec;
        if (!secName && clsToken.includes('-')) {
          const splitIdx = clsToken.lastIndexOf('-');
          const maybeSec = clsToken.slice(splitIdx + 1).trim();
          if (maybeSec.length <= 6) {
            clsName = clsToken.slice(0, splitIdx).trim();
            secName = maybeSec;
          }
        }
        // 🛡️ Anti-Duplicate Test Check (Same Session + Name + Class + Section + Date)
        const dupEx = state.exams.find(ex =>
          ex.sessionId === sess.id &&
          String(ex.name || '').trim().toLowerCase() === baseName.toLowerCase() &&
          normClsKey(ex.cls) === normClsKey(clsName) &&
          normClsKey(ex.section) === normClsKey(secName) &&
          String(ex.date || '') === String(testDate || '')
        );
        if (dupEx) {
          dupSkipped++;
          if (!firstExistingId) firstExistingId = dupEx.id;
          return;
        }
        const newEx = {
          id: 'exam_' + Date.now() + '_' + idx,
          sessionId: sess.id,
          name: baseName,
          cls: clsName,
          section: secName,
          date: testDate,
          paperType,
          examPattern,
          reportFormat,
          customFormatLabel,
          subjects: JSON.parse(JSON.stringify(blueprintSubjects)),
          students: []
        };
        state.exams.unshift(newEx);
        createdIds.push(newEx.id);
      });
      if (createdIds.length) state.activeExamId = createdIds[0];
      else if (firstExistingId) {
        state.activeExamId = firstExistingId;
        renderAll();
        showToast(`🛡️ Duplicate prevented! "${baseName}" is date par pehle se exist karta hai — wahi open kar diya.`);
        setTimeout(() => document.getElementById('activeTestWorkspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
        return;
      }
      e.target.reset();
      document.getElementById('exPatternCustomWrap')?.classList.add('hidden');
      document.getElementById('exFormatCustomWrap')?.classList.add('hidden');
      const exDateEl = document.getElementById('exDate');
      if (exDateEl) exDateEl.value = new Date().toISOString().slice(0, 10);
      loadPresetIntoBuilderRows(EXAM_PATTERN_BLUEPRINTS['JEE Main'].bp);
      persistState();
      renderAll();
      const dupNote = dupSkipped > 0 ? ` (🛡️ ${dupSkipped} duplicate skipped)` : '';
      showToast(createdIds.length > 1 ? `✨ ${createdIds.length} class tests generated & opened!${dupNote}` : `✨ Test "${baseName}" generated & opened!${dupNote}`);
      setTimeout(() => {
        document.getElementById('activeTestWorkspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    });

    function deleteExamById(examId) {
      const target = (state.exams || []).find(ex => ex.id === examId);
      if (!target) return;
      if ((state.exams || []).length <= 1) {
        showToast('Kam se kam 1 test hona zaroori hai.');
        return;
      }
      const clsLabel = `${target.cls || ''}${target.section ? ' - ' + target.section : ''}`;
      if (!confirm(`"${target.name}" (${clsLabel}) aur iska result delete karein?\n\n(Baaki tests aur Student Master data bilkul safe rahega.)`)) return;
      pushUndo();
      state.exams = state.exams.filter(ex => ex.id !== examId);
      if (state.activeExamId === examId) {
        const sess = getActiveSession();
        const sameSess = state.exams.find(ex => !sess || ex.sessionId === sess.id);
        state.activeExamId = sameSess ? sameSess.id : (state.exams[0]?.id || '');
      }
      selectedStudentFilter = 'ALL';
      editingSubjectIdx = null;
      persistState();
      renderAll();
      showToast(`🗑️ "${target.name}" (${clsLabel}) deleted!`);
    }

    function renderTestsDirectory() {
      if (typeof renderActiveTestWorkspace === "function") renderActiveTestWorkspace();
      if (typeof renderStudentMasterDbTable === "function") renderStudentMasterDbTable();
      const tbody = document.getElementById('testsDirectoryTbody');
      if (!tbody) return;
      const sess = getActiveSession();
      const sessExams = (state.exams || []).filter(ex => !sess || ex.sessionId === sess.id);

      // Populate Class Filter dropdown cleanly
      const clsSel = document.getElementById('testsDirClassFilter');
      if (clsSel) {
        const prevVal = clsSel.value || 'ALL';
        const classes = Array.from(new Set(sessExams.map(ex => `${ex.cls || ''}${ex.section ? ' - ' + ex.section : ''}`).filter(Boolean))).sort();
        clsSel.innerHTML = `<option value="ALL">All Classes (${classes.length})</option>` + classes.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        if (classes.includes(prevVal)) clsSel.value = prevVal;
      }

      const clsFilter = clsSel ? clsSel.value : 'ALL';
      const q = (document.getElementById('testsDirSearch')?.value || '').trim().toLowerCase();
      const list = sessExams
        .filter(ex => testsDirModeFilter === 'ALL' || (ex.paperType || 'Subjective') === testsDirModeFilter)
        .filter(ex => clsFilter === 'ALL' || `${ex.cls || ''}${ex.section ? ' - ' + ex.section : ''}` === clsFilter)
        .filter(ex => !q || `${ex.name} ${ex.cls} ${ex.section} ${ex.date || ''} ${ex.examPattern || ''} ${ex.paperType || ''}`.toLowerCase().includes(q))
        .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="px-3 py-4 text-center text-slate-400">No matching tests found.</td></tr>';
        return;
      }
      tbody.innerHTML = list.map(ex => {
        const isAct = ex.id === state.activeExamId;
        return `
          <tr class="${isAct ? 'bg-indigo-50/70' : 'bg-white hover:bg-slate-50'}">
            <td class="px-3 py-2 font-mono text-slate-600 whitespace-nowrap">${esc(ex.date || '—')}</td>
            <td class="px-3 py-2 font-bold text-slate-900">${esc(ex.name)} ${isAct ? '<span class="ml-1 text-[10px] bg-indigo-600 text-white px-1.5 py-0.5 rounded-full">Active</span>' : ''}</td>
            <td class="px-3 py-2 font-semibold text-slate-700">${esc(ex.cls)}${ex.section ? ' - ' + esc(ex.section) : ''}</td>
            <td class="px-3 py-2"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${ex.paperType === 'Objective' ? 'bg-amber-100 text-amber-900' : 'bg-sky-100 text-sky-900'}">${esc(ex.examPattern || ex.paperType || 'Standard')}</span></td>
            <td class="px-3 py-2 text-slate-600">${(ex.subjects || []).map(s => s.name).join(', ')}</td>
            <td class="px-3 py-2 font-bold text-indigo-700">${(ex.students || []).length}</td>
            <td class="px-3 py-2 text-right whitespace-nowrap space-x-1">
              <button type="button" data-open-exam="${esc(ex.id)}" class="text-[11px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-2 py-1 rounded-md cursor-pointer">📂 Open</button>
              <button type="button" data-cards-exam="${esc(ex.id)}" class="text-[11px] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-2 py-1 rounded-md cursor-pointer" title="View Report Cards">👁️ Cards</button>
              <button type="button" data-delete-exam="${esc(ex.id)}" class="text-[11px] bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 font-semibold px-2 py-1 rounded-md cursor-pointer" title="Delete Test">🗑️</button>
            </td>
          </tr>
        `;
      }).join('');
    }

    document.getElementById('testsDirSearch')?.addEventListener('input', renderTestsDirectory);
    document.getElementById('testsDirClassFilter')?.addEventListener('change', renderTestsDirectory);
    document.getElementById('testsDirModePills')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-tmode]');
      if (!btn) return;
      testsDirModeFilter = btn.dataset.tmode;
      document.querySelectorAll('#testsDirModePills .tmode-pill').forEach(b => {
        const on = b.dataset.tmode === testsDirModeFilter;
        b.className = on
          ? 'tmode-pill bg-slate-900 text-white px-2.5 py-1 rounded-full cursor-pointer'
          : 'tmode-pill bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-full cursor-pointer';
      });
      renderTestsDirectory();
    });

    document.getElementById('testsDirectoryTbody')?.addEventListener('click', e => {
      const delBtn = e.target.closest('button[data-delete-exam]');
      if (delBtn) {
        deleteExamById(delBtn.dataset.deleteExam);
        return;
      }
      const cardsBtn = e.target.closest('button[data-cards-exam]');
      if (cardsBtn) {
        state.activeExamId = cardsBtn.dataset.cardsExam;
        selectedStudentFilter = 'ALL';
        persistState();
        renderAll();
        document.querySelector('.tab-btn[data-tab="preview"]')?.click();
        return;
      }
      const btn = e.target.closest('button[data-open-exam]');
      if (!btn) return;
      state.activeExamId = btn.dataset.openExam;
      selectedStudentFilter = 'ALL';
      persistState();
      renderAll();
      showToast('📂 Test opened in Workspace!');
      // Ensure workspace category is visible if filtered
      document.querySelector('#examsCatPills button[data-ecat="all"]')?.click();
      setTimeout(() => {
        document.getElementById('activeTestWorkspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    });

    document.getElementById('btnWsDeleteTest')?.addEventListener('click', () => {
      const exam = getActiveExam();
      if (exam) deleteExamById(exam.id);
    });

    // Category Switcher for Tests & Workspace
    document.getElementById('examsCatPills')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-ecat]');
      if (!btn) return;
      const cat = btn.dataset.ecat;
      document.querySelectorAll('#examsCatPills .ecat-pill').forEach(b => {
        const on = b.dataset.ecat === cat;
        b.className = on
          ? 'ecat-pill bg-white text-slate-900 px-3 py-1 rounded-full cursor-pointer'
          : 'ecat-pill bg-white/15 hover:bg-white/25 text-white px-3 py-1 rounded-full cursor-pointer';
      });
      document.querySelectorAll('#tab-exams [data-exam-cat]').forEach(el => {
        el.classList.toggle('hidden', cat !== 'all' && el.dataset.examCat !== cat);
      });
    });

    // Category Switcher for Student Master & Marks
    (function tagStudentSections() {
      const stuTab = document.getElementById('tab-students');
      if (!stuTab) return;
      Array.from(stuTab.children).forEach(ch => {
        if (ch.dataset.stuCat || ch.querySelector('#studentsCatPills')) return;
        const txt = (ch.textContent || '');
        if (txt.includes('Add / Edit Student Manually')) ch.dataset.stuCat = 'manual';
        else if (txt.includes('Quick Marks Entry Grid')) ch.dataset.stuCat = 'quickgrid';
        else if (txt.includes('Saved Students in Active Exam')) ch.dataset.stuCat = 'savedlist';
      });
    })();

    document.getElementById('studentsCatPills')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-scat]');
      if (!btn) return;
      const cat = btn.dataset.scat;
      document.querySelectorAll('#studentsCatPills .scat-pill').forEach(b => {
        const on = b.dataset.scat === cat;
        b.className = on
          ? 'scat-pill bg-white text-slate-900 px-3 py-1 rounded-full cursor-pointer'
          : 'scat-pill bg-white/15 hover:bg-white/25 text-white px-3 py-1 rounded-full cursor-pointer';
      });
      document.querySelectorAll('#tab-students [data-stu-cat]').forEach(el => {
        el.classList.toggle('hidden', cat !== 'all' && el.dataset.stuCat !== cat);
      });
    });

    // ===== DEVELOPER-GRADE VISUAL SUBJECT BUILDER & ALL-IN-ONE OPEN TEST WORKSPACE =====
    let builderSubjects = [
      { name: 'Physics', max: 100, theoryMax: 70, pracMax: 30 },
      { name: 'Chemistry', max: 100, theoryMax: 70, pracMax: 30 },
      { name: 'Mathematics', max: 100, theoryMax: 80, pracMax: 20 }
    ];

    function isBuilderSplitMode() {
      const fmt = document.getElementById('exFormat')?.value || 'standard';
      if (fmt === 'manual') return !!document.getElementById('exFormatManualSplit')?.checked;
      return fmt === 'cbse_annual_split' || fmt === 'cbse_term1_term2';
    }

    function syncBlueprintTextareaFromRows() {
      const split = isBuilderSplitMode();
      const parts = builderSubjects.filter(s => (s.name || '').trim()).map(s => {
        if (split) return `${s.name.trim()}:${Number(s.theoryMax)||0}+${Number(s.pracMax)||0}`;
        return `${s.name.trim()}:${Number(s.max)||100}`;
      });
      const bpEl = document.getElementById('exSubjectsBlueprint');
      if (bpEl) bpEl.value = parts.join(', ');
      const totalMarks = builderSubjects.reduce((acc, s) => {
        if (!(s.name || '').trim()) return acc;
        return acc + (split ? ((Number(s.theoryMax)||0) + (Number(s.pracMax)||0)) : (Number(s.max)||0));
      }, 0);
      const count = builderSubjects.filter(s => (s.name || '').trim()).length;
      const badge = document.getElementById('builderTotalBadge');
      if (badge) badge.textContent = `${count} Subject${count === 1 ? '' : 's'} • Total ${totalMarks} Marks`;
    }

    function renderBuilderSubjectRows() {
      const wrap = document.getElementById('exSubjectsRowsWrap');
      if (!wrap) return;
      const split = isBuilderSplitMode();
      wrap.innerHTML = builderSubjects.map((s, idx) => {
        if (split) {
          const tot = (Number(s.theoryMax)||0) + (Number(s.pracMax)||0);
          return `
            <div class="grid grid-cols-12 gap-2 items-center bg-white border border-indigo-200 rounded-lg px-2.5 py-1.5">
              <div class="col-span-5 sm:col-span-5">
                <input type="text" data-bidx="${idx}" data-bfield="name" value="${esc(s.name)}" placeholder="Subject Name" class="w-full border border-slate-200 rounded px-2 py-1 text-xs font-semibold" />
              </div>
              <div class="col-span-3 sm:col-span-2">
                <input type="number" min="0" data-bidx="${idx}" data-bfield="theoryMax" value="${Number(s.theoryMax)||0}" placeholder="Theory" class="w-full border border-slate-200 rounded px-2 py-1 text-xs text-center font-mono" title="Theory Max Marks" />
              </div>
              <div class="col-span-3 sm:col-span-2">
                <input type="number" min="0" data-bidx="${idx}" data-bfield="pracMax" value="${Number(s.pracMax)||0}" placeholder="Prac" class="w-full border border-slate-200 rounded px-2 py-1 text-xs text-center font-mono" title="Practical Max Marks" />
              </div>
              <div class="hidden sm:block sm:col-span-2 text-center text-xs font-bold text-indigo-700">Total: ${tot}</div>
              <div class="col-span-1 text-right">
                <button type="button" data-bdel="${idx}" class="text-red-500 hover:text-red-700 font-bold text-sm px-1 cursor-pointer" title="Remove">✕</button>
              </div>
            </div>`;
        }
        return `
          <div class="grid grid-cols-12 gap-2 items-center bg-white border border-indigo-200 rounded-lg px-2.5 py-1.5">
            <div class="col-span-7 sm:col-span-7">
              <input type="text" data-bidx="${idx}" data-bfield="name" value="${esc(s.name)}" placeholder="Subject Name (e.g. Physics)" class="w-full border border-slate-200 rounded px-2 py-1 text-xs font-semibold" />
            </div>
            <div class="col-span-4 sm:col-span-4 flex items-center gap-1.5">
              <span class="text-[11px] text-slate-500 font-semibold whitespace-nowrap">Max:</span>
              <input type="number" min="1" data-bidx="${idx}" data-bfield="max" value="${Number(s.max)||100}" class="w-full border border-slate-200 rounded px-2 py-1 text-xs text-center font-mono font-bold" />
            </div>
            <div class="col-span-1 text-right">
              <button type="button" data-bdel="${idx}" class="text-red-500 hover:text-red-700 font-bold text-sm px-1 cursor-pointer" title="Remove">✕</button>
            </div>
          </div>`;
      }).join('');
      syncBlueprintTextareaFromRows();
    }

    function loadPresetIntoBuilderRows(bpStr) {
      const parsed = parseSubjectsBlueprint(bpStr);
      builderSubjects = parsed.map(s => ({
        name: s.name,
        max: s.max || 100,
        theoryMax: s.pracMax > 0 ? s.theoryMax : Math.round((s.max || 100) * 0.8),
        pracMax: s.pracMax > 0 ? s.pracMax : Math.round((s.max || 100) * 0.2)
      }));
      renderBuilderSubjectRows();
    }

    document.getElementById('exSubjectsRowsWrap')?.addEventListener('input', e => {
      const inp = e.target;
      const idx = Number(inp.dataset.bidx);
      const field = inp.dataset.bfield;
      if (isNaN(idx) || !field || !builderSubjects[idx]) return;
      if (field === 'name') {
        builderSubjects[idx].name = inp.value;
      } else {
        const val = Math.max(0, Number(inp.value) || 0);
        builderSubjects[idx][field] = val;
        if (field === 'theoryMax' || field === 'pracMax') {
          builderSubjects[idx].max = (Number(builderSubjects[idx].theoryMax)||0) + (Number(builderSubjects[idx].pracMax)||0);
        }
      }
      syncBlueprintTextareaFromRows();
    });

    document.getElementById('exSubjectsRowsWrap')?.addEventListener('click', e => {
      const delBtn = e.target.closest('button[data-bdel]');
      if (!delBtn) return;
      const idx = Number(delBtn.dataset.bdel);
      if (builderSubjects.length <= 1) { showToast('Kam se kam 1 subject zaroori hai'); return; }
      builderSubjects.splice(idx, 1);
      renderBuilderSubjectRows();
    });

    document.getElementById('btnAddBuilderSubjRow')?.addEventListener('click', () => {
      builderSubjects.push({ name: '', max: 100, theoryMax: 80, pracMax: 20 });
      renderBuilderSubjectRows();
    });

    document.getElementById('quickSubjectChips')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-quick-subj]');
      if (!btn) return;
      const sName = btn.dataset.quickSubj;
      if (builderSubjects.some(s => s.name.trim().toLowerCase() === sName.toLowerCase())) {
        showToast(`${sName} pehle se added hai`);
        return;
      }
      const defTh = (sName === 'Physics' || sName === 'Chemistry' || sName === 'Biology') ? 70 : 80;
      builderSubjects.push({ name: sName, max: 100, theoryMax: defTh, pracMax: 100 - defTh });
      renderBuilderSubjectRows();
    });

    document.getElementById('exFormat')?.addEventListener('change', e => {
      const wrap = document.getElementById('exFormatCustomWrap');
      if (wrap) wrap.classList.toggle('hidden', e.target.value !== 'manual');
      renderBuilderSubjectRows();
    });
    document.getElementById('exFormatManualSplit')?.addEventListener('change', () => {
      renderBuilderSubjectRows();
    });

    document.getElementById('exPattern')?.addEventListener('change', e => {
      const preset = EXAM_PATTERN_BLUEPRINTS[e.target.value];
      if (preset) loadPresetIntoBuilderRows(preset.bp);
    });

    // Set default date to today on builder
    const exDateDefault = document.getElementById('exDate');
    if (exDateDefault && !exDateDefault.value) exDateDefault.value = new Date().toISOString().slice(0, 10);
    renderBuilderSubjectRows();

    // Render Active Open Test Workspace
    function renderActiveTestWorkspace() {
      const ws = document.getElementById('activeTestWorkspace');
      if (!ws) return;
      const exam = getActiveExam();
      if (!exam) { ws.classList.add('hidden'); return; }
      ws.classList.remove('hidden');

      const titleEl = document.getElementById('wsTestTitle');
      const metaEl = document.getElementById('wsTestMeta');
      const pillsEl = document.getElementById('wsSubjectPills');
      const countEl = document.getElementById('wsStudentCount');
      const kpiEl = document.getElementById('wsKpiStrip');
      const theadEl = document.getElementById('wsResultThead');
      const tbodyEl = document.getElementById('wsResultTbody');

      const clsSec = `${exam.cls || ''}${exam.section ? ' - ' + exam.section : ''}`;
      const fmtLabel = exam.customFormatLabel ? exam.customFormatLabel : (exam.reportFormat === 'cbse_annual_split' ? 'Theory + Practical Split' : (exam.reportFormat === 'cbse_term1_term2' ? 'Term 1 + Term 2' : 'Merged Total'));
      const totalMax = (exam.subjects || []).reduce((a, s) => a + (Number(s.max) || 0), 0);
      if (titleEl) titleEl.textContent = `${exam.name} (${clsSec})`;
      if (metaEl) metaEl.textContent = `📅 Date: ${exam.date || '—'}  •  Mode: ${exam.paperType || 'Subjective'} (${exam.examPattern || 'Standard'})  •  Format: ${fmtLabel}  •  Max Total: ${totalMax}`;

      if (pillsEl) {
        pillsEl.innerHTML = (exam.subjects || []).map((s, idx) => {
          const sp = (s.pracMax > 0 && exam.reportFormat === 'cbse_annual_split') ? `${s.theoryMax}+${s.pracMax}` : `${s.max}`;
          const isAddl = !!s.isAdditional;
          return `<button type="button" data-ws-toggle-addl="${idx}" title="Click karke Main / Additional badlein" class="cursor-pointer font-bold px-2 py-0.5 rounded-md border ${isAddl ? 'bg-amber-100 text-amber-950 border-amber-400' : 'bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100'}">${esc(s.name)}: ${sp} ${isAddl ? '(Additional)' : ''}</button>`;
        }).join('');
      }

      const students = exam.students || [];
      if (countEl) countEl.textContent = String(students.length);
      const mBadge = document.getElementById('wsMasterCountBadge');
      if (mBadge) {
        const mCnt = getMasterStudentsForExam(exam).length;
        mBadge.textContent = mCnt > 0 ? `👥 ${mCnt} Master Ready` : '👥 0 Master';
      }

      const rankMap = computeClassRanks(exam);
      let passCnt = 0, failCnt = 0, sumPct = 0, maxPct = 0;
      const computed = students.map(st => {
        const sum = calcStudentSummary(st, exam);
        if (sum.status === 'PASS') passCnt++; else failCnt++;
        sumPct += sum.perc;
        if (sum.perc > maxPct) maxPct = sum.perc;
        return { st, sum, rank: rankMap[st.roll_no] || '—' };
      });
      const avgPct = students.length ? (sumPct / students.length).toFixed(1) : '0.0';
      if (kpiEl) {
        kpiEl.innerHTML = `
          <span class="bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">Pass: ${passCnt}</span>
          <span class="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-full">Fail/Comp: ${failCnt}</span>
          <span class="bg-indigo-50 text-indigo-800 border border-indigo-200 px-2 py-0.5 rounded-full">Avg %: ${avgPct}%</span>
          <span class="bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-full">Top: ${maxPct.toFixed(1)}%</span>
        `;
      }

      if (theadEl) {
        theadEl.innerHTML = `<tr>
          <th class="px-2.5 py-2 font-bold">Rank</th>
          <th class="px-2.5 py-2 font-bold">Roll</th>
          <th class="px-2.5 py-2 font-bold">Student Name</th>
          ${(exam.subjects || []).map(s => `<th class="px-2 py-2 font-bold text-center">${esc(s.name)}<div class="text-[9px] text-slate-400">/${s.max}</div></th>`).join('')}
          <th class="px-2.5 py-2 font-bold text-center">Total</th>
          <th class="px-2.5 py-2 font-bold text-center">%</th>
          <th class="px-2.5 py-2 font-bold text-center">Status</th>
          <th class="px-2.5 py-2 font-bold text-right">Card</th>
        </tr>`;
      }

      if (tbodyEl) {
        if (!computed.length) {
          tbodyEl.innerHTML = `<tr><td colspan="${(exam.subjects||[]).length + 7}" class="px-4 py-6 text-center text-slate-500">
            <div class="font-bold text-slate-700 mb-1">Is test mein abhi koi marks upload nahi hue hain.</div>
            <div class="text-xs">Upar <strong>Step 1: Download Test Excel Template</strong> dabayein → marks bharein → <strong>Step 2: Upload Marks Excel</strong> karein → yahin result aa jayega!</div>
          </td></tr>`;
        } else {
          tbodyEl.innerHTML = computed.map(({ st, sum, rank }) => {
            const subjCells = (exam.subjects || []).map(s => {
              const r = (sum.rows || []).find(x => x.subject === s.name);
              const val = r ? (r.isAbsent ? 'AB' : fmtNum(r.obt)) : '—';
              return `<td class="px-2 py-1.5 text-center font-mono">${esc(String(val))}</td>`;
            }).join('');
            return `<tr class="hover:bg-slate-50">
              <td class="px-2.5 py-1.5 font-bold text-indigo-700">${esc(String(rank))}</td>
              <td class="px-2.5 py-1.5 font-mono text-slate-600">${esc(st.roll_no || '')}</td>
              <td class="px-2.5 py-1.5 font-semibold text-slate-900">${esc(st.name || '')}</td>
              ${subjCells}
              <td class="px-2.5 py-1.5 text-center font-bold">${fmtNum(sum.calcObt)}/${fmtNum(sum.calcTot)}</td>
              <td class="px-2.5 py-1.5 text-center font-extrabold text-indigo-800">${sum.perc.toFixed(1)}%</td>
              <td class="px-2.5 py-1.5 text-center"><span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${sum.status === 'PASS' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-700'}">${esc(sum.status)}</span></td>
              <td class="px-2.5 py-1.5 text-right whitespace-nowrap">
                <button type="button" data-ws-subj-roll="${esc(st.roll_no)}" class="text-[11px] bg-amber-100 hover:bg-amber-500 text-amber-900 hover:text-white border border-amber-300 font-semibold px-2 py-1 rounded cursor-pointer mr-1" title="Is student ka additional subject/marks aur Main / Additional / Skip setup kholein">➕ Addl</button><button type="button" data-ws-view-roll="${esc(st.roll_no)}" class="text-[11px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-2 py-1 rounded cursor-pointer">👁️ Card</button>
              </td>
            </tr>`;
          }).join('');
        }
      }
    }


    // ===== PROFESSIONAL ERP STUDENT MASTER & LEAN TEST TEMPLATE =====
    function normClsKey(c) {
      return String(c || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    }

    function ensureStudentMaster() {
      if (!Array.isArray(state.studentMaster)) state.studentMaster = [];
      // Backfill master from existing exams if empty
      if (state.studentMaster.length === 0 && Array.isArray(state.exams)) {
        for (const ex of state.exams) {
          for (const st of (ex.students || [])) {
            upsertStudentMaster(st, ex.cls, ex.section);
          }
        }
      }
      return state.studentMaster;
    }

    function upsertStudentMaster(st, fallbackCls, fallbackSec) {
      if (!Array.isArray(state.studentMaster)) state.studentMaster = [];
      if (!st || !String(st.name || '').trim()) return;
      const cls = String(st.class || fallbackCls || '').trim();
      const sec = String(st.section || fallbackSec || '').trim();
      const uid = String(st.unique_id || '').trim();
      const roll = String(st.roll_no || '').trim();
      const nameLow = String(st.name || '').trim().toLowerCase();
      const fatherLow = String(st.father_name || '').trim().toLowerCase();

      const idx = state.studentMaster.findIndex(m =>
        (uid && m.unique_id && m.unique_id === uid) ||
        (roll && cls && normClsKey(m.class) === normClsKey(cls) && String(m.roll_no || '').trim() === roll) ||
        (nameLow && String(m.name || '').trim().toLowerCase() === nameLow && (!fatherLow || String(m.father_name || '').trim().toLowerCase() === fatherLow) && (!cls || normClsKey(m.class) === normClsKey(cls)))
      );

      const cleanObj = {
        unique_id: uid || (idx >= 0 ? state.studentMaster[idx].unique_id : generateUniqueStudentId()),
        roll_no: roll || (idx >= 0 ? state.studentMaster[idx].roll_no : ''),
        admission_no: String(st.admission_no || '').trim() || (idx >= 0 ? state.studentMaster[idx].admission_no : ''),
        name: String(st.name || '').trim(),
        father_name: String(st.father_name || '').trim() || (idx >= 0 ? state.studentMaster[idx].father_name : ''),
        mother_name: String(st.mother_name || '').trim() || (idx >= 0 ? state.studentMaster[idx].mother_name : ''),
        dob: String(st.dob || '').trim() || (idx >= 0 ? state.studentMaster[idx].dob : ''),
        class: cls || (idx >= 0 ? state.studentMaster[idx].class : ''),
        section: sec || (idx >= 0 ? state.studentMaster[idx].section : ''),
        stream: String(st.stream || '').trim() || (idx >= 0 ? state.studentMaster[idx].stream : ''),
        status: String(st.status || '').trim() || (idx >= 0 ? state.studentMaster[idx].status : 'Active'),
        photo: st.photo || (idx >= 0 ? state.studentMaster[idx].photo : '')
      };
      if (idx >= 0) state.studentMaster[idx] = cleanObj;
      else state.studentMaster.push(cleanObj);
    }

    function findInStudentMaster(query) {
      const list = ensureStudentMaster();
      const uid = String(query.unique_id || '').trim();
      const roll = String(query.roll_no || '').trim();
      const clsKey = normClsKey(query.class || '');
      const nameLow = String(query.name || '').trim().toLowerCase();
      const fatherLow = String(query.father_name || '').trim().toLowerCase();

      if (uid) {
        const hit = list.find(m => m.unique_id === uid);
        if (hit) return hit;
      }
      if (roll && clsKey) {
        const hit = list.find(m => normClsKey(m.class) === clsKey && String(m.roll_no || '').trim() === roll);
        if (hit) return hit;
      }
      if (nameLow) {
        const hit = list.find(m =>
          String(m.name || '').trim().toLowerCase() === nameLow &&
          (!fatherLow || !m.father_name || String(m.father_name || '').trim().toLowerCase() === fatherLow) &&
          (!clsKey || !m.class || normClsKey(m.class) === clsKey)
        );
        if (hit) return hit;
      }
      return null;
    }

    function getMasterStudentsForExam(exam) {
      const list = ensureStudentMaster();
      if (!exam) return [];
      const clsKey = normClsKey(exam.cls);
      const secKey = normClsKey(exam.section);
      const matched = list.filter(m => {
        if ((m.status || 'Active') === 'Left') return false;
        if (!clsKey) return true;
        if (normClsKey(m.class) !== clsKey) return false;
        if (secKey && m.section && normClsKey(m.section) !== secKey) return false;
        return true;
      });
      return matched.sort((a, b) => (Number(a.roll_no) || 999999) - (Number(b.roll_no) || 999999) || String(a.roll_no).localeCompare(String(b.roll_no)));
    }

    function downloadLeanTestTemplate(exam) {
      if (!exam) return;
      const fmt = getExamFormat(exam);
      const headers = ['Roll No', 'Student Name', 'Father Name'];
      for (const s of (exam.subjects || [])) {
        if (fmt === 'cbse_annual_split') {
          headers.push(`${s.name}_Theory`, `${s.name}_Practical`);
        } else if (fmt === 'cbse_term1_term2') {
          headers.push(`${s.name}_T1_Th`, `${s.name}_T1_Pr`, `${s.name}_T2_Th`, `${s.name}_T2_Pr`);
        } else {
          headers.push(s.name);
        }
      }
      headers.push('Addl_Subj_Name', 'Addl_Subj_Max', 'Addl_Subj_Obt');

      // Pre-fill students from ERP Student Master (or existing exam students)
      const masterStudents = getMasterStudentsForExam(exam);
      const sourceList = masterStudents.length > 0
        ? masterStudents
        : (exam.students || []).filter(s => (s.status || 'Active') !== 'Left');

      const rows = [headers];
      if (sourceList.length > 0) {
        for (const st of sourceList) {
          const row = [st.roll_no || '', st.name || '', st.father_name || ''];
          const subjectColumnCount = headers.length - 6;
          for (let i = 0; i < subjectColumnCount; i++) row.push('');
          row.push(st.addl_name || '', st.addl_name ? (Number(st.addl_max) || 100) : '', st.addl_obt ?? '');
          rows.push(row);
        }
      } else {
        const sample = ['101', 'Aarav Sharma', 'Rajesh Sharma'];
        for (let i = 3; i < headers.length; i++) sample.push('');
        rows.push(sample);
      }

      const safeName = String(`${exam.name || 'Test'}_${exam.cls || ''}${exam.section ? '_' + exam.section : ''}`).replace(/[^a-zA-Z0-9_-]+/g, '_');
      if (window.XLSX) {
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet(rows);
        ws['!cols'] = headers.map((h, idx) => ({ wch: idx === 0 ? 10 : (idx <= 2 ? 22 : Math.max(14, h.length + 3)) }));
        XLSX.utils.book_append_sheet(wb, ws, 'Test_Marks');
        XLSX.writeFile(wb, `${safeName}_Marks_Template.xlsx`);
      } else {
        const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${safeName}_Marks_Template.csv`;
        a.click();
      }
      showToast(sourceList.length > 0
        ? `📥 Clean Template downloaded (${sourceList.length} Master Students auto-filled)!`
        : '📥 Clean Test Template downloaded!');
    }

    // Wire Open Test Workspace buttons directly to clean ERP Test Template & Student Master
    document.getElementById('btnWsDownloadTemplate')?.addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam) return;
      downloadLeanTestTemplate(exam);
    });

    document.getElementById('btnWsOpenMasterUpload')?.addEventListener('click', () => {
      document.querySelector('.tab-btn[data-tab="students"]')?.click();
      setTimeout(() => {
        document.getElementById('studentDetailsUploadInput')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    });

    document.getElementById('wsExcelUploadInput')?.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (typeof processMarksExcelFile === 'function') {
        processMarksExcelFile(file);
      }
      e.target.value = '';
    });

    document.getElementById('btnWsManualEntry')?.addEventListener('click', () => {
      document.querySelector('.tab-btn[data-tab="students"]')?.click();
      setTimeout(() => {
        document.getElementById('quickGridBody')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    });

    function markWorkspaceSaved() {
      persistState();
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const badge = document.getElementById('wsSaveStatusBadge');
      if (badge) badge.textContent = `✅ Saved at ${nowStr}`;
    }

    document.getElementById('btnWsSaveTest')?.addEventListener('click', () => {
      markWorkspaceSaved();
      showToast('💾 Test data saved successfully!');
    });

    document.getElementById('btnWsViewResult')?.addEventListener('click', () => {
      selectedStudentFilter = 'ALL';
      renderAll();
      document.querySelector('.tab-btn[data-tab="preview"]')?.click();
    });

    document.getElementById('btnWsSaveAndResult')?.addEventListener('click', () => {
      markWorkspaceSaved();
      selectedStudentFilter = 'ALL';
      renderAll();
      document.querySelector('.tab-btn[data-tab="preview"]')?.click();
      showToast('💾 Saved! Opening Report Cards...');
    });

    document.getElementById('btnWsPrintAll')?.addEventListener('click', () => {
      selectedStudentFilter = 'ALL';
      renderAll();
      triggerPrint();
    });

    function runErpDuplicateCleaner() {
      const exam = getActiveExam();
      let cleanedTest = 0;
      let cleanedMaster = 0;

      if (exam && Array.isArray(exam.students)) {
        const kept = [];
        for (const st of exam.students) {
          const rLow = String(st.roll_no || '').trim().toLowerCase();
          const aLow = String(st.admission_no || '').trim().toLowerCase();
          const nfLow = (String(st.name || '').trim().toLowerCase() && String(st.father_name || '').trim().toLowerCase())
            ? `${String(st.name).trim().toLowerCase()}|${String(st.father_name).trim().toLowerCase()}` : '';
          const dupIdx = kept.findIndex(k =>
            (rLow && String(k.roll_no || '').trim().toLowerCase() === rLow) ||
            (aLow && String(k.admission_no || '').trim().toLowerCase() === aLow) ||
            (nfLow && `${String(k.name || '').trim().toLowerCase()}|${String(k.father_name || '').trim().toLowerCase()}` === nfLow)
          );
          if (dupIdx >= 0) {
            // Merge non-empty marks/fields into existing record
            kept[dupIdx].marks = { ...(kept[dupIdx].marks || {}), ...(st.marks || {}) };
            if (!kept[dupIdx].father_name && st.father_name) kept[dupIdx].father_name = st.father_name;
            if (!kept[dupIdx].mother_name && st.mother_name) kept[dupIdx].mother_name = st.mother_name;
            if (!kept[dupIdx].dob && st.dob) kept[dupIdx].dob = st.dob;
            if (!kept[dupIdx].admission_no && st.admission_no) kept[dupIdx].admission_no = st.admission_no;
            if (!kept[dupIdx].photo && st.photo) kept[dupIdx].photo = st.photo;
            cleanedTest++;
          } else {
            kept.push(st);
          }
        }
        exam.students = kept;
      }

      if (Array.isArray(state.studentMaster)) {
        const keptM = [];
        for (const m of state.studentMaster) {
          const cKey = normClsKey(m.class);
          const rLow = String(m.roll_no || '').trim().toLowerCase();
          const uLow = String(m.unique_id || '').trim().toLowerCase();
          const nfLow = `${String(m.name || '').trim().toLowerCase()}|${String(m.father_name || '').trim().toLowerCase()}`;
          const dupIdx = keptM.findIndex(k =>
            (uLow && String(k.unique_id || '').trim().toLowerCase() === uLow) ||
            (cKey && rLow && normClsKey(k.class) === cKey && String(k.roll_no || '').trim().toLowerCase() === rLow) ||
            (nfLow !== '|' && normClsKey(k.class) === cKey && `${String(k.name || '').trim().toLowerCase()}|${String(k.father_name || '').trim().toLowerCase()}` === nfLow)
          );
          if (dupIdx >= 0) cleanedMaster++;
          else keptM.push(m);
        }
        state.studentMaster = keptM;
      }

      if (cleanedTest > 0 || cleanedMaster > 0) {
        persistState();
        renderAll();
        showToast(`🛡️ Duplicate Clean: ${cleanedTest} test & ${cleanedMaster} master duplicates safely merged!`);
      } else {
        showToast('✅ Duplicate Check OK: Koi duplicate record nahi mila!');
      }
    }

    document.getElementById('btnWsDupScan')?.addEventListener('click', runErpDuplicateCleaner);

    
    // ===== 📚 STUDENT-WISE SUBJECT ROLE EDITOR (MAIN / ADDITIONAL / SKIP) =====
    let STU_SUBJ_CTX = { roll: null, roles: {}, additional: { name: '', max: 100, obt: '' } };

    function openStudentSubjectModal(rollNo) {
      const exam = getActiveExam();
      if (!exam) return;
      const st = (exam.students || []).find(s => String(s.roll_no) === String(rollNo));
      if (!st) return;
      STU_SUBJ_CTX = {
        roll: st.roll_no,
        roles: { ...(st.subjectRoles || {}) },
        additional: { name: String(st.addl_name || ''), max: Number(st.addl_max) || 100, obt: st.addl_obt ?? '' }
      };
      document.getElementById('stuSubjModalTitle').textContent = `📚 ${st.name} (Roll ${st.roll_no}) — Subject Setup`;
      renderStudentSubjectModalRows();
      document.getElementById('studentSubjectModal').classList.remove('hidden');
    }

    function captureStudentSubjectAdditional() {
      const nameEl = document.getElementById('stuAddlSubjectName');
      if (!nameEl) return;
      STU_SUBJ_CTX.additional = {
        name: nameEl.value.trim(),
        max: Number(document.getElementById('stuAddlSubjectMax')?.value) || 100,
        obt: document.getElementById('stuAddlSubjectObt')?.value.trim() || ''
      };
    }

    function renderStudentSubjectModalRows() {
      const exam = getActiveExam();
      const body = document.getElementById('stuSubjModalBody');
      if (!exam || !body) return;
      const additional = STU_SUBJ_CTX.additional || { name: '', max: 100, obt: '' };
      const roleRows = (exam.subjects || []).map(s => {
        const defRole = s.isAdditional ? 'additional' : 'main';
        const curRole = STU_SUBJ_CTX.roles[s.name] || defRole;
        const btnCls = (r, activeCls) => curRole === r
          ? `${activeCls} font-extrabold shadow-xs`
          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 font-semibold';
        return `
          <div class="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
            <div>
              <div class="text-xs sm:text-sm font-bold text-slate-900">${esc(s.name)}</div>
              <div class="text-[10px] text-slate-500">Class Default: ${defRole === 'additional' ? 'Additional' : 'Main'} (Max ${s.max})</div>
            </div>
            <div class="flex gap-1 text-[11px]">
              <button type="button" data-srole-subj="${esc(s.name)}" data-srole="main" class="px-2.5 py-1 rounded-lg border cursor-pointer ${btnCls('main', 'bg-indigo-600 text-white border-indigo-600')}">⭐ Main</button>
              <button type="button" data-srole-subj="${esc(s.name)}" data-srole="additional" class="px-2.5 py-1 rounded-lg border cursor-pointer ${btnCls('additional', 'bg-amber-500 text-white border-amber-500')}">➕ Additional</button>
              <button type="button" data-srole-subj="${esc(s.name)}" data-srole="skip" class="px-2.5 py-1 rounded-lg border cursor-pointer ${btnCls('skip', 'bg-rose-600 text-white border-rose-600')}">🚫 Skip</button>
            </div>
          </div>`;
      }).join('');
      body.innerHTML = `
        <section class="rounded-xl border border-amber-200 bg-amber-50/70 p-3 space-y-2">
          <div>
            <h4 class="text-xs font-extrabold text-amber-950">➕ Is student ka apna additional subject</h4>
            <p class="text-[10px] text-amber-900/80 mt-0.5">Computer, Sanskrit jaise alag subject aur marks yahan bharein. Marks enter karne ke baad yeh row sirf isi student ke report card par dikhegi. Agar subject neeche test list mein pehle se hai, usi row par Additional chunein aur yahan duplicate na bharein.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <label class="text-[10px] font-bold text-slate-700">Subject Name
              <input id="stuAddlSubjectName" maxlength="80" value="${esc(additional.name)}" placeholder="Computer / Sanskrit" class="mt-1 w-full border border-amber-300 rounded-lg px-2.5 py-2 text-xs bg-white" />
            </label>
            <label class="text-[10px] font-bold text-slate-700">Maximum Marks
              <input id="stuAddlSubjectMax" type="number" min="1" value="${Number(additional.max) || 100}" class="mt-1 w-full border border-amber-300 rounded-lg px-2.5 py-2 text-xs bg-white" />
            </label>
            <label class="text-[10px] font-bold text-slate-700">Obtained Marks / AB
              <input id="stuAddlSubjectObt" value="${esc(String(additional.obt ?? ''))}" placeholder="e.g. 45 or AB" class="mt-1 w-full border border-amber-300 rounded-lg px-2.5 py-2 text-xs bg-white" />
            </label>
          </div>
          <p class="text-[10px] text-slate-600">Additional marks total/percentage mein tabhi judenge jab Design &amp; Branding mein “Count Additional Subject in Total” on ho.</p>
        </section>
        <div class="text-[10px] font-bold uppercase tracking-wide text-slate-500 pt-1">Test ke shared subjects — is student ke liye role chunein</div>
        ${roleRows}`;
    }

    document.getElementById('stuSubjModalBody')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-srole]');
      if (!btn) return;
      const subj = btn.dataset.sroleSubj;
      const role = btn.dataset.srole;
      if (!subj || !role) return;
      captureStudentSubjectAdditional();
      STU_SUBJ_CTX.roles[subj] = role;
      renderStudentSubjectModalRows();
    });

    document.getElementById('btnResetStuSubjRoles')?.addEventListener('click', () => {
      captureStudentSubjectAdditional();
      STU_SUBJ_CTX.roles = {};
      renderStudentSubjectModalRows();
      showToast('Reset to Class Default — Save dabakar apply karein');
    });

    function closeStudentSubjectModal() {
      document.getElementById('studentSubjectModal')?.classList.add('hidden');
    }
    document.getElementById('btnCloseStuSubjModal')?.addEventListener('click', closeStudentSubjectModal);
    document.getElementById('btnCancelStuSubjModal')?.addEventListener('click', closeStudentSubjectModal);

    document.getElementById('btnSaveStuSubjModal')?.addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam || !STU_SUBJ_CTX.roll) return;
      const st = (exam.students || []).find(s => String(s.roll_no) === String(STU_SUBJ_CTX.roll));
      if (!st) return;
      captureStudentSubjectAdditional();
      const extra = STU_SUBJ_CTX.additional || { name: '', max: 100, obt: '' };
      const extraName = String(extra.name || '').trim();
      const extraRaw = String(extra.obt ?? '').trim();
      const extraMax = Math.max(1, Number(extra.max) || 100);
      if (!extraName && extraRaw) {
        showToast('Additional marks ke liye subject name bhi bharein.');
        document.getElementById('stuAddlSubjectName')?.focus();
        return;
      }
      if (extraName) {
        const listed = (exam.subjects || []).find(s => String(s.name || '').trim().toLowerCase() === extraName.toLowerCase());
        if (listed) {
          showToast(`"${listed.name}" test subject list mein hai. Neeche usko Additional chunein; yahan duplicate subject na bharein.`);
          document.getElementById('stuAddlSubjectName')?.focus();
          return;
        }
        if (extraRaw && !['AB', 'ABSENT'].includes(extraRaw.toUpperCase())) {
          const mark = Number(extraRaw);
          if (!Number.isFinite(mark) || mark < 0 || mark > extraMax) {
            showToast(`Additional marks 0 se ${extraMax} ke beech, ya AB hone chahiye.`);
            document.getElementById('stuAddlSubjectObt')?.focus();
            return;
          }
        }
      }
      pushUndo();
      // Only store role overrides that differ from the class defaults.
      const cleaned = {};
      for (const s of (exam.subjects || [])) {
        const defRole = s.isAdditional ? 'additional' : 'main';
        const r = STU_SUBJ_CTX.roles[s.name];
        if (r && r !== defRole) cleaned[s.name] = r;
      }
      st.subjectRoles = cleaned;
      st.addl_name = extraName;
      st.addl_max = extraMax;
      st.addl_obt = extraRaw
        ? (['AB', 'ABSENT'].includes(extraRaw.toUpperCase()) ? 'AB' : Number(extraRaw))
        : '';
      persistState();
      renderAll();
      closeStudentSubjectModal();
      showToast(`✅ ${st.name} ke subjects update ho gaye!`);
    });

    // Hook Workspace student-wise additional subject button
    document.getElementById('wsResultTbody')?.addEventListener('click', e => {
      const subjBtn = e.target.closest('button[data-ws-subj-roll]');
      if (!subjBtn) return;
      openStudentSubjectModal(subjBtn.dataset.wsSubjRoll);
    });

    // Hook Saved Students Table student-wise additional subject button
    document.getElementById('studentsTableBody')?.addEventListener('click', e => {
      const subjBtn = e.target.closest('button[data-action="stu-subjects"]');
      if (!subjBtn) return;
      openStudentSubjectModal(subjBtn.dataset.roll);
    });

    document.getElementById('wsSubjectPills')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-ws-toggle-addl]');
      if (!btn) return;
      const exam = getActiveExam();
      if (!exam) return;
      const idx = Number(btn.dataset.wsToggleAddl);
      const s = exam.subjects[idx];
      if (!s) return;
      pushUndo();
      s.isAdditional = !s.isAdditional;
      persistState();
      renderAll();
      showToast(s.isAdditional ? `➕ "${s.name}" ab Additional Subject hai (Total mein count nahi hoga)` : `⭐ "${s.name}" ab Main Subject hai`);
    });


    // ===== 🎫 BULK ADMIT CARDS / HALL TICKETS GENERATOR =====
    function renderBulkAdmitCards() {
      const exam = getActiveExam();
      if (!exam) { showToast('Pehle koi test select karein'); return; }
      const srcMode = document.getElementById('admitStudentSource')?.value || 'auto';
      const examTime = document.getElementById('admitExamTime')?.value.trim() || '09:00 AM – 12:00 PM';
      const examVenue = document.getElementById('admitExamVenue')?.value.trim() || (state.config.school_name || 'School Campus');
      const instr = document.getElementById('admitInstructions')?.value.trim() || '';

      let list = [];
      const examActive = (exam.students || []).filter(s => (s.status || 'Active') !== 'Left');
      const masterActive = typeof getMasterStudentsForExam === 'function' ? getMasterStudentsForExam(exam) : [];

      if (srcMode === 'exam') list = examActive;
      else if (srcMode === 'master') list = masterActive;
      else {
        list = examActive.length ? examActive : masterActive;
      }

      if (!list.length) {
        showToast('Is test ya class mein koi Active student nahi mila.');
        return;
      }

      const cfg = state.config;
      const sess = getActiveSession();
      const logos = state.logos || {};
      const patMeta = [exam.paperType, exam.examPattern, exam.customFormatLabel].filter(Boolean).join(' • ');
      const subjList = (exam.subjects || []).map(s => `${s.name} (${s.max})`).join('  •  ');

      const leftLogo = (logos.left && cfg.show_logo_left !== false)
        ? `<img src="${logos.left}" alt="Logo" style="height:46px; max-width:68px; object-fit:contain;" />` : `<div style="width:46px;"></div>`;
      const rightLogo = (logos.right && cfg.show_logo_right !== false)
        ? `<img src="${logos.right}" alt="Logo" style="height:46px; max-width:68px; object-fit:contain;" />` : `<div style="width:46px;"></div>`;
      const sigPrincipal = (logos.sigPrincipal && cfg.show_digital_sigs !== false)
        ? `<img src="${logos.sigPrincipal}" alt="Sign" style="height:24px; margin:0 auto 2px; object-fit:contain; display:block;" />` : `<div style="height:24px;"></div>`;
      const stampImg = (logos.stamp && cfg.show_stamp !== false)
        ? `<img src="${logos.stamp}" alt="Stamp" style="height:28px; margin:0 auto 2px; object-fit:contain; display:block; opacity:0.85;" />` : `<div style="height:24px;"></div>`;

      const buildOneAdmitCard = (st) => {
        const photoHtml = st.photo
          ? `<img src="${st.photo}" alt="Photo" style="width:68px; height:82px; object-fit:cover; border:1.5px solid #1a365d; border-radius:4px;" />`
          : `<div style="width:68px; height:82px; border:1.5px dashed #94a3b8; border-radius:4px; display:flex; align-items:center; justify-content:center; font-size:9px; color:#64748b; text-align:center; padding:4px;">Affix<br>Passport<br>Photo</div>`;
        return `
          <div style="border:2px solid #1a365d; outline:1.5px solid #ea580c; outline-offset:-4px; padding:10px 14px; background:#fff; position:relative; page-break-inside:avoid; margin-bottom:10px;">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; border-bottom:1.5px solid #1a365d; padding-bottom:6px; margin-bottom:8px;">
              <div>${leftLogo}</div>
              <div style="flex:1; text-align:center;">
                <div style="font-size:16px; font-weight:900; color:#1a365d; line-height:1.15;">${esc(cfg.school_name)}</div>
                ${cfg.tagline ? `<div style="font-size:9.5px; font-weight:800; color:#c2410c;">${esc(cfg.tagline)}</div>` : ''}
                <div style="font-size:8.5px; color:#475569;">${esc(cfg.school_address).replace(/\n/g, ' • ')}</div>
                <div style="display:inline-block; background:#1a365d; color:#fff; font-size:10px; font-weight:800; padding:2px 12px; border-radius:999px; margin-top:4px; letter-spacing:0.6px;">ADMIT CARD / HALL TICKET (${esc(sess ? sess.name : '')})</div>
              </div>
              <div>${rightLogo}</div>
            </div>

            <div style="display:flex; gap:12px; align-items:flex-start;">
              <div style="flex:1; display:grid; grid-template-columns:1fr 1fr; gap:4px 12px; font-size:10.5px; color:#0f172a;">
                <div><strong>Student Name:</strong> ${esc(st.name || '')}</div>
                <div><strong>Roll No:</strong> <span style="font-weight:900; color:#1e40af;">${esc(st.roll_no || '')}</span></div>
                <div><strong>Father's Name:</strong> ${esc(st.father_name || '—')}</div>
                <div><strong>Class / Sec:</strong> ${esc(st.class || exam.cls)}${(st.section || exam.section) ? ' - ' + esc(st.section || exam.section) : ''}</div>
                <div><strong>Unique ID:</strong> <span style="font-family:monospace; font-size:10px;">${esc(st.unique_id || '—')}</span></div>
                <div><strong>Stream:</strong> ${esc(st.stream || 'General')}</div>
                <div style="grid-column:span 2; background:#f8fafc; border:1px solid #cbd5e1; border-radius:4px; padding:4px 8px; margin-top:2px; font-size:10px;">
                  <strong>Exam:</strong> ${esc(exam.name)} ${patMeta ? '(' + esc(patMeta) + ')' : ''} &nbsp;|&nbsp;
                  <strong>Date:</strong> ${esc(exam.date || '—')} &nbsp;|&nbsp;
                  <strong>Time:</strong> ${esc(examTime)}<br>
                  <strong>Venue:</strong> ${esc(examVenue)}
                </div>
              </div>
              <div style="flex:0 0 auto;">${photoHtml}</div>
            </div>

            <div style="margin-top:6px; padding:4px 8px; background:#eff6ff; border:1px solid #bfdbfe; border-radius:4px; font-size:9.5px; color:#1e3a8a;">
              <strong>Subjects:</strong> ${esc(subjList)}
            </div>
            ${instr ? `<div style="margin-top:5px; font-size:8.5px; color:#475569;"><strong>Instructions:</strong> ${esc(instr)}</div>` : ''}

            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-top:14px; font-size:9.5px; font-weight:700; color:#1e293b;">
              <div style="text-align:center; width:28%;"><div style="height:24px;"></div><div style="border-top:1px solid #334155; padding-top:2px;">Student Signature</div></div>
              <div style="text-align:center; width:28%;">${stampImg}<div style="border-top:1px solid #334155; padding-top:2px;">Exam Controller / Stamp</div></div>
              <div style="text-align:center; width:28%;">${sigPrincipal}<div style="border-top:1px solid #334155; padding-top:2px;">Principal Signature</div></div>
            </div>
          </div>`;
      };

      let html = '';
      for (let i = 0; i < list.length; i += 2) {
        const pair = buildOneAdmitCard(list[i]) + (list[i + 1]
          ? `<div style="border-top:1.5px dashed #94a3b8; text-align:center; font-size:9px; color:#64748b; margin:6px 0 8px; line-height:0;"><span style="background:#fff; padding:0 8px;">✂ Cut Here</span></div>` + buildOneAdmitCard(list[i + 1])
          : '');
        html += `<div style="page-break-after:always;">${pair}</div>`;
      }

      document.getElementById('officeReportPreviewTitle').textContent = `🎫 Bulk Admit Cards — ${exam.name} (${list.length} Students • ${Math.ceil(list.length / 2)} A4 Pages)`;
      document.getElementById('officeReportPreviewSheet').innerHTML = html;
      document.getElementById('officeReportPreviewWrap').classList.remove('hidden');
      document.getElementById('officeReportPreviewWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`🎫 ${list.length} Branded Admit Cards ready to print!`);
    }

    document.getElementById('btnGenerateBulkAdmitCards')?.addEventListener('click', renderBulkAdmitCards);

    // ===== 👥 ERP STUDENT MASTER DATABASE TABLE (SEARCH / INLINE EDIT / TC TOGGLE) =====
    function renderStudentMasterDbTable() {
      const tbody = document.getElementById('masterDbTbody');
      if (!tbody) return;
      const allMaster = typeof ensureStudentMaster === 'function' ? ensureStudentMaster() : [];
      const cntEl = document.getElementById('masterDbCount');
      if (cntEl) cntEl.textContent = String(allMaster.length);

      const clsSel = document.getElementById('masterDbClassFilter');
      if (clsSel) {
        const prev = clsSel.value || 'ALL';
        const classes = Array.from(new Set(allMaster.map(m => String(m.class || '').trim()).filter(Boolean))).sort();
        clsSel.innerHTML = `<option value="ALL">All Classes (${classes.length})</option>` + classes.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        if (classes.includes(prev)) clsSel.value = prev;
      }

      const clsF = clsSel ? clsSel.value : 'ALL';
      const stF = document.getElementById('masterDbStatusFilter')?.value || 'ALL';
      const q = (document.getElementById('masterDbSearch')?.value || '').trim().toLowerCase();

      const filtered = allMaster.filter(m => {
        if (clsF !== 'ALL' && String(m.class || '').trim() !== clsF) return false;
        if (stF !== 'ALL' && (m.status || 'Active') !== stF) return false;
        if (q && !`${m.unique_id} ${m.roll_no} ${m.name} ${m.father_name} ${m.class} ${m.section} ${m.stream}`.toLowerCase().includes(q)) return false;
        return true;
      });

      if (!filtered.length) {
        tbody.innerHTML = '<tr><td colspan="8" class="px-3 py-4 text-center text-slate-400">No matching master students found.</td></tr>';
        return;
      }

      tbody.innerHTML = filtered.map(m => {
        const isLeft = (m.status || 'Active') === 'Left';
        return `<tr class="${isLeft ? 'bg-red-50/40 text-slate-400' : 'bg-white hover:bg-slate-50'}">
          <td class="px-2.5 py-1.5 font-mono text-[11px] text-indigo-700">${esc(m.unique_id || '—')}</td>
          <td class="px-2.5 py-1.5 font-mono font-bold">${esc(m.roll_no || '—')}</td>
          <td class="px-2.5 py-1.5 font-bold text-slate-900">${esc(m.name || '')}</td>
          <td class="px-2.5 py-1.5">${esc(m.father_name || '—')}</td>
          <td class="px-2.5 py-1.5 font-semibold">${esc(m.class || '')}${m.section ? ' - ' + esc(m.section) : ''}</td>
          <td class="px-2.5 py-1.5">${esc(m.stream || 'General')}</td>
          <td class="px-2.5 py-1.5"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isLeft ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800'}">${isLeft ? 'Left / TC' : 'Active'}</span></td>
          <td class="px-2.5 py-1.5 text-right whitespace-nowrap space-x-1">
            <button type="button" data-mdb-edit="${esc(m.unique_id)}" class="text-[11px] bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 font-semibold px-2 py-0.5 rounded cursor-pointer">✏️ Edit</button>
            <button type="button" data-mdb-tc="${esc(m.unique_id)}" class="text-[11px] bg-amber-50 hover:bg-amber-500 text-amber-800 hover:text-white border border-amber-200 font-semibold px-2 py-0.5 rounded cursor-pointer">${isLeft ? 'Activate' : 'Mark TC'}</button>
          </td>
        </tr>`;
      }).join('');
    }

    document.getElementById('masterDbSearch')?.addEventListener('input', renderStudentMasterDbTable);
    document.getElementById('masterDbClassFilter')?.addEventListener('change', renderStudentMasterDbTable);
    document.getElementById('masterDbStatusFilter')?.addEventListener('change', renderStudentMasterDbTable);

    document.getElementById('masterDbTbody')?.addEventListener('click', e => {
      const tcBtn = e.target.closest('button[data-mdb-tc]');
      if (tcBtn) {
        const uid = tcBtn.dataset.mdbTc;
        const m = (state.studentMaster || []).find(x => x.unique_id === uid);
        if (!m) return;
        m.status = (m.status || 'Active') === 'Left' ? 'Active' : 'Left';
        persistState();
        renderAll();
        showToast(`${m.name} marked as ${m.status === 'Left' ? 'Left / TC' : 'Active'}`);
        return;
      }
      const editBtn = e.target.closest('button[data-mdb-edit]');
      if (editBtn) {
        const uid = editBtn.dataset.mdbEdit;
        const m = (state.studentMaster || []).find(x => x.unique_id === uid);
        if (!m) return;
        const newName = prompt(`Edit Student Name (Permanent UID: ${m.unique_id})`, m.name || '');
        if (newName === null) return;
        const newFather = prompt("Edit Father's Name", m.father_name || '');
        if (newFather === null) return;
        const newRoll = prompt("Edit Roll No", m.roll_no || '');
        if (newRoll === null) return;
        const newCls = prompt("Edit Class (e.g. 11th)", m.class || '');
        if (newCls === null) return;
        const newSec = prompt("Edit Section (e.g. A)", m.section || '');
        if (newSec === null) return;
        const newStream = prompt("Edit Stream (e.g. Science (Non-Medical) / Science (Medical) / Commerce / Arts / General)", m.stream || 'General');
        if (newStream === null) return;

        m.name = newName.trim() || m.name;
        m.father_name = newFather.trim();
        m.roll_no = newRoll.trim() || m.roll_no;
        m.class = newCls.trim() || m.class;
        m.section = newSec.trim();
        m.stream = newStream.trim() || 'General';
        persistState();
        renderAll();
        showToast(`✅ Master profile updated for ${m.name}!`);
      }
    });



    document.getElementById('wsResultTbody')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-ws-view-roll]');
      if (!btn) return;
      selectedStudentFilter = btn.dataset.wsViewRoll;
      renderAll();
      document.querySelector('.tab-btn[data-tab="preview"]')?.click();
    });


    function resetSubjectEditMode() {
      editingSubjectIdx = null;
      document.getElementById('subjNameInput').value = '';
      document.getElementById('subjTheoryMaxInput').value = '80';
      document.getElementById('subjPracMaxInput').value = '20';
      document.getElementById('subjMaxInput').value = '100';
      const addlChk = document.getElementById('subjIsAdditionalInput');
      if (addlChk) addlChk.checked = false;
      document.getElementById('btnSubjSubmit').textContent = 'Add Subject';
      document.getElementById('btnSubjCancelEdit').classList.add('hidden');
    }

    document.getElementById('btnSubjCancelEdit').addEventListener('click', () => {
      resetSubjectEditMode();
      renderAll();
    });

    document.getElementById('subjectForm').addEventListener('submit', e => {
      e.preventDefault();
      const exam = getActiveExam();
      if (!exam) return;
      const name = document.getElementById('subjNameInput').value.trim();
      const thMax = Math.max(0, Number(document.getElementById('subjTheoryMaxInput').value) || 0);
      const prMax = Math.max(0, Number(document.getElementById('subjPracMaxInput').value) || 0);
      const max = Number(document.getElementById('subjMaxInput').value) || (thMax + prMax) || 100;
      if (!name) return;

      if (editingSubjectIdx !== null && exam.subjects[editingSubjectIdx]) {
        if (exam.subjects.some((s, i) => i !== editingSubjectIdx && s.name.toLowerCase() === name.toLowerCase())) {
          showToast('Another subject already has this name');
          return;
        }
        pushUndo();
        const isAdditional = !!document.getElementById('subjIsAdditionalInput')?.checked;
        const oldName = exam.subjects[editingSubjectIdx].name;
        exam.subjects[editingSubjectIdx] = { name, max, theoryMax: thMax, pracMax: prMax, isAdditional };
        if (oldName !== name) {
          exam.students.forEach(st => {
            ['marks', 'termMarks', 'cbseTermMarks', 'splitMarks'].forEach(mapKey => {
              if (st[mapKey] && Object.prototype.hasOwnProperty.call(st[mapKey], oldName)) {
                st[mapKey][name] = st[mapKey][oldName];
                delete st[mapKey][oldName];
              }
            });
          });
        }
        resetSubjectEditMode();
        persistState();
        renderAll();
        showToast(`Updated subject "${name}" (marks preserved!)`);
        return;
      }

      if (exam.subjects.some(s => s.name.toLowerCase() === name.toLowerCase())) {
        showToast('Subject already exists in this exam');
        return;
      }
      pushUndo();
        exam.subjects.push({ name, max, theoryMax: thMax, pracMax: prMax, isAdditional });
      resetSubjectEditMode();
      persistState();
      renderAll();
      showToast(`Added subject "${name}"`);
    });

    ['subjTheoryMaxInput', 'subjPracMaxInput'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => {
        const th = Number(document.getElementById('subjTheoryMaxInput').value) || 0;
        const pr = Number(document.getElementById('subjPracMaxInput').value) || 0;
        if (th + pr > 0) document.getElementById('subjMaxInput').value = String(th + pr);
      });
    });

    document.getElementById('subjectsList').addEventListener('click', e => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const exam = getActiveExam();
      if (!exam) return;
      const idx = Number(btn.dataset.idx);
      if (btn.dataset.action === 'edit-subj') {
        const s = exam.subjects[idx];
        if (!s) return;
        const sp = getSubjSplit(s);
        editingSubjectIdx = idx;
        document.getElementById('subjNameInput').value = s.name;
        document.getElementById('subjTheoryMaxInput').value = String(sp.thMax);
        document.getElementById('subjPracMaxInput').value = String(sp.prMax);
        document.getElementById('subjMaxInput').value = String(s.max);
        const addlChk = document.getElementById('subjIsAdditionalInput');
        if (addlChk) addlChk.checked = !!s.isAdditional;
        document.getElementById('btnSubjSubmit').textContent = '💾 Update Subject';
        document.getElementById('btnSubjCancelEdit').classList.remove('hidden');
        renderAll();
      } else if (btn.dataset.action === 'toggle-addl-subj') {
        const s = exam.subjects[idx];
        if (!s) return;
        pushUndo();
        s.isAdditional = !s.isAdditional;
        persistState();
        renderAll();
        showToast(s.isAdditional ? `➕ "${s.name}" ab Additional Subject hai (Total mein count nahi hoga)` : `⭐ "${s.name}" ab Main Subject hai`);
      } else if (btn.dataset.action === 'del-subj') {
        pushUndo();
        exam.subjects.splice(idx, 1);
        if (editingSubjectIdx === idx) resetSubjectEditMode();
        persistState();
        renderAll();
        showToast('Subject removed');
      }
    });

    document.getElementById('fStudentPhoto').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      compressImageToDataUrl(file, 220, false, dataUrl => {
        pendingStudentPhoto = dataUrl;
        showToast('Student photo compressed & ready');
      });
    });
    document.getElementById('btnClearIndividualPhoto').addEventListener('click', () => {
      pendingStudentPhoto = '';
      document.getElementById('fStudentPhoto').value = '';
      showToast('Individual photo cleared');
    });

    document.getElementById('studentForm').addEventListener('submit', e => {
      e.preventDefault();
      if (state.config.exam_locked) { showToast('🔒 Exam is locked! Unlock first.'); return; }
      const exam = getActiveExam();
      if (exam) pushUndo();
      if (!exam) return;
      const roll = document.getElementById('fRoll').value.trim();
      const name = document.getElementById('fName').value.trim();
      if (!roll || !name) return;

      const existingIdx = exam.students.findIndex(s => String(s.roll_no || '').trim().toLowerCase() === roll.toLowerCase());
      const fAdmVal = (document.getElementById('fAdmNo')?.value || '').trim();
      const fFatherVal = (document.getElementById('fFather')?.value || '').trim();
      if (existingIdx < 0) {
        const dupByAdm = fAdmVal ? exam.students.find(s => s.admission_no && String(s.admission_no).trim().toLowerCase() === fAdmVal.toLowerCase()) : null;
        if (dupByAdm) {
          showToast(`🛡️ Duplicate blocked! Admission No "${fAdmVal}" pehle se ${dupByAdm.name} (Roll ${dupByAdm.roll_no}) ke paas hai.`);
          return;
        }
        const dupByName = fFatherVal ? exam.students.find(s =>
          String(s.name || '').trim().toLowerCase() === name.toLowerCase() &&
          String(s.father_name || '').trim().toLowerCase() === fFatherVal.toLowerCase()
        ) : null;
        if (dupByName) {
          showToast(`🛡️ Duplicate blocked! "${name}" (S/O ${fFatherVal}) is test mein Roll ${dupByName.roll_no} par pehle se added hai.`);
          return;
        }
      }
      const prevRecord = existingIdx >= 0 ? exam.students[existingIdx] : null;
      const marks = { ...(prevRecord?.marks || {}) };
      const termMarks = JSON.parse(JSON.stringify(prevRecord?.termMarks || {}));
      const cbseTermMarks = JSON.parse(JSON.stringify(prevRecord?.cbseTermMarks || {}));
      const splitMarks = JSON.parse(JSON.stringify(prevRecord?.splitMarks || {}));

      document.querySelectorAll('#subjectMarksInputs input[data-subj]').forEach(inp => {
        const subj = inp.dataset.subj;
        const part = inp.dataset.part;
        const raw = inp.value.trim();
        const parsedVal = raw.toUpperCase() === 'AB'
          ? 'AB'
          : (raw !== '' ? (Number.isFinite(Number(raw)) ? Number(raw) : raw) : '');

        if (part === 't1Th' || part === 't1Pr' || part === 't2Th' || part === 't2Pr') {
          if (!cbseTermMarks[subj]) cbseTermMarks[subj] = { t1Th: '', t1Pr: '', t2Th: '', t2Pr: '' };
          cbseTermMarks[subj][part] = parsedVal;
          const c = cbseTermMarks[subj];
          const sum = sumMarkValues(c.t1Th, c.t1Pr, c.t2Th, c.t2Pr);
          marks[subj] = (c.t1Th === 'AB' && c.t1Pr === 'AB' && c.t2Th === 'AB' && c.t2Pr === 'AB') ? 'AB' : sum;
        } else if (part === 'th' || part === 'pr') {
          if (!splitMarks[subj]) splitMarks[subj] = { th: '', pr: '' };
          splitMarks[subj][part] = parsedVal;
          const s = splitMarks[subj];
          marks[subj] = (s.th === 'AB' && s.pr === 'AB') ? 'AB' : sumMarkValues(s.th, s.pr);
        } else if (part === 't1' || part === 't2') {
          if (!termMarks[subj]) termMarks[subj] = { t1: '', t2: '' };
          termMarks[subj][part] = parsedVal;
          marks[subj] = (termMarks[subj].t1 === 'AB' && termMarks[subj].t2 === 'AB') ? 'AB' : sumMarkValues(termMarks[subj].t1, termMarks[subj].t2);
        } else if (parsedVal !== '') {
          marks[subj] = parsedVal;
        } else {
          delete marks[subj];
        }
      });

      const addlName = document.getElementById('fAddlName').value.trim();
      const addlMax = Math.max(1, Number(document.getElementById('fAddlMax').value) || 100);
      const addlRaw = document.getElementById('fAddlObt').value.trim();
      if (!addlName && addlRaw) {
        showToast('Additional marks ke liye subject name bhi bharein.');
        document.getElementById('fAddlName').focus();
        return;
      }
      if (addlName && addlRaw) {
        const listed = exam.subjects.find(s => String(s.name || '').trim().toLowerCase() === addlName.toLowerCase());
        const listedRole = listed ? ((prevRecord?.subjectRoles && prevRecord.subjectRoles[listed.name]) || (listed.isAdditional ? 'additional' : 'main')) : '';
        if (listed && listedRole !== 'skip') {
          showToast(`"${listed.name}" test subject list mein hai. Uski row ko Additional karein, aur yahan dobara na bharein.`);
          document.getElementById('fAddlName').focus();
          return;
        }
        if (!['AB', 'ABSENT'].includes(addlRaw.toUpperCase())) {
          const mark = Number(addlRaw);
          if (!Number.isFinite(mark) || mark < 0 || mark > addlMax) {
            showToast(`Additional marks 0 se ${addlMax} ke beech, ya AB hone chahiye.`);
            document.getElementById('fAddlObt').focus();
            return;
          }
        }
      }
      const cbseAddlGrades = parseCbseAddlGradesStr(document.getElementById('fCbseAddlGrades').value);
      const record = {
        roll_no: roll,
        name,
        father_name: document.getElementById('fFather').value.trim(),
        mother_name: document.getElementById('fMother').value.trim(),
        class: document.getElementById('fClass').value.trim() || exam.cls,
        section: document.getElementById('fSection').value.trim() || exam.section,
        dob: document.getElementById('fDob').value.trim(),
        admission_no: document.getElementById('fAdm').value.trim(),
        unique_id: document.getElementById('fUniqueId').value.trim() || prevRecord?.unique_id || generateUniqueStudentId(),
        attendance: document.getElementById('fAttend').value.trim(),
        stream: document.getElementById('fStream')?.value.trim() || '',
        status: document.getElementById('fStatus')?.value || 'Active',
        remarks: document.getElementById('fRemarks').value.trim(),
        co_health: document.getElementById('fCoHealth').value,
        co_health_t2: document.getElementById('fCoHealthT2').value,
        co_discipline: document.getElementById('fCoDiscipline').value,
        co_discipline_t2: document.getElementById('fCoDisciplineT2').value,
        disc_5pt_t1: document.getElementById('fDisc5T1').value,
        disc_5pt_t2: document.getElementById('fDisc5T2').value,
        cbseAddlGrades,
        photo: pendingStudentPhoto || (prevRecord?.photo || ''),
        marks,
        termMarks,
        cbseTermMarks,
        splitMarks,
        subjectRoles: { ...(prevRecord?.subjectRoles || {}) },
        addl_name: addlName,
        addl_max: addlMax,
        addl_obt: addlRaw.toUpperCase() === 'AB'
          ? 'AB'
          : (addlRaw !== '' ? (Number.isFinite(Number(addlRaw)) ? Number(addlRaw) : addlRaw) : '')
      };

      if (existingIdx >= 0) exam.students[existingIdx] = record;
      else exam.students.push(record);

      pendingStudentPhoto = '';
      e.target.reset();
      document.getElementById('fAddlMax').value = '100';
      const uidReset = document.getElementById('fUniqueId');
      if (uidReset) { uidReset.readOnly = false; uidReset.classList.remove('bg-slate-100', 'text-slate-500'); uidReset.title = ''; }
      document.getElementById('studentFormTitle').textContent = '➕ Add / Edit Student Manually';
      persistState();
      renderAll();
      showToast(`Saved Roll No. ${roll} (${name})`);
    });

    document.getElementById('btnClearStudentForm').addEventListener('click', () => {
      pendingStudentPhoto = '';
      document.getElementById('studentForm').reset();
      document.getElementById('fAddlMax').value = '100';
      document.getElementById('studentFormTitle').textContent = '➕ Add / Edit Student Manually';
    });

    document.getElementById('studentsTableBody').addEventListener('click', e => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const exam = getActiveExam();
      if (!exam) return;
      const roll = btn.dataset.roll;
      if (btn.dataset.action === 'del-student') {
        if (state.config.exam_locked) { showToast('🔒 Exam is locked! Unlock first.'); return; }
        pushUndo();
        exam.students = exam.students.filter(s => s.roll_no !== roll);
        if (selectedStudentFilter === roll) selectedStudentFilter = 'ALL';
        persistState();
        renderAll();
        showToast(`Deleted Roll No. ${roll}`);
      } else if (btn.dataset.action === 'edit-student') {
        const st = exam.students.find(s => s.roll_no === roll);
        if (!st) return;
        pendingStudentPhoto = st.photo || '';
        document.getElementById('studentFormTitle').textContent = `✏️ Editing Roll No. ${roll}`;
        document.getElementById('fRoll').value = st.roll_no;
        document.getElementById('fName').value = st.name;
        document.getElementById('fFather').value = st.father_name || '';
        document.getElementById('fMother').value = st.mother_name || '';
        document.getElementById('fClass').value = st.class || '';
        document.getElementById('fSection').value = st.section || '';
        document.getElementById('fDob').value = st.dob || '';
        document.getElementById('fAdm').value = st.admission_no || '';
        document.getElementById('fUniqueId').value = st.unique_id || '';
        document.getElementById('fAttend').value = st.attendance || '';
        if (document.getElementById('fStream')) document.getElementById('fStream').value = st.stream || '';
        if (document.getElementById('fStatus')) document.getElementById('fStatus').value = st.status || 'Active';
        const uidInp = document.getElementById('fUniqueId');
        if (uidInp) { uidInp.readOnly = true; uidInp.classList.add('bg-slate-100', 'text-slate-500'); uidInp.title = 'Permanent Unique ID (Locked)'; }
        document.getElementById('fRemarks').value = st.remarks || '';
        document.getElementById('fCoHealth').value = st.co_health || 'A';
        document.getElementById('fCoHealthT2').value = st.co_health_t2 || st.co_health || 'A';
        document.getElementById('fCoDiscipline').value = st.co_discipline || 'A';
        document.getElementById('fCoDisciplineT2').value = st.co_discipline_t2 || st.co_discipline || 'A';
        document.getElementById('fDisc5T1').value = st.disc_5pt_t1 || 'A';
        document.getElementById('fDisc5T2').value = st.disc_5pt_t2 || st.disc_5pt_t1 || 'A';
        document.getElementById('fCbseAddlGrades').value = formatCbseAddlGradesStr(st.cbseAddlGrades);
        document.getElementById('fAddlName').value = st.addl_name || '';
        document.getElementById('fAddlMax').value = st.addl_max || 100;
        document.getElementById('fAddlObt').value = st.addl_obt ?? '';
        document.querySelectorAll('#subjectMarksInputs input[data-subj]').forEach(inp => {
          const subj = inp.dataset.subj;
          const p = inp.dataset.part;
          if (p === 't1Th' || p === 't1Pr' || p === 't2Th' || p === 't2Pr') inp.value = st.cbseTermMarks?.[subj]?.[p] ?? '';
          else if (p === 'th' || p === 'pr') inp.value = st.splitMarks?.[subj]?.[p] ?? '';
          else if (p === 't1') inp.value = st.termMarks?.[subj]?.t1 ?? '';
          else if (p === 't2') inp.value = st.termMarks?.[subj]?.t2 ?? '';
          else inp.value = st.marks?.[subj] ?? '';
        });
        document.getElementById('studentForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    document.getElementById('btnDownloadTemplate').addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam) return;
      const fmt = getExamFormat(exam);
      const baseCols = ['Roll No', 'Name', "Father's Name", "Mother's Name", 'Class', 'Section', 'DOB', 'Admission No', 'Attendance', 'Remarks'];
      let subjCols;
      if (fmt === 'cbse_term1_term2') {
        subjCols = exam.subjects.flatMap(s => [`${s.name}_T1_Th`, `${s.name}_T1_Pr`, `${s.name}_T2_Th`, `${s.name}_T2_Pr`]);
      } else if (fmt === 'cbse_annual_split') {
        subjCols = exam.subjects.flatMap(s => [`${s.name}_Theory`, `${s.name}_Practical`]);
      } else {
        subjCols = state.config.multi_term_mode
          ? exam.subjects.flatMap(s => [`${s.name}_T1`, `${s.name}_T2`])
          : exam.subjects.map(s => `${s.name}_Obt`);
      }
      const cols = baseCols.concat(subjCols);
      if (fmt === 'cbse_term1_term2') cols.push('Addl_Grades');
      cols.push('Addl_Subj_Name', 'Addl_Subj_Max', 'Addl_Subj_Obt');

      if (window.XLSX) {
        const ws = XLSX.utils.aoa_to_sheet([cols]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Results');
        XLSX.writeFile(wb, 'report_card_template.xlsx');
      } else {
        const blob = new Blob([cols.join(',') + '\n'], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'report_card_template.csv';
        a.click();
      }
      showToast('Template downloaded');
    });

    // ==================== SMART MESSY EXCEL AUTO-DETECT ENGINE ====================
    let SMART_EXCEL_CTX = null;

    const SUBJECT_ALIASES = {
      'eng': 'English', 'english': 'English', 'eng core': 'English', 'english core': 'English', 'eng lang': 'English',
      'math': 'Mathematics', 'maths': 'Mathematics', 'mathematics': 'Mathematics', 'math std': 'Mathematics', 'math basic': 'Mathematics',
      'sci': 'Science', 'science': 'Science', 'gen sci': 'Science', 'general science': 'Science',
      'sst': 'Social Science', 's st': 'Social Science', 'soc sci': 'Social Science', 'social': 'Social Science', 'social science': 'Social Science', 'social studies': 'Social Science', 's studies': 'Social Science',
      'hin': 'Hindi', 'hindi': 'Hindi', 'hindi a': 'Hindi', 'hindi b': 'Hindi',
      'skt': 'Sanskrit', 'sanskrit': 'Sanskrit',
      'comp': 'Computer', 'computer': 'Computer', 'cs': 'Computer', 'comp sci': 'Computer', 'it': 'Computer', 'ai': 'Computer', 'ip': 'Informatics Practices',
      'phy': 'Physics', 'physics': 'Physics',
      'chem': 'Chemistry', 'chemistry': 'Chemistry',
      'bio': 'Biology', 'biology': 'Biology',
      'pol': 'Political Science', 'pol sci': 'Political Science', 'political science': 'Political Science', 'civics': 'Political Science',
      'hist': 'History', 'history': 'History',
      'geo': 'Geography', 'geography': 'Geography',
      'eco': 'Economics', 'econ': 'Economics', 'economics': 'Economics',
      'acc': 'Accountancy', 'acct': 'Accountancy', 'accounts': 'Accountancy', 'accountancy': 'Accountancy',
      'bst': 'Business Studies', 'business': 'Business Studies', 'business studies': 'Business Studies',
      'pe': 'Physical Education', 'phy edu': 'Physical Education', 'phe': 'Physical Education', 'physical education': 'Physical Education',
      'pun': 'Punjabi', 'punjabi': 'Punjabi',
      'gk': 'General Knowledge', 'art': 'Fine Arts', 'fine art': 'Fine Arts', 'fine arts': 'Fine Arts', 'drawing': 'Drawing', 'music': 'Music', 'evs': 'EVS', 'psych': 'Psychology', 'psychology': 'Psychology', 'socio': 'Sociology', 'sociology': 'Sociology'
    };

    function normHeaderStr(str) {
      return String(str ?? '')
        .toLowerCase()
        .replace(/\([^)]*\)|\[[^\]]*\]/g, ' ')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
    }

    function extractMaxFromHeader(str) {
      const s = String(str ?? '');
      const m = s.match(/(?:\(|\[|\/|max\s*[:=-]?\s*|mm\s*[:=-]?\s*|out\s*of\s*)(\d{1,3})(?:\)|\]|\b)/i);
      if (m) {
        const num = Number(m[1]);
        if (num >= 5 && num <= 200) return num;
      }
      return null;
    }

    function cleanMarkCell(raw) {
      if (raw === null || raw === undefined) return { val: '', maxHint: null };
      const str = String(raw).trim();
      if (!str) return { val: '', maxHint: null };
      const up = str.toUpperCase().replace(/\./g, '');
      if (up === 'AB' || up === 'ABS' || up === 'ABSENT' || up === 'A') return { val: 'AB', maxHint: null };
      if (up === '-' || up === '--' || up === 'NA' || up === 'N/A' || up === 'NIL' || up === 'NULL') return { val: '', maxHint: null };
      const frac = str.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
      if (frac) {
        return { val: Number(frac[1]), maxHint: Number(frac[2]) };
      }
      const numStr = str.replace(/,/g, '');
      if (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(numStr) && Number.isFinite(Number(numStr))) {
        return { val: Number(numStr), maxHint: null };
      }
      return { val: str, maxHint: null, invalid: true };
    }

    function parseCsvMatrix(text) {
      const source = String(text ?? '').replace(/^\uFEFF/, '');
      const rows = [];
      let row = [];
      let field = '';
      let inQuotes = false;
      for (let i = 0; i < source.length; i++) {
        const char = source[i];
        if (inQuotes) {
          if (char === '"' && source[i + 1] === '"') {
            field += '"';
            i++;
          } else if (char === '"') {
            inQuotes = false;
          } else {
            field += char;
          }
        } else if (char === '"' && field === '') {
          inQuotes = true;
        } else if (char === ',') {
          row.push(field);
          field = '';
        } else if (char === '\n' || char === '\r') {
          row.push(field);
          if (row.some(cell => String(cell).length)) rows.push(row);
          row = [];
          field = '';
          if (char === '\r' && source[i + 1] === '\n') i++;
        } else {
          field += char;
        }
      }
      row.push(field);
      if (row.some(cell => String(cell).length)) rows.push(row);
      return rows;
    }

    function isSummaryOrJunkRow(rowArr) {
      const joined = rowArr.map(c => String(c ?? '').trim().toLowerCase()).filter(Boolean).join(' ');
      if (!joined) return true;
      if (/^(total|grand total|class total|average|class avg|avg|mean|highest|lowest|max marks|min marks|pass %|pass count|fail count|summary|prepared by|checked by|principal|signature|date:)/i.test(joined)) {
        return true;
      }
      return false;
    }

    function detectBestHeaderRow(matrix, exam) {
      const scanLimit = Math.min(20, matrix.length);
      const subjTokens = (exam.subjects || []).map(s => normHeaderStr(s.name));
      let bestIdx = 0;
      let bestScore = -999;
      for (let r = 0; r < scanLimit; r++) {
        const row = matrix[r] || [];
        const nonEmpty = row.map(c => String(c ?? '').trim()).filter(Boolean);
        if (nonEmpty.length < 2) continue;
        let score = 0;
        let textCount = 0;
        for (const cell of nonEmpty) {
          const n = normHeaderStr(cell);
          if (!n) continue;
          if (/^\d+(\.\d+)?$/.test(n)) { score -= 1; continue; }
          textCount++;
          if (/\b(roll|rno|r no|name|student|candidate|father|mother|adm|admission|srn|dob|birth|att|attendance)\b/.test(n)) score += 6;
          if (SUBJECT_ALIASES[n] || subjTokens.some(st => st && (n === st || n.includes(st) || st.includes(n)))) score += 4;
          if (/\b(theory|practical|term|pt|exam|marks|obt|max|th|pr|t1|t2)\b/.test(n)) score += 2;
        }
        score += Math.min(textCount, 12);
        if (score > bestScore) {
          bestScore = score;
          bestIdx = r;
        }
      }
      return bestIdx;
    }

    function isSubHeaderMaxRow(rowArr) {
      const nonEmpty = rowArr.map(c => String(c ?? '').trim()).filter(Boolean);
      if (!nonEmpty.length) return false;
      const joined = nonEmpty.join(' ').toLowerCase();
      if (/\b(max|mm|m\.m|out of|theory|practical|th|pr|obt)\b/.test(joined) && nonEmpty.filter(c => /^\d{1,3}$/.test(c)).length >= 2) return true;
      const numCells = nonEmpty.filter(c => { const n = Number(c); return !Number.isNaN(n) && n >= 5 && n <= 200; });
      if (numCells.length >= 3 && numCells.length >= nonEmpty.length * 0.7) {
        const firstTwo = [String(rowArr[0] ?? '').trim(), String(rowArr[1] ?? '').trim()].join(' ').toLowerCase();
        if (!firstTwo || /max|mm|marks|total/.test(firstTwo)) return true;
      }
      return false;
    }

    function guessColumnMapping(headerText, sampleVals, exam) {
      const raw = String(headerText ?? '').trim();
      const n = normHeaderStr(raw);
      if (!n) return { target: 'ignore', maxHint: null };

      // Ignore obvious serial / calculated / contact columns
      if (/^(s no|sno|sl no|sr no|serial|serial no|#|total|grand total|total marks|obt total|sum|percentage|percent|%|per|pct|grade|overall grade|result|status|pass fail|rank|position|division|div|phone|mobile|contact|mob|address|email)$/.test(n)) {
        return { target: 'ignore', maxHint: null };
      }

      // Identity fields
      if (/\b(roll|rno|r no|rollno|roll number|seat no)\b/.test(n)) return { target: 'roll_no', maxHint: null };
      if (/\b(father|fname|f name|guardian|s o|d o)\b/.test(n)) return { target: 'father_name', maxHint: null };
      if (/\b(mother|mname|m name)\b/.test(n)) return { target: 'mother_name', maxHint: null };
      if (/\b(unique id|unique_id|uid|student id|stu id|pen|apaar|apaar id)\b/.test(n)) return { target: 'unique_id', maxHint: null };
      if (/\b(adm|admission|reg no|registration|srn|scholar no|enroll|enrollment)\b/.test(n)) return { target: 'admission_no', maxHint: null };
      if (/\b(dob|d o b|birth|date of birth)\b/.test(n)) return { target: 'dob', maxHint: null };
      if (/\b(attendance|attend|att|present days)\b/.test(n)) return { target: 'attendance', maxHint: null };
      if (/\b(remark|remarks|comment|note)\b/.test(n)) return { target: 'remarks', maxHint: null };
      if (/^(class|cls|std|standard)$/.test(n)) return { target: 'class', maxHint: null };
      if (/^(sec|section)$/.test(n)) return { target: 'section', maxHint: null };
      if (/\b(stream|branch|group|faculty)\b/.test(n)) return { target: 'stream', maxHint: null };
      if (/^(student status|active left|tc status|left)$/.test(n)) return { target: 'status', maxHint: null };
      if (/\b(student name|name of student|candidate name|pupil name|scholar name)\b/.test(n) || n === 'name' || n === 'student') {
        return { target: 'name', maxHint: null };
      }
      if (/\b(addl|additional|extra)\b/.test(n) && /\b(subject|subj|course)\b/.test(n)) {
        if (/\bname\b/.test(n)) return { target: 'additional_name', maxHint: null };
        if (/\b(max|maximum|out of)\b/.test(n)) return { target: 'additional_max', maxHint: extractMaxFromHeader(raw) };
        if (/\b(obt|obtained|marks|score)\b/.test(n)) return { target: 'additional_obt', maxHint: extractMaxFromHeader(raw) };
      }

      // Detect component suffix (T1_Th, T1_Pr, T2_Th, T2_Pr, Theory, Practical, T1, T2)
      let comp = 'obt';
      let base = n;
      if (/\b(t1|term 1|term1|hy|half yearly)\b/.test(n) && /\b(th|theory|written|ext)\b/.test(n)) {
        comp = 't1Th'; base = n.replace(/\b(t1|term 1|term1|hy|half yearly|th|theory|written|ext|marks|obt)\b/g, '').trim();
      } else if (/\b(t1|term 1|term1|hy|half yearly)\b/.test(n) && /\b(pr|prac|practical|int|ia|nb|se|oral|pt)\b/.test(n)) {
        comp = 't1Pr'; base = n.replace(/\b(t1|term 1|term1|hy|half yearly|pr|prac|practical|int|ia|nb|se|oral|pt|marks|obt)\b/g, '').trim();
      } else if (/\b(t2|term 2|term2|annual|final)\b/.test(n) && /\b(th|theory|written|ext)\b/.test(n)) {
        comp = 't2Th'; base = n.replace(/\b(t2|term 2|term2|annual|final|th|theory|written|ext|marks|obt)\b/g, '').trim();
      } else if (/\b(t2|term 2|term2|annual|final)\b/.test(n) && /\b(pr|prac|practical|int|ia|nb|se|oral|pt)\b/.test(n)) {
        comp = 't2Pr'; base = n.replace(/\b(t2|term 2|term2|annual|final|pr|prac|practical|int|ia|nb|se|oral|pt|marks|obt)\b/g, '').trim();
      } else if (/\b(th|theory|written|ext|external)\b/.test(n)) {
        comp = 'th'; base = n.replace(/\b(th|theory|written|ext|external|marks|obt)\b/g, '').trim();
      } else if (/\b(pr|prac|practical|int|internal|ia|oral)\b/.test(n)) {
        comp = 'pr'; base = n.replace(/\b(pr|prac|practical|int|internal|ia|oral|marks|obt)\b/g, '').trim();
      } else if (/\b(t1|term 1|term1|pt|pt1|periodic)\b/.test(n)) {
        comp = 't1'; base = n.replace(/\b(t1|term 1|term1|pt|pt1|periodic|marks|obt)\b/g, '').trim();
      } else if (/\b(t2|term 2|term2|final|annual|exam)\b/.test(n)) {
        comp = 't2'; base = n.replace(/\b(t2|term 2|term2|final|annual|exam|marks|obt)\b/g, '').trim();
      } else {
        base = n.replace(/\b(obt|obtained|marks|score|out of \d+|\d+)\b/g, '').trim();
      }

      const maxHint = extractMaxFromHeader(raw);
      const canonical = SUBJECT_ALIASES[base] || SUBJECT_ALIASES[n] || '';

      // Match against existing exam subjects
      for (const s of (exam.subjects || [])) {
        const sn = normHeaderStr(s.name);
        if (base && (sn === base || sn === normHeaderStr(canonical) || sn.startsWith(base) || base.startsWith(sn))) {
          return { target: `subj:${s.name}:${comp}`, maxHint };
        }
      }

      // If it looks like a known subject alias not in exam yet, offer auto-add
      if (canonical) {
        return { target: `newsubj:${canonical}:${comp}`, maxHint };
      }

      // Otherwise check if column values look like marks (numeric, AB, or X/Max)
      const nonEmptySamples = sampleVals.filter(v => String(v ?? '').trim() !== '');
      if (nonEmptySamples.length > 0) {
        let markLike = 0;
        let inferredMax = maxHint;
        for (const sv of nonEmptySamples) {
          const parsed = cleanMarkCell(sv);
          if (parsed.val === 'AB' || (typeof parsed.val === 'number' && parsed.val >= 0 && parsed.val <= 200)) {
            markLike++;
            if (parsed.maxHint && !inferredMax) inferredMax = parsed.maxHint;
          }
        }
        if (markLike >= Math.ceil(nonEmptySamples.length * 0.6)) {
          const cleanTitle = raw.replace(/\([^)]*\)|\[[^\]]*\]/g, '').replace(/_(obt|marks|th|pr|t1|t2)$/i, '').trim() || `Subject`;
          const titled = cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1);
          return { target: `newsubj:${titled}:${comp}`, maxHint: inferredMax };
        }
      }

      return { target: 'ignore', maxHint: null };
    }

    function parseMatrixWithSmartDetect(matrix, headerRowIdx, exam) {
      const headerRow = matrix[headerRowIdx] || [];
      let dataStart = headerRowIdx + 1;
      let subMaxHints = {};
      if (dataStart < matrix.length && isSubHeaderMaxRow(matrix[dataStart])) {
        const sub = matrix[dataStart];
        sub.forEach((cell, cIdx) => {
          const num = Number(String(cell ?? '').trim());
          if (!Number.isNaN(num) && num >= 5 && num <= 200) subMaxHints[cIdx] = num;
        });
        dataStart++;
      }

      const rawDataRows = matrix.slice(dataStart);
      const cleanDataRows = [];
      let skippedRows = 0;
      for (const r of rawDataRows) {
        if (!r || isSummaryOrJunkRow(r)) { skippedRows++; continue; }
        cleanDataRows.push(r);
      }

      const maxCols = Math.max(headerRow.length, ...cleanDataRows.slice(0, 10).map(r => r.length), 0);
      const columns = [];
      for (let c = 0; c < maxCols; c++) {
        const hText = String(headerRow[c] ?? '').trim() || `Column ${c + 1}`;
        const samples = cleanDataRows.slice(0, 8).map(r => r[c] ?? '');
        if (hText.startsWith('Column ') && samples.every(v => String(v ?? '').trim() === '')) continue;
        const guessed = guessColumnMapping(hText, samples, exam);
        const maxHint = guessed.maxHint || subMaxHints[c] || null;
        columns.push({
          colIdx: c,
          header: hText,
          samples: samples.filter(v => String(v ?? '').trim() !== '').slice(0, 3),
          target: guessed.target,
          maxHint
        });
      }

      // Deduplicate unique identity fields so only the best column claims 'name' or 'roll_no'
      const seenUnique = new Set();
      for (const col of columns) {
        if (['roll_no', 'name', 'father_name', 'mother_name', 'admission_no', 'unique_id', 'dob', 'attendance', 'remarks', 'class', 'section'].includes(col.target)) {
          if (seenUnique.has(col.target)) col.target = 'ignore';
          else seenUnique.add(col.target);
        }
      }

      return { headerRowIdx, dataStart, cleanDataRows, skippedRows, columns };
    }

    function buildTargetOptionsHtml(selectedTarget, exam, colObj) {
      const identityOpts = [
        ['ignore', '— Ignore Column —'],
        ['roll_no', '🎓 Roll No'],
        ['name', '👤 Student Name *'],
        ['father_name', "👨 Father's Name"],
        ['mother_name', "👩 Mother's Name"],
        ['admission_no', '🆔 Admission No'],
        ['unique_id', '🔑 Unique Student ID'],
        ['dob', '🎂 Date of Birth (DOB)'],
        ['class', '🏫 Class'],
        ['section', '🏷️ Section'],
        ['stream', '🧭 Stream (Sci/Comm/Arts)'],
        ['status', '🚪 Status (Active / Left)'],
        ['attendance', '📅 Attendance'],
        ['remarks', '💬 Remarks']
      ];
      let html = '<optgroup label="Student Details">';
      for (const [val, lbl] of identityOpts) {
        html += `<option value="${escapeHtml(val)}" ${selectedTarget === val ? 'selected' : ''}>${escapeHtml(lbl)}</option>`;
      }
      html += `</optgroup><optgroup label="Student-specific Additional Subject">
        <option value="additional_name" ${selectedTarget === 'additional_name' ? 'selected' : ''}>➕ Additional Subject Name</option>
        <option value="additional_max" ${selectedTarget === 'additional_max' ? 'selected' : ''}>🔢 Additional Subject Max Marks</option>
        <option value="additional_obt" ${selectedTarget === 'additional_obt' ? 'selected' : ''}>📝 Additional Subject Obtained Marks</option>
      </optgroup><optgroup label="Existing Exam Subjects">`;
      for (const s of (exam.subjects || [])) {
        const variants = [
          [`subj:${s.name}:obt`, `📘 ${s.name} (Total / Obt)`],
          [`subj:${s.name}:th`, `📘 ${s.name} — Theory`],
          [`subj:${s.name}:pr`, `🧪 ${s.name} — Practical`],
          [`subj:${s.name}:t1`, `📗 ${s.name} — PT / Term 1`],
          [`subj:${s.name}:t2`, `📗 ${s.name} — Exam / Term 2`],
          [`subj:${s.name}:t1Th`, `📙 ${s.name} — T1 Theory`],
          [`subj:${s.name}:t1Pr`, `📙 ${s.name} — T1 Internal`],
          [`subj:${s.name}:t2Th`, `📙 ${s.name} — T2 Theory`],
          [`subj:${s.name}:t2Pr`, `📙 ${s.name} — T2 Internal`]
        ];
        for (const [val, lbl] of variants) {
          html += `<option value="${escapeHtml(val)}" ${selectedTarget === val ? 'selected' : ''}>${escapeHtml(lbl)}</option>`;
        }
      }
      html += '</optgroup>';
      const cleanName = (colObj.header || 'New Subject').replace(/\([^)]*\)|\[[^\]]*\]/g, '').trim() || 'New Subject';
      const newVal = selectedTarget.startsWith('newsubj:') ? selectedTarget : `newsubj:${cleanName}:obt`;
      const newLabelName = newVal.split(':')[1] || cleanName;
      html += `<optgroup label="Auto-Add New Subject">
        <option value="${escapeHtml(newVal)}" ${selectedTarget.startsWith('newsubj:') ? 'selected' : ''}>✨ + New Subject: ${escapeHtml(newLabelName)}${colObj.maxHint ? ` (Max ${colObj.maxHint})` : ''}</option>
      </optgroup>`;
      return html;
    }

    function renderSmartExcelModal() {
      if (!SMART_EXCEL_CTX) return;
      const exam = getActiveExam();
      if (!exam) return;
      const { sheetNames, activeSheet, matrix, parsed, fileName } = SMART_EXCEL_CTX;

      document.getElementById('smartExcelFileLabel').textContent = `File: ${fileName} — Columns aur messy rows automatically clean ho gaye hain.`;

      const sheetSel = document.getElementById('smartSheetSelect');
      sheetSel.innerHTML = sheetNames.map(sn => `<option value="${escapeHtml(sn)}" ${sn === activeSheet ? 'selected' : ''}>${escapeHtml(sn)}</option>`).join('');

      const headerSel = document.getElementById('smartHeaderRowSelect');
      const maxHdr = Math.min(15, matrix.length);
      let hOpts = '';
      for (let i = 0; i < maxHdr; i++) {
        const preview = (matrix[i] || []).map(c => String(c ?? '').trim()).filter(Boolean).slice(0, 4).join(' | ');
        hOpts += `<option value="${i}" ${i === parsed.headerRowIdx ? 'selected' : ''}>Row ${i + 1}${preview ? ` — ${escapeHtml(preview.slice(0, 42))}` : ' (Blank)'}</option>`;
      }
      headerSel.innerHTML = hOpts;

      const mappedCount = parsed.columns.filter(c => c.target !== 'ignore').length;
      document.getElementById('smartDetectStats').innerHTML =
        `✅ <strong>${parsed.cleanDataRows.length}</strong> students detected &bull; <strong>${mappedCount}</strong> columns matched` +
        (parsed.skippedRows > 0 ? `<br><span class="text-[11px] font-normal text-emerald-700">${parsed.skippedRows} blank/summary row(s) auto-skipped</span>` : '');

      const mapTbody = document.getElementById('smartMappingTbody');
      mapTbody.innerHTML = parsed.columns.map((col, idx) => `
        <tr class="${col.target === 'ignore' ? 'bg-slate-50/70 text-slate-400' : 'bg-white'}">
          <td class="px-3 py-2 font-semibold text-slate-800">${escapeHtml(col.header)}${col.maxHint ? ` <span class="text-[10px] bg-indigo-100 text-indigo-800 px-1.5 py-0.5 rounded">Max ${col.maxHint}</span>` : ''}</td>
          <td class="px-3 py-2 text-slate-500 max-w-[180px] truncate">${escapeHtml(col.samples.join(', ') || '—')}</td>
          <td class="px-3 py-2">
            <select data-smart-col="${idx}" class="w-full border border-slate-300 rounded-lg px-2 py-1 text-xs bg-white font-medium text-slate-800">
              ${buildTargetOptionsHtml(col.target, exam, col)}
            </select>
          </td>
        </tr>
      `).join('');

      mapTbody.querySelectorAll('select[data-smart-col]').forEach(sel => {
        sel.addEventListener('change', () => {
          const i = Number(sel.dataset.smartCol);
          SMART_EXCEL_CTX.parsed.columns[i].target = sel.value;
          renderSmartPreviewTable();
        });
      });

      renderSmartPreviewTable();
      document.getElementById('smartExcelModal').classList.remove('hidden');
    }

    function renderSmartPreviewTable() {
      if (!SMART_EXCEL_CTX) return;
      const { parsed } = SMART_EXCEL_CTX;
      const activeCols = parsed.columns.filter(c => c.target !== 'ignore');
      const thead = document.getElementById('smartPreviewThead');
      const tbody = document.getElementById('smartPreviewTbody');
      if (!activeCols.length) {
        thead.innerHTML = '<tr><th class="px-3 py-2">No columns mapped</th></tr>';
        tbody.innerHTML = '<tr><td class="px-3 py-3 text-slate-500">Kripya upar kam se kam Student Name column map karein.</td></tr>';
        return;
      }
      thead.innerHTML = '<tr>' + activeCols.map(c => {
        const lbl = c.target.startsWith('subj:') || c.target.startsWith('newsubj:')
          ? c.target.split(':')[1] + (c.target.split(':')[2] !== 'obt' ? ` (${c.target.split(':')[2]})` : '')
          : c.target.replace('_', ' ').toUpperCase();
        return `<th class="px-2.5 py-2 font-bold whitespace-nowrap">${escapeHtml(lbl)}</th>`;
      }).join('') + '</tr>';

      const sampleRows = parsed.cleanDataRows.slice(0, 4);
      tbody.innerHTML = sampleRows.map((row, rIdx) => {
        return '<tr>' + activeCols.map(c => {
          let rawVal = row[c.colIdx] ?? '';
          if (c.target.startsWith('subj:') || c.target.startsWith('newsubj:')) {
            const cleaned = cleanMarkCell(rawVal);
            rawVal = cleaned.val === '' ? '—' : cleaned.val;
          } else if (c.target === 'dob') {
            rawVal = formatExcelDate(rawVal);
          } else if (c.target === 'roll_no' && !String(rawVal).trim()) {
            rawVal = String(rIdx + 1);
          } else {
            rawVal = String(rawVal).trim() || '—';
          }
          return `<td class="px-2.5 py-1.5 whitespace-nowrap text-slate-700">${escapeHtml(String(rawVal))}</td>`;
        }).join('') + '</tr>';
      }).join('');

      document.getElementById('btnConfirmSmartExcel').textContent = `✅ Confirm & Import ${parsed.cleanDataRows.length} Students`;
    }

    function executeSmartExcelImport() {
      try {
      if (!SMART_EXCEL_CTX) return;
      const exam = getActiveExam();
      if (!exam) { showToast('❌ Koi active exam select nahi hai.'); return; }
      if (state.config.exam_locked) { showToast('🔒 Exam locked hai! Pehle unlock karein.'); return; }
      const { parsed } = SMART_EXCEL_CTX;
      const autoAddSubjects = document.getElementById('chkSmartAutoAddSubjects').checked;

      // Auto-add any new subjects first
      if (autoAddSubjects) {
        for (const col of parsed.columns) {
          if (col.target.startsWith('newsubj:')) {
            const parts = col.target.split(':');
            const subjName = parts[1];
            const comp = parts[2] || 'obt';
            if (!exam.subjects.some(s => normHeaderStr(s.name) === normHeaderStr(subjName))) {
              const inferredMax = col.maxHint || (comp === 'th' ? 80 : comp === 'pr' ? 20 : 100);
              exam.subjects.push({
                name: subjName,
                max: comp === 'th' || comp === 'pr' ? 100 : inferredMax,
                theoryMax: comp === 'th' ? inferredMax : 80,
                pracMax: comp === 'pr' ? inferredMax : 20,
                max_theory: comp === 'th' ? inferredMax : 80,
                max_practical: comp === 'pr' ? inferredMax : 20,
                pass: Math.round((comp === 'th' || comp === 'pr' ? 100 : inferredMax) * 0.33)
              });
            }
          }
        }
      }

      let imported = 0;
      let dupMergedInExcel = 0;
      const seenExcelKeys = new Set();
      let autoRollCounter = 1;
      for (const row of parsed.cleanDataRows) {
        let roll = '';
        let name = '';
        let father_name = '';
        let mother_name = '';
        let admission_no = '';
        let unique_id = '';
        let dob = '';
        let cls = exam.cls;
        let section = exam.section;
        let attendance = '';
        let remarks = '';
        const marks = {};
        const termMarks = {};
        const cbseTermMarks = {};
        const splitMarks = {};
        let addlName = '';
        let addlMax = 100;
        let addlObt = '';

        for (const col of parsed.columns) {
          if (col.target === 'ignore') continue;
          const rawVal = row[col.colIdx];
          if (col.target === 'roll_no') roll = String(rawVal ?? '').trim();
          else if (col.target === 'name') name = String(rawVal ?? '').trim();
          else if (col.target === 'father_name') father_name = String(rawVal ?? '').trim();
          else if (col.target === 'mother_name') mother_name = String(rawVal ?? '').trim();
          else if (col.target === 'admission_no') admission_no = String(rawVal ?? '').trim();
          else if (col.target === 'unique_id') unique_id = String(rawVal ?? '').trim();
          else if (col.target === 'dob') dob = formatExcelDate(rawVal);
          else if (col.target === 'class' && String(rawVal ?? '').trim()) cls = String(rawVal).trim();
          else if (col.target === 'section' && String(rawVal ?? '').trim()) section = String(rawVal).trim();
          else if (col.target === 'attendance') attendance = String(rawVal ?? '').trim();
          else if (col.target === 'remarks') remarks = String(rawVal ?? '').trim();
          else if (col.target === 'additional_name') addlName = String(rawVal ?? '').trim();
          else if (col.target === 'additional_max') addlMax = Number(String(rawVal ?? '').replace(/,/g, '')) || 100;
          else if (col.target === 'additional_obt') addlObt = cleanMarkCell(rawVal).val;
          else if (col.target.startsWith('subj:') || (autoAddSubjects && col.target.startsWith('newsubj:'))) {
            const parts = col.target.split(':');
            const targetName = parts[1];
            const comp = parts[2] || 'obt';
            const subjObj = exam.subjects.find(s => normHeaderStr(s.name) === normHeaderStr(targetName));
            if (!subjObj) continue;
            const sName = subjObj.name;
            const cleaned = cleanMarkCell(rawVal);
            if (cleaned.val === '') continue;

            if (comp === 'obt') {
              marks[sName] = cleaned.val;
            } else if (comp === 'th' || comp === 'pr') {
              if (!splitMarks[sName]) splitMarks[sName] = { th: '', pr: '' };
              splitMarks[sName][comp] = cleaned.val;
            } else if (comp === 't1' || comp === 't2') {
              if (!termMarks[sName]) termMarks[sName] = { t1: '', t2: '' };
              termMarks[sName][comp] = cleaned.val;
            } else if (['t1Th', 't1Pr', 't2Th', 't2Pr'].includes(comp)) {
              if (!cbseTermMarks[sName]) cbseTermMarks[sName] = { t1Th: '', t1Pr: '', t2Th: '', t2Pr: '' };
              cbseTermMarks[sName][comp] = cleaned.val;
            }
          }
        }

        if (!name) continue;
        if (!roll) roll = String(autoRollCounter++);

        // Reconcile composite marks into total marks[sName]
        for (const sName of Object.keys(splitMarks)) {
          const sp = splitMarks[sName];
          marks[sName] = (sp.th === 'AB' && sp.pr === 'AB') ? 'AB' : sumMarkValues(sp.th, sp.pr);
        }
        for (const sName of Object.keys(termMarks)) {
          const tm = termMarks[sName];
          marks[sName] = (tm.t1 === 'AB' && tm.t2 === 'AB') ? 'AB' : sumMarkValues(tm.t1, tm.t2);
        }
        for (const sName of Object.keys(cbseTermMarks)) {
          const c = cbseTermMarks[sName];
          marks[sName] = (c.t1Th === 'AB' && c.t1Pr === 'AB' && c.t2Th === 'AB' && c.t2Pr === 'AB')
            ? 'AB'
            : sumMarkValues(c.t1Th, c.t1Pr, c.t2Th, c.t2Pr);
        }

        const masterMatch = (typeof findInStudentMaster === 'function')
          ? findInStudentMaster({ unique_id, roll_no: roll, name, father_name, class: cls })
          : null;
        const record = {
          roll_no: roll || (masterMatch?.roll_no || ''),
          name: name || (masterMatch?.name || ''),
          father_name: father_name || (masterMatch?.father_name || ''),
          mother_name: mother_name || (masterMatch?.mother_name || ''),
          class: cls || (masterMatch?.class || exam.cls),
          section: section || (masterMatch?.section || exam.section),
          dob: dob || (masterMatch?.dob || ''),
          admission_no: admission_no || (masterMatch?.admission_no || ''),
          unique_id: unique_id || (masterMatch?.unique_id || generateUniqueStudentId()),
          stream: masterMatch?.stream || '',
          status: masterMatch?.status || 'Active',
          attendance,
          remarks,
          co_health: 'A',
          co_health_t2: 'A',
          co_discipline: 'A',
          co_discipline_t2: 'A',
          disc_5pt_t1: 'A',
          disc_5pt_t2: 'A',
          cbseAddlGrades: {},
          photo: masterMatch?.photo || '',
          marks,
          termMarks,
          cbseTermMarks,
          splitMarks,
          addl_name: addlName,
          addl_max: addlMax,
          addl_obt: addlObt
        };
        const excelDedupKey = [
          roll ? 'r:' + roll.toLowerCase() : '',
          admission_no ? 'a:' + admission_no.toLowerCase() : '',
          (name && father_name) ? 'nf:' + name.toLowerCase() + '|' + father_name.toLowerCase() : ''
        ].filter(Boolean);
        if (excelDedupKey.some(k => seenExcelKeys.has(k))) {
          dupMergedInExcel++;
        }
        excelDedupKey.forEach(k => seenExcelKeys.add(k));

        const idx = exam.students.findIndex(s =>
          (record.unique_id && s.unique_id && s.unique_id === record.unique_id) ||
          (admission_no && s.admission_no && String(s.admission_no).trim().toLowerCase() === admission_no.toLowerCase()) ||
          (roll && String(s.roll_no || '').trim().toLowerCase() === roll.toLowerCase()) ||
          (name && father_name && String(s.name || '').trim().toLowerCase() === name.toLowerCase() && String(s.father_name || '').trim().toLowerCase() === father_name.toLowerCase())
        );
        if (idx >= 0) {
          const previous = exam.students[idx];
          record.photo = previous.photo || '';
          if (previous.subjectRoles) record.subjectRoles = previous.subjectRoles;
          if (!addlName && !String(addlObt ?? '').trim()) {
            record.addl_name = previous.addl_name || '';
            record.addl_max = Number(previous.addl_max) || 100;
            record.addl_obt = previous.addl_obt ?? '';
          } else if (!addlObt && addlName && addlName.toLowerCase() === String(previous.addl_name || '').trim().toLowerCase()) {
            record.addl_obt = previous.addl_obt ?? '';
          }
          exam.students[idx] = record;
        } else {
          exam.students.push(record);
        }
        if (typeof upsertStudentMaster === 'function') upsertStudentMaster(record, exam.cls, exam.section);
        imported++;
      }

      document.getElementById('smartExcelModal').classList.add('hidden');
      SMART_EXCEL_CTX = null;
      const fi = document.getElementById('fileUploadInput');
      if (fi) fi.value = '';
      if (typeof markWorkspaceSaved === 'function') markWorkspaceSaved();
      else persistState();
      renderAll();
      const dupMsg = dupMergedInExcel > 0 ? ` • 🛡️ ${dupMergedInExcel} duplicate rows auto-merged!` : ' • 🛡️ 0 duplicates';
      const doneMsg = `✅ ${imported} students import & save ho gaye${dupMsg}`;
      const upSt = document.getElementById('uploadStatus');
      if (upSt) upSt.textContent = doneMsg;
      const wsSt = document.getElementById('wsUploadStatus');
      if (wsSt) wsSt.textContent = doneMsg;
      showToast(doneMsg);
      } catch (err) {
        console.error('Smart Excel Import Error:', err);
        showToast('❌ Import error: ' + (err && err.message ? err.message : 'Check file format'));
      }
    }

    document.getElementById('btnCloseSmartExcel').addEventListener('click', () => {
      document.getElementById('smartExcelModal').classList.add('hidden');
      document.getElementById('fileUploadInput').value = '';
    });
    document.getElementById('btnCancelSmartExcel').addEventListener('click', () => {
      document.getElementById('smartExcelModal').classList.add('hidden');
      document.getElementById('fileUploadInput').value = '';
    });
    document.getElementById('btnConfirmSmartExcel').addEventListener('click', executeSmartExcelImport);

    document.getElementById('smartSheetSelect').addEventListener('change', e => {
      if (!SMART_EXCEL_CTX || !SMART_EXCEL_CTX.wb) return;
      const exam = getActiveExam();
      const sn = e.target.value;
      const matrix = XLSX.utils.sheet_to_json(SMART_EXCEL_CTX.wb.Sheets[sn], { header: 1, defval: '' });
      const hdrIdx = detectBestHeaderRow(matrix, exam);
      SMART_EXCEL_CTX.activeSheet = sn;
      SMART_EXCEL_CTX.matrix = matrix;
      SMART_EXCEL_CTX.parsed = parseMatrixWithSmartDetect(matrix, hdrIdx, exam);
      renderSmartExcelModal();
    });

    document.getElementById('smartHeaderRowSelect').addEventListener('change', e => {
      if (!SMART_EXCEL_CTX) return;
      const exam = getActiveExam();
      const hdrIdx = Number(e.target.value) || 0;
      SMART_EXCEL_CTX.parsed = parseMatrixWithSmartDetect(SMART_EXCEL_CTX.matrix, hdrIdx, exam);
      renderSmartExcelModal();
    });

    function processMarksExcelFile(file) {
      const exam = getActiveExam();
      if (!file || !exam) { showToast('❌ Pehle koi active test select karein.'); return; }
      if (state.config.exam_locked) { showToast('🔒 Exam locked hai! Pehle unlock karein.'); return; }
      const statusEl = document.getElementById('uploadStatus');
      const wsStatusEl = document.getElementById('wsUploadStatus');
      const setSt = (msg) => { if (statusEl) statusEl.textContent = msg; if (wsStatusEl) wsStatusEl.textContent = msg; };

      const isXlsx = /\.xlsx?$/i.test(file.name || '');
      if (isXlsx && !window.XLSX) {
        const msg = '⚠️ Offline mode mein .xlsx read nahi ho sakti — Excel mein "Save As -> CSV (Comma delimited)" karke upload karein!';
        setSt(msg);
        showToast(msg);
        return;
      }

      const useSmart = document.getElementById('chkSmartExcelAutoDetect')?.checked !== false;
      const reader = new FileReader();
      reader.onload = evt => {
        try {
          if (useSmart) {
            let wb = null;
            let sheetNames = ['Sheet1'];
            let matrix = [];
            if (window.XLSX && isXlsx) {
              wb = XLSX.read(evt.target.result, { type: 'array' });
              sheetNames = wb.SheetNames;
              matrix = XLSX.utils.sheet_to_json(wb.Sheets[sheetNames[0]], { header: 1, defval: '' });
            } else if (window.XLSX) {
              wb = XLSX.read(evt.target.result, { type: 'array' });
              sheetNames = wb.SheetNames;
              matrix = XLSX.utils.sheet_to_json(wb.Sheets[sheetNames[0]], { header: 1, defval: '' });
            } else {
              const text = new TextDecoder().decode(evt.target.result);
              matrix = parseCsvMatrix(text);
            }
            const hdrIdx = detectBestHeaderRow(matrix, exam);
            const parsed = parseMatrixWithSmartDetect(matrix, hdrIdx, exam);
            if (!parsed.cleanDataRows || !parsed.cleanDataRows.length) {
              const msg = '⚠️ Excel file mein koi valid student rows nahi mili. Check karein ki Roll No aur Student Name bhare hon.';
              setSt(msg);
              showToast(msg);
              return;
            }
            SMART_EXCEL_CTX = { wb, sheetNames, activeSheet: sheetNames[0], matrix, parsed, fileName: file.name };
            renderSmartExcelModal();
            return;
          }

          let rows = [];
          if (window.XLSX) {
            const wb = XLSX.read(evt.target.result, { type: 'array' });
            rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: '' });
          } else {
            const text = new TextDecoder().decode(evt.target.result);
            const matrix = parseCsvMatrix(text);
            const headers = (matrix[0] || []).map(header => String(header ?? '').trim());
            rows = matrix.slice(1).map(values => {
              const obj = {};
              headers.forEach((header, i) => { obj[header] = values[i] ?? ''; });
              return obj;
            });
          }

          let imported = 0;
          for (const row of rows) {
            const roll = String(row['Roll No'] ?? row['Roll'] ?? row['Roll_No'] ?? '').trim();
            const name = String(row['Student Name'] ?? row['Name'] ?? row['Student'] ?? '').trim();
            if (!roll || !name) continue;
            const marks = {};
            const termMarks = {};
            const cbseTermMarks = {};
            const splitMarks = {};
            const normCell = v => {
              const raw = String(v ?? '').trim();
              if (!raw) return '';
              if (raw.toUpperCase() === 'AB' || raw.toUpperCase() === 'ABSENT') return 'AB';
              const normalized = raw.replace(/,/g, '');
              return Number.isFinite(Number(normalized)) ? Number(normalized) : raw;
            };
            const hasCell = v => v !== undefined && v !== null && String(v).trim() !== '';
            for (const s of exam.subjects) {
              const t1Th = row[`${s.name}_T1_Th`];
              const t1Pr = row[`${s.name}_T1_Pr`];
              const t2Th = row[`${s.name}_T2_Th`];
              const t2Pr = row[`${s.name}_T2_Pr`];
              const th = row[`${s.name}_Theory`];
              const pr = row[`${s.name}_Practical`];
              const t1 = row[`${s.name}_T1`];
              const t2 = row[`${s.name}_T2`];
              if (hasCell(t1Th) || hasCell(t1Pr) || hasCell(t2Th) || hasCell(t2Pr)) {
                const c = { t1Th: normCell(t1Th), t1Pr: normCell(t1Pr), t2Th: normCell(t2Th), t2Pr: normCell(t2Pr) };
                cbseTermMarks[s.name] = c;
                marks[s.name] = (c.t1Th === 'AB' && c.t1Pr === 'AB' && c.t2Th === 'AB' && c.t2Pr === 'AB')
                  ? 'AB'
                  : sumMarkValues(c.t1Th, c.t1Pr, c.t2Th, c.t2Pr);
              } else if (hasCell(th) || hasCell(pr)) {
                const sp = { th: normCell(th), pr: normCell(pr) };
                splitMarks[s.name] = sp;
                marks[s.name] = (sp.th === 'AB' && sp.pr === 'AB') ? 'AB' : sumMarkValues(sp.th, sp.pr);
              } else if (hasCell(t1) || hasCell(t2)) {
                const p1 = normCell(t1);
                const p2 = normCell(t2);
                termMarks[s.name] = { t1: p1, t2: p2 };
                marks[s.name] = (p1 === 'AB' && p2 === 'AB') ? 'AB' : sumMarkValues(p1, p2);
              } else {
                const v = row[`${s.name}_Obt`];
                const vStr = String(v ?? '').trim().toUpperCase();
                if (hasCell(v)) marks[s.name] = normCell(v);
              }
            }
            const addlVal = row['Addl_Subj_Obt'];
            const addlStr = String(addlVal ?? '').trim().toUpperCase();
            const record = {
              roll_no: roll,
              name,
              father_name: String(row["Father's Name"] ?? '').trim(),
              mother_name: String(row["Mother's Name"] ?? '').trim(),
              class: String(row['Class'] ?? exam.cls).trim(),
              section: String(row['Section'] ?? exam.section).trim(),
              dob: formatExcelDate(row['DOB']),
              admission_no: String(row['Admission No'] ?? '').trim(),
              attendance: String(row['Attendance'] ?? '').trim(),
              remarks: String(row['Remarks'] ?? '').trim(),
              co_health: 'A',
              co_health_t2: 'A',
              co_discipline: 'A',
              co_discipline_t2: 'A',
              disc_5pt_t1: 'A',
              disc_5pt_t2: 'A',
              cbseAddlGrades: parseCbseAddlGradesStr(row['Addl_Grades'] || ''),
              photo: '',
              marks,
              termMarks,
              cbseTermMarks,
              splitMarks,
              addl_name: String(row['Addl_Subj_Name'] ?? '').trim(),
              addl_max: Number(row['Addl_Subj_Max']) || 100,
              addl_obt: addlStr === 'AB' || addlStr === 'ABSENT'
                ? 'AB'
                : (String(addlVal ?? '').trim() ? normCell(addlVal) : '')
            };
            const idx = exam.students.findIndex(s => s.roll_no === roll);
            if (idx >= 0) {
              const previous = exam.students[idx];
              record.photo = previous.photo || '';
              if (previous.subjectRoles) record.subjectRoles = previous.subjectRoles;
              const importedAddlName = record.addl_name;
              const importedAddlObt = String(record.addl_obt ?? '').trim();
              if (!importedAddlName && !importedAddlObt) {
                record.addl_name = previous.addl_name || '';
                record.addl_max = Number(previous.addl_max) || 100;
                record.addl_obt = previous.addl_obt ?? '';
              } else if (!importedAddlObt && importedAddlName && importedAddlName.toLowerCase() === String(previous.addl_name || '').trim().toLowerCase()) {
                record.addl_obt = previous.addl_obt ?? '';
              }
              exam.students[idx] = record;
            } else {
              exam.students.push(record);
            }
            imported++;
          }
          persistState();
          renderAll();
          statusEl.textContent = `✅ Imported ${imported} students!`;
          showToast(`Imported ${imported} student records`);
        } catch (err) {
          const errMsg = '❌ File parse error: ' + (err && err.message ? err.message : 'Check columns.');
          setSt(errMsg);
          showToast(errMsg);
        }
      };
      reader.readAsArrayBuffer(file);
    }

    document.getElementById('fileUploadInput').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      processMarksExcelFile(file);
      e.target.value = '';
    });

    document.getElementById('btnSaveSettings').addEventListener('click', () => {
      const c = state.config;
      c.school_name = document.getElementById('cfgSchoolName').value.trim();
      c.tagline = document.getElementById('cfgTagline').value.trim();
      c.school_address = document.getElementById('cfgSchoolAddress').value.trim();
      c.doc_title = document.getElementById('cfgDocTitle').value.trim();
      const sbEl = document.getElementById('cfgSectionBanner');
      if (sbEl) c.section_banner_text = sbEl.value.trim();
      const getVal = (id, fb) => { const el = document.getElementById(id); return el ? el.value.trim() : fb; };
      c.session_prefix = getVal('cfgSessionPrefix', c.session_prefix);
      c.remarks_prefix = getVal('cfgRemarksPrefix', c.remarks_prefix);
      c.issue_prefix = getVal('cfgIssuePrefix', c.issue_prefix);
      c.qr_label = getVal('cfgQrLabel', c.qr_label);
      c.co_heading = getVal('cfgCoHeading', c.co_heading);
      c.promotion_text = document.getElementById('cfgPromotionText').value.trim();
      c.issue_date = document.getElementById('cfgIssueDate').value.trim();
      c.signatures = document.getElementById('cfgSignatures').value.trim();
      const fcEl = document.getElementById('cfgFooterContact');
      if (fcEl) c.footer_contact = fcEl.value.trim();
      c.co_label_1 = document.getElementById('cfgCoLabel1').value.trim() || 'Health and Physical Education';
      c.co_label_2 = document.getElementById('cfgCoLabel2').value.trim() || 'Discipline';
      c.term1_label = document.getElementById('cfgTerm1Label').value.trim() || 'PT / Internal';
      c.term1_max = Number(document.getElementById('cfgTerm1Max').value) || 20;
      c.term2_label = document.getElementById('cfgTerm2Label').value.trim() || 'Term / Annual';
      c.term2_max = Number(document.getElementById('cfgTerm2Max').value) || 80;
      c.primary_color = document.getElementById('cfgPrimaryColor').value;
      c.accent_color = document.getElementById('cfgAccentColor').value;
      c.border_color = document.getElementById('cfgBorderColor').value;
      c.card_background_mode = document.getElementById('cfgCardBackgroundMode').value;
      c.card_background_color = c.card_background_mode === 'dark' ? '#172a40' : (c.card_background_mode === 'light' ? '#ffffff' : document.getElementById('cfgCardBackgroundColor').value);
      c.passing_percentage = Number(document.getElementById('cfgPassingPct').value) || 33;
      c.compartment_limit = Math.max(0, Number(document.getElementById('cfgCompLimit').value) || 0);
      c.grace_marks = Math.max(0, Number(document.getElementById('cfgGraceMarks').value) || 0);
      c.border_width = Number(document.getElementById('cfgBorderWidth').value) || 2;
      c.school_font_size = Number(document.getElementById('cfgSchoolFs').value) || 26;
      c.table_font_size = Number(document.getElementById('cfgTableFs').value) || 11;
      document.querySelectorAll('input[data-toggle]').forEach(chk => {
        c[chk.dataset.toggle] = chk.checked;
      });
      c.qr_info_fields = { ...DEFAULT_STATE.config.qr_info_fields, ...(c.qr_info_fields || {}) };
      document.querySelectorAll('input[data-qr-info]').forEach(chk => {
        c.qr_info_fields[chk.dataset.qrInfo] = chk.checked;
      });
      persistState();
      renderAll();
      showToast('Settings saved!');
    });

    document.getElementById('btnBackupJson').addEventListener('click', () => {
      editsSinceBackup = 0;
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `report_card_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      showToast('Backup saved to your device');
    });

    document.getElementById('inputRestoreJson').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const parsed = JSON.parse(ev.target.result);
          const restored = mergeWithDefaults(parsed);
          if (restored) {
            state = restored;
            selectedStudentFilter = 'ALL';
            persistState();
            renderAll();
            showToast('Backup loaded successfully!');
          } else {
            showToast('Invalid backup file');
          }
        } catch (err) {
          showToast('Could not read backup file');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btnResetDefaults').addEventListener('click', () => {
      state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      selectedStudentFilter = 'ALL';
      persistState();
      renderAll();
      showToast('Reset to defaults');
    });

    function bindImageUpload(inputId, clearBtnId, logoKey, maxDim, preserveAlpha) {
      const toggleMap = {
        left: ['show_logo_left'],
        right: ['show_logo_right'],
        watermark: ['show_watermark'],
        stamp: ['show_stamp'],
        sigTeacher: ['show_signatures', 'show_digital_sigs'],
        sigPrincipal: ['show_signatures', 'show_digital_sigs'],
        photo: ['show_photo']
      };
      document.getElementById(inputId).addEventListener('change', e => {
        const file = e.target.files[0];
        if (!file) return;
        compressImageToDataUrl(file, maxDim, preserveAlpha, dataUrl => {
          state.logos[logoKey] = dataUrl;
          (toggleMap[logoKey] || []).forEach(k => { state.config[k] = true; });
          persistState();
          renderAll();
          showToast('✅ Image saved & enabled on Report Card');
        });
      });
      document.getElementById(clearBtnId).addEventListener('click', () => {
        state.logos[logoKey] = '';
        document.getElementById(inputId).value = '';
        persistState();
        renderAll();
        showToast('Image cleared');
      });
    }
    bindImageUpload('uploadLogoLeft', 'btnClearLogoLeft', 'left', 1200, true);
    bindImageUpload('uploadLogoRight', 'btnClearLogoRight', 'right', 1200, true);
    bindImageUpload('uploadSigTeacher', 'btnClearSigTeacher', 'sigTeacher', 800, true);
    bindImageUpload('uploadSigPrincipal', 'btnClearSigPrincipal', 'sigPrincipal', 800, true);
    bindImageUpload('uploadStamp', 'btnClearStamp', 'stamp', 800, true);
    bindImageUpload('uploadStudentPhoto', 'btnClearPhoto', 'photo', 800, false);

    // Undo button
    document.getElementById('btnUndo').addEventListener('click', () => {
      if (!undoStack.length) return;
      try {
        state = JSON.parse(undoStack.pop());
        persistState();
        renderAll();
        showToast('↩ Undid last change');
      } catch (e) {}
    });

    // Header Lock Toggle button
    document.getElementById('btnToggleLockHeader').addEventListener('click', () => {
      state.config.exam_locked = !state.config.exam_locked;
      persistState();
      renderAll();
      showToast(state.config.exam_locked ? '🔒 Exam locked against accidental edits' : '🔓 Exam unlocked for editing');
    });

    // Smart Print Filter & Stream Filter
    document.getElementById('previewStatusFilter').addEventListener('change', e => {
      selectedStatusFilter = e.target.value;
      renderAll();
    });
    document.getElementById('previewStreamFilter')?.addEventListener('change', e => {
      selectedStreamFilter = e.target.value;
      renderAll();
    });

    // Quick Marks Entry Grid auto-save handler
    document.getElementById('quickGridBody').addEventListener('change', e => {
      const inp = e.target;
      if (!inp.dataset.qroll) return;
      if (state.config.exam_locked) {
        showToast('🔒 Exam is locked! Unlock first to edit marks.');
        renderAll();
        return;
      }
      const exam = getActiveExam();
      if (!exam) return;
      const st = exam.students.find(x => x.roll_no === inp.dataset.qroll);
      if (!st) return;
      pushUndo();
      const subj = inp.dataset.qsubj;
      const part = inp.dataset.qpart;
      const raw = inp.value.trim();
      const val = raw.toUpperCase() === 'AB'
        ? 'AB'
        : (raw !== '' ? (Number.isFinite(Number(raw)) ? Number(raw) : raw) : '');
      if (!st.marks) st.marks = {};
      if (!st.termMarks) st.termMarks = {};
      if (!st.cbseTermMarks) st.cbseTermMarks = {};
      if (!st.splitMarks) st.splitMarks = {};
      if (part === 't1Th' || part === 't1Pr' || part === 't2Th' || part === 't2Pr') {
        if (!st.cbseTermMarks[subj]) st.cbseTermMarks[subj] = { t1Th: '', t1Pr: '', t2Th: '', t2Pr: '' };
        st.cbseTermMarks[subj][part] = val;
        const c = st.cbseTermMarks[subj];
        st.marks[subj] = (c.t1Th === 'AB' && c.t1Pr === 'AB' && c.t2Th === 'AB' && c.t2Pr === 'AB')
          ? 'AB'
          : sumMarkValues(c.t1Th, c.t1Pr, c.t2Th, c.t2Pr);
      } else if (part === 'th' || part === 'pr') {
        if (!st.splitMarks[subj]) st.splitMarks[subj] = { th: '', pr: '' };
        st.splitMarks[subj][part] = val;
        const s = st.splitMarks[subj];
        st.marks[subj] = (s.th === 'AB' && s.pr === 'AB') ? 'AB' : sumMarkValues(s.th, s.pr);
      } else if (part === 't1' || part === 't2') {
        if (!st.termMarks[subj]) st.termMarks[subj] = { t1: '', t2: '' };
        st.termMarks[subj][part] = val;
        st.marks[subj] = (st.termMarks[subj].t1 === 'AB' && st.termMarks[subj].t2 === 'AB') ? 'AB' : sumMarkValues(st.termMarks[subj].t1, st.termMarks[subj].t2);
      } else {
        st.marks[subj] = val;
      }
      persistState();
      renderAll();
      showToast(`Updated ${st.name} — ${subj}`);
    });

    // Report-card background tone and custom color
    document.getElementById('cfgCardBackgroundMode')?.addEventListener('change', e => {
      const colorInput = document.getElementById('cfgCardBackgroundColor');
      if (e.target.value === 'light') colorInput.value = '#ffffff';
      if (e.target.value === 'dark') colorInput.value = '#172a40';
    });
    document.getElementById('cfgCardBackgroundColor')?.addEventListener('input', () => {
      document.getElementById('cfgCardBackgroundMode').value = 'custom';
    });
    document.getElementById('cfgCategoryColorTarget')?.addEventListener('change', () => {
      syncCategoryColorControls();
      syncCategoryFontControl();
    });
    ['cfgCategoryColorBg', 'cfgCategoryColorText', 'cfgCategoryColorLine'].forEach(id => {
      const input = document.getElementById(id);
      input?.addEventListener('input', () => saveSelectedCategoryColors(false));
      input?.addEventListener('change', () => saveSelectedCategoryColors(true));
    });
    document.getElementById('btnApplyCategoryColors')?.addEventListener('click', () => {
      if (!saveSelectedCategoryColors(true)) return;
      const section = document.getElementById('cfgCategoryColorTarget').selectedOptions[0].text;
      showToast('Applied colors to ' + section);
    });
    const categoryFontScaleSlider = document.getElementById('cfgCategoryFontScale');
    categoryFontScaleSlider?.addEventListener('input', () => saveSelectedCategoryFontScale(false));
    categoryFontScaleSlider?.addEventListener('change', () => saveSelectedCategoryFontScale(true));
    document.getElementById('btnResetCategoryColors')?.addEventListener('click', () => {
      const key = document.getElementById('cfgCategoryColorTarget').value;
      const hasColorOverride = !!state.config.category_colors?.[key];
      const hasFontOverride = Object.prototype.hasOwnProperty.call(state.config.category_font_scales || {}, key);
      if (!hasColorOverride && !hasFontOverride) return;
      pushUndo();
      clearTimeout(categoryColorSaveTimer);
      clearTimeout(categoryFontSaveTimer);
      categoryColorSaveTimer = null;
      categoryFontSaveTimer = null;
      categoryColorInputUndoCaptured = false;
      categoryFontInputUndoCaptured = false;
      if (hasColorOverride) delete state.config.category_colors[key];
      if (hasFontOverride) delete state.config.category_font_scales[key];
      persistState();
      renderAll();
      showToast('Reset section colors and text size to defaults');
    });
    // 1-Click Color Presets
    const COLOR_PRESETS = {
      navy: { primary: '#1a365d', accent: '#f6ad55', border: '#1a365d', theme: 'modern' },
      emerald: { primary: '#065f46', accent: '#d97706', border: '#065f46', theme: 'modern' },
      maroon: { primary: '#7f1d1d', accent: '#d97706', border: '#7f1d1d', theme: 'modern' },
      teal: { primary: '#0f766e', accent: '#0284c7', border: '#0f766e', theme: 'modern' },
      bw: { primary: '#111827', accent: '#64748b', border: '#000000', theme: 'minimal' }
    };
    document.getElementById('colorPresetsBar').addEventListener('click', e => {
      const btn = e.target.closest('button[data-preset]');
      if (!btn) return;
      const pr = COLOR_PRESETS[btn.dataset.preset];
      if (!pr) return;
      pushUndo();
      state.config.primary_color = pr.primary;
      state.config.accent_color = pr.accent;
      state.config.border_color = pr.border;
      state.config.theme = pr.theme;
      persistState();
      renderAll();
      showToast(`Applied ${btn.textContent} preset!`);
    });

    // Dedicated Watermark PNG/JPG Upload
    bindImageUpload('uploadWatermark', 'btnClearWatermark', 'watermark', 1200, true);

    // ==================== UNIQUE STUDENT ID GENERATOR ====================
    function generateUniqueStudentId() {
      const yr = new Date().getFullYear();
      let maxNum = 1000;
      const re = /(\d{4,})$/;
      for (const ex of (state.exams || [])) {
        for (const st of (ex.students || [])) {
          const m = String(st.unique_id || '').match(re);
          if (m) maxNum = Math.max(maxNum, Number(m[1]));
        }
      }
      return `DG-UID-${yr}-${maxNum + 1}`;
    }

    function ensureAllUniqueIds() {
      let changed = false;
      for (const ex of (state.exams || [])) {
        for (const st of (ex.students || [])) {
          if (!st.unique_id) {
            st.unique_id = generateUniqueStudentId();
            changed = true;
          }
        }
      }
      return changed;
    }

    document.getElementById('btnAutoUniqueId')?.addEventListener('click', () => {
      document.getElementById('fUniqueId').value = generateUniqueStudentId();
      showToast('Unique Student ID generated');
    });

    // ==================== SIZE SLIDERS & AUTO-FIT ENGINE ====================
    function bindSizeSlider(inputId, lblId, cfgKey, unit, isFloat) {
      const el = document.getElementById(inputId);
      if (!el) return;
      el.addEventListener('input', () => {
        const val = isFloat ? parseFloat(el.value) : parseInt(el.value, 10);
        state.config[cfgKey] = val;
        const lb = document.getElementById(lblId);
        if (lb) lb.textContent = `${val}${unit}`;
        persistState();
        renderAll();
      });
    }
    bindSizeSlider('cfgLogoLeftSize', 'lblLogoLeftSize', 'logo_left_size', 'px', false);
    bindSizeSlider('cfgLogoRightSize', 'lblLogoRightSize', 'logo_right_size', 'px', false);
    bindSizeSlider('cfgPhotoSize', 'lblPhotoSize', 'photo_size', 'px', false);
    bindSizeSlider('cfgSigSize', 'lblSigSize', 'sig_size', 'px', false);
    bindSizeSlider('cfgWatermarkSize', 'lblWatermarkSize', 'watermark_size', 'px', false);
    bindSizeSlider('cfgWatermarkOpacity', 'lblWatermarkOpacity', 'watermark_opacity', '%', false);
    bindSizeSlider('cfgWatermarkTop', 'lblWatermarkTop', 'watermark_top', '%', false);
    bindSizeSlider('cfgGradeScaleFs', 'lblGradeScaleFs', 'grade_scale_fs', 'px', true);
    bindSizeSlider('cfgResultScale', 'lblResultScale', 'result_box_scale', '%', false);
    bindSizeSlider('cfgOuterBorderSlider', 'lblOuterBorderW', 'border_width', 'px', true);
    bindSizeSlider('cfgInnerBorderSlider', 'lblInnerBorderW', 'inner_border_width', 'px', true);
    bindSizeSlider('cfgInfoFsSlider', 'lblInfoFs', 'info_font_size', 'px', true);
    bindSizeSlider('cfgCardPadSlider', 'lblCardPad', 'card_padding', 'px', false);
    bindSizeSlider('cfgSchoolFsSlider', 'lblSchoolFsSlider', 'school_font_size', 'px', false);
    bindSizeSlider('cfgTaglineFs', 'lblTaglineFs', 'tagline_fs', 'px', true);
    bindSizeSlider('cfgAddressFs', 'lblAddressFs', 'address_fs', 'px', true);
    bindSizeSlider('cfgSessionFs', 'lblSessionFs', 'session_fs', 'px', true);
    bindSizeSlider('cfgTitleFs', 'lblTitleFs', 'title_fs', 'px', true);
    bindSizeSlider('cfgTableFsSlider', 'lblTableFsSlider', 'table_font_size', 'px', true);
    bindSizeSlider('cfgBannerFs', 'lblBannerFs', 'banner_fs', 'px', true);
    bindSizeSlider('cfgCoschFs', 'lblCoschFs', 'cosch_fs', 'px', true);
    bindSizeSlider('cfgRemarksFs', 'lblRemarksFs', 'remarks_fs', 'px', true);
    bindSizeSlider('cfgSigLabelFs', 'lblSigLabelFs', 'sig_label_fs', 'px', true);
    bindSizeSlider('cfgFooterContactFs', 'lblFooterContactFs', 'footer_contact_fs', 'px', true);

    // Per-Category Auto-Fit Buttons
    document.getElementById('btnAutoFitHeader')?.addEventListener('click', () => {
      const isDual = !!state.config.dual_layout;
      state.config.school_font_size = isDual ? 18 : 26;
      state.config.tagline_fs = isDual ? 9 : 10.5;
      state.config.address_fs = isDual ? 8.5 : 10;
      state.config.session_fs = isDual ? 9.5 : 11.5;
      state.config.title_fs = isDual ? 12.5 : 15.5;
      state.config.logo_left_size = isDual ? 54 : 74;
      state.config.logo_right_size = isDual ? 54 : 74;
      persistState(); renderAll();
      showToast('⚡ Header sizes auto-fitted!');
    });
    document.getElementById('btnAutoFitBody')?.addEventListener('click', () => {
      const isDual = !!state.config.dual_layout;
      const manySubj = (getActiveExam()?.subjects?.length || 0) >= 7;
      state.config.info_font_size = isDual ? 10 : 12;
      state.config.table_font_size = isDual ? 9.5 : (manySubj ? 10 : 11);
      state.config.banner_fs = isDual ? 10 : 12;
      state.config.cosch_fs = isDual ? 9.5 : 11;
      state.config.remarks_fs = isDual ? 10 : 12;
      persistState(); renderAll();
      showToast('⚡ Body & Table sizes auto-fitted!');
    });
    document.getElementById('btnAutoFitFooter')?.addEventListener('click', () => {
      const isDual = !!state.config.dual_layout;
      state.config.result_box_scale = isDual ? 85 : 100;
      state.config.grade_scale_fs = isDual ? 8 : 9.5;
      state.config.sig_size = isDual ? 30 : 40;
      state.config.sig_label_fs = isDual ? 8 : 9.5;
      state.config.footer_contact_fs = isDual ? 8 : 9.5;
      persistState(); renderAll();
      showToast('⚡ Footer & Summary sizes auto-fitted!');
    });

    // ==================== CATEGORY-WISE CUSTOMIZER FILTER & LIVE SEARCH ====================
    let activeSettingsCat = 'all';
    function applySettingsCategoryFilter() {
      const q = (document.getElementById('settingsSearchInput')?.value || '').trim().toLowerCase();
      document.querySelectorAll('#settingsCategoryPills .cat-pill').forEach(btn => {
        const isAct = btn.dataset.cat === activeSettingsCat;
        btn.className = isAct
          ? 'cat-pill bg-white text-slate-900 px-3 py-1.5 rounded-full cursor-pointer shadow-sm'
          : 'cat-pill bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-full cursor-pointer';
      });
      document.querySelectorAll('#tab-settings [data-cat-box]').forEach(box => {
        const cat = box.dataset.catBox;
        const catMatch = activeSettingsCat === 'all' || cat === activeSettingsCat;
        if (!catMatch) { box.classList.add('hidden'); return; }
        if (!q) {
          box.classList.remove('hidden');
          box.querySelectorAll('label').forEach(lb => lb.classList.remove('hidden'));
          return;
        }
        const textMatch = box.textContent.toLowerCase().includes(q);
        box.classList.toggle('hidden', !textMatch);
        if (textMatch && ['cat-header', 'cat-student', 'cat-marks', 'cat-footer'].includes(cat)) {
          box.querySelectorAll('label').forEach(lb => {
            lb.classList.toggle('hidden', !lb.textContent.toLowerCase().includes(q));
          });
        }
      });
      const togglesWrap = document.querySelector('#tab-settings [data-settings-block="toggles"]');
      if (togglesWrap) {
        const anyToggleVisible = ['cat-header', 'cat-student', 'cat-marks', 'cat-footer'].some(c => {
          const el = togglesWrap.querySelector(`[data-cat-box="${c}"]`);
          return el && !el.classList.contains('hidden');
        });
        togglesWrap.classList.toggle('hidden', !anyToggleVisible);
      }
    }
    document.getElementById('settingsCategoryPills')?.addEventListener('click', e => {
      const btn = e.target.closest('.cat-pill');
      if (!btn) return;
      activeSettingsCat = btn.dataset.cat;
      applySettingsCategoryFilter();
    });
    document.getElementById('settingsSearchInput')?.addEventListener('input', applySettingsCategoryFilter);

    // Instant live auto-save for text/color/number inputs in Settings tab
    let settingsAutoTimer = null;
    document.getElementById('tab-settings')?.addEventListener('input', e => {
      const t = e.target;
      if (!t || t.id === 'settingsSearchInput' || t.type === 'file' || t.type === 'range' || t.type === 'checkbox') return;
      if (!t.id || !t.id.startsWith('cfg')) return;
      clearTimeout(settingsAutoTimer);
      settingsAutoTimer = setTimeout(() => {
        const saveBtn = document.getElementById('btnSaveSettings');
        if (saveBtn) saveBtn.click();
      }, 450);
    });
    document.getElementById('cfgLogoBgColor')?.addEventListener('input', e => {
      state.config.logo_bg_color = e.target.value;
      state.config.show_logo_bg = true;
      persistState();
      renderAll();
    });

    document.getElementById('btnAutoFitSizes')?.addEventListener('click', () => {
      const isDual = !!state.config.dual_layout;
      const exam = getActiveExam();
      const manySubj = (exam?.subjects?.length || 0) >= 7;
      state.config.logo_left_size = isDual ? 54 : (manySubj ? 64 : 74);
      state.config.logo_right_size = isDual ? 54 : (manySubj ? 64 : 74);
      state.config.photo_size = isDual ? 60 : (manySubj ? 70 : 78);
      state.config.sig_size = isDual ? 30 : 40;
      state.config.watermark_size = isDual ? 220 : 320;
      state.config.watermark_opacity = 9;
      state.config.grade_scale_fs = isDual ? 8 : 9.5;
      state.config.result_box_scale = isDual ? 90 : 100;
      state.config.school_font_size = isDual ? 18 : (manySubj ? 22 : 26);
      state.config.table_font_size = isDual ? 9.5 : (manySubj ? 10 : 11);
      state.config.tagline_fs = isDual ? 9 : 10.5;
      state.config.address_fs = isDual ? 8.5 : 10;
      state.config.session_fs = isDual ? 9.5 : 11.5;
      state.config.title_fs = isDual ? 12.5 : 15.5;
      state.config.info_font_size = isDual ? 10 : 12;
      state.config.banner_fs = isDual ? 10 : 12;
      state.config.cosch_fs = isDual ? 9.5 : 11;
      state.config.remarks_fs = isDual ? 10 : 12;
      state.config.sig_label_fs = isDual ? 8 : 9.5;
      state.config.footer_contact_fs = isDual ? 8 : 9.5;
      state.config.card_padding = isDual ? 12 : (manySubj ? 14 : 18);
      state.config.auto_fit_print = true;
      persistState();
      renderAll();
      showToast('⚡ All categories auto-fitted for clean page print!');
    });

    function applyAutoFitToCards() {
      // Match the A4 page box used by @media print (96 CSS px per inch).
      let dynStyle = document.getElementById('dynamicPrintPageStyle');
      if (!dynStyle) {
        dynStyle = document.createElement('style');
        dynStyle.id = 'dynamicPrintPageStyle';
        document.head.appendChild(dynStyle);
      }
      const isDual = !!state.config.dual_layout;
      dynStyle.textContent = isDual
        ? '@page { size: A4 landscape; margin: 0; }'
        : '@page { size: A4 portrait; margin: 0; }';

      const cards = document.querySelectorAll('.rc-sheet .rc-card');
      if (isDual) {
        // Keep the two-up cards at their physical half-page size; zooming the card
        // itself also shrinks its fixed 202mm box and leaves a large blank area.
        cards.forEach(card => { card.style.zoom = ''; });
        return;
      }
      const targetH = Math.round((297 / 25.4) * 96) - Math.round((8 / 25.4) * 96) - 8;
      cards.forEach(card => {
        card.style.zoom = '';
        if (!state.config.auto_fit_print && !card.classList.contains('theme-studio')) return;
        const naturalH = Math.max(card.scrollHeight, Math.ceil(card.getBoundingClientRect().height));
        if (naturalH > targetH + 4) {
          const ratio = Math.max(0.5, Math.min(1, targetH / naturalH));
          card.style.zoom = ratio.toFixed(3);
        }
      });
    }
    window.addEventListener('beforeprint', () => {
      restoreCategoryFontOverrides();
      applyCategoryFontScalesToRenderedCards(true);
      applyAutoFitToCards();
    });
    window.addEventListener('afterprint', () => {
      restoreCategoryFontOverrides();
      applyCategoryFontScalesToRenderedCards();
      document.querySelectorAll('.rc-sheet .rc-card').forEach(card => {
        card.style.zoom = '';
      });
    });

    // Quick Teacher Remarks Chips
    document.getElementById('quickRemarksChips')?.addEventListener('click', e => {
      const btn = e.target.closest('button[data-remark]');
      if (!btn) return;
      const inp = document.getElementById('fRemarks');
      if (inp) { inp.value = btn.dataset.remark; inp.focus(); }
    });

    // ==================== 1-CLICK NEXT SESSION / CLASS PROMOTION ====================
    function populatePromoteDropdown() {
      const sel = document.getElementById('promoteTargetExamSelect');
      if (!sel) return;
      const curId = state.activeExamId;
      const others = (state.exams || []).filter(e => e.id !== curId);
      if (!others.length) {
        sel.innerHTML = '<option value="">Pehle naye session/class ka ek Exam banayein</option>';
        return;
      }
      sel.innerHTML = others.map(e => {
        const sess = (state.sessions || []).find(s => s.id === e.sessionId);
        return `<option value="${esc(e.id)}">${esc(sess ? sess.name : '')} — ${esc(e.name)} (${esc(e.cls)} ${esc(e.section)})</option>`;
      }).join('');
    }

    document.getElementById('btnPromoteStudentsNow')?.addEventListener('click', () => {
      const srcExam = getActiveExam();
      const targetId = document.getElementById('promoteTargetExamSelect')?.value;
      const targetExam = (state.exams || []).find(e => e.id === targetId);
      const msgEl = document.getElementById('promoteStatusMsg');
      if (!srcExam || !targetExam) {
        showToast('Please select a target exam first');
        return;
      }
      const rollMode = document.getElementById('promoteRollMode')?.value || 'renumber';
      const streamOverride = document.getElementById('promoteStreamOverride')?.value.trim() || '';
      ensureAllUniqueIds();
      const eligible = srcExam.students.filter(st => {
        if ((st.status || 'Active') === 'Left') return false;
        const sum = calcStudentSummary(st, srcExam);
        return sum.status === 'PASS';
      });
      if (!eligible.length) {
        if (msgEl) msgEl.textContent = '⚠️ Koi Active PASS student nahi mila promote karne ke liye.';
        return;
      }
      const sorted = [...eligible].sort((a, b) => a.name.localeCompare(b.name));
      let promoted = 0, skippedDup = 0;
      let nextRoll = targetExam.students.length + 1;
      for (const st of sorted) {
        const exists = targetExam.students.some(t => t.unique_id && st.unique_id && t.unique_id === st.unique_id);
        if (exists) { skippedDup++; continue; }
        const newRoll = rollMode === 'renumber' ? String(nextRoll++) : (rollMode === 'blank' ? `NEW-${nextRoll++}` : st.roll_no);
        targetExam.students.push({
          roll_no: newRoll,
          unique_id: st.unique_id,
          admission_no: st.admission_no || '',
          name: st.name,
          father_name: st.father_name || '',
          mother_name: st.mother_name || '',
          class: targetExam.cls,
          section: targetExam.section,
          stream: streamOverride || st.stream || '',
          status: 'Active',
          dob: st.dob || '',
          attendance: '',
          remarks: '',
          co_health: 'A', co_health_t2: 'A', co_discipline: 'A', co_discipline_t2: 'A', disc_5pt_t1: 'A', disc_5pt_t2: 'A',
          cbseAddlGrades: {},
          photo: st.photo || '',
          marks: {}, termMarks: {}, cbseTermMarks: {}, splitMarks: {},
          addl_name: '', addl_max: 100, addl_obt: ''
        });
        promoted++;
      }
      persistState();
      renderAll();
      if (msgEl) msgEl.textContent = `✅ ${promoted} Active PASS students promoted to ${targetExam.name} (${targetExam.cls} ${targetExam.section})!` + (skippedDup ? ` (${skippedDup} already present)` : '');
      showToast(`Promoted ${promoted} students!`);
    });

    // ==================== STUDENT COMPLETE & STREAM-WISE HISTORY DOSSIER ====================
    function getAllUniqueStudentsCatalog() {
      ensureAllUniqueIds();
      const map = new Map();
      for (const ex of (state.exams || [])) {
        const sess = (state.sessions || []).find(s => s.id === ex.sessionId);
        for (const st of (ex.students || [])) {
          const key = st.unique_id || `${st.name}::${st.admission_no || st.roll_no}`;
          if (!map.has(key)) {
            map.set(key, {
              unique_id: st.unique_id || key,
              name: st.name,
              father_name: st.father_name || '',
              admission_no: st.admission_no || '',
              status: st.status || 'Active',
              records: []
            });
          }
          const entry = map.get(key);
          if (st.status === 'Left') entry.status = 'Left';
          const sum = calcStudentSummary(st, ex);
          entry.records.push({
            session: sess ? sess.name : '',
            examName: ex.name,
            cls: st.class || ex.cls || '',
            section: st.section || ex.section || '',
            stream: st.stream || 'General',
            roll_no: st.roll_no,
            statusAtExam: st.status || 'Active',
            obt: fmtNum(sum.calcObt),
            tot: fmtNum(sum.calcTot),
            perc: sum.perc.toFixed(2) + '%',
            grade: sum.overallGrade,
            result: sum.status
          });
        }
      }
      return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
    }

    function populateDossierSelectors() {
      const stuSel = document.getElementById('dossierStudentSelect');
      const strSel = document.getElementById('dossierStreamFilter');
      const sesSel = document.getElementById('dossierSessionFilter');
      if (!stuSel) return;
      const catalog = getAllUniqueStudentsCatalog();
      const prevStu = stuSel.value;
      stuSel.innerHTML = catalog.map(c => `<option value="${esc(c.unique_id)}">${esc(c.name)} (${esc(c.unique_id)})${c.status === 'Left' ? ' [LEFT/TC]' : ''}</option>`).join('');
      if (prevStu && catalog.some(c => c.unique_id === prevStu)) stuSel.value = prevStu;

      const streams = new Set();
      const sessions = new Set();
      catalog.forEach(c => c.records.forEach(r => { if (r.stream) streams.add(r.stream); if (r.session) sessions.add(r.session); }));
      const prevStr = strSel.value;
      strSel.innerHTML = '<option value="ALL">All Streams (Complete Journey)</option>' + Array.from(streams).map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
      if (prevStr && Array.from(streams).includes(prevStr)) strSel.value = prevStr;

      const prevSes = sesSel.value;
      sesSel.innerHTML = '<option value="ALL">All Academic Sessions</option>' + Array.from(sessions).map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
      if (prevSes && Array.from(sessions).includes(prevSes)) sesSel.value = prevSes;
    }

    function getFilteredDossierData() {
      const uid = document.getElementById('dossierStudentSelect')?.value;
      const strF = document.getElementById('dossierStreamFilter')?.value || 'ALL';
      const sesF = document.getElementById('dossierSessionFilter')?.value || 'ALL';
      const catalog = getAllUniqueStudentsCatalog();
      const stu = catalog.find(c => c.unique_id === uid);
      if (!stu) return null;
      const rows = stu.records.filter(r => (strF === 'ALL' || r.stream === strF) && (sesF === 'ALL' || r.session === sesF));
      return { stu, rows, strF, sesF };
    }

    document.getElementById('btnPreviewStudentDossier')?.addEventListener('click', () => {
      const data = getFilteredDossierData();
      if (!data) { showToast('No student selected'); return; }
      const { stu, rows, strF, sesF } = data;
      const wrap = document.getElementById('officeReportPreviewWrap');
      const sheet = document.getElementById('officeReportSheet');
      document.getElementById('officeReportPreviewTitle').textContent = `Student Dossier — ${stu.name} (${stu.unique_id})`;
      sheet.innerHTML = `
        <div style="text-align:center;border-bottom:2px solid #1e293b;padding-bottom:8px;margin-bottom:12px;">
          <h2 style="font-size:20px;font-weight:800;margin:0;color:#1e293b;">${esc(state.config.school_name)}</h2>
          <div style="font-size:12px;font-weight:700;color:#475569;margin-top:2px;">COMPLETE / STREAM-WISE STUDENT RESULT DOSSIER</div>
          <div style="font-size:11px;color:#334155;margin-top:4px;">
            <strong>Student:</strong> ${esc(stu.name)} &nbsp;|&nbsp; <strong>Unique ID:</strong> ${esc(stu.unique_id)} &nbsp;|&nbsp;
            <strong>Admission No:</strong> ${esc(stu.admission_no || '—')} &nbsp;|&nbsp; <strong>Father:</strong> ${esc(stu.father_name || '—')} &nbsp;|&nbsp;
            <strong>Status:</strong> ${esc(stu.status)}
          </div>
          <div style="font-size:10px;color:#64748b;margin-top:2px;">Filter: Stream = ${esc(strF)} | Session = ${esc(sesF)} | Total Exams: ${rows.length}</div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;">
          <thead>
            <tr style="background:#1e293b;color:#ffffff;">
              <th style="border:1px solid #334155;padding:6px;">#</th>
              <th style="border:1px solid #334155;padding:6px;">Session</th>
              <th style="border:1px solid #334155;padding:6px;text-align:left;">Exam Name</th>
              <th style="border:1px solid #334155;padding:6px;">Class</th>
              <th style="border:1px solid #334155;padding:6px;">Section</th>
              <th style="border:1px solid #334155;padding:6px;">Stream (At Test)</th>
              <th style="border:1px solid #334155;padding:6px;">Roll No</th>
              <th style="border:1px solid #334155;padding:6px;">Obt / Max</th>
              <th style="border:1px solid #334155;padding:6px;">Percentage</th>
              <th style="border:1px solid #334155;padding:6px;">Grade</th>
              <th style="border:1px solid #334155;padding:6px;">Result</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length ? rows.map((r, i) => `
              <tr style="background:${i % 2 ? '#f8fafc' : '#ffffff'};">
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${i + 1}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${esc(r.session)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;font-weight:600;">${esc(r.examName)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${esc(r.cls)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${esc(r.section)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;font-weight:700;color:#1d4ed8;">${esc(r.stream)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${esc(r.roll_no)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${esc(r.obt)} / ${esc(r.tot)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;font-weight:700;">${esc(r.perc)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;">${esc(r.grade)}</td>
                <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;font-weight:700;">${esc(r.result)}</td>
              </tr>
            `).join('') : '<tr><td colspan="11" style="padding:14px;text-align:center;color:#64748b;">No matching exams found for this filter.</td></tr>'}
          </tbody>
        </table>
      `;
      wrap.classList.remove('hidden');
      wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('btnExportStudentDossierExcel')?.addEventListener('click', () => {
      const data = getFilteredDossierData();
      if (!data || !window.XLSX) { showToast('No data to export'); return; }
      const { stu, rows } = data;
      const excelRows = rows.map((r, i) => ({
        'S.No': i + 1,
        'Unique ID': stu.unique_id,
        'Student Name': stu.name,
        'Admission No': stu.admission_no,
        'Student Status': stu.status,
        'Session': r.session,
        'Exam Name': r.examName,
        'Class': r.cls,
        'Section': r.section,
        'Stream (At Test)': r.stream,
        'Roll No': r.roll_no,
        'Obtained': r.obt,
        'Max Marks': r.tot,
        'Percentage': r.perc,
        'Grade': r.grade,
        'Result': r.result
      }));
      const ws = XLSX.utils.json_to_sheet(excelRows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Student_History');
      XLSX.writeFile(wb, `${stu.name.replace(/\s+/g, '_')}_${stu.unique_id}_Dossier.xlsx`);
      showToast('Student History Excel downloaded!');
    });

    // ==================== STUDENT MASTER DETAILS UPLOAD (NO MARKS OVERWRITE) ====================
    document.getElementById('btnDownloadDetailsTemplate')?.addEventListener('click', () => {
      const exam = getActiveExam();
      const rows = [
        {
          'Roll No': '101',
          'Unique ID': 'DG-UID-2026-1001',
          'Admission No': 'DG-2021-101',
          'Name': 'Aarav Sharma',
          "Father's Name": 'Rajesh Sharma',
          "Mother's Name": 'Sunita Sharma',
          'Class': exam ? exam.cls : '10th',
          'Section': exam ? exam.section : 'A',
          'DOB': '15-04-2011',
          'Attendance': '188/200 (94%)'
        }
      ];
      if (window.XLSX) {
        const ws = XLSX.utils.json_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Student_Details');
        XLSX.writeFile(wb, 'student_details_template.xlsx');
      } else {
        const headers = Object.keys(rows[0]);
        const csv = [headers.join(','), headers.map(h => `"${rows[0][h]}"`).join(',')].join('\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
        a.download = 'student_details_template.csv';
        a.click();
      }
      showToast('Student Details Template downloaded');
    });

    document.getElementById('studentDetailsUploadInput')?.addEventListener('change', e => {
      const file = e.target.files[0];
      const exam = getActiveExam();
      if (!file || !exam) return;
      const statusEl = document.getElementById('detailsUploadStatus');
      const reader = new FileReader();
      reader.onload = evt => {
        try {
          let matrix = [];
          if (window.XLSX) {
            const wb = XLSX.read(evt.target.result, { type: 'array' });
            matrix = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' });
          } else {
            const text = new TextDecoder().decode(evt.target.result);
            matrix = text.split(/\r?\n/).map(l => l.split(',').map(v => v.trim()));
          }
          const hdrIdx = detectBestHeaderRow(matrix, exam);
          const parsed = parseMatrixWithSmartDetect(matrix, hdrIdx, exam);
          let updated = 0, added = 0, autoRoll = exam.students.length + 1;
          for (const row of parsed.cleanDataRows) {
            let roll = '', unique_id = '', admission_no = '', name = '', father_name = '', mother_name = '', dob = '', cls = exam.cls, section = exam.section, attendance = '', remarks = '';
            for (const col of parsed.columns) {
              const rawVal = row[col.colIdx];
              if (col.target === 'roll_no') roll = String(rawVal ?? '').trim();
              else if (col.target === 'unique_id') unique_id = String(rawVal ?? '').trim();
              else if (col.target === 'admission_no') admission_no = String(rawVal ?? '').trim();
              else if (col.target === 'name') name = String(rawVal ?? '').trim();
              else if (col.target === 'father_name') father_name = String(rawVal ?? '').trim();
              else if (col.target === 'mother_name') mother_name = String(rawVal ?? '').trim();
              else if (col.target === 'dob') dob = formatExcelDate(rawVal);
              else if (col.target === 'class' && String(rawVal ?? '').trim()) cls = String(rawVal).trim();
              else if (col.target === 'section' && String(rawVal ?? '').trim()) section = String(rawVal).trim();
              else if (col.target === 'attendance') attendance = String(rawVal ?? '').trim();
              else if (col.target === 'remarks') remarks = String(rawVal ?? '').trim();
            }
            if (!name && !roll && !unique_id) continue;
            // Match existing student by Unique ID, Admission No, or Roll No (preserving ALL marks!)
            let existing = null;
            if (unique_id) existing = exam.students.find(s => s.unique_id && s.unique_id === unique_id);
            if (!existing && admission_no) existing = exam.students.find(s => s.admission_no && s.admission_no === admission_no);
            if (!existing && roll) existing = exam.students.find(s => s.roll_no === roll);

            if (existing) {
              if (name) existing.name = name;
              if (roll) existing.roll_no = roll;
              if (unique_id) existing.unique_id = unique_id;
              if (!existing.unique_id) existing.unique_id = generateUniqueStudentId();
              if (admission_no) existing.admission_no = admission_no;
              if (father_name) existing.father_name = father_name;
              if (mother_name) existing.mother_name = mother_name;
              if (dob) existing.dob = dob;
              if (cls) existing.class = cls;
              if (section) existing.section = section;
              if (attendance) existing.attendance = attendance;
              if (remarks) existing.remarks = remarks;
              updated++;
            } else {
              if (!name) continue;
              exam.students.push({
                roll_no: roll || String(autoRoll++),
                unique_id: unique_id || generateUniqueStudentId(),
                admission_no,
                name,
                father_name,
                mother_name,
                class: cls,
                section,
                dob,
                attendance,
                remarks,
                co_health: 'A',
                co_health_t2: 'A',
                co_discipline: 'A',
                co_discipline_t2: 'A',
                disc_5pt_t1: 'A',
                disc_5pt_t2: 'A',
                cbseAddlGrades: {},
                photo: '',
                marks: {},
                termMarks: {},
                cbseTermMarks: {},
                splitMarks: {},
                addl_name: '',
                addl_max: 100,
                addl_obt: ''
              });
              added++;
            }
          }
          for (const st of (exam.students || [])) {
            if (typeof upsertStudentMaster === 'function') upsertStudentMaster(st, exam.cls, exam.section);
          }
          persistState();
          renderAll();
          e.target.value = '';
          statusEl.textContent = `✅ ${added} naye students add & ${updated} update hue — ERP Student Master mein save ho gaye (sabhi tests mein auto-fill honge)!`;
          showToast(`Details imported: ${added} added, ${updated} updated`);
        } catch (err) {
          statusEl.textContent = '❌ Details file parse error.';
        }
      };
      reader.readAsArrayBuffer(file);
    });

    // =========================================================================
    // OFFICE REPORTS & ROLE-BASED EXCEL HUB (Director / Principal / Teacher)
    // =========================================================================
    function autoFitSheet(ws, rowsAoA) {
      if (!rowsAoA || !rowsAoA.length) return;
      const colWidths = [];
      rowsAoA.forEach(row => {
        row.forEach((cell, idx) => {
          const len = String(cell ?? '').length;
          colWidths[idx] = Math.max(colWidths[idx] || 10, Math.min(42, len + 3));
        });
      });
      ws['!cols'] = colWidths.map(w => ({ wch: w }));
    }

    function buildOfficeDatasets(exam) {
      const cfg = state.config;
      const sess = getActiveSession();
      const rankMap = computeClassRanks(exam);
      const passPct = Number(cfg.passing_percentage) || 33;
      const fmt = getExamFormat(exam);

      const records = exam.students.map(st => {
        const sum = calcStudentSummary(st, exam);
        const failedList = sum.rows.filter(r => r.isFail).map(r => {
          const minPass = Math.ceil((passPct / 100) * r.max);
          const shortBy = r.isAbsent ? 'AB' : Math.max(0, minPass - r.obt);
          return `${r.subject} (${r.displayObt}/${r.max}${r.isAbsent ? '' : ', -' + fmtNum(shortBy)})`;
        });
        const absentList = sum.rows.filter(r => r.isAbsent).map(r => r.subject);
        const missingFields = [];
        if (!st.father_name) missingFields.push("Father's Name");
        if (!st.dob) missingFields.push('D.O.B.');
        if (!st.admission_no) missingFields.push('Admission No');
        if (!st.photo && !state.logos.photo) missingFields.push('Photo');
        return { st, sum, rank: rankMap[st.roll_no] || '', failedList, absentList, missingFields };
      });

      const total = records.length;
      const passed = records.filter(r => r.sum.status === 'PASS').length;
      const comp = records.filter(r => r.sum.status === 'COMPARTMENT').length;
      const failed = records.filter(r => r.sum.status === 'FAIL').length;
      const pcts = records.map(r => r.sum.perc);
      const avgPct = total ? (pcts.reduce((a, b) => a + b, 0) / total) : 0;
      const maxPct = total ? Math.max(...pcts) : 0;
      const minPct = total ? Math.min(...pcts) : 0;

      // 1. Executive Summary
      const sortedMerit = [...records].sort((a, b) => b.sum.perc - a.sum.perc);
      const gradeBuckets = {};
      cfg.grade_scale.forEach(g => { gradeBuckets[g.grade] = 0; });
      records.forEach(r => { gradeBuckets[r.sum.overallGrade] = (gradeBuckets[r.sum.overallGrade] || 0) + 1; });

      const execRows = [
        [cfg.school_name],
        [`OFFICIAL RESULT EXECUTIVE SUMMARY — ${exam.name} (${exam.cls}${exam.section ? ' - ' + exam.section : ''})`],
        [`Academic Session: ${sess ? sess.name : ''} | Generated: ${todayFormatted()}`],
        [],
        ['METRIC', 'VALUE'],
        ['Total Students Appeared', total],
        ['Total PASS', `${passed} (${total ? ((passed / total) * 100).toFixed(1) : 0}%)`],
        ['Total COMPARTMENT', comp],
        ['Total FAIL', failed],
        ['Class Average %', `${avgPct.toFixed(2)}%`],
        ['Highest %', `${maxPct.toFixed(2)}%`],
        ['Lowest %', `${minPct.toFixed(2)}%`],
        [],
        ['TOP 3 MERIT RANKERS', 'ROLL NO', 'PERCENTAGE', 'TOTAL', 'GRADE'],
        ...sortedMerit.slice(0, 3).map((r, i) => [
          `${ordinal(i + 1)} — ${r.st.name}`, r.st.roll_no, `${r.sum.perc.toFixed(2)}%`,
          `${fmtNum(r.sum.calcObt)}/${fmtNum(r.sum.calcTot)}`, r.sum.overallGrade
        ]),
        [],
        ['OVERALL GRADE DISTRIBUTION', 'STUDENT COUNT', '% OF CLASS'],
        ...Object.entries(gradeBuckets).map(([g, cnt]) => [g, cnt, `${total ? ((cnt / total) * 100).toFixed(1) : 0}%`])
      ];

      // 2. Merit List (Rank-wise)
      const meritHeaders = ['Rank', 'Roll No', 'Admission No', 'Student Name', "Father's Name", ...exam.subjects.map(s => s.name), 'Total Obt', 'Max Total', '%', 'Grade', 'Status'];
      const meritData = sortedMerit.map(r => [
        r.rank ? ordinal(r.rank) : '—',
        r.st.roll_no,
        r.st.admission_no || '',
        r.st.name,
        r.st.father_name || '',
        ...exam.subjects.map(s => {
          const row = r.sum.rows.find(x => x.subject === s.name);
          return row ? row.displayObt : '';
        }),
        Number(fmtNum(r.sum.calcObt)),
        Number(fmtNum(r.sum.calcTot)),
        Number(r.sum.perc.toFixed(2)),
        r.sum.overallGrade,
        r.sum.status
      ]);

      // 3. Subject-Wise Analysis
      const subjHeaders = ['Subject', 'Appeared', 'Absent (AB)', 'Pass', 'Fail', 'Pass %', 'Avg Marks', 'Avg %', 'Highest', 'Lowest', 'Distinction (≥75%)', 'Subject Topper'];
      const subjData = exam.subjects.map(subj => {
        let app = 0, ab = 0, pCnt = 0, fCnt = 0, sumM = 0, high = -1, low = 999999, dist = 0, topper = '—', maxPossible = Number(subj.max) || 100;
        records.forEach(r => {
          const sr = r.sum.rows.find(x => x.subject === subj.name);
          if (!sr) return;
          maxPossible = sr.max || maxPossible;
          if (sr.isAbsent) { ab++; fCnt++; return; }
          app++;
          sumM += sr.obt;
          const pct = sr.max > 0 ? (sr.obt / sr.max) * 100 : 0;
          if (sr.isFail) fCnt++; else pCnt++;
          if (pct >= 75) dist++;
          if (sr.obt > high) { high = sr.obt; topper = `${r.st.name} (${fmtNum(sr.obt)}/${fmtNum(sr.max)})`; }
          if (sr.obt < low) low = sr.obt;
        });
        const avgM = app ? (sumM / app) : 0;
        const avgP = (app && maxPossible) ? ((avgM / maxPossible) * 100) : 0;
        const passP = (app + ab) ? ((pCnt / (app + ab)) * 100) : 0;
        return [
          subj.name, app, ab, pCnt, fCnt, `${passP.toFixed(1)}%`,
          Number(avgM.toFixed(1)), `${avgP.toFixed(1)}%`,
          high >= 0 ? fmtNum(high) : '—', low < 999999 ? fmtNum(low) : '—',
          dist, topper
        ];
      });

      // 4. Compartment & Fail Watchlist
      const compFailHeaders = ['Roll No', 'Admission No', 'Student Name', "Father's Name", 'Total', '%', 'Status', 'Weak / Failed Subjects (Shortfall)'];
      const compFailData = records.filter(r => r.sum.status !== 'PASS').map(r => [
        r.st.roll_no, r.st.admission_no || '', r.st.name, r.st.father_name || '',
        `${fmtNum(r.sum.calcObt)}/${fmtNum(r.sum.calcTot)}`, `${r.sum.perc.toFixed(2)}%`,
        r.sum.status, r.failedList.join('; ') || 'Overall below passing %'
      ]);

      // 5. Roll-Wise Broadsheet (TR Register)
      const rollSorted = [...records].sort((a, b) => String(a.st.roll_no).localeCompare(String(b.st.roll_no), undefined, { numeric: true }));
      const broadHeaders = ['Roll No', 'Adm No', 'Student Name', "Father's Name", 'D.O.B.'];
      exam.subjects.forEach(s => {
        if (fmt === 'cbse_term1_term2') broadHeaders.push(`${s.name} (T1)`, `${s.name} (T2)`, `${s.name} (Tot)`);
        else if (fmt === 'cbse_annual_split') broadHeaders.push(`${s.name} (Th)`, `${s.name} (Pr)`, `${s.name} (Tot)`);
        else broadHeaders.push(s.name);
      });
      broadHeaders.push('Grand Total', '%', 'Grade', 'Rank', 'Result');
      const broadData = rollSorted.map(r => {
        const row = [r.st.roll_no, r.st.admission_no || '', r.st.name, r.st.father_name || '', r.st.dob || ''];
        exam.subjects.forEach(s => {
          const sr = r.sum.rows.find(x => x.subject === s.name);
          if (fmt === 'cbse_term1_term2') row.push(sr ? sr.t1TotDisplay : '', sr ? sr.t2TotDisplay : '', sr ? sr.displayObt : '');
          else if (fmt === 'cbse_annual_split') row.push(sr ? sr.thDisplay : '', sr ? sr.prDisplay : '', sr ? sr.displayObt : '');
          else row.push(sr ? sr.displayObt : '');
        });
        row.push(`${fmtNum(r.sum.calcObt)}/${fmtNum(r.sum.calcTot)}`, `${r.sum.perc.toFixed(2)}%`, r.sum.overallGrade, r.rank ? ordinal(r.rank) : '—', r.sum.status);
        return row;
      });

      // 6. Grade Distribution Matrix (Subject x Grade)
      const gradeNames = cfg.grade_scale.map(g => g.grade);
      const gradeHeaders = ['Scope / Subject', ...gradeNames, 'AB'];
      const gradeData = [];
      const overallCounts = gradeNames.map(gn => records.filter(r => r.sum.overallGrade === gn).length);
      gradeData.push(['OVERALL RESULT', ...overallCounts, 0]);
      exam.subjects.forEach(subj => {
        const counts = gradeNames.map(gn => records.filter(r => {
          const sr = r.sum.rows.find(x => x.subject === subj.name);
          return sr && sr.grade === gn;
        }).length);
        const abCnt = records.filter(r => {
          const sr = r.sum.rows.find(x => x.subject === subj.name);
          return sr && sr.isAbsent;
        }).length;
        gradeData.push([subj.name, ...counts, abCnt]);
      });

      // 7. Absentee & Missing Audit
      const absHeaders = ['Roll No', 'Student Name', "Father's Name", 'Absent (AB) Subjects', 'Missing Profile Details'];
      const absData = records.filter(r => r.absentList.length || r.missingFields.length).map(r => [
        r.st.roll_no, r.st.name, r.st.father_name || '',
        r.absentList.join(', ') || 'None',
        r.missingFields.join(', ') || 'Complete'
      ]);

      return {
        execRows,
        merit: { title: 'RANK-WISE MERIT & TOPPERS LIST', headers: meritHeaders, rows: meritData },
        compfail: { title: 'COMPARTMENT & FAIL ACTION WATCHLIST', headers: compFailHeaders, rows: compFailData },
        broadsheet: { title: 'OFFICIAL CLASS BROADSHEET / TABULATION REGISTER (TR)', headers: broadHeaders, rows: broadData },
        subjects: { title: 'SUBJECT-WISE PERFORMANCE & TOPPERS ANALYSIS', headers: subjHeaders, rows: subjData },
        grades: { title: 'CBSE GRADE DISTRIBUTION MATRIX (A1 – E)', headers: gradeHeaders, rows: gradeData },
        absentee: { title: 'ABSENTEE (AB) & MISSING PROFILE AUDIT', headers: absHeaders, rows: absData }
      };
    }

    function exportSingleOfficeExcel(type) {
      const exam = getActiveExam();
      if (!exam || !exam.students.length) { showToast('No students in active exam'); return; }
      if (!window.XLSX) { showToast('Excel library unavailable offline'); return; }
      const ds = buildOfficeDatasets(exam);
      let block = ds[type];
      if (!block) return;
      let rows = block.rows;
      if (type === 'merit') {
        const lim = document.getElementById('meritTopLimit').value;
        if (lim !== 'ALL') rows = rows.slice(0, Number(lim));
      }
      const sess = getActiveSession();
      const cfg = state.config;
      const sums = exam.students.map(st => calcStudentSummary(st, exam));
      const passCnt = sums.filter(s => s.status === 'PASS').length;
      const failCnt = sums.length - passCnt;
      const avgPct = sums.length ? (sums.reduce((a, s) => a + s.perc, 0) / sums.length).toFixed(1) : '0.0';
      const passPct = sums.length ? ((passCnt / sums.length) * 100).toFixed(1) : '0.0';
      const patMeta = [exam.paperType, exam.examPattern, exam.customFormatLabel].filter(Boolean).join(' • ');

      const aoa = [
        [cfg.school_name || 'Dev Gurukul, Ambala'],
        [cfg.tagline || 'Powered by GENESIS CLASSES'],
        [String(cfg.school_address || '').replace(/\n/g, ' | ')],
        [`${block.title} — ${exam.name} (${exam.cls}${exam.section ? ' - ' + exam.section : ''}) | Session: ${sess ? sess.name : ''} | Test Date: ${exam.date || todayFormatted()}${patMeta ? ' | ' + patMeta : ''}`],
        [`Total Students: ${sums.length}   |   Pass: ${passCnt} (${passPct}%)   |   Fail/Comp: ${failCnt}   |   Class Avg: ${avgPct}%   |   Generated: ${todayFormatted()}`],
        [],
        block.headers,
        ...(rows.length ? rows : [['No matching records found']]),
        [],
        ['Prepared By / Class Teacher', '', 'Exam In-Charge', '', 'Principal Signature & Stamp'],
        [String(cfg.footer_contact || 'https://devgurukul.org, www.genesisclasses.com').replace(/\n/g, ' | ')]
      ];
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      autoFitSheet(ws, aoa);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, type.slice(0, 30));
      const safeExam = exam.name.replace(/[^a-zA-Z0-9]+/g, '_');
      XLSX.writeFile(wb, `${safeExam}_${type}_Branded_Report.xlsx`);
      showToast(`Downloaded Branded ${block.title} Excel!`);
    }

    function renderOfficePrintPreview(type) {
      const exam = getActiveExam();
      if (!exam || !exam.students.length) { showToast('No students in active exam'); return; }
      const ds = buildOfficeDatasets(exam);
      const block = ds[type];
      if (!block) return;
      let rows = block.rows;
      let suffix = '';
      if (type === 'merit') {
        const rawLim = document.getElementById('meritTopLimit').value;
        if (rawLim !== 'ALL') {
          const safeLim = /^\d+$/.test(rawLim) ? Number(rawLim) : NaN;
          if (Number.isFinite(safeLim) && safeLim > 0) {
            rows = rows.slice(0, safeLim);
            suffix = ` (TOP ${safeLim})`;
          }
        }
      }
      const sess = getActiveSession();
      const cfg = state.config;
      const logos = state.logos || {};

      // Compute KPI Summary for Official Header Strip
      const scored = exam.students.map(st => ({ st, sum: calcStudentSummary(st, exam) }));
      const passCnt = scored.filter(x => x.sum.status === 'PASS').length;
      const failCnt = scored.length - passCnt;
      const avgPct = scored.length ? (scored.reduce((a, x) => a + x.sum.perc, 0) / scored.length).toFixed(1) : '0.0';
      const passPct = scored.length ? ((passCnt / scored.length) * 100).toFixed(1) : '0.0';
      const topper = scored.slice().sort((a, b) => b.sum.perc - a.sum.perc)[0];
      const patMeta = [exam.paperType, exam.examPattern, exam.customFormatLabel].filter(Boolean).join(' • ');

      const leftLogoHtml = (logos.left && cfg.show_logo_left !== false)
        ? `<img src="${logos.left}" alt="School Logo" style="height:64px; max-width:96px; object-fit:contain;" />`
        : `<div style="width:64px;"></div>`;
      const rightLogoHtml = (logos.right && cfg.show_logo_right !== false)
        ? `<img src="${logos.right}" alt="Partner Logo" style="height:64px; max-width:96px; object-fit:contain;" />`
        : `<div style="width:64px;"></div>`;
      const wmHtml = (logos.watermark && cfg.show_watermark !== false)
        ? `<img src="${logos.watermark}" alt="" style="position:absolute; left:50%; top:52%; transform:translate(-50%,-50%); width:280px; opacity:0.08; pointer-events:none; z-index:0;" />`
        : '';
      const sigTeacherImg = (logos.sigTeacher && cfg.show_digital_sigs !== false)
        ? `<img src="${logos.sigTeacher}" alt="Teacher Sign" style="height:32px; margin:0 auto 2px; object-fit:contain; display:block;" />`
        : `<div style="height:34px;"></div>`;
      const stampImg = (logos.stamp && cfg.show_stamp !== false)
        ? `<img src="${logos.stamp}" alt="School Stamp" style="height:38px; margin:0 auto 2px; object-fit:contain; display:block; opacity:0.85;" />`
        : `<div style="height:34px;"></div>`;
      const sigPrincipalImg = (logos.sigPrincipal && cfg.show_digital_sigs !== false)
        ? `<img src="${logos.sigPrincipal}" alt="Principal Sign" style="height:32px; margin:0 auto 2px; object-fit:contain; display:block;" />`
        : `<div style="height:34px;"></div>`;

      const bodyHtml = rows.length
        ? rows.map(r => `<tr>${r.map((c, idx) => `<td style="${idx === 2 || idx === 3 ? 'text-align:left;' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')
        : `<tr><td colspan="${block.headers.length}" style="padding:14px; color:#64748b;">✅ Zero records in this category — all clear!</td></tr>`;

      const sheetHtml = `
        <div style="position:relative; border:2px solid #1a365d; outline:1.5px solid #ea580c; outline-offset:-5px; padding:14px 16px; background:#fff; overflow:hidden;">
          ${wmHtml}
          <div style="position:relative; z-index:1;">
            <!-- Branded Header with Left & Right Logos -->
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; border-bottom:2px solid #1a365d; padding-bottom:10px; margin-bottom:10px;">
              <div style="flex:0 0 auto; display:flex; align-items:center;">${leftLogoHtml}</div>
              <div style="flex:1; text-align:center;">
                <div style="font-size:21px; font-weight:900; color:#1a365d; letter-spacing:0.4px; line-height:1.15;">${esc(cfg.school_name)}</div>
                ${cfg.tagline ? `<div style="font-size:11px; font-weight:800; color:#c2410c; margin-top:2px; letter-spacing:0.3px;">${esc(cfg.tagline)}</div>` : ''}
                <div style="font-size:9.5px; color:#475569; margin-top:2px;">${esc(cfg.school_address).replace(/\n/g, ' • ')}</div>
                <div style="display:inline-block; background:#1a365d; color:#fff; font-size:11.5px; font-weight:800; padding:3px 14px; border-radius:999px; margin-top:6px; text-transform:uppercase; letter-spacing:0.5px;">${esc(block.title)}${suffix}</div>
              </div>
              <div style="flex:0 0 auto; display:flex; align-items:center;">${rightLogoHtml}</div>
            </div>

            <!-- Exam & Test Metadata Bar -->
            <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:6px; background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:6px 10px; font-size:10.5px; color:#1e293b; margin-bottom:8px;">
              <div><strong>Exam / Test:</strong> ${esc(exam.name)}</div>
              <div><strong>Class:</strong> ${esc(exam.cls)}${exam.section ? ' - ' + esc(exam.section) : ''}</div>
              ${patMeta ? `<div><strong>Mode:</strong> ${esc(patMeta)}</div>` : ''}
              <div><strong>Test Date:</strong> ${esc(exam.date || todayFormatted())}</div>
              <div><strong>Session:</strong> ${esc(sess ? sess.name : '')}</div>
              <div><strong>Printed:</strong> ${esc(todayFormatted())}</div>
            </div>

            <!-- KPI Summary Strip -->
            <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:6px; margin-bottom:10px; text-align:center;">
              <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:6px; padding:5px 4px;">
                <div style="font-size:9px; color:#1e40af; font-weight:700; text-transform:uppercase;">Total Students</div>
                <div style="font-size:14px; font-weight:900; color:#1e3a8a;">${scored.length}</div>
              </div>
              <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:6px; padding:5px 4px;">
                <div style="font-size:9px; color:#166534; font-weight:700; text-transform:uppercase;">Pass (${passPct}%)</div>
                <div style="font-size:14px; font-weight:900; color:#15803d;">${passCnt}</div>
              </div>
              <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:6px; padding:5px 4px;">
                <div style="font-size:9px; color:#991b1b; font-weight:700; text-transform:uppercase;">Fail / Comp</div>
                <div style="font-size:14px; font-weight:900; color:#b91c1c;">${failCnt}</div>
              </div>
              <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:6px; padding:5px 4px;">
                <div style="font-size:9px; color:#92400e; font-weight:700; text-transform:uppercase;">Class Avg %</div>
                <div style="font-size:14px; font-weight:900; color:#b45309;">${avgPct}%</div>
              </div>
              <div style="background:#f5f3ff; border:1px solid #ddd6fe; border-radius:6px; padding:5px 4px;">
                <div style="font-size:9px; color:#5b21b6; font-weight:700; text-transform:uppercase;">Topper</div>
                <div style="font-size:11px; font-weight:800; color:#4c1d95; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${topper ? esc(topper.st.name) + ' (' + topper.sum.perc.toFixed(1) + '%)' : '—'}</div>
              </div>
            </div>

            <table class="office-tbl">
              <thead><tr>${block.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${bodyHtml}</tbody>
            </table>

            <!-- Branded Signatures & Stamp -->
            <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-top:26px; padding-top:6px; font-size:11px; font-weight:700; color:#1e293b;">
              <div style="text-align:center; width:28%;">
                ${sigTeacherImg}
                <div style="border-top:1px solid #334155; padding-top:4px;">Prepared By / Class Teacher</div>
              </div>
              <div style="text-align:center; width:28%;">
                ${stampImg}
                <div style="border-top:1px solid #334155; padding-top:4px;">Exam In-Charge / Stamp</div>
              </div>
              <div style="text-align:center; width:28%;">
                ${sigPrincipalImg}
                <div style="border-top:1px solid #334155; padding-top:4px;">Principal Signature</div>
              </div>
            </div>

            ${cfg.footer_contact ? `<div style="margin-top:14px; padding-top:6px; border-top:1px dashed #cbd5e1; text-align:center; font-size:9.5px; font-weight:700; color:#334155;">${esc(cfg.footer_contact).replace(/\n/g, ' &nbsp;|&nbsp; ')}</div>` : ''}
          </div>
        </div>
      `;
      document.getElementById('officeReportPreviewTitle').textContent = `Official Print Preview — ${block.title}${suffix}`;
      document.getElementById('officeReportSheet').innerHTML = sheetHtml;
      document.getElementById('officeReportPreviewWrap').classList.remove('hidden');
      document.getElementById('officeReportPreviewWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    document.getElementById('btnDownloadMasterPack').addEventListener('click', () => {
      const exam = getActiveExam();
      if (!exam || !exam.students.length) { showToast('No students in active exam'); return; }
      if (!window.XLSX) { showToast('Excel library unavailable offline'); return; }
      const ds = buildOfficeDatasets(exam);
      const wb = XLSX.utils.book_new();

      const wsExec = XLSX.utils.aoa_to_sheet(ds.execRows);
      autoFitSheet(wsExec, ds.execRows);
      XLSX.utils.book_append_sheet(wb, wsExec, 'Executive_Summary');

      [
        ['Merit_List_Rankwise', ds.merit],
        ['Subject_Wise_Analysis', ds.subjects],
        ['Compartment_Fail_List', ds.compfail],
        ['Class_Broadsheet_TR', ds.broadsheet],
        ['Grade_Distribution', ds.grades],
        ['Absentee_And_Missing', ds.absentee]
      ].forEach(([sheetName, blk]) => {
        const aoa = [blk.headers, ...(blk.rows.length ? blk.rows : [['No matching records']])];
        const ws = XLSX.utils.aoa_to_sheet(aoa);
        autoFitSheet(ws, aoa);
        XLSX.utils.book_append_sheet(wb, ws, sheetName);
      });

      const safeExam = exam.name.replace(/[^a-zA-Z0-9]+/g, '_');
      XLSX.writeFile(wb, `${safeExam}_Master_Management_Pack.xlsx`);
      showToast('6-Sheet Master Management Excel downloaded!');
    });

    document.getElementById('tab-reports').addEventListener('click', e => {
      const xlBtn = e.target.closest('button[data-office-excel]');
      if (xlBtn) { exportSingleOfficeExcel(xlBtn.dataset.officeExcel); return; }
      const prBtn = e.target.closest('button[data-office-print]');
      if (prBtn) { renderOfficePrintPreview(prBtn.dataset.officePrint); return; }
    });

    document.getElementById('btnPrintOfficeSheetNow').addEventListener('click', () => {
      document.body.classList.add('printing-office-report');
      setTimeout(() => {
        window.print();
        setTimeout(() => document.body.classList.remove('printing-office-report'), 400);
      }, 100);
    });

    document.getElementById('btnCloseOfficePreview').addEventListener('click', () => {
      document.getElementById('officeReportPreviewWrap').classList.add('hidden');
    });

    // Initial render & connect to PC SQLite database
    renderAll();
    initPcSqliteBridge();
