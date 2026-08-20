import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import { I18nContext } from "nestjs-i18n";
import { EncryptionService } from "src/providers/encryption/encryption.service";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(
    private httpAdapterHost: HttpAdapterHost,
    private readonly encryptionService: EncryptionService,
  ) {}
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    this.logger.error(exception);
    const ctx = host.switchToHttp();
    let status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let type: string | string[];
    let error = "SOMETHING_WENT_WRONG";
    let msg = exception?.["response"]?.message ?? exception;
    let msgType;
    const { httpAdapter } = this.httpAdapterHost;
    const path = httpAdapter.getRequestUrl(ctx.getRequest());
    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      const req = ctx.getRequest();
      status = res["statusCode"] ? res["statusCode"] : status;
      const i18n = I18nContext.current();
      if (i18n) {
        type = res["message"];
        if (type instanceof Array) {
          msg = type[0];
        } else if (type) {
          const lang = req.headers["language"] || I18nContext.current().lang;
          // const lang = i18n.lang;
          if (path.includes("clinician/view-profile?redirect=login")) {
            console.log(type);
            type = "TOKEN_EXPIRED_CLINICIAN_VIEW_PROFILE";
          }
          msgType = type;
          // if translateMsgType is undefined i.e(en.undefined) then set msgType
          const translateMsgType = `${lang}.${msgType}`;
          const translatedMsg: string = i18n.t(translateMsgType, {
            lang: lang,
          }) as string;
          const message =
            translatedMsg !== translateMsgType ? translatedMsg : msgType;
          msg = message as string;
        }
      }
      error = res["error"];
    }

    // Prepare the response body
    const responseBody = {
      statusCode: status,
      error: error,
      message: msg,
      type: msgType || "VALIDATION_ERROR",
      path: httpAdapter.getRequestUrl(ctx.getRequest()),
      timestamp: new Date().toISOString(),
    };

    // Log the error response
    this.logger.error(responseBody);

    // Send the response
    httpAdapter.reply(ctx.getResponse(), responseBody, status);
  }
}
