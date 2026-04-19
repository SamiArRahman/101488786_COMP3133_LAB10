import { Component, computed, signal } from '@angular/core';
import { ENVIRONMENT_CATALOG, ENVIRONMENT_ORDER } from '../environments/environment.catalog';
import { environment } from '../environments/environment';

interface ChecklistItem {
  label: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly title = 'Angular Multi-Environment Demo';
  readonly environment = environment;
  readonly environmentClass = environment.name.toLowerCase();
  readonly environments = ENVIRONMENT_ORDER.map((name) => ENVIRONMENT_CATALOG[name]);
  readonly environmentFacts = [
    { label: 'API URL', value: environment.apiUrl },
    { label: 'Support', value: environment.supportEmail },
    { label: 'Approval flow', value: environment.approvalFlow },
    { label: 'Analytics', value: environment.analyticsEnabled ? 'Enabled' : 'Disabled' },
    { label: 'Mock payments', value: environment.mockPayments ? 'Enabled' : 'Disabled' },
    { label: 'Build mode', value: environment.production ? 'Production' : 'Non-production' },
  ];
  readonly commands = [
    { label: 'Serve TEST', value: 'npm start' },
    { label: 'Serve UAT', value: 'npm run start:uat' },
    { label: 'Serve PROD', value: 'npm run start:prod' },
    { label: 'Build TEST', value: 'npm run build:test' },
    { label: 'Build UAT', value: 'npm run build:uat' },
    { label: 'Build PROD', value: 'npm run build:prod' },
  ];
  readonly resources = [
    {
      label: 'Angular CLI environment guide',
      href: 'https://angular.dev/tools/cli/environments',
    },
    {
      label: 'Angular state management comparison',
      href: 'https://dev.to/chintanonweb/angular-state-management-a-comparison-of-the-different-options-available-100e',
    },
  ];
  readonly deploymentChecklist = signal<ChecklistItem[]>([
    { label: 'Angular build configurations added for TEST, UAT, and PROD', done: true },
    { label: 'Environment files connected through file replacement', done: true },
    { label: 'Dashboard bound to environment values', done: true },
    { label: 'Run each build command and compare the output', done: false },
    { label: 'Capture screenshots for the final submission', done: false },
  ]);
  readonly completedSteps = computed(
    () => this.deploymentChecklist().filter((item) => item.done).length,
  );

  toggleChecklist(index: number): void {
    this.deploymentChecklist.update((items) =>
      items.map((item, currentIndex) =>
        currentIndex === index ? { ...item, done: !item.done } : item,
      ),
    );
  }
}
