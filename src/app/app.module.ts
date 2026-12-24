import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FooterComponent } from './footer/footer.component';

import { NavbarComponent } from './navbar/navbar.component';
import { HeroComponent } from './hero/hero.component';
import { SkillsComponent } from './sections/skills/skills.component';
import { ProjectsComponent } from './sections/projects/projects.component';
import { ProfileComponent } from './sections/profile/profile.component';
import { ExperienceComponent } from './sections/experience/experience.component';
import { ArchitectureComponent } from './sections/architecture/architecture.component';
import { NeuralComponent } from './sections/neural/neural.component';
import { ContactsSectionComponent } from './sections/contacts/contacts-section.component';

import { CertificationsComponent } from './sections/certifications/certifications.component';

@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,

    NavbarComponent,
    HeroComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ProfileComponent,
    ExperienceComponent,
    CertificationsComponent,
    SkillsComponent,
    ProjectsComponent,
    ArchitectureComponent,
    NeuralComponent,
    ContactsSectionComponent
  ],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule { 
  constructor() {
  }
}
