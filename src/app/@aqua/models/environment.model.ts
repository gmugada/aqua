export interface Environment {
  production: boolean;
  API_URL?: string;
  WEB_PROTOCOL?: string;
  IS_LOCAL?: boolean; // Add IS_LOCAL as an optional property
  PORT?: number; // Add PORT as an optional property
  okta?: any;
}
