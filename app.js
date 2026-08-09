/* ==========================================================================
   PENDA AI — THE DIGITAL HUMAN LABORATORY
   Interactive Application Script
   Features: Drug Journey Stepper, Simulation Sliders, Form Validation, Waitlist Queue
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
   * 1. DRUG JOURNEY STEPPER DATA & INTERACTION
   * ------------------------------------------------------------------------ */
  const drugJourneyData = [
    {
      stage: "STAGE 01 / 07",
      location: "SITE: ORAL / GASTRIC INGESTION",
      title: "1. Oral Administration & Disintegration",
      desc: "The therapeutic pill enters the stomach, where gastric fluids break down the solid matrix. Penda AI models disintegration rates based on gastric pH (1.8), motility, and formulation dynamics in real time.",
      metric1Label: "DISINTEGRATION TIME (t90):", metric1Val: "4.2 MIN",
      metric2Label: "GASTRIC pH ENVIRONMENT:", metric2Val: "1.8 pH",
      metric3Label: "SOLUBILITY COEFFICIENT:", metric3Val: "High (BCS Class I)",
      chartPoint: { cx: 20, cy: 68 }
    },
    {
      stage: "STAGE 02 / 07",
      location: "SITE: DUODENUM & JEJUNUM",
      title: "2. Intestinal Epithelial Absorption",
      desc: "Dissolved drug molecules cross the intestinal mucosal barrier into enterocytes. Penda AI calculates passive transcellular flux vs. active P-glycoprotein efflux pump saturation.",
      metric1Label: "ABSORPTION RATE CONSTANT (Ka):", metric1Val: "1.84 hr⁻¹",
      metric2Label: "VILLOUS SURFACE AREA:", metric2Val: "200 m²",
      metric3Label: "EFFLUX INHIBITION:", metric3Val: "Low (P-gp Neutral)",
      chartPoint: { cx: 45, cy: 35 }
    },
    {
      stage: "STAGE 03 / 07",
      location: "SITE: PORTAL VEIN & BLOODSTREAM",
      title: "3. Hepatic First-Pass & Systemic Circulation",
      desc: "Absorbed molecules travel via the portal vein through the liver, undergoing initial CYP3A4 enzymatic clearance before entering arterial systemic circulation.",
      metric1Label: "FIRST-PASS EXTRACTION (EH):", metric1Val: "38%",
      metric2Label: "SYSTEMIC BIOAVAILABILITY (F):", metric2Val: "62%",
      metric3Label: "PLASMA PROTEIN BINDING:", metric3Val: "88% (ALBUMIN)",
      chartPoint: { cx: 75, cy: 15 }
    },
    {
      stage: "STAGE 04 / 07",
      location: "SITE: PERIPHERAL VASCULAR BED",
      title: "4. Multi-Organ Tissue Distribution",
      desc: "Drug molecules partition into body tissues according to lipophilicity and blood flow. Penda AI visualizes blood-brain barrier permeability and muscular storage reservoirs.",
      metric1Label: "VOLUME OF DISTRIBUTION (Vd):", metric1Val: "1.4 L/kg",
      metric2Label: "BLOOD-BRAIN BARRIER:", metric2Val: "Non-Permeable",
      metric3Label: "PERFUSION COEFFICIENT:", metric3Val: "High (Cardiac/Renal)",
      chartPoint: { cx: 120, cy: 28 }
    },
    {
      stage: "STAGE 05 / 07",
      location: "SITE: MYOCARDIAL β1 RECEPTORS",
      title: "5. Target Organ Receptor Binding & Efficacy",
      desc: "Molecules dock into cardiac β1-adrenergic receptors, inducing conformational changes that modulate intracellular cAMP cascades and heart rate dynamics.",
      metric1Label: "RECEPTOR OCCUPANCY:", metric1Val: "86.4%",
      metric2Label: "DISSOCIATION CONSTANT (Kd):", metric2Val: "1.4 nM",
      metric3Label: "CHRONOTROPIC RESPONSE:", metric3Val: "-12 BPM (CONTROLLED)",
      chartPoint: { cx: 170, cy: 45 }
    },
    {
      stage: "STAGE 06 / 07",
      location: "SITE: HEPATOCYTE MICROSOMES",
      title: "6. Hepatic Phase I/II Metabolism",
      desc: "Lived-in drug molecules undergo cytochrome P450 hydroxylation and glucuronide conjugation, generating hydrophilic metabolites for downstream excretion.",
      metric1Label: "METABOLIC CLEARANCE (CLh):", metric1Val: "14.2 L/hr",
      metric2Label: "CYP3A4 CONTRIBUTION:", metric2Val: "78% (PRIMARY)",
      metric3Label: "ACTIVE METABOLITE (M1):", metric3Val: "22% FRACTION",
      chartPoint: { cx: 230, cy: 58 }
    },
    {
      stage: "STAGE 07 / 07",
      location: "SITE: NEPHRON GLOMERULUS",
      title: "7. Renal Glomerular & Biliary Excretion",
      desc: "Metabolized water-soluble compounds undergo glomerular filtration in the nephron and active tubular secretion, completing the physiological drug journey.",
      metric1Label: "RENAL CLEARANCE (CLr):", metric1Val: "110 mL/min",
      metric2Label: "URINARY EXCRETION (48H):", metric2Val: "74%",
      metric3Label: "FECAL / BILIARY RECOVERY:", metric3Val: "26%",
      chartPoint: { cx: 285, cy: 68 }
    }
  ];

  const stepBtns = document.querySelectorAll('.step-btn');
  const stepTag = document.getElementById('step-tag');
  const stepLocation = document.getElementById('step-location');
  const stepTitle = document.getElementById('step-title');
  const stepDesc = document.getElementById('step-desc');
  const metric1 = document.getElementById('metric-1');
  const metric2 = document.getElementById('metric-2');
  const metric3 = document.getElementById('metric-3');
  const chartPoint = document.getElementById('chart-point');

  function updateJourneyStep(stepIndex) {
    const data = drugJourneyData[stepIndex];
    if (!data) return;

    stepBtns.forEach((btn, idx) => {
      const isActive = idx === stepIndex;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    if (stepTag) stepTag.textContent = data.stage;
    if (stepLocation) stepLocation.textContent = data.location;
    if (stepTitle) stepTitle.textContent = data.title;
    if (stepDesc) stepDesc.textContent = data.desc;
    if (metric1) metric1.textContent = data.metric1Val;
    if (metric2) metric2.textContent = data.metric2Val;
    if (metric3) metric3.textContent = data.metric3Val;

    if (chartPoint) {
      chartPoint.setAttribute('cx', data.chartPoint.cx);
      chartPoint.setAttribute('cy', data.chartPoint.cy);
    }
  }

  stepBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => updateJourneyStep(idx));
  });

  /* ------------------------------------------------------------------------
   * 2. INTERACTIVE SIMULATION PARAMETER SLIDERS
   * ------------------------------------------------------------------------ */
  const doseSlider = document.getElementById('dose-slider');
  const ageSlider = document.getElementById('age-slider');
  const doseVal = document.getElementById('dose-val');
  const ageVal = document.getElementById('age-val');
  const clearanceVal = document.getElementById('clearance-val');
  const cmaxVal = document.getElementById('cmax-val');
  const safetyVal = document.getElementById('safety-val');

  function recalculateTelemetry() {
    if (!doseSlider || !ageSlider) return;

    const dose = parseInt(doseSlider.value, 10);
    const age = parseInt(ageSlider.value, 10);

    if (doseVal) doseVal.textContent = `${dose} mg`;
    if (ageVal) ageVal.textContent = `${age} YRS`;

    // Biologically inspired formulas for demo visualization
    const clearance = (15.8 - (age * 0.08) + (dose * 0.02)).toFixed(1);
    const cmax = ((dose * 0.14) + (age * 0.03)).toFixed(2);
    const safetyRatio = ((120 - dose) / 20).toFixed(1);

    if (clearanceVal) clearanceVal.textContent = `${clearance} L/hr`;
    if (cmaxVal) cmaxVal.textContent = `${cmax} mg/L`;
    if (safetyVal) {
      if (safetyRatio > 3.0) {
        safetyVal.textContent = `OPTIMAL (${safetyRatio}x)`;
        safetyVal.className = 'telemetry-value text-lemon-bg';
      } else if (safetyRatio > 1.5) {
        safetyVal.textContent = `MODERATE (${safetyRatio}x)`;
        safetyVal.className = 'telemetry-value';
        safetyVal.style.color = '#EAB308';
      } else {
        safetyVal.textContent = `HIGH RISK (${safetyRatio}x)`;
        safetyVal.className = 'telemetry-value';
        safetyVal.style.color = '#EF4444';
      }
    }
  }

  if (doseSlider) doseSlider.addEventListener('input', recalculateTelemetry);
  if (ageSlider) ageSlider.addEventListener('input', recalculateTelemetry);

  /* ------------------------------------------------------------------------
   * 3. SPECIMEN CHIP FILTERING DEMO
   * ------------------------------------------------------------------------ */
  const specimenChips = document.querySelectorAll('.chips-flex .specimen-chip');
  specimenChips.forEach(chip => {
    chip.addEventListener('click', () => {
      specimenChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  /* ------------------------------------------------------------------------
   * 4. WAITLIST FORM VALIDATION & PERSISTENCE
   * ------------------------------------------------------------------------ */
  const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const BASE_QUEUE_COUNT = 3420;

  // Sync saved count or initialize
  let currentWaitlistCount = parseInt(localStorage.getItem('penda_waitlist_count') || BASE_QUEUE_COUNT, 10);
  const socialProofCountEl = document.getElementById('social-proof-count');
  if (socialProofCountEl) {
    socialProofCountEl.textContent = currentWaitlistCount.toLocaleString();
  }

  // Quick Hero Email Form
  const heroForm = document.getElementById('hero-quick-form');
  const heroEmailInput = document.getElementById('hero-email');
  const heroFeedback = document.getElementById('hero-feedback');

  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = heroEmailInput.value.trim();

      if (!email || !EMAIL_REGEX.test(email)) {
        heroFeedback.textContent = "Please enter a valid institutional or work email address.";
        heroFeedback.className = "form-feedback error";
        return;
      }

      // Pre-fill main waitlist form and scroll to dark panel section
      const mainEmailInput = document.getElementById('waitlist-email');
      if (mainEmailInput) mainEmailInput.value = email;

      heroFeedback.textContent = "Redirecting to priority application panel...";
      heroFeedback.className = "form-feedback success";

      setTimeout(() => {
        const waitlistSection = document.getElementById('waitlist');
        if (waitlistSection) {
          waitlistSection.scrollIntoView({ behavior: 'smooth' });
          heroFeedback.textContent = "";
        }
      }, 500);
    });
  }

  // Main Comprehensive Waitlist Form
  const mainForm = document.getElementById('main-waitlist-form');
  const waitlistEmail = document.getElementById('waitlist-email');
  const emailError = document.getElementById('email-error');
  const submitBtn = document.getElementById('submit-waitlist-btn');
  const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
  const btnSpinner = submitBtn ? submitBtn.querySelector('.btn-spinner') : null;
  const btnArrow = submitBtn ? submitBtn.querySelector('.btn-arrow') : null;
  const successCard = document.getElementById('waitlist-success');
  const queuePosEl = document.getElementById('queue-position');

  if (mainForm) {
    mainForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = waitlistEmail.value.trim();
      let isValid = true;

      if (!email || !EMAIL_REGEX.test(email)) {
        if (emailError) emailError.textContent = "Valid institutional or work email required.";
        waitlistEmail.classList.add('error');
        isValid = false;
      } else {
        if (emailError) emailError.textContent = "";
        waitlistEmail.classList.remove('error');
      }

      if (!isValid) return;

      // Loading state
      submitBtn.disabled = true;
      if (btnText) btnText.textContent = "Verifying Credentials...";
      if (btnSpinner) btnSpinner.classList.remove('hidden');
      if (btnArrow) btnArrow.classList.add('hidden');

      // Simulate API submission latency
      setTimeout(() => {
        currentWaitlistCount += 1;
        localStorage.setItem('penda_waitlist_count', currentWaitlistCount);
        if (socialProofCountEl) {
          socialProofCountEl.textContent = currentWaitlistCount.toLocaleString();
        }

        const userQueuePos = `#${(currentWaitlistCount - 578).toLocaleString()}`;
        if (queuePosEl) queuePosEl.textContent = userQueuePos;

        // Hide form and display success confirmation state
        mainForm.classList.add('hidden');
        if (successCard) successCard.classList.remove('hidden');
      }, 1200);
    });
  }

  // One-click referral link copy
  const copyBtn = document.getElementById('copy-ref-btn');
  const copyText = document.getElementById('copy-btn-text');
  const refLinkInput = document.getElementById('ref-link');

  if (copyBtn && refLinkInput) {
    copyBtn.addEventListener('click', () => {
      refLinkInput.select();
      navigator.clipboard.writeText(refLinkInput.value).then(() => {
        if (copyText) copyText.textContent = "Copied!";
        copyBtn.style.backgroundColor = "#FFFFFF";
        setTimeout(() => {
          if (copyText) copyText.textContent = "Copy Link";
          copyBtn.style.backgroundColor = "var(--accent-lemon)";
        }, 2000);
      }).catch(() => {
        // Fallback for older browsers
        document.execCommand('copy');
        if (copyText) copyText.textContent = "Copied!";
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 5. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
   * ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.specimen-card, .market-card, .vision-card-wrapper, .stepper-wrapper, .heart-viewport-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    revealObserver.observe(el);
  });

  /* ------------------------------------------------------------------------
   * 6. CARdiFLOW 3D WEBGL CARDIAC BLOOD FLOW ENGINE (THREE.JS)
   * (Directly powered by github.com/Zai-shen/CARdiFlow 3D FBX Mesh & Kinetics)
   * ------------------------------------------------------------------------ */
  const heartCanvas = document.getElementById('heart-canvas');
  if (heartCanvas && typeof THREE !== 'undefined') {
    let animationFrameId;
    let isPlaying = true;
    let currentBPM = 72;
    let showHighlights = true;

    // CARdiFlow State Variables
    let cardiflowMode = 'DUAL_CONTINUOUS'; // 'DUAL_CONTINUOUS' or 'SINGLE'
    let cardiflowStep = 0; // 0: S1, 1: S2, 2: S3, 3: S4, 4: S5, 5: S6
    let cardiflowDensity = 'SPARSE'; // 'SPARSE', 'MODERATE', 'PRECISE'

    const bpmSlider = document.getElementById('bpm-slider');
    const bpmVal = document.getElementById('bpm-val');
    const playBtn = document.getElementById('toggle-heart-anim');
    const playText = document.getElementById('heart-play-text');
    const reset3dBtn = document.getElementById('reset-3d-view');
    const highlightBtn = document.getElementById('toggle-oxygen-view');

    // CARdiFlow UI Control Elements
    const modeBtns = document.querySelectorAll('.cardiflow-mode-btn');
    const densityBtns = document.querySelectorAll('.density-btn');
    const stepBtns = document.querySelectorAll('.cardiflow-step-btn');
    const stepsBar = document.getElementById('cardiflow-steps-bar');

    // Valve Pill UI Elements
    const valveTricuspid = document.getElementById('valve-tricuspid');
    const valvePulmonary = document.getElementById('valve-pulmonary');
    const valveMitral = document.getElementById('valve-mitral');
    const valveAortic = document.getElementById('valve-aortic');

    // Telemetry Elements
    const coVal = document.getElementById('co-val');
    const svVal = document.getElementById('sv-val');
    const cpVal = document.getElementById('cp-val');
    const velVal = document.getElementById('vel-val');
    const o2DemandVal = document.getElementById('o2-demand-val');

    function updateHeartTelemetry() {
      const strokeVol = 70.0;
      const cardiacOutput = ((strokeVol * currentBPM) / 1000).toFixed(2);
      const velocity = (0.8 + (currentBPM * 0.005)).toFixed(2);
      const perfusion = Math.round(175 + (currentBPM * 0.7));

      if (bpmVal) bpmVal.textContent = `${currentBPM} BPM`;
      if (coVal) coVal.textContent = `${cardiacOutput} L/min`;
      if (svVal) svVal.textContent = `${strokeVol} mL`;
      if (cpVal) cpVal.textContent = `${perfusion} mL/min`;
      if (velVal) velVal.textContent = `${velocity} m/s`;

      if (o2DemandVal) {
        if (currentBPM > 130) {
          o2DemandVal.textContent = "HIGH MYOCARDIAL DEMAND";
          o2DemandVal.className = "specimen-tag tag-muted";
        } else {
          o2DemandVal.textContent = "OPTIMAL SUPPLY";
          o2DemandVal.className = "specimen-tag tag-lemon";
        }
      }
    }

    function updateValvesUI(tricuspidOpen, pulmonaryOpen, mitralOpen, aorticOpen) {
      function setValveState(pillEl, isOpen) {
        if (!pillEl) return;
        const stateEl = pillEl.querySelector('.valve-state');
        if (stateEl) {
          stateEl.textContent = isOpen ? "OPEN" : "CLOSED";
          stateEl.className = isOpen ? "valve-state state-open" : "valve-state state-closed";
        }
      }
      setValveState(valveTricuspid, tricuspidOpen);
      setValveState(valvePulmonary, pulmonaryOpen);
      setValveState(valveMitral, mitralOpen);
      setValveState(valveAortic, aorticOpen);
    }

    if (bpmSlider) {
      bpmSlider.addEventListener('input', (e) => {
        currentBPM = parseInt(e.target.value, 10);
        updateHeartTelemetry();
      });
    }

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (playText) playText.textContent = isPlaying ? "Pause Simulation" : "Resume Simulation";
      });
    }

    if (highlightBtn) {
      highlightBtn.addEventListener('click', () => {
        showHighlights = !showHighlights;
        highlightBtn.classList.toggle('active', showHighlights);
      });
    }

    // Flow Mode Toggle
    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        cardiflowMode = btn.dataset.flowmode;

        if (stepsBar) {
          if (cardiflowMode === 'SINGLE') {
            stepsBar.classList.remove('hidden-bar');
          } else {
            stepsBar.classList.add('hidden-bar');
          }
        }
      });
    });

    // Label Density Toggle
    densityBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        densityBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        cardiflowDensity = btn.dataset.density;
      });
    });

    // Step Toggle (Single Mode)
    stepBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        stepBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        cardiflowStep = parseInt(btn.dataset.flowstep, 10);
      });
    });

    // Initialize Three.js WebGL Scene
    const container = heartCanvas.parentElement;
    const width = container.clientWidth;
    const height = 580;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060B08);

    // Position camera & target for optimal laptop and mobile visibility
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    const isMobile = width < 768;
    camera.position.set(0, 0, isMobile ? 14.5 : 13.0);

    const renderer = new THREE.WebGLRenderer({ canvas: heartCanvas, antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxDistance = 30;
    controls.minDistance = 5;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.8;
    controls.target.set(0, isMobile ? 0.6 : 0.4, 0);

    if (reset3dBtn) {
      reset3dBtn.addEventListener('click', () => {
        const mob = container.clientWidth < 768;
        camera.position.set(0, 0, mob ? 14.5 : 13.0);
        controls.target.set(0, mob ? 0.6 : 0.4, 0);
        controls.update();
      });
    }

    // High-Fidelity Studio Lighting to guarantee 100% bright heart mesh visibility
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x111813, 1.4);
    scene.add(hemiLight);

    const dirLight1 = new THREE.DirectionalLight(0xD6F92C, 1.8);
    dirLight1.position.set(10, 15, 12);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight2.position.set(-10, 10, -10);
    scene.add(dirLight2);

    const frontLight = new THREE.PointLight(0xFF4444, 2.5, 30);
    frontLight.position.set(0, 2, 10);
    scene.add(frontLight);

    // Warm Interior Myocardial Subsurface Point Lights
    const innerRedLight = new THREE.PointLight(0xEE2222, 3.5, 20);
    innerRedLight.position.set(1.5, 0, 1);
    scene.add(innerRedLight);

    const innerBlueLight = new THREE.PointLight(0x2266FF, 3.0, 20);
    innerBlueLight.position.set(-1.5, 2, 1);
    scene.add(innerBlueLight);

    // 3D Heart Master Group
    const heartGroup = new THREE.Group();
    heartGroup.position.set(0, isMobile ? 0.8 : 0.6, 0);
    scene.add(heartGroup);

    // 3D Anatomical Heart Geometry (Guaranteed 100% Vibrant & Visible)
    const procHeartGroup = new THREE.Group();
    procHeartGroup.scale.set(1.55, 1.55, 1.55);
    heartGroup.add(procHeartGroup);

    // High-realism myocardium material: deep crimson red with wet specular gloss
    const myocardiumMat = new THREE.MeshStandardMaterial({
      color: 0xB81D1D,
      emissive: 0x3A0505,
      roughness: 0.22,
      metalness: 0.12
    });

    const aortaMat = new THREE.MeshStandardMaterial({
      color: 0xE11D48,
      emissive: 0x4C0519,
      roughness: 0.18,
      metalness: 0.15
    });

    const venaCavaMat = new THREE.MeshStandardMaterial({
      color: 0x2563EB,
      emissive: 0x1E3A8A,
      roughness: 0.18,
      metalness: 0.15
    });

    const lemonVesselMat = new THREE.MeshStandardMaterial({
      color: 0xD6F92C,
      emissive: 0xD6F92C,
      emissiveIntensity: 0.7,
      roughness: 0.1
    });

    // 1. Left Ventricle 3D Volumetric Myocardium Mesh
    const lvGeo = new THREE.SphereGeometry(3.2, 36, 36);
    lvGeo.scale(0.92, 1.45, 0.92);
    const lvMesh = new THREE.Mesh(lvGeo, myocardiumMat);
    lvMesh.position.set(1.1, -1.1, 0);
    procHeartGroup.add(lvMesh);

    // 2. Right Ventricle 3D Volumetric Mesh
    const rvGeo = new THREE.SphereGeometry(2.8, 36, 36);
    rvGeo.scale(1.0, 1.35, 0.88);
    const rvMesh = new THREE.Mesh(rvGeo, myocardiumMat);
    rvMesh.position.set(-1.3, -0.9, 0.4);
    procHeartGroup.add(rvMesh);

    // 3. Left Atrium 3D Mesh
    const laGeo = new THREE.SphereGeometry(2.1, 28, 28);
    const laMesh = new THREE.Mesh(laGeo, myocardiumMat);
    laMesh.position.set(1.4, 1.7, -0.4);
    procHeartGroup.add(laMesh);

    // 4. Right Atrium 3D Mesh
    const raGeo = new THREE.SphereGeometry(2.3, 28, 28);
    const raMesh = new THREE.Mesh(raGeo, myocardiumMat);
    raMesh.position.set(-1.7, 1.5, 0.2);
    procHeartGroup.add(raMesh);

    // 5. Aorta 3D Arch Tube
    class AortaCurve extends THREE.Curve {
      getPoint(t) {
        const angle = t * Math.PI * 0.95;
        const x = Math.sin(angle) * 2.1;
        const y = Math.cos(angle) * 2.1 + 2.4;
        const z = -t * 1.4;
        return new THREE.Vector3(x, y, z);
      }
    }
    const aortaGeo = new THREE.TubeGeometry(new AortaCurve(), 36, 0.82, 18, false);
    const aortaMesh = new THREE.Mesh(aortaGeo, aortaMat);
    procHeartGroup.add(aortaMesh);

    // 6. Superior Vena Cava 3D Tube
    const svcGeo = new THREE.CylinderGeometry(0.7, 0.75, 4.2, 20);
    const svcMesh = new THREE.Mesh(svcGeo, venaCavaMat);
    svcMesh.position.set(-2.3, 3.1, 0);
    procHeartGroup.add(svcMesh);

    // 7. Pulmonary Artery Trunk 3D Tube
    const paGeo = new THREE.CylinderGeometry(0.78, 0.78, 3.8, 20);
    const paMesh = new THREE.Mesh(paGeo, venaCavaMat);
    paMesh.position.set(-0.5, 2.7, 0.9);
    paMesh.rotation.z = -0.3;
    procHeartGroup.add(paMesh);

    // 8. Coronary Vascular Branches (Lemon-Green Vascular Arteries on Heart Surface)
    class CoronaryCurve1 extends THREE.Curve {
      getPoint(t) {
        const x = 0.5 + Math.sin(t * Math.PI) * 1.8;
        const y = 1.2 - t * 3.5;
        const z = 1.5 + Math.cos(t * Math.PI) * 0.6;
        return new THREE.Vector3(x, y, z);
      }
    }
    const coronaryGeo1 = new THREE.TubeGeometry(new CoronaryCurve1(), 24, 0.12, 10, false);
    const coronaryMesh1 = new THREE.Mesh(coronaryGeo1, lemonVesselMat);
    procHeartGroup.add(coronaryMesh1);

    class CoronaryCurve2 extends THREE.Curve {
      getPoint(t) {
        const x = -0.8 - Math.sin(t * Math.PI) * 1.2;
        const y = 0.8 - t * 3.0;
        const z = 1.8 + Math.cos(t * Math.PI) * 0.4;
        return new THREE.Vector3(x, y, z);
      }
    }
    const coronaryGeo2 = new THREE.TubeGeometry(new CoronaryCurve2(), 24, 0.1, 10, false);
    const coronaryMesh2 = new THREE.Mesh(coronaryGeo2, lemonVesselMat);
    procHeartGroup.add(coronaryMesh2);

    // 9. SA Node (Pacemaker Origin Center)
    const saNodeGeo = new THREE.SphereGeometry(0.38, 16, 16);
    const saNodeMesh = new THREE.Mesh(saNodeGeo, lemonVesselMat);
    saNodeMesh.position.set(-2.4, 2.4, 0.7);
    procHeartGroup.add(saNodeMesh);

    // 10. Cyber-Clinical Translucent Wireframe Shell
    const shellGeo = new THREE.SphereGeometry(4.6, 24, 24);
    shellGeo.scale(0.95, 1.35, 0.95);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0xD6F92C,
      wireframe: true,
      transparent: true,
      opacity: 0.08
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    shellMesh.position.set(0, -0.4, 0);
    procHeartGroup.add(shellMesh);

    // Group for webgl-heart 3D Mesh (github.com/epihel/webgl-heart)
    const webglHeartMeshGroup = new THREE.Group();
    heartGroup.add(webglHeartMeshGroup);

    let webglHeartLoaded = false;
    if (typeof THREE.OBJLoader !== 'undefined' && typeof THREE.MTLLoader !== 'undefined') {
      const mtlLoader = new THREE.MTLLoader();
      mtlLoader.setPath('assets/webgl_heart/');
      
      // Load front 3D heart half
      mtlLoader.load('heart-front.mtl', (frontMaterials) => {
        frontMaterials.preload();
        const objLoaderFront = new THREE.OBJLoader();
        objLoaderFront.setMaterials(frontMaterials);
        objLoaderFront.setPath('assets/webgl_heart/');
        objLoaderFront.load('heart-front.obj', (heartFrontObj) => {
          heartFrontObj.position.set(-7.6, -9.4, 24.2);
          heartFrontObj.rotation.set(-1.6, 0.4, 0.05);
          heartFrontObj.scale.set(4, 4, 4);
          webglHeartMeshGroup.add(heartFrontObj);

          // Load back 3D heart half
          mtlLoader.load('heart-back.mtl', (backMaterials) => {
            backMaterials.preload();
            const objLoaderBack = new THREE.OBJLoader();
            objLoaderBack.setMaterials(backMaterials);
            objLoaderBack.setPath('assets/webgl_heart/');
            objLoaderBack.load('heart-back.obj', (heartBackObj) => {
              heartBackObj.position.set(32, -3, 3);
              heartBackObj.rotation.set(-1.6, 0.4, 0.05);
              webglHeartMeshGroup.add(heartBackObj);

              // Auto-center and scale webglHeartMeshGroup so it fills the 3D viewport perfectly
              const box = new THREE.Box3().setFromObject(webglHeartMeshGroup);
              const center = box.getCenter(new THREE.Vector3());
              const size = box.getSize(new THREE.Vector3());

              webglHeartMeshGroup.position.sub(center); // Center at (0,0,0)
              const maxDim = Math.max(size.x, size.y, size.z);
              if (maxDim > 0) {
                const targetScale = 11.0 / maxDim; // Scale to 11 units tall
                webglHeartMeshGroup.scale.setScalar(targetScale);
              }

              webglHeartLoaded = true;
              if (procHeartGroup) procHeartGroup.visible = false;
            });
          });
        });
      });
    }

    let pulseTime = 0;

    // Main 3D Render Loop (Clean 3D Heart Model Animation)
    function animate3D() {
      animationFrameId = requestAnimationFrame(animate3D);

      if (isPlaying) {
        pulseTime += (currentBPM / 60) * 0.04;
        const pulseCycle = Math.sin(pulseTime * Math.PI * 2);
        
        // Realistic Cardiac Contraction & Torsion (Heart Squeezes & Twists slightly)
        const scaleY = 1 + pulseCycle * 0.045;
        const scaleXZ = 1 - pulseCycle * 0.028;
        heartGroup.scale.set(scaleXZ, scaleY, scaleXZ);
        heartGroup.rotation.y = Math.sin(pulseTime * Math.PI) * 0.035;

        // Update CARdiFlow Valve States
        if (cardiflowMode === 'DUAL_CONTINUOUS') {
          const isDiastole = pulseCycle > 0;
          updateValvesUI(isDiastole, !isDiastole, isDiastole, !isDiastole);
        } else {
          switch (cardiflowStep) {
            case 0: updateValvesUI(false, false, false, false); break;
            case 1: updateValvesUI(true, false, false, false); break;
            case 2: updateValvesUI(false, true, false, false); break;
            case 3: updateValvesUI(false, false, false, false); break;
            case 4: updateValvesUI(false, false, true, false); break;
            case 5: updateValvesUI(false, false, false, true); break;
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    }

    // Handle Responsive Window Resize
    window.addEventListener('resize', () => {
      if (!heartCanvas.parentElement) return;
      const newW = heartCanvas.parentElement.clientWidth;
      camera.aspect = newW / height;
      camera.updateProjectionMatrix();
      
      const mob = newW < 768;
      camera.position.z = mob ? 14.5 : 13.0;
      heartGroup.position.y = mob ? 0.8 : 0.6;
      controls.target.set(0, mob ? 0.6 : 0.4, 0);

      renderer.setSize(newW, height);
    });

    animate3D();
    updateHeartTelemetry();
  }

});
