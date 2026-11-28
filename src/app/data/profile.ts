/* Who the site is about: name, title, intro and contact links.
   Only the city is shown (no street address, no phone number)
   because the site is public. */
export interface Profile {
  name: string;
  title: string;
  location: string;
  availability: string; // short form, used in the footer sentence
  openTo: string; // longer form, shown in the hero strip
  stackTags: string[]; // chips under the intro in the hero
  intro: string;
  about: string[]; // paragraphs of the About section on the home page
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string; // file inside public/
  resumeFileName: string; // name the browser uses when downloading
  description: string; // short text for search results and link previews
}

export const profile: Profile = {
  name: 'Edelson Q. Barrios',
  title: 'Junior Full-Stack Developer',
  location: 'Quezon City, Philippines',
  availability: 'Junior full-stack roles',
  openTo: 'Junior full-stack roles in Metro Manila, onsite, hybrid or remote',
  stackTags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'C#', 'ASP.NET Core'],
  intro:
    'I build full-stack web applications with Java, Spring Boot, Angular and PostgreSQL, and I also work in C# and ASP.NET Core.',
  about: [
    'Recent BSIT graduate from STI Colleges – Fairview, based in Quezon City. ' +
      "I'm looking for a junior full-stack role in Metro Manila and I'm open to onsite, hybrid, or remote work.",
    'I build front ends with Angular and back ends with both Java / Spring Boot and C# / ASP.NET Core, as shown in my projects. ' +
      'I also completed a frontend developer internship at the Commission on Audit IT Office (March to June 2026).',
  ],
  email: 'barrios.edelson.quiling@gmail.com',
  linkedin: 'https://www.linkedin.com/in/edelson-q-barrios-69943b385/',
  github: 'https://github.com/edelsonbarrios',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Edelson-Barrios-Resume.pdf',
  description:
    'Portfolio of Edelson Q. Barrios, a junior full-stack developer who builds web applications with Java, Spring Boot, Angular, C# and ASP.NET Core. See projects and contact details.',
};