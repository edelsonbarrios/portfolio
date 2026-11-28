/* Work experience shown in the Experience section.
   Only the internship so far. Keep each bullet short and true. */
export interface Experience {
  role: string;
  organization: string;
  dates: string;
  bullets: string[];
}

export const experience: Experience[] = [
  {
    role: 'Frontend Developer Intern',
    organization: 'Commission on Audit, Information Technology Office',
    dates: 'March to June 2026',
    bullets: [
      'Fixed the document signing page layout of the Document Signing System by resizing the digital signature and PDF viewer panels to equal size and making the PDF panel scroll on its own.',
      "Corrected layout issues in the system's dashboard side navigation bar.",
      'Investigated reported UI issues with browser DevTools (inspecting page elements and checking console errors) and worked on fixes assigned in weekly meetings with my supervisor.',
    ],
  },
];