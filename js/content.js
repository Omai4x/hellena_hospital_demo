/* ═══════════════════════════════════════════════
   HELLENA HOSPITAL — Content & Modal Engine
   ─────────────────────────────────────────────────
   Makes "Read More" links and card sections clickable,
   opening an accessible modal populated with real content.
   Content is authored below and wired to cards by page,
   so it stays robust even as the markup grows.
═══════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── helper to build a feature list ── */
  function ul(items) {
    return '<ul class="modal-list">' + items.map(function (i) {
      return '<li>' + i + '</li>';
    }).join('') + '</ul>';
  }

  /* ════════════ BLOG ARTICLES (full) ════════════ */
  var BLOG = [
    {
      cat: 'Maternal Health', meta: 'March 2026 · 6 min read',
      title: 'What to Expect During Your Antenatal Visits',
      body:
        '<p>Antenatal care (ANC) is one of the most important things you can do to protect both yourself and your baby during pregnancy. Regular visits allow our maternity team to catch potential problems early, keep track of your baby\'s growth, and prepare you for a safe delivery. This guide walks you through what happens at each stage.</p>' +
        '<h4>Your first visit (booking visit)</h4>' +
        '<p>Your first ANC appointment is the most detailed. We record your full medical and pregnancy history, confirm how far along you are, and run baseline tests including blood group, genotype, packed cell volume (PCV), HIV, hepatitis B, and a urine test. You will also receive folic acid and iron supplements to support healthy development.</p>' +
        '<h4>What is checked at every visit</h4>' +
        ul([
          'Blood pressure, to screen for pre-eclampsia',
          'Weight and the growth of your bump (fundal height)',
          'Your baby\'s heartbeat',
          'Urine, to check for infection, sugar, or protein',
          'Any swelling, headaches, or other symptoms you report'
        ]) +
        '<h4>Immunization and scans</h4>' +
        '<p>You will be offered the tetanus toxoid vaccine to protect you and your newborn, and ultrasound scans at appropriate stages to confirm your due date, check the position of the placenta, and monitor your baby\'s development.</p>' +
        '<h4>Danger signs, never ignore these</h4>' +
        ul([
          'Heavy vaginal bleeding',
          'Severe headache or blurred vision',
          'Strong abdominal pain',
          'Reduced or no movement from your baby',
          'Fever, or your water breaking early'
        ]) +
        '<p>If you notice any of these, call Hellena Hospital immediately or come straight to our maternity unit, day or night.</p>'
    },
    {
      cat: 'Paediatrics', meta: 'February 2026 · 5 min read',
      title: 'Childhood Immunization: Why Every Dose Matters',
      body:
        '<p>Vaccines are among the safest and most powerful tools in modern medicine. By teaching your child\'s immune system to recognise dangerous germs before they ever cause harm, immunization prevents diseases that once killed or disabled thousands of children every year.</p>' +
        '<h4>Following the national schedule</h4>' +
        '<p>Nigeria\'s routine immunization schedule protects against tuberculosis, polio, diphtheria, whooping cough, tetanus, hepatitis B, measles, yellow fever, and more. Each vaccine is given at a specific age because that is when your child is most vulnerable and the immune response is strongest.</p>' +
        '<h4>Why completing every dose matters</h4>' +
        '<p>Many vaccines need more than one dose to build full, lasting protection. Skipping or delaying doses leaves a gap that puts your child, and other children around them, at risk. Keeping to the schedule gives the strongest defence.</p>' +
        '<h4>Common concerns</h4>' +
        ul([
          'Mild fever or soreness after a jab is normal and short-lived',
          'Vaccines do not cause the diseases they protect against',
          'A small reaction is far safer than the disease itself'
        ]) +
        '<p>Bring your child\'s immunization card to every visit so we can keep their records up to date. If you have missed a dose, it is rarely too late, talk to our paediatric team about catching up.</p>'
    },
    {
      cat: 'General Health', meta: 'February 2026 · 4 min read',
      title: 'Staying Hydrated in Tropical Heat: A Practical Guide',
      body:
        '<p>In Nigeria\'s hot, humid climate, your body loses water faster than you might realise, through sweat, breathing, and daily activity. Mild dehydration is easy to overlook but can cause headaches, tiredness, poor concentration, and in serious cases, heat exhaustion.</p>' +
        '<h4>How much water do you really need?</h4>' +
        '<p>Most adults should aim for around 8 glasses (about 2 litres) of clean water a day, and more if you are pregnant, breastfeeding, working outdoors, or unwell. Thirst is a late signal, so sip regularly rather than waiting until you feel dry.</p>' +
        '<h4>Early signs of dehydration</h4>' +
        ul([
          'Dark yellow urine or passing urine less often',
          'Dry mouth, lips, or skin',
          'Headache, dizziness, or fatigue',
          'In children: fewer wet nappies, sunken eyes, unusual drowsiness'
        ]) +
        '<h4>Simple habits that help</h4>' +
        ul([
          'Keep a bottle of clean water with you during the day',
          'Drink a glass with every meal',
          'Eat water-rich fruits like watermelon, oranges, and cucumber',
          'Limit very sugary or caffeinated drinks, which can worsen fluid loss'
        ]) +
        '<p>If you or your child show signs of severe dehydration, weakness, confusion, or no urine for many hours, seek medical care right away.</p>'
    },
    {
      cat: 'Nutrition', meta: 'January 2026 · 5 min read',
      title: 'Fighting Malnutrition with Local Foods',
      body:
        '<p>Good nutrition is the foundation of good health, and it does not have to be expensive. Many of the foods sold in Abia State markets are rich in the nutrients children and adults need to grow, heal, and stay strong.</p>' +
        '<h4>Building a balanced plate</h4>' +
        '<p>A healthy meal combines three things: energy foods (rice, yam, plantain, garri), body-building foods (beans, fish, eggs, meat, groundnuts), and protective foods (vegetables and fruits). Mixing these at each meal gives the body a complete range of nutrients.</p>' +
        '<h4>Affordable nutrient-rich choices</h4>' +
        ul([
          'Beans and groundnuts for protein',
          'Eggs and small dried fish for protein and minerals',
          'Dark green leafy vegetables for iron and vitamins',
          'Pawpaw, oranges, and mango for vitamin C'
        ]) +
        '<h4>Warning signs of malnutrition</h4>' +
        ul([
          'Poor weight gain or visible weight loss',
          'Swelling of the feet or face',
          'Constant tiredness, frequent infections',
          'In children: slow growth and delayed milestones'
        ]) +
        '<p>If you are worried about a child\'s growth or an adult\'s nutrition, our team offers assessment, therapeutic feeding, and dietary counselling. Early help makes a lasting difference.</p>'
    },
    {
      cat: 'HIV/AIDS', meta: 'January 2026 · 5 min read',
      title: 'HIV Testing: Breaking the Stigma, Saving Lives',
      body:
        '<p>Knowing your HIV status is an act of strength and responsibility, not shame. Testing is quick, confidential, and the first step toward protecting your own health and the health of those you love.</p>' +
        '<h4>How testing works at Hellena Hospital</h4>' +
        '<p>Our counsellors provide private, judgement-free pre-test counselling, a simple rapid test, and clear support whatever the result. Your information is treated with strict confidentiality at every step.</p>' +
        '<h4>What your result means</h4>' +
        '<p>A negative result is reassuring, and we will talk with you about staying safe. A positive result is not the end, it is the beginning of care. With modern antiretroviral treatment, people living with HIV can stay healthy, work, marry, and have HIV-negative children.</p>' +
        '<h4>Why early testing matters</h4>' +
        ul([
          'Treatment started early keeps the immune system strong',
          'It dramatically lowers the risk of passing HIV to others',
          'Pregnant women can protect their babies from infection'
        ]) +
        '<p>If you have never been tested, or if it has been a while, we warmly encourage you to come in. The conversation is private, and our team is here to support you with compassion.</p>'
    },
    {
      cat: 'Geriatrics', meta: 'December 2025 · 5 min read',
      title: 'Caring for Elderly Parents: Signs to Watch For',
      body:
        '<p>As our parents and grandparents grow older, their health needs change, and small signs can sometimes point to bigger concerns. Knowing what to look for helps you act early and keep the people you love safe and comfortable.</p>' +
        '<h4>Common conditions in older adults</h4>' +
        ul([
          'High blood pressure, often with no obvious symptoms',
          'Diabetes, watch for excessive thirst and frequent urination',
          'Joint pain and reduced mobility',
          'Memory changes and confusion',
          'Poor appetite and unexplained weight loss'
        ]) +
        '<h4>When to seek help right away</h4>' +
        ul([
          'A fall, especially with a head injury',
          'Sudden confusion or difficulty speaking',
          'Chest pain or breathlessness',
          'Signs of stroke (face drooping, arm weakness, slurred speech)'
        ]) +
        '<h4>Everyday care that helps</h4>' +
        '<p>Regular check-ups, taking medicines as prescribed, staying active within their ability, eating well, and staying socially connected all support healthy ageing. Our team provides geriatric assessments and ongoing care tailored to older patients.</p>' +
        '<p>If something feels off about a parent\'s health, trust your instincts and bring them in, early attention often prevents bigger problems.</p>'
    }
  ];

  /* ════════════ SERVICES (services page) ════════════ */
  var SERVICES = [
    { title: 'Surgery of All Types', cat: 'Surgical Services',
      body: '<p>Our fully equipped operating theatres and experienced surgical team handle the complete range of procedures, from routine minor operations to major and emergency surgery. Every procedure is supported by careful pre-operative assessment, modern anaesthesia, sterile technique, and attentive recovery care.</p>' +
        ul(['General and specialised surgery', 'Minor and major procedures', 'Emergency surgery, available 24/7', 'Post-operative monitoring and care']) +
        '<p>We explain every step in plain language so you and your family understand the procedure, the risks, and the recovery before you give consent.</p>' },
    { title: 'Paediatric Care & Treatment', cat: 'Children\'s Health',
      body: '<p>Children are not small adults, they need specialist care in a calm, child-friendly environment. Our paediatric team looks after infants, children, and adolescents with warmth and patience.</p>' +
        ul(['Neonatal and infant care', 'Treatment of childhood illnesses and infections', 'Growth and developmental assessments', 'Paediatric emergencies']) +
        '<p>We work closely with parents, because you know your child best, to reach the right diagnosis and treatment quickly.</p>' },
    { title: 'Immunization', cat: 'Prevention',
      body: '<p>Vaccines protect your child from serious, preventable diseases. We follow the national and WHO immunization schedules and keep clear records so you always know what is due next.</p>' +
        ul(['Routine childhood immunization', 'Travel and seasonal vaccines', 'Annual flu shots', 'Up-to-date vaccination records']) +
        '<p>Bring your child\'s immunization card to every visit. If a dose has been missed, our team will help you catch up safely.</p>' },
    { title: 'Inpatient & Outpatient Care', cat: 'General Care',
      body: '<p>Whether you need a quick consultation or a stay in our wards, we offer flexible care to suit your condition. Our outpatient service handles consultations and follow-ups efficiently, while our wards provide comfortable, well-staffed inpatient care.</p>' +
        ul(['General and specialist consultations', 'Clean, modern multi-bed wards', 'Private rooms for those who prefer privacy', '24-hour nursing care']) },
    { title: 'Family Planning', cat: 'Reproductive Health',
      body: '<p>Planning your family is a personal decision, and we are here to support it with confidential, judgement-free advice. Our counsellors help you understand your options so you can choose what is right for you.</p>' +
        ul(['Guidance on contraceptive methods', 'Fertility counselling', 'Reproductive health checks', 'Strictly confidential consultations']) },
    { title: 'HIV/AIDS Counseling', cat: 'Support & Testing',
      body: '<p>We provide compassionate, completely confidential HIV testing, counselling, and ongoing support. Knowing your status is the first step toward protecting your health.</p>' +
        ul(['Confidential rapid HIV testing', 'Pre and post-test counselling', 'Guidance and referral for antiretroviral treatment', 'Ongoing support and follow-up']) +
        '<p>With modern treatment, people living with HIV can lead long, healthy, full lives. Our team is here to walk with you.</p>' },
    { title: 'Malnutrition Treatment', cat: 'Nutrition',
      body: '<p>Proper nutrition is essential for growth, recovery, and a strong immune system. We assess and treat malnutrition in both children and adults, using practical, affordable approaches built around locally available foods.</p>' +
        ul(['Full nutritional assessment', 'Therapeutic feeding programmes', 'Dietary counselling for families', 'Regular follow-up and monitoring']) },
    { title: 'Laboratory & Diagnostics', cat: 'Diagnostics',
      body: '<p>Accurate diagnosis depends on reliable testing. Our in-house laboratory delivers fast, precise results, so treatment can begin without the delay and cost of external referrals.</p>' +
        ul(['Full blood count and biochemistry', 'Microbiology cultures', 'Sensitivity (antibiotic) testing', 'Rapid diagnostic tests']) +
        '<p>Most standard results are available during the same visit, helping our doctors act quickly.</p>' },
    { title: 'ANC & Delivery', cat: 'Maternity',
      body: '<p>From the first antenatal visit to a safe delivery and beyond, our dedicated maternity unit cares for mother and baby at every stage. We combine careful monitoring with a calm, supportive environment.</p>' +
        ul(['Regular antenatal check-ups', 'Assisted and normal delivery', 'Neonatal incubator care', 'Postnatal follow-up for mother and baby']) +
        '<p>Our team is on hand around the clock, because babies do not always arrive on schedule.</p>' }
  ];

  /* ════════════ FACILITIES gallery + departments ════════════ */
  var FAC_GALLERY = [
    { title: 'Operating Theatre', cat: 'Facility', body: '<p>A sterile, fully equipped surgical suite designed for both emergency and planned procedures. It features surgical lighting, anaesthesia equipment, and carefully maintained sterile instrument sets, all kept to strict infection-control standards.</p>' },
    { title: 'Maternity & Delivery Unit', cat: 'Facility', body: '<p>A calm, dignified space for childbirth, with delivery rooms staffed by experienced midwives and obstetric support available at all hours. Mothers and babies are monitored closely before, during, and after delivery.</p>' },
    { title: 'Inpatient Ward', cat: 'Facility', body: '<p>Clean, spacious multi-bed wards with comfortable adjustable beds, round-the-clock nursing, and bedside monitoring, designed to support recovery in a safe, well-organised environment.</p>' },
    { title: 'Private Rooms', cat: 'Facility', body: '<p>For patients who prefer more privacy, our private rooms offer a quiet, comfortable space for recovery, with the same attentive nursing care and easy access to the clinical team.</p>' },
    { title: 'Consultation & Screening Area', cat: 'Facility', body: '<p>Private, curtained examination bays where doctors can assess and screen patients in confidence and comfort, keeping the consultation calm and unhurried.</p>' },
    { title: 'Neonatal Unit', cat: 'Facility', body: '<p>Temperature-controlled incubators and specialist newborn care for premature and at-risk babies, giving the smallest patients the support they need for a strong start in life.</p>' }
  ];
  var FAC_DEPTS = [
    { title: 'Operating Theatre', cat: 'Department', body: '<p>A fully equipped, sterile surgical environment supporting both emergency and elective procedures across all major and minor surgical categories.</p>' + ul(['Surgical lighting and electrocautery', 'Modern anaesthesia equipment', 'Sterile instrument sets and strict infection control']) },
    { title: 'Neonatal & Maternity Unit', cat: 'Department', body: '<p>A dedicated maternity wing with delivery rooms, neonatal incubators, and postnatal care spaces, built for safe, dignified births and healthy beginnings.</p>' + ul(['Temperature-controlled incubators', 'ANC consultation rooms', 'Postnatal ward beds']) },
    { title: 'Laboratory & Diagnostics', cat: 'Department', body: '<p>A fully functioning in-house laboratory providing fast, accurate results, reducing the need for external referrals and accelerating treatment decisions.</p>' + ul(['Full blood count and biochemistry', 'Microbiology and culture', 'Rapid diagnostic tests']) }
  ];

  var EQUIP = [
    { title: 'Adjustable Hospital Beds', cat: 'Equipment', body: '<p>Modern patient beds with safety rails and height adjustment, giving patients comfort and giving our clinical team safe, easy access during care.</p>' },
    { title: 'Neonatal Incubators', cat: 'Equipment', body: '<p>Temperature-controlled incubators provide a stable, protective environment for premature and at-risk newborns while they grow stronger.</p>' },
    { title: 'Laboratory Equipment', cat: 'Equipment', body: '<p>Full culture and sensitivity testing apparatus enables accurate, timely diagnostics in-house, so treatment decisions are not delayed.</p>' },
    { title: 'Surgical Tables', cat: 'Equipment', body: '<p>Multi-adjustable surgical and delivery tables are equipped to support a wide range of procedures safely and precisely.</p>' },
    { title: 'IV Drip Stands', cat: 'Equipment', body: '<p>Multiple IV lines throughout every ward allow efficient, controlled delivery of medication and fluids whenever patients need them.</p>' },
    { title: 'Patient Monitoring', cat: 'Equipment', body: '<p>Bedside vital-signs monitoring keeps a constant watch over inpatients, helping our team respond quickly to any change in condition.</p>' },
    { title: 'Oxygen Supply', cat: 'Equipment', body: '<p>Piped and cylinder oxygen is available throughout the facility and surgical suites, ready for routine care and emergencies alike.</p>' },
    { title: 'Sterilisation Units', cat: 'Equipment', body: '<p>Strict sterilisation and infection-control protocols are maintained throughout the hospital to keep every patient safe from avoidable infection.</p>' }
  ];

  /* ════════════ ABOUT values + team ════════════ */
  var VALUES = [
    { title: 'Compassion', cat: 'Our Values', body: '<p>We treat every patient as family. Kindness, patience, and empathy guide every interaction, because healing begins with feeling genuinely cared for.</p>' },
    { title: 'Excellence', cat: 'Our Values', body: '<p>We hold ourselves to the highest clinical standards and continually seek to improve outcomes through training, modern methods, and careful attention to detail.</p>' },
    { title: 'Integrity', cat: 'Our Values', body: '<p>Honest, transparent communication is at the heart of how we work. We earn trust through consistent, ethical practice and by always doing what is right for the patient.</p>' },
    { title: 'Innovation', cat: 'Our Values', body: '<p>We invest in modern equipment and evidence-based medicine to keep our care at the forefront, while never losing the human touch that defines us.</p>' },
    { title: 'Community', cat: 'Our Values', body: '<p>We are rooted in Aba and proud of it. Serving and uplifting the people around us is not a side project, it is the reason we exist.</p>' },
    { title: 'Safety', cat: 'Our Values', body: '<p>Patient safety is non-negotiable. Our protocols, training, and infection-control practices are all built around one goal: zero-harm care.</p>' }
  ];
  var TEAM = [
    { title: 'Chief Medical Officer', cat: 'Surgery & Administration', body: '<p>Leading clinical excellence across the hospital with extensive experience in Nigeria\'s healthcare sector, our Chief Medical Officer combines surgical expertise with a steady, patient-centred approach to running the hospital.</p>' },
    { title: 'Head of Paediatrics', cat: 'Paediatric Medicine', body: '<p>Dedicated to the health and wellbeing of every child in our care, our Head of Paediatrics brings warmth and clinical skill to the diagnosis and treatment of infants, children, and adolescents.</p>' },
    { title: 'Lead Obstetrician', cat: 'ANC, Delivery & Maternal Health', body: '<p>Ensuring safe deliveries and healthy outcomes for mothers and babies, our Lead Obstetrician oversees antenatal care, delivery, and postnatal support with experience and reassurance.</p>' },
    { title: 'Laboratory Director', cat: 'Pathology & Diagnostics', body: '<p>Accurate, rapid testing supports every diagnosis in the hospital. Our Laboratory Director leads a skilled team delivering dependable results that doctors and patients can trust.</p>' }
  ];

  /* ════════════ MODAL ENGINE ════════════ */
  var overlay, box, contentEl, lastFocus;

  function buildModal() {
    overlay = document.createElement('div');
    overlay.id = 'modal-overlay';
    overlay.className = 'modal-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
        '<button class="modal-close" aria-label="Close">&times;</button>' +
        '<div class="modal-content"></div>' +
      '</div>';
    document.body.appendChild(overlay);
    box = overlay.querySelector('.modal');
    contentEl = overlay.querySelector('.modal-content');

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    overlay.querySelector('.modal-close').addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
    });
  }

  function openModal(item) {
    if (!item) return;
    lastFocus = document.activeElement;
    contentEl.innerHTML =
      (item.cat ? '<span class="modal-cat">' + item.cat + '</span>' : '') +
      '<h2 id="modal-title" class="modal-title">' + item.title + '</h2>' +
      (item.meta ? '<div class="modal-meta">' + item.meta + '</div>' : '') +
      '<div class="modal-body">' + item.body + '</div>' +
      '<div class="modal-actions">' +
        '<button class="btn-gold" onclick="closeModal();showPage(\'contact\')">Book an Appointment</button>' +
        '<button class="btn-ol-dark" onclick="closeModal()">Close</button>' +
      '</div>';
    box.scrollTop = 0;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    overlay.querySelector('.modal-close').focus();
  }

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* expose for inline handlers */
  window.openModal = openModal;
  window.closeModal = closeModal;

  /* ── wire a NodeList of cards to a content array by index ── */
  function wire(selector, data) {
    var cards = document.querySelectorAll(selector);
    cards.forEach(function (card, i) {
      var item = data[i];
      if (!item) return;
      card.classList.add('is-clickable');
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.addEventListener('click', function () { openModal(item); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(item); }
      });
    });
  }

  window.initModals = function () {
    if (!overlay) buildModal();

    /* Blog */
    wire('#page-blog .blog-card', BLOG);
    var featured = document.querySelector('#page-blog .blog-featured');
    if (featured) {
      featured.classList.add('is-clickable');
      featured.setAttribute('tabindex', '0');
      featured.setAttribute('role', 'button');
      featured.addEventListener('click', function () { openModal(BLOG[0]); });
      featured.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(BLOG[0]); }
      });
    }

    /* Services */
    wire('#page-services .srv-card', SERVICES);

    /* Facilities */
    wire('#page-facilities .fac-item', FAC_GALLERY);
    wire('#page-facilities .alt-row', FAC_DEPTS);
    wire('#page-facilities .equip-card', EQUIP);

    /* About */
    wire('#page-about .value-card', VALUES);
    wire('#page-about .team-card', TEAM);
  };

}());
