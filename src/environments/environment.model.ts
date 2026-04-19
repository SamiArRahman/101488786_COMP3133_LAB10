export type DemoEnvironmentName = 'TEST' | 'UAT' | 'PROD';

export interface DemoEnvironment {
  name: DemoEnvironmentName;
  production: boolean;
  heading: string;
  banner: string;
  apiUrl: string;
  supportEmail: string;
  approvalFlow: string;
  analyticsEnabled: boolean;
  mockPayments: boolean;
}
