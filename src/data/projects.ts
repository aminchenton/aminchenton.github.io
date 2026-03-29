export interface Project {
  title: string
  description: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    title: 'Project One',
    description:
      'A short description of what this project does and what problem it solves. Keep it to two sentences max.',
    tags: ['C#', '.NET', 'SQL'],
    githubUrl: 'https://github.com/yourusername/project-one',
    liveUrl: 'https://project-one.com',
  },
  {
    title: 'Project Two',
    description:
      'Another project description. What did you build, why does it matter?',
    tags: ['React', 'TypeScript'],
    githubUrl: 'https://github.com/yourusername/project-two',
  },
  {
    title: 'Project Three',
    description:
      'A third project. Focus on impact over implementation details.',
    tags: ['Web Components', 'CSS'],
    liveUrl: 'https://project-three.com',
  },
]
