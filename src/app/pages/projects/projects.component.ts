import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent {
  projects = [
    {
      name: 'Dukanify (E-commerce)',
      description:
        'Full-stack e-commerce app with Angular + Node.js + MongoDB.',
      github: 'https://github.com/Rehman-Tayyab-Khan/DukanifyFrontend',
      demo: '#',
    },
    {
      name: 'Likely (Social Media)',
      description: 'Social media app with posts, likes, comments, JWT auth.',
      github: 'https://github.com/Rehman-Tayyab-Khan/Likely',
      demo: '#',
    },
    {
      name: 'LMS (Learning Management System)',
      description:
        'MEAN stack LMS with quizzes, progress tracking & dashboards.',
      github: 'https://github.com/Rehman-Tayyab-Khan/LMS',
      demo: '#',
    },
  ];
}
