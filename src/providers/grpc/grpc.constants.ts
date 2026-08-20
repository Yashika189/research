export const AUTH_PACKAGE = "clearlink.auth";
export const AUTH_CLIENT = "AUTH";

export const ADMIN_PACKAGE = "clearlink.admin";
export const ADMIN_CLIENT = "ADMIN";

export const USER_PACKAGE = "clearlink.user";
export const USER_CLIENT = "USER";

export const NOTIFICATION_PACKAGE = "clearlink.notification";
export const NOTIFICATION_CLIENT = "NOTIFICATION";

export const CMS_PACKAGE = "clearlink.cms";
export const CMS_CLIENT = "CMS";

export const ANALYTICS_PACKAGE = "clearlink.analytics";
export const ANALYTICS_CLIENT = "ANALYTICS";

export const SERVICES = {
  AUTH: [AUTH_CLIENT, AUTH_PACKAGE, "auth.proto"],
  ADMIN: [ADMIN_CLIENT, ADMIN_PACKAGE, "admin.proto"],
  USER: [USER_CLIENT, USER_PACKAGE, "user.proto"],
  NOTIFICATION: [
    NOTIFICATION_CLIENT,
    NOTIFICATION_PACKAGE,
    "notification.proto",
  ],
  CMS: [CMS_CLIENT, CMS_PACKAGE, "cms.proto"],
  ANALYTICS: [ANALYTICS_CLIENT, ANALYTICS_PACKAGE, "analytics.proto"],
};
