import { Inject, Injectable } from "@nestjs/common";
import { ClientGrpc } from "@nestjs/microservices";
import {
  ADMIN_CLIENT,
  ANALYTICS_CLIENT,
  AUTH_CLIENT,
  NOTIFICATION_CLIENT,
  USER_CLIENT,
  CMS_CLIENT,
} from "./grpc.constants";
// import { ADMIN_SERVICE_NAME, AdminServiceClient } from '@proto/admin';
import { AUTH_SERVICE_NAME, AuthServiceClient } from "src/proto/auth";
import {
  NOTIFICATION_SERVICE_NAME,
  NotificationServiceClient,
} from "src/proto/notification";
import { USER_SERVICE_NAME, UserServiceClient } from "src/proto/user";
import { ADMIN_SERVICE_NAME, AdminServiceClient } from "../../proto/admin";
import { CMSServiceClient, CMS_SERVICE_NAME } from "src/proto/cms";
import {
  ANALYTICS_SERVICE_NAME,
  AnalyticsServiceClient,
} from "src/proto/analytics";
@Injectable()
export class GrpcService {
  constructor(
    @Inject(AUTH_CLIENT) private authClient: ClientGrpc,
    @Inject(ADMIN_CLIENT) private adminClient: ClientGrpc,
    @Inject(USER_CLIENT) private userClient: ClientGrpc,
    @Inject(NOTIFICATION_CLIENT) private notificationClient: ClientGrpc,
    @Inject(CMS_CLIENT) private cmsClient: ClientGrpc,
    @Inject(ANALYTICS_CLIENT) private analyticsClient: ClientGrpc,
  ) {}

  get authService() {
    return this.authClient.getService<AuthServiceClient>(AUTH_SERVICE_NAME);
  }

  get adminService() {
    return this.adminClient.getService<AdminServiceClient>(ADMIN_SERVICE_NAME);
  }

  get userService() {
    return this.userClient.getService<UserServiceClient>(USER_SERVICE_NAME);
  }

  get notificationService() {
    return this.notificationClient.getService<NotificationServiceClient>(
      NOTIFICATION_SERVICE_NAME,
    );
  }

  get cmsService() {
    return this.cmsClient.getService<CMSServiceClient>(CMS_SERVICE_NAME);
  }

  get analyticsService() {
    return this.analyticsClient.getService<AnalyticsServiceClient>(
      ANALYTICS_SERVICE_NAME,
    );
  }
}
