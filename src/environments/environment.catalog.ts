import { DemoEnvironment, DemoEnvironmentName } from './environment.model';

export const ENVIRONMENT_CATALOG: Record<DemoEnvironmentName, DemoEnvironment> = {
  TEST: {
    name: 'TEST',
    production: false,
    heading: 'Sandbox testing build',
    banner: 'Safe space for QA checks, mock integrations, and quick experiments.',
    apiUrl: 'https://test-api.comp3133-demo.local',
    supportEmail: 'qa-team@comp3133-demo.local',
    approvalFlow: 'Developer push plus QA smoke test',
    analyticsEnabled: false,
    mockPayments: true,
  },
  UAT: {
    name: 'UAT',
    production: false,
    heading: 'Business validation build',
    banner: 'Near-production behavior used for stakeholder review and sign-off.',
    apiUrl: 'https://uat-api.comp3133-demo.local',
    supportEmail: 'uat-support@comp3133-demo.local',
    approvalFlow: 'Business approval before production release',
    analyticsEnabled: true,
    mockPayments: false,
  },
  PROD: {
    name: 'PROD',
    production: true,
    heading: 'Live production build',
    banner: 'Optimized output for customer traffic, monitoring, and support.',
    apiUrl: 'https://api.comp3133-demo.local',
    supportEmail: 'support@comp3133-demo.local',
    approvalFlow: 'Approved release with monitoring and rollback plan',
    analyticsEnabled: true,
    mockPayments: false,
  },
};

export const ENVIRONMENT_ORDER: DemoEnvironmentName[] = ['TEST', 'UAT', 'PROD'];
