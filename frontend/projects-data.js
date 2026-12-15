/* ENAULD project track record — single source of truth.
   Used by index.html (cards) and project.html (detail pages).
   `slug` doubles as the image/video filename base: image/<slug>.jpg, video/<slug>.mp4
   `agency` is the short display form used by the Track Record cards; `agencyFull` is the
   verbatim Agency / Company column from documentation/geographical_spread.md, shown in the
   globe modal and on the project page.
   `countries` is the ISO 3166-1 alpha-2 join key into globe-data.js; `location` stays the
   human-readable display string. Keep the two in step when adding a project.
   `images` is optional: [{ src, alt }]. Use it when the alt text should differ from the project
   title; without it the project page looks for image/<slug>.* files.
   Full details transcribed from projects.md. */
window.ENAULD_PROJECTS = [
  {
    slug: "who-opt-real-time-evaluation",
    period: "September 2026 – Ongoing",
    location: "Occupied Palestinian Territory (Gaza and the West Bank, including East Jerusalem)",
    countries: ["ps"],
    agency: "World Health Organization / ENAULD",
    agencyFull: "World Health Organization / ENAULD",
    position: "Evaluation Team Lead",
    images: [
      { src: "image/gallery/gal_11.webp", alt: "Women and children seated in a circle during a group discussion" }
    ],
    title: "Real-time evaluation of WHO's response in the Occupied Palestinian Territory (OPT), 2023–2026",
    summary: "Assessing WHO's response to the health crisis in Gaza and the West Bank, including East Jerusalem.",
    description: "This real-time evaluation assesses the World Health Organization’s response to the health crisis in the occupied Palestinian territory from 2023 to 2026, covering Gaza and the West Bank, including East Jerusalem. Combining qualitative and quantitative evidence with stakeholder perspectives, it examines WHO’s contribution to emergency health care, essential services, coordination, medical evacuation and health system resilience, with particular attention to equity and inclusion. The evaluation will provide timely findings and practical recommendations to strengthen the ongoing response, inform recovery planning and guide WHO’s future strategic priorities."
  },
  {
    slug: "wfp-tindouf-nutrition",
    period: "May 2026 – Ongoing",
    location: "Algeria",
    countries: ["dz"],
    agency: "WFP / Konterra",
    agencyFull: "World Food Programme / Konterra",
    position: "Evaluation Team Lead",
    title: "Evaluation of nutrition integration in WFP's intervention, Tindouf refugee camps, 2019–2025",
    summary: "Evaluating WFP nutrition programming in the Tindouf refugee camps from 2019 to 2025.",
    description: "Evaluation of nutrition integration in WFP's intervention — Tindouf refugee camps, Algeria, from 2019 to 2025.",
    activities: [
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of the in-country research team during data collection.",
      "Data analysis; drafting of inception, draft and final reports."
    ],
    result: "The project is in the inception phase."
  },
  {
    slug: "arise-midterm",
    period: "April 2026 – Ongoing",
    location: "38 countries, including Kenya",
    countries: ["ke"],
    agency: "African Academy of Sciences (AAS) / AU / EU / Qualiquant",
    agencyFull: "African Academy of Sciences (AAS) / African Union / European Union / Qualiquant",
    position: "Evaluation Team Lead",
    title: "Midterm evaluation of the African Research Initiative for Scientific Excellence (ARISE) Programme",
    summary: "Leading a midterm evaluation across 38 countries.",
    description: "Midterm Evaluation of the African Research Initiative for Scientific Excellence (ARISE) Programme, spanning 38 countries including Kenya.",
    activities: [
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of the in-country research team during data collection.",
      "Data analysis; drafting of inception, draft and final reports."
    ],
    result: "The project is in the inception phase."
  },
  {
    slug: "ghana-school-feeding",
    period: "April 2026 – Ongoing",
    location: "Ghana",
    countries: ["gh"],
    agency: "World Food Programme / Government of Ghana / OAG",
    agencyFull: "World Food Programme / Government of Ghana / OAG",
    position: "Evaluation Team Lead",
    title: "Joint evaluation of the Ghana School Feeding Programme, 2015–2025",
    summary: "Coordinating a 10-year joint programme evaluation.",
    description: "Joint Evaluation of the Ghana School Feeding Programme from 2015 to 2025.",
    activities: [
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of the in-country research team during data collection.",
      "Data analysis; drafting of inception, draft and final reports."
    ],
    result: "The project is in the inception phase."
  },
  {
    slug: "wfp-tsolata-malawi",
    period: "October 2025 – Ongoing",
    location: "Malawi",
    countries: ["mw"],
    agency: "World Food Programme / Tana-EHG",
    agencyFull: "World Food Programme / Tana-EHG",
    position: "Evaluation Team Lead",
    title: "Final evaluation of the WFP TSOLATA II Home-Grown School Feeding (HGSF) programme in Malawi",
    summary: "Leading the final evaluation of the TSOLATA II Home-Grown School Feeding programme.",
    description: "Final evaluation of the WFP TSOLATA II Home-Grown School Feeding (HGSF) programme in Malawi.",
    activities: [
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of the in-country research team during data collection.",
      "Data analysis; drafting of inception, draft and final reports."
    ],
    result: "Data collection and preliminary analysis have been successfully completed and the project is in the reporting phase."
  },
  {
    slug: "who-oman",
    period: "October 2025 – March 2026",
    location: "Oman",
    countries: ["om"],
    agency: "World Health Organization / ENAULD",
    agencyFull: "World Health Organization / ENAULD",
    position: "Evaluation Team Lead",
    title: "Evaluation of WHO's contribution in Oman, 2021–2025",
    summary: "Led evaluation design, desk review, evidence mapping and reporting.",
    description: "Evaluation of the World Health Organization (WHO)'s contribution in Oman from 2021 to 2025.",
    activities: [
      "Lead the development of the evaluation design, methodology and protocol, including tools.",
      "Extensive desk review; evidence mapping and gap analysis.",
      "Data collection and analysis.",
      "Drafting of inception, draft and final reports with the support of the evaluation core team.",
      "Responsible for the submission of good-quality deliverables."
    ],
    result: "The project is in the final reporting phase, with an approved draft report rated as high quality."
  },
  {
    slug: "who-somalia",
    period: "May 2025 – October 2025",
    location: "Somalia",
    countries: ["so"],
    agency: "World Health Organization / KonTerra",
    agencyFull: "World Health Organization / KonTerra",
    position: "Evaluation Team Lead",
    title: "Evaluation of WHO's contribution in Somalia, 2020–2025",
    summary: "Led the full evaluation cycle, including the WHO Country Cooperation Strategy 2021–2025.",
    description: "Evaluation of the World Health Organization (WHO)'s contribution in Somalia from 2020 to 2025, including evaluation of the WHO Country Cooperation Strategy in Somalia from 2021 to 2025.",
    activities: [
      "Lead the development of the evaluation design, methodology and protocol, including tools.",
      "Extensive desk review.",
      "Data collection and analysis.",
      "Drafting of inception, draft and final reports with the support of the evaluation core team.",
      "Responsible for the submission of good-quality deliverables."
    ],
    result: "Evaluation Report and Evaluation Brief acknowledged as high quality and approved. Evaluation Report rated as Highly Satisfactory (91%) by external UN review."
  },
  {
    slug: "gavi-hsis-nigeria",
    period: "March – September 2025",
    location: "Nigeria",
    countries: ["ng"],
    agency: "UNICEF / Gavi",
    agencyFull: "UNICEF / Gavi",
    position: "Review Team Lead / International Consultant",
    title: "Review of GAVI support to Health and Immunization Systems Strengthening (HSIS) in 8 states in Nigeria, 2022–2025",
    summary: "Led evidence synthesis and participatory appraisal workshops across 8 states.",
    description: "Review and documentation of lessons learned arising from GAVI support to Health and Immunization Systems Strengthening (HSIS) in 8 selected states in Nigeria (2022–2025).",
    activities: [
      "Overall coordination of the review, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the review methodology and protocol, including tools.",
      "Comprehensive evidence synthesis of the Gavi HSIS support.",
      "Facilitation of participatory appraisal workshops using the 1-2-4 method and After-Action Review, and implementing Double Loop Learning.",
      "Data collection and analysis; drafting of inception, draft and final reports."
    ],
    result: "Final report acknowledged as high quality and rated as excellent by UNICEF."
  },
  {
    slug: "mcgovern-dole-cameroon",
    period: "March – November 2025",
    location: "Cameroon",
    countries: ["cm"],
    agency: "Nascent Solutions / Oversee Advising Group",
    agencyFull: "Nascent Solutions / Oversee Advising Group",
    position: "Team Lead",
    title: "Baseline survey of a 5-year McGovern-Dole International Food for Education and Child Nutrition Project in Cameroon",
    summary: "Led the baseline survey for a 5-year McGovern-Dole education and nutrition project.",
    description: "Baseline survey of a 5-year McGovern-Dole International Food for Education and Child Nutrition Project in Cameroon.",
    activities: [
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of the in-country research team during data collection.",
      "Data analysis; drafting of inception, draft and final reports."
    ],
    result: "Inception and evaluation reports approved as high quality."
  },
  {
    slug: "mcgovern-dole-cote-divoire",
    period: "April 2024 – July 2025",
    location: "Côte d'Ivoire",
    countries: ["ci"],
    agency: "World Food Programme / Oversee Advising Group",
    agencyFull: "World Food Programme / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Midterm evaluation of the McGovern-Dole School Feeding Programme in Côte d'Ivoire, 2021–2026",
    summary: "Led design and coordination of the midterm evaluation.",
    description: "Midterm evaluation of the McGovern-Dole School Feeding Programme in Côte d'Ivoire from 2021 to 2026.",
    activities: [
      "Lead the development of the evaluation design and methodology.",
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools; extensive desk review.",
      "Data analysis; drafting of inception, draft and final reports with the support of the evaluation core team."
    ],
    result: "Inception and evaluation reports underwent DEQS review (Independent External Review), both rated with high scores of 90–100% (Highly Satisfactory)."
  },
  {
    slug: "unicef-south-sudan-cpe",
    period: "November 2024 – December 2025",
    location: "South Sudan",
    countries: ["ss"],
    agency: "UNICEF ESAR / Oversee Advising Group",
    agencyFull: "UNICEF ESAR / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Country Programme Evaluation of the 2019–2022 & 2023–2025 UNICEF South Sudan Country Programme of Cooperation",
    summary: "Led a six-sector country programme evaluation (Health, Nutrition, Child Protection, WASH, Social Policy, Education).",
    description: "Country Programme Evaluation of the 2019–2022 and 2023–2025 UNICEF South Sudan Country Programme of Cooperation, covering six sectors: Health, Nutrition, Child Protection, WASH, Social Policy and Education.",
    activities: [
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of training of the in-country research team; data collection.",
      "Data analysis; drafting of inception, draft and final reports."
    ],
    result: "Project has been successfully completed with a high-quality report."
  },
  {
    slug: "wfp-congo-school-feeding",
    period: "January 2023 – Ongoing (Baseline 2023, Midterm 2025, Endline 2026)",
    location: "Republic of Congo",
    countries: ["cg"],
    agency: "World Food Programme / Oversee Advising Group",
    agencyFull: "World Food Programme / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Evaluation of the WFP McGovern-Dole School Feeding Programme in the Republic of Congo, 2021–2026",
    summary: "Longitudinal evaluation across baseline, midline and endline.",
    description: "Evaluation of the WFP McGovern-Dole funded School Feeding Programme in the Republic of Congo from 2021 to 2026 — a longitudinal project comprising Baseline (2023), Midline and Endline.",
    activities: [
      "Lead the development of the evaluation design and methodology.",
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of training of the in-country research team; data analysis.",
      "Drafting of inception, draft and final reports."
    ],
    result: "The Baseline evaluation was carried out successfully and the Baseline report rated as High Standard by the DEQAS system. The midterm inception report was rated Highly Satisfactory (90–100%) by DEQS review (Independent External Review) and the Evaluation Report rated satisfactory (80%). The project is in the inception phase of the Endline evaluation."
  },
  {
    slug: "golama-military-doctors",
    period: "April and October 2024 (twice yearly)",
    location: "The Netherlands",
    countries: ["nl"],
    agency: "KIT Institute Amsterdam",
    agencyFull: "KIT Institute Amsterdam",
    position: "Training Lead for Communication with Local Partners role play",
    title: "GOLAMA Course — Health in fragile environments for military doctors",
    summary: "Training lead for communication with local partners (role play).",
    description: "GOLAMA Course — Health in fragile environments for military doctors. Training of Dutch military doctors in communication in development contexts.",
    activities: [
      "Training of Dutch military doctors in communication in development contexts.",
      "Training lead for the communication-with-local-partners role play."
    ]
  },
  {
    slug: "unicef-cfc",
    period: "August 2023 – December 2024",
    location: "DRC, Guinea and Liberia",
    countries: ["cd", "gn", "lr"],
    agency: "UNICEF WCAR / Oversee Advising Group",
    agencyFull: "UNICEF WCAR / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Evaluation of the UNICEF Child-Friendly Communities (CFC) Approach, 2018–2022: DRC, Guinea and Liberia",
    summary: "Led a three-country evaluation of the Child-Friendly Communities approach.",
    description: "Evaluation of the UNICEF Child-Friendly Communities (CFC) Approach 2018–2022 in DRC, Guinea and Liberia.",
    activities: [
      "Lead the development of the evaluation design and methodology.",
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools for three countries; extensive desk review.",
      "Data analysis; drafting of inception, draft and final regional reports (and synthesis notes) for three countries with the support of the evaluation core team.",
      "Country-level policy briefs and infographics."
    ],
    result: "Project has been successfully completed and final report approved."
  },
  {
    slug: "wfp-south-sudan-school-feeding",
    period: "May 2023 – September 2024",
    location: "South Sudan",
    countries: ["ss"],
    agency: "World Food Programme / Oversee Advising Group",
    agencyFull: "World Food Programme / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Evaluation of the School Feeding Programme in South Sudan, 2018–2023",
    summary: "Led the evaluation of the South Sudan school feeding programme.",
    description: "Evaluation of the School Feeding Programme in South Sudan from 2018 to 2023.",
    activities: [
      "Lead the development of the evaluation design and methodology.",
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of training of the in-country research team; data analysis.",
      "Drafting of inception, draft and final reports."
    ],
    result: "Inception and Final Evaluation Reports both rated as Very High Standard (90–100%) by DEQS (Independent External Quality Review)."
  },
  {
    slug: "unicef-health-cpd-nigeria",
    period: "November 2022 – August 2024",
    location: "Nigeria",
    countries: ["ng"],
    agency: "UNICEF / Oversee Advising Group",
    agencyFull: "UNICEF / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "End-cycle independent evaluation of the Government–UNICEF Health Country Programme Component, 2018–2022, Nigeria",
    summary: "Evaluated MNCAH, PMTCT and emergency response services, including impact analysis over 11 years of implementation.",
    description: "End-cycle independent evaluation of the Government–UNICEF Health Country Programme Component 2018–2022 in Nigeria. Evaluation of MNCAH, PMTCT and emergency response services in the CPD, including impact analysis of MNCAH services based on over 11 years of country programme implementation.",
    activities: [
      "Included the review of activities aimed at strengthening integration and cross-sectoral linkages between MNCAH, immunization, HIV and nutrition, and strengthening national capacity to deliver routine immunization and sustain polio certification status.",
      "Led the development of the evaluation design and methodology.",
      "Overall coordination of the evaluation, stakeholder management and responsibility for the submission of good-quality deliverables.",
      "Development of the evaluation methodology and protocol, including tools; support of training of the in-country research team.",
      "Data analysis; drafting of inception, draft and final reports."
    ],
    result: "Final report indicated as high quality by UNICEF stakeholders."
  },
  {
    slug: "unicef-cholera-rrt-yemen",
    period: "2021 – 2023",
    location: "Yemen",
    countries: ["ye"],
    agency: "UNICEF / Oversee Advising Group",
    agencyFull: "UNICEF / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Evaluation of the Cholera Rapid Response Teams (RRT) programme in four governorates in Yemen",
    summary: "Led the evaluation of the Cholera Rapid Response Teams programme.",
    description: "Evaluation of the Cholera Rapid Response Teams (RRT) programme in four governorates in Yemen.",
    activities: [
      "Development of the evaluation methodology and protocol, including tools.",
      "Support of training of the in-country research team; data analysis.",
      "Drafting of inception, draft and final reports."
    ],
    result: "Project successfully completed."
  },
  {
    slug: "krc7-birth-registration",
    period: "July 2021 – December 2022",
    location: "Côte d'Ivoire, Guinea, Guinea-Bissau, Liberia, Togo, Chad, Cameroon, Equatorial Guinea and Benin",
    countries: ["ci", "gn", "gw", "lr", "tg", "td", "cm", "gq", "bj"],
    agency: "UNICEF WCAR / Oversee Advising Group",
    agencyFull: "UNICEF WCAR / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Multi-country formative evaluation of the Key Result for Children (KRC) #7 (Birth Registration), 2018–2020",
    summary: "Led a nine-country formative evaluation of birth registration.",
    description: "Multi-country formative evaluation of the Key Result for Children (KRC) #7 (Birth Registration) for the period 2018–2020, across Côte d'Ivoire, Guinea, Guinea-Bissau, Liberia, Togo, Chad, Cameroon, Equatorial Guinea and Benin.",
    activities: [
      "Development of the evaluation methodology and protocol, including tools for nine countries.",
      "Training of in-country research teams; data analysis.",
      "Drafting of inception, draft and final reports (and synthesis notes) for nine countries with the support of the evaluation core team.",
      "Integrating the summary of findings and development of the regional report."
    ],
    result: "The project is in the reporting phase. The first country report (Liberia) has been published on the UNICEF online portal with a GEROS assessment rating of 'Exceptional'."
  },
  {
    slug: "car-joint-response",
    period: "2021 – 2022",
    location: "Central African Republic",
    countries: ["cf"],
    agency: "Cordaid / Dutch Relief Alliance / Oversee Advising Group",
    agencyFull: "Cordaid / Dutch Relief Alliance / Oversee Advising Group",
    position: "Quality Assurance and Evaluation Manager",
    title: "Final evaluation of the CAR Joint Response 5, 6 & 7",
    summary: "Quality assurance and oversight of the CAR Joint Response evaluation.",
    description: "Final evaluation of the Central African Republic (CAR) Joint Response 5, 6 & 7.",
    activities: [
      "Development of the evaluation methodology and proposal.",
      "Quality assurance and oversight of the evaluation team."
    ]
  },
  {
    slug: "gep3-girls-education",
    period: "December 2020 – 2022",
    location: "Nigeria",
    countries: ["ng"],
    agency: "UNICEF Nigeria / Oversee Advising Group",
    agencyFull: "UNICEF Nigeria / Oversee Advising Group",
    position: "Country Lead / Mixed-Method Advisor / Lead Writer",
    title: "Final evaluation of the Girls' Education Programme (GEP3) 2012–2020 in Northern Nigeria",
    summary: "Impact evaluation of the Girls' Education Programme (GEP3).",
    description: "Final evaluation of the Girls' Education Programme 2012–2020 in Northern Nigeria — an impact evaluation of the GEP3.",
    activities: [
      "Development of the evaluation methodology and protocol, including tools.",
      "Training of the in-country research team; data analysis.",
      "Drafting of inception, draft and final reports."
    ],
    result: "Inception phase successfully completed and project successfully completed. Evaluation Report rated as 'Highly Satisfactory' by GEROS and 'Excellent' by the UK FCDO EQuaLs system."
  },
  {
    slug: "comic-relief-gsk-malaria",
    period: "2020 – 2021",
    location: "Tanzania, Mozambique, Sierra Leone, Ghana, Laos, Myanmar and Cambodia",
    countries: ["tz", "mz", "sl", "gh", "la", "mm", "kh"],
    agency: "Comic Relief / GlaxoSmithKline / Oversee Advising Group",
    agencyFull: "Comic Relief / GlaxoSmithKline / Oversee Advising Group",
    position: "Evaluation Team Lead",
    title: "Final evaluation of the Comic Relief–GSK 'Fighting Malaria, Improving Health' project",
    summary: "Led the multi-country final evaluation across Sub-Saharan Africa and the Greater Mekong region.",
    description: "Final evaluation of the Comic Relief–GSK 'Fighting Malaria, Improving Health' project in Sub-Saharan Africa and the Greater Mekong region.",
    activities: [
      "Technical proposal development with the core team.",
      "Development of the evaluation methodology and protocol.",
      "Overall coordination and direction of the evaluation; stakeholder management.",
      "Data analysis and report writing; preliminary findings presented to and validated by stakeholders."
    ],
    result: "Inception and data collection phases successfully completed. The project was successfully completed with an approved final report of high quality, infographics and a video successfully developed."
  },
  {
    slug: "arc-supply-chain-mel",
    period: "2019 – 2022",
    location: "Nigeria",
    countries: ["ng"],
    agency: "Africa Resource Centre for Supply Chain",
    agencyFull: "Africa Resource Centre for Supply Chain",
    position: "Lead Consultant / Senior MEL Advisor",
    title: "Monitoring, Evaluation and Learning (MEL) for supply chain projects",
    summary: "Built the M&E system and led the learning and capitalization component.",
    description: "Monitoring, Evaluation and Learning (MEL) for the Africa Resource Centre supply chain projects — a three-year project.",
    activities: [
      "Development of the M&E system; training staff in M&E.",
      "Coordination of the learning component — capitalization of experiences for the supply chain projects.",
      "Development of knowledge products including a video documentary; stakeholder capitalization workshops."
    ],
    result: "Three-year project — completed.",
    videoUrl: "https://www.youtube.com/watch?v=a6YwEYAJ87Y"
  },
  {
    slug: "advisory-review-projects",
    period: "2019 – 2024",
    location: "UK, Togo, Malawi, Nigeria, Uganda and Southern Africa (Lesotho, Eswatini, Zambia, Zimbabwe)",
    countries: ["gb", "tg", "mw", "ng", "ug", "ls", "sz", "zm", "zw"],
    agency: "UK Aid Direct / SIDA / Royal Tropical Institute / WHO AHPSR",
    agencyFull: "UK Aid Direct / Swedish International Development Cooperation (SIDA) / Royal Tropical Institute / External Reviewer – WHO AHPSR",
    position: "Technical Advisor / Reviewer",
    title: "Advisory and review projects",
    summary: "Reviews and technical advice across UK Aid Direct, SIDA and the WHO AHPSR.",
    description: "Advisory and review projects across multiple partners. Reviews for UK Aid Direct — Annual Reviews, Project Completion Report Review and SCCF concept-note reviews. Technical advice for SIDA — improved integration of WASH in the infectious-disease research programme of TDR. Grants review for the WHO Alliance for Health Policy and Systems Research (AHPSR).",
    activities: [
      "Literature review.",
      "Programme and project reports reviews.",
      "Development of technical review and advisory reports."
    ]
  },
  {
    slug: "par-rew-immunization",
    period: "2016 – 2019",
    location: "Nigeria",
    countries: ["ng"],
    agency: "3ie / Bill & Melinda Gates Foundation / Royal Tropical Institute",
    agencyFull: "3ie / Bill and Melinda Gates Foundation / Royal Tropical Institute",
    position: "Lead Principal Investigator",
    title: "Formative evaluation of Participatory Action Research (PAR) on the REW strategy to increase immunization coverage",
    summary: "Led a PAR study and formative evaluation to improve immunization coverage.",
    description: "Formative evaluation of a Participatory Action Research (PAR) of the REW strategy aimed at increasing immunization coverage.",
    activities: [
      "Led technical proposal development with support from the core team at KIT — won the grant.",
      "Led research protocol development; developed training and fieldwork manuals.",
      "Capacity building of government implementers and the research team.",
      "Carried out baseline and endline studies using mixed methods; project management.",
      "Carried out the first phase of Social Network Analysis (SNA) with the PAR participants; carried out reflexive monitoring in action (RMA) within the project cycle."
    ],
    result: "The PAR and the formative evaluation were successfully carried out. Supported the government in developing the policy brief; 2-day policy dialogue carried out with government, UN and community stakeholders. Led development of scientific articles on the project."
  },
  {
    slug: "measles-campaigns-gavi",
    period: "2017 – 2018",
    location: "Nigeria",
    countries: ["ng"],
    agency: "GAVI / Royal Tropical Institute, The Netherlands",
    agencyFull: "GAVI / Royal Tropical Institute, The Netherlands",
    position: "Consultant Evaluator",
    title: "Evaluation of measles campaigns and their effects on the overall immunization system",
    summary: "Evaluated measles campaigns across five Nigerian states.",
    description: "Evaluation of measles campaigns and their effects on the overall immunization system.",
    activities: [
      "Technical proposal development with the core team at KIT.",
      "Developed training and fieldwork manuals; capacity building of the research team.",
      "Liaison with government stakeholders in the National Immunization Programme.",
      "Coordinated in-country training of the research team and data collection for two phases of the measles campaigns in two northern and three southern states of Nigeria.",
      "Data analysis and report writing."
    ]
  },
  {
    slug: "liberia-health-sector",
    period: "2017 – 2018",
    location: "Liberia",
    countries: ["lr"],
    agency: "Government of Liberia Ministry of Health (funded by the World Bank)",
    agencyFull: "Government of Liberia Ministry of Health, Republic of Liberia (Project funded by the World Bank)",
    position: "Consultant Evaluator",
    title: "Liberia Health Sector Performance Evaluation, 2006–2017",
    summary: "Evaluated 11 years of health sector performance as a baseline for the incoming government.",
    description: "Liberia Health Sector Performance Evaluation (2006–2017). The project had a strong policy analysis and evaluation component.",
    activities: [
      "Document review and policy analysis of 11 years of health sector performance, to serve as a baseline for the incoming government of George Weah.",
      "Developed the conceptual framework and zero-draft evaluation framework with the team and with the participation of country (government and UN) stakeholders.",
      "Successfully carried out data collection and analysis.",
      "Successfully submitted high-quality draft and final reports."
    ],
    result: "Recommendation of high-quality work given by the Liberian Ministry of Health."
  },
  {
    slug: "unicef-wash-operational-research",
    period: "2017 – 2018",
    location: "Nigeria",
    countries: ["ng"],
    agency: "UNICEF / Royal Tropical Institute",
    agencyFull: "UNICEF / Royal Tropical Institute",
    position: "Country Lead / Mixed-Methods Advisor",
    title: "Operational research on WASH solutions and impacts — Federal Government WASH",
    summary: "Led mixed-methods operational research on WASH solutions and equity.",
    description: "UNICEF operational research on WASH solutions and impacts — Federal Government WASH. In addition to sanitation, water and hygiene issues, equity issues in relation to gender, disability and socio-economic status were key foci of the study.",
    activities: [
      "Technical proposal development with the core team at KIT.",
      "Developed training and fieldwork manuals.",
      "Led the development of the Qualitative System Dynamics Modelling protocol (for causal loop diagram development).",
      "Coordinated capacity building of the research team and data collection.",
      "Successfully completed data collection and analysis; submitted acceptable final reports on five components of the research project."
    ],
    result: "Lead author of an article published in a peer-reviewed journal."
  },
  {
    slug: "participatory-eval-rew",
    period: "2016 – 2017",
    location: "Nigeria",
    countries: ["ng"],
    agency: "UNICEF, GAVI and AHPSR / Royal Tropical Institute",
    agencyFull: "UNICEF, GAVI and Alliance for Health Policy and Systems Research / Royal Tropical Institute",
    position: "Technical Support and Quality Assurance",
    title: "Participatory evaluation and action research of the REW strategy",
    summary: "Provided technical support and quality assurance for a participatory action research evaluation.",
    description: "UNICEF/GAVI and the AHPSR — participatory evaluation and action research of the REW strategy.",
    activities: [
      "Led the technical proposal with support from the core team (KIT, state government and academic partners) — won the grant; led research protocol development.",
      "Conducted coaching and capacity building of the government implementation team on PAR; trained the research team on data collection.",
      "Provided technical support to government during situational analysis and endline data collection, analysis and report writing.",
      "Provided support in data analysis and developed Situational Analysis and Endline Assessment Reports.",
      "Facilitated validation workshops of the Situational Analysis and Endline reports with key local government, community and health workforce stakeholders.",
      "Facilitated group dialogues with community, health and local government stakeholders, leading to the development of Joint Action Plans for implementation.",
      "Developed a monitoring structure for the implementation of the Joint Action Plans."
    ],
    result: "PAR was successfully completed and has been presented to a broad range of stakeholders across the globe — in Africa (Nigeria and Rwanda), Europe (UK and Switzerland) and Asia (Bangladesh and India). First article published in a peer-reviewed journal."
  },
  {
    slug: "rbf-capitalization-writeshop",
    period: "2015 – 2016",
    location: "Nigeria",
    countries: ["ng"],
    agency: "Oxford Policy Management / World Bank / Royal Tropical Institute",
    agencyFull: "Oxford Policy Management / World Bank / Royal Tropical Institute",
    position: "Co-facilitator",
    title: "Capitalization Write Shop, Results-Based Financing",
    summary: "Co-facilitated capitalization of RBF implementer and government experiences.",
    description: "Capitalization Write Shop on Results-Based Financing — a learning and capacity-strengthening project.",
    activities: [
      "Facilitated the capitalization of experiences of RBF implementers and government stakeholders.",
      "Supported the development of four knowledge products: an article, an editorial, a video storyboard and a policy brief."
    ]
  },
  {
    slug: "wash-impact-six-states",
    period: "2013 – 2014",
    location: "Nigeria",
    countries: ["ng"],
    agency: "UNICEF / Royal Tropical Institute",
    agencyFull: "UNICEF / Royal Tropical Institute",
    position: "Country Lead",
    title: "Impact evaluation of WASH in six Nigerian states (Bauchi, Katsina, Jigawa, Osun, Benue, Cross River)",
    summary: "Country lead for the WASH impact evaluation covering the 2009–2012 programme period.",
    description: "Impact evaluation of WASH in six Nigerian states: Bauchi, Katsina, Jigawa, Osun, Benue and Cross River. The evaluation focused on the programme period of 2009–2012. The findings of the evaluation informed policy on the implementation of the next country programme, 2014–2018.",
    activities: [
      "Country lead for the impact evaluation of WASH across six Nigerian states, focused on the 2009–2012 programme period."
    ],
    result: "The findings of the evaluation informed policy on the implementation of the next country programme, 2014–2018."
  },
  {
    slug: "obio-chis-bia",
    period: "2013",
    location: "Nigeria",
    countries: ["ng"],
    agency: "Shell Petroleum Development Company / ENAULD Health Research and Services",
    agencyFull: "Shell Petroleum Development Company / ENAULD Health Research and Services",
    position: "Principal Investigator / Project Manager",
    title: "Benefit Incidence Analysis (BIA) of the Obio Community Health Insurance Scheme",
    summary: "Evaluated the first community health insurance scheme in the Niger Delta.",
    description: "Benefit Incidence Analysis (BIA) of the Obio CHIS — an evaluation of the first Community Health Insurance Scheme in the Niger Delta, developed by Shell Nigeria in collaboration with the Obiakpor Local Government and the Rivers State Government of Nigeria. The research was carried out with the Royal Tropical Institute, The Netherlands.",
    activities: [
      "Principal Investigator and Project Manager for the Benefit Incidence Analysis of the Obio Community Health Insurance Scheme.",
      "Carried out in collaboration with the Royal Tropical Institute, The Netherlands."
    ]
  },
  {
    slug: "hrh-seychelles",
    period: "2012 – 2013",
    location: "Seychelles",
    countries: ["sc"],
    agency: "World Bank",
    agencyFull: "World Bank",
    position: "Consultant, Health, Nutrition and Population",
    title: "Assessing Human Resources for Health revenues and accountability — Seychelles",
    summary: "Census survey of health workers to inform a Public Expenditure Review.",
    description: "Assessing Human Resources for Health revenues and accountability — a census survey of health workers in Seychelles aimed at exploring the expenditure efficiency of the health sector in order to inform a Public Expenditure Review. The research is part of an assessment of progress made on reforms supported by a Development Policy Loan (DPL) programmatic series.",
    activities: [
      "Successfully carried out a training workshop for the Ministry of Health and research team.",
      "Developed a detailed fieldwork manual used as the training workshop reader and as a guide in fieldwork for the research team.",
      "Effectively piloted the research with the team and successfully rolled out the survey after adjustment of tools.",
      "Provided support in data entry, cleaning and analysis."
    ]
  },
  {
    slug: "hrh-liberia",
    period: "2012",
    location: "Liberia",
    countries: ["lr"],
    agency: "World Bank",
    agencyFull: "World Bank",
    position: "Consultant, Health, Nutrition and Population",
    title: "Assessing Human Resources for Health compensation and motivation — Liberia",
    summary: "Mixed-methods study across five counties to inform a Performance-Based Financing mechanism.",
    description: "Assessing Human Resources for Health compensation and motivation — a mixed-methods study (including a Sum Randomization technique to explore coping mechanisms and a discrete choice experiment (DCE) to explore motivation of health workers) carried out in five Liberian counties to inform policy on a Performance-Based Financing mechanism.",
    activities: [
      "Mixed-methods study using a Sum Randomization technique to explore coping mechanisms and a discrete choice experiment (DCE) to explore health-worker motivation.",
      "Carried out in five Liberian counties to inform policy on a Performance-Based Financing mechanism."
    ]
  },
  {
    slug: "hrh-nigeria",
    period: "2011",
    location: "Nigeria",
    countries: ["ng"],
    agency: "World Bank / Royal Tropical Institute",
    agencyFull: "World Bank / Royal Tropical Institute",
    position: "Principal Investigator / Project Manager",
    title: "Assessing Human Resources for Health revenues and accountability — Nigeria",
    summary: "Mixed-methods study to inform a US$150M Performance-Based Financing project.",
    description: "Assessing Human Resources for Health revenues and accountability — a mixed-methods study (including a Randomized Response Technique) exploring the coping mechanisms of health workers in response to their salaries and benefits, in order to inform policy on a US$150 million Performance-Based Financing project piloted in three Nigerian states.",
    activities: [
      "Successfully developed the technical and financial proposal with support from the core team and was awarded the World Bank contract.",
      "Developed research instruments with the core team.",
      "Recruited and trained the in-country data collection team made up of four medical doctors/public health professionals and one communication specialist.",
      "Developed a detailed field manual used in the training workshop and during data collection.",
      "Coordinated data collection; carried out data analysis."
    ],
    result: "Achieved a high-quality research project with acceptable draft and final reports within the agreed time frame and within budget. Main author of the published article."
  },
  {
    slug: "masters-impact-review",
    period: "2011",
    location: "Netherlands, China, Vietnam, South Africa, Mexico and Sudan",
    countries: ["nl", "cn", "vn", "za", "mx", "sd"],
    agency: "Royal Tropical Institute",
    agencyFull: "Royal Tropical Institute",
    position: "Researcher",
    title: "Systematic review: impact of Master's programmes on performance",
    summary: "Researched methodology for studying the impact of Master's degrees across six countries.",
    description: "Research on building competencies in health, gender and socio-economic development, and improving the performance and availability of Human Resources for Health. Systematic Review: Impact of Master's programmes. The research addressed the question of how to study the impact of master's degrees on individual and workplace performance in order to identify and develop an effective methodology to study impact of master's in diverse settings — specifically the Netherlands, China, Vietnam, South Africa, Mexico and Sudan.",
    activities: [
      "Building competencies in health, gender and socio-economic development, and improving the performance and availability of Human Resources for Health.",
      "Systematic review addressing how to study the impact of master's degrees on individual and workplace performance, to identify and develop an effective methodology across the Netherlands, China, Vietnam, South Africa, Mexico and Sudan."
    ]
  }
];
