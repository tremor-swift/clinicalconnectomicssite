/* ------------------------------------------------------------------
   Lab content lives here so I never have to dig through HTML again.
   Add a paper, a person or a news item by copying an entry and
   editing it. Order does not matter for papers (they sort by year).

   Theme keys for papers:
     conn = connectomics          ml  = machine learning / trajectories
     mod  = neuromodulation       net = network theory and topology
     clin = clinical biomarkers
   ------------------------------------------------------------------ */

window.LAB = {

  // Photos. Drop the files in assets/photos/ and put the path here.
  // Leave a value empty ("") and the page shows the drawing or initials instead.
  photos: {
    pi:    "assets/photos/enrique.jpg",   // e.g. "assets/photos/enrique.jpg"  (portrait, roughly 4:5)
    uf:    "assets/photos/uf.jpg",   // e.g. "assets/photos/uf.jpg"       (landscape, roughly 3:2)
    fixel: "assets/photos/fixel.jpg",   // e.g. "assets/photos/fixel.jpg"
    mbi:   "assets/photos/mbi.jpg"    // e.g. "assets/photos/mbi.jpg"
  },

  papers: [
    {
      year: 2026,
      title: "DEGAS, disease endophenotyping through graph and adjacency metrics: network biomarkers for Parkinson's disease progression",
      authors: "Martinez-Nunez AE, Pontone GM, Barmpoutis A, Okun MS, Vaillancourt DE, Wong JK",
      journal: "npj Parkinson's Disease",
      doi: "10.1038/s41531-026-01602-6",
      tags: ["conn", "ml", "net"],
      featured: true
    },
    {
      year: 2026,
      title: "Complementary biomarkers or conflicting signals? DaT SPECT and synuclein skin biopsy in parkinsonian syndromes",
      authors: "Martinez-Nunez AE, et al.",   // TODO: paste the full author list
      journal: "BMJ Neurology Open",
      doi: "10.1136/bmjno-2026-001759",
      tags: ["clin"]
    },
    {
      year: 2025,
      title: "The advantage of microelectrode recording when pneumocephalus threatens the precise placement of a deep brain stimulator",
      authors: "Walker-Pizarro N, Robledo-Rengifo S, Martinez-Nunez AE, Mehta TR, Foote KD, Wong JK, Okun MS",
      journal: "Tremor and Other Hyperkinetic Movements",
      doi: "10.5334/tohm.1098",
      tags: ["mod"]
    },
    {
      year: 2025,
      title: "Clinically probable RBD is an early predictor of malignant non-motor Parkinson's disease phenotypes",
      authors: "Martinez-Nunez AE, Hutchinson H, Coutinho P, Sarmento FP, Lavu VS, Yuan Q, Dwarampudi JMR, Gunduz A, Pontone GM, Okun MS, Wong JK",
      journal: "npj Parkinson's Disease",
      doi: "10.1038/s41531-025-00874-8",
      tags: ["ml", "clin"],
      featured: true
    },
    {
      year: 2025,
      title: "Proceedings of the 12th annual deep brain stimulation think tank: cutting edge technology meets novel applications",
      authors: "Martinez-Nunez AE, Rozell CJ, Little S, Tan H, Schmidt SL, Grill WM, et al., Okun MS, Wong JK",
      journal: "Frontiers in Human Neuroscience 19:1544994",
      doi: "10.3389/fnhum.2025.1544994",
      tags: ["mod"]
    },
    {
      year: 2025,
      title: "Editorial: Deep brain stimulation think tank: updates in neurotechnology and neuromodulation, volume V",
      authors: "Martinez-Nunez AE, Hescham SA, Ramirez-Zamora A, Okun MS, Wong JK",
      journal: "Frontiers in Human Neuroscience",
      doi: "10.3389/fnhum.2025.1609727",
      tags: ["mod"]
    },
    {
      year: 2025,
      title: "Reply to: The role of a social worker in the deep brain stimulation preoperative evaluation: the DBS-FACTS screening tool",
      authors: "Martinez-Nunez AE, et al.",   // TODO: full author list
      journal: "Movement Disorders Clinical Practice 12(11):2026-2027",
      doi: "10.1002/mdc3.70216",
      tags: ["mod", "clin"]
    }
  ],

  // Newest first. Keep each one to a sentence.
  news: [
    { date: "Nov 2026", text: "DEGAS, our machine learning framework that reads Parkinson's subtypes from resting-state brain networks, is out in npj Parkinson's Disease.", link: "https://doi.org/10.1038/s41531-026-01602-6" },
    { date: "Sep 2026", text: "Our paper comparing DaT SPECT and synuclein skin biopsy in parkinsonian syndromes is out in BMJ Neurology Open.", link: "https://doi.org/10.1136/bmjno-2026-001759" },
    { date: "Aug 2026", text: "A new Parkinson's Foundation award starts: predicting outcomes in Parkinson's disease from functional connectivity and microstructural integrity profiles." },
    { date: "Aug 2026", text: "Enrique begins a K12 scholar appointment, launching the lab's NIH-supported imaging work." },
    { date: "Dec 2025", text: "A DBS case report on microelectrode recording and pneumocephalus appears in Tremor and Other Hyperkinetic Movements.", link: "https://doi.org/10.5334/tohm.1098" },
    { date: "Feb 2025", text: "We led the proceedings of the 12th annual Deep Brain Stimulation Think Tank in Frontiers in Human Neuroscience.", link: "https://doi.org/10.3389/fnhum.2025.1544994" },
    { date: "Jan 2025", text: "Probable REM sleep behavior disorder predicts a more aggressive non-motor course of Parkinson's disease, in npj Parkinson's Disease.", link: "https://doi.org/10.1038/s41531-025-00874-8" }
  ],

  // Current lab members (the PI has his own section on the team page).
  // Swap "photo" for a file in assets/ when you have one, e.g. "assets/team/jane.jpg".
  members: [
    { name: "Name coming soon", role: "Research assistant", initials: "RA", color: "var(--cyan)",
      bio: "BS in Biology. Keeps our imaging data organized, runs preprocessing, and helps coordinate studies.", photo: "" },
    { name: "Name coming soon", role: "Undergraduate researcher", initials: "UR", color: "var(--green)",
      bio: "Works on data curation and network analyses of public Parkinson's disease datasets.", photo: "" }
  ],

  faculty: [
    { name: "Michael S. Okun, MD", initials: "MO", color: "var(--blue)",
      role: "Executive Director, Norman Fixel Institute for Neurological Diseases. Adelaide Lackner Distinguished Professor of Neurology.",
      focus: "Deep brain stimulation, Parkinson's disease, interdisciplinary care.",
      link: "https://neurology.ufl.edu/profile/okun-michael" },
    { name: "Joshua K. Wong, MD", initials: "JW", color: "var(--red)",
      role: "Assistant Professor of Neurology, Movement Disorders Division.",
      focus: "Deep brain stimulation, connectomics and artificial intelligence.",
      link: "https://neurology.ufl.edu/profile/wong-joshua" },
    { name: "David E. Vaillancourt, PhD", initials: "DV", color: "var(--yellow)",
      role: "Chair and Distinguished Professor, Department of Applied Physiology and Kinesiology. Laboratory for Rehabilitation Neuroscience.",
      focus: "Free-water and advanced MRI markers of disease progression.",
      link: "https://scholars.ufl.edu/vcourt" }
  ]
};
