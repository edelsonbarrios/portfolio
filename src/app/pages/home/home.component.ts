import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { skills } from '../../data/skills';
import { experience } from '../../data/experience';
import { education } from '../../data/education';
import { ProjectRowComponent } from '../../shared/project-row/project-row.component';
import { TagChipComponent } from '../../shared/tag-chip/tag-chip.component';
import { SeoService } from '../../shared/seo';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ProjectRowComponent, TagChipComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly seo = inject(SeoService);

  protected readonly profile = profile;
  protected readonly projects = projects;
  protected readonly skills = skills;
  protected readonly education = education;
  protected readonly experience = experience;

  /* The project shown in the hero card. Falls back to the first project
     if the BudgetFlow slug is ever renamed. */
  protected readonly featured =
    projects.find((p) => p.slug === 'budgetflow') ?? projects[0];

  /* Screenshot paths in projects.ts are not consistent about the leading
     slash, so make sure there is one. Otherwise the image would resolve
     relative to the current route and break on other pages. */
  protected readonly featuredImage = this.featured.screenshot
    ? this.featured.screenshot.startsWith('/')
      ? this.featured.screenshot
      : '/' + this.featured.screenshot
    : null;

  protected readonly featuredStatus =
    this.featured.status === 'live' ? 'Live' : this.featured.statusLabel;

  constructor() {
    this.seo.set({
      title: `${profile.name} | ${profile.title}`,
      description: profile.description,
      path: '/',
    });
  }
}