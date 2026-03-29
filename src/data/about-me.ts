export interface AboutMe {
  firstName: string
  fullName: string
  email: string
  githubUrl: string
  tagline: string
  bio: string
  skills: string[]
}

export const aboutMe: AboutMe = {
  firstName: 'Adam',
  fullName: 'Adam Minchenton',
  email: 'tba@example.com',
  githubUrl: 'https://github.com/aminchenton',
  tagline: 'I build sustainability conscious systems.',
  bio: "I'm a developer with a background in C# and web technologies, building clean, reliable software. I care about good architecture, readable code, and shipping things that work. All with a sustainability conscious approach.",
  skills: ['C#', '.NET', 'React', 'Web Components', 'Typescript', 'SQL', 'Git'],
}
