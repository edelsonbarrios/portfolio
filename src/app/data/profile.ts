/* Who the site is about: name, title, intro and contact links.
   Only the city is shown (no street address, no phone number)
   because the site is public. */
export interface Profile {
  name: string;
  title: string;
  location: string;
  availability: string; // shown in the "Quick facts" block on the home page
  stack: string; // shown in the "Quick facts" block on the home page
  intro: string;
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string; // file inside public/
  resumeFileName: string; // name the browser uses when downloading
  description: string; // short text for search results and link previews
  about: string[];
}


export const profile: Profile = {
  name: 'Edelson Q. Barrios',
  title: 'Junior Full-Stack Developer',
  location: 'Quezon City, Philippines',
  availability: 'Open to junior software development opportunities',
  stack: 'Java, Spring Boot, Angular, PostgreSQL',
  about: [
    'Recent BSIT graduate from STI Colleges – Fairview, based in Quezon City. ' +
      "I'm looking for a junior full-stack role in Metro Manila and I'm open to onsite, hybrid, or remote work.",
    'I build front ends with Angular and back ends with both Java / Spring Boot and C# / ASP.NET Core, as shown in my projects. ' +
      'I also completed a frontend developer internship at the Commission on Audit IT Office (March to June 2026).',
  ],
  intro:
    'I build full-stack web applications using Java, Spring Boot, Angular, and PostgreSQL, with additional experience in C# and ASP.NET Core. ' +
    'A recent Bachelor of Science in Information Technology graduate from STI Colleges – Fairview, currently seeking junior software development opportunities.',
  email: 'barrios.edelson.quiling@gmail.com',
  linkedin: 'https://www.linkedin.com/in/edelson-q-barrios-69943b385/',
  github: 'https://github.com/edelsonbarrios',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Edelson-Barrios-Resume.pdf',
  description:
    'Portfolio of Edelson Q. Barrios, a junior full-stack developer focused on Java, Spring Boot, Angular, and PostgreSQL, with additional experience in C# and ASP.NET Core. Explore projects and technical implementations.',
};
