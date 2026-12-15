/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface Admin {
  id?: string;
  name?: string;
  passwordHash?: string;
  email?: string;
}

export interface HolidayWeek1To5Balance {
  id?: string;
  /** @format double */
  availableDays?: number;
  /** @format int32 */
  availableHours?: number;
  userId?: string;
  employee?: Employee;
}

export interface Employee {
  id?: string;
  name?: string;
  passwordHash?: string;
  email?: string;
}

export interface HolidayWeek6Balance {
  id?: string;
  /** @format double */
  availableHours?: number;
  userId?: string;
  employee?: Employee;
}

export interface HolidayRequest {
  id?: string;
  userId?: string;
  /** @format date */
  startDate?: string;
  /** @format date */
  endDate?: string;
  holidayAccount?: string;
  /** @format int32 */
  requestedDays?: number;
  /** @format double */
  requestedHours?: number;
  status?: string;
  /** @format date */
  createdAtUtc?: string;
  employee?: Employee;
}

export interface SicknessRequest {
  id?: string;
  userId?: string;
  status?: string;
  /** @format date */
  createdAtUtc?: string;
  holidayRequestId?: string;
  employee?: Employee;
  holidayRequest?: HolidayRequest;
}

export interface HolidayTransferRequest {
  id?: string;
  userId?: string;
  holidayAccount?: string;
  /** @format date */
  createdAtUtc?: string;
  employee?: Employee;
}

export interface LoginResponse {
  token?: string;
  role?: string;
  username?: string;
}

export interface LoginRequest {
  username?: string;
  password?: string;
}

export interface PublicHolidays {
  id?: string;
  name?: string;
  /** @format date */
  date?: string;
}

export interface SystemSettings {
  id?: string;
  /** @format double */
  week1To5MonthlyEarnings?: number;
  week1To5EarningPeriodStartDate?: string;
  week1To5EarningPeriodEndDate?: string;
  week1To5UsagePeriodStartDate?: string;
  week1To5UsagePeriodEndDate?: string;
  /** @format int32 */
  mainHolidayLength?: number;
  mainHolidayPeriodStartDate?: string;
  mainHolidayPeriodEndDate?: string;
  /** @format int32 */
  mainHolidayNotice?: number;
  /** @format int32 */
  otherHolidayNotice?: number;
  /** @format double */
  week6MonthlyEarnings?: number;
  week6MonthlyEarningPeriodStartDate?: string;
  week6MonthlyEarningPeriodEndDate?: string;
  week6UsagePeriodStartDate?: string;
  week6UsagePeriodEndDate?: string;
  /** @format date */
  effectiveFrom?: string;
}

export interface SystemSettingsLogs {
  id?: string;
  changedColumn?: string;
  newValue?: string;
  /** @format date */
  effectiveFrom?: string;
}

export interface WorkingSchedule {
  id?: string;
  /** @format time */
  startTimeMonday?: string;
  /** @format time */
  endTimeMonday?: string;
  /** @format time */
  startTimeTuesday?: string;
  /** @format time */
  endTimeTuesday?: string;
  /** @format time */
  startTimeWednesday?: string;
  /** @format time */
  endTimeWednesday?: string;
  /** @format time */
  startTimeThursday?: string;
  /** @format time */
  endTimeThursday?: string;
  /** @format time */
  startTimeFriday?: string;
  /** @format time */
  endTimeFriday?: string;
  /** @format date */
  usagePeriodStartDate?: string;
  /** @format date */
  usagePeriodEndDate?: string;
  userId?: string;
  employee?: Employee;
}

export interface Accountant {
  id?: string;
  name?: string;
  passwordHash?: string;
  email?: string;
}

export interface AdminQueriesPostAdminParams {
  Name?: string;
  Password?: string;
}

export interface AdminQueriesDeleteAdminParams {
  adminId?: string;
}

export interface AdminQueriesEditAdminParams {
  adminId?: string;
  newUsername?: string;
  newPassword?: string;
}

export interface HolidayBalanceQueriesSubtractHolidayBalanceParams {
  holidayRequestId?: string;
}

export interface HolidayBalanceQueriesGetAvailableDaysOnHolidayBalanceParams {
  userId?: string;
}

export interface HolidaySicknessRequestsPostSicknessRequestParams {
  Id?: string;
  UserId?: string;
  Status?: string;
  /** @format date */
  CreatedAtUtc?: string;
  HolidayRequestId?: string;
  "Employee.Id"?: string;
  "Employee.Name"?: string;
  "Employee.PasswordHash"?: string;
  "Employee.Email"?: string;
  "HolidayRequest.Id"?: string;
  "HolidayRequest.UserId"?: string;
  /** @format date */
  "HolidayRequest.StartDate"?: string;
  /** @format date */
  "HolidayRequest.EndDate"?: string;
  "HolidayRequest.HolidayAccount"?: string;
  /** @format int32 */
  "HolidayRequest.RequestedDays"?: number;
  /** @format double */
  "HolidayRequest.RequestedHours"?: number;
  "HolidayRequest.Status"?: string;
  /** @format date */
  "HolidayRequest.CreatedAtUtc"?: string;
  "HolidayRequest.Employee.Id"?: string;
  "HolidayRequest.Employee.Name"?: string;
  "HolidayRequest.Employee.PasswordHash"?: string;
  "HolidayRequest.Employee.Email"?: string;
}

export interface HolidaySicknessRequestsApproveSicknessRequestParams {
  sicknessRequestId?: string;
}

export interface HolidaySicknessRequestsDenySicknessRequestParams {
  Id?: string;
  UserId?: string;
  Status?: string;
  /** @format date */
  CreatedAtUtc?: string;
  HolidayRequestId?: string;
  "Employee.Id"?: string;
  "Employee.Name"?: string;
  "Employee.PasswordHash"?: string;
  "Employee.Email"?: string;
  "HolidayRequest.Id"?: string;
  "HolidayRequest.UserId"?: string;
  /** @format date */
  "HolidayRequest.StartDate"?: string;
  /** @format date */
  "HolidayRequest.EndDate"?: string;
  "HolidayRequest.HolidayAccount"?: string;
  /** @format int32 */
  "HolidayRequest.RequestedDays"?: number;
  /** @format double */
  "HolidayRequest.RequestedHours"?: number;
  "HolidayRequest.Status"?: string;
  /** @format date */
  "HolidayRequest.CreatedAtUtc"?: string;
  "HolidayRequest.Employee.Id"?: string;
  "HolidayRequest.Employee.Name"?: string;
  "HolidayRequest.Employee.PasswordHash"?: string;
  "HolidayRequest.Employee.Email"?: string;
}

export interface HolidayTransferRequestsPostHolidayTransferParams {
  Id?: string;
  UserId?: string;
  HolidayAccount?: string;
  /** @format date */
  CreatedAtUtc?: string;
  "Employee.Id"?: string;
  "Employee.Name"?: string;
  "Employee.PasswordHash"?: string;
  "Employee.Email"?: string;
}

export interface SystemSettingQueriesPostSystemSettingParams {
  Id?: string;
  /** @format double */
  Week1To5MonthlyEarnings?: number;
  Week1To5EarningPeriodStartDate?: string;
  Week1To5EarningPeriodEndDate?: string;
  Week1To5UsagePeriodStartDate?: string;
  Week1To5UsagePeriodEndDate?: string;
  /** @format int32 */
  MainHolidayLength?: number;
  MainHolidayPeriodStartDate?: string;
  MainHolidayPeriodEndDate?: string;
  /** @format int32 */
  MainHolidayNotice?: number;
  /** @format int32 */
  OtherHolidayNotice?: number;
  /** @format double */
  Week6MonthlyEarnings?: number;
  Week6MonthlyEarningPeriodStartDate?: string;
  Week6MonthlyEarningPeriodEndDate?: string;
  Week6UsagePeriodStartDate?: string;
  Week6UsagePeriodEndDate?: string;
  /** @format date */
  EffectiveFrom?: string;
}

export interface SystemSettingQueriesPostSystemSettingWithAChangedParameterParams {
  parameterName?: string;
  parameterValue?: string;
  effectiveFrom?: string;
}

export interface SystemSettingsLogsQueriesPostSystemSettingLogParams {
  Id?: string;
  ChangedColumn?: string;
  NewValue?: string;
  /** @format date */
  EffectiveFrom?: string;
}

export interface WorkingScheduleQueriesPostWorkingScheduleParams {
  Id?: string;
  /** @format time */
  StartTimeMonday?: string;
  /** @format time */
  EndTimeMonday?: string;
  /** @format time */
  StartTimeTuesday?: string;
  /** @format time */
  EndTimeTuesday?: string;
  /** @format time */
  StartTimeWednesday?: string;
  /** @format time */
  EndTimeWednesday?: string;
  /** @format time */
  StartTimeThursday?: string;
  /** @format time */
  EndTimeThursday?: string;
  /** @format time */
  StartTimeFriday?: string;
  /** @format time */
  EndTimeFriday?: string;
  /** @format date */
  UsagePeriodStartDate?: string;
  /** @format date */
  UsagePeriodEndDate?: string;
  UserId?: string;
  "Employee.Id"?: string;
  "Employee.Name"?: string;
  "Employee.PasswordHash"?: string;
  "Employee.Email"?: string;
}

export interface AccountantQueriesPostAccountantParams {
  Name?: string;
  Password?: string;
}

export interface AccountantQueriesDeleteAccountantParams {
  accountantId?: string;
}

export interface AccountantQueriesEditAccountantParams {
  accountantId?: string;
  newUsername?: string;
  newPassword?: string;
}

export interface EmployeeQueriesPostEmployeeParams {
  Name?: string;
  Password?: string;
}

export interface EmployeeQueriesDeleteEmployeeParams {
  employeeId?: string;
}

export interface EmployeeQueriesEditEmployeeParams {
  employeeId?: string;
  newUsername?: string;
  newPassword?: string;
}

export interface EmployeeQueriesFindEmployeeByIdParams {
  employeeId?: string;
}

export interface HolidayRequestQueriesCreateHolidayRequestParams {
  Id?: string;
  UserId?: string;
  /** @format date */
  StartDate?: string;
  /** @format date */
  EndDate?: string;
  HolidayAccount?: string;
  /** @format int32 */
  RequestedDays?: number;
  /** @format double */
  RequestedHours?: number;
  Status?: string;
  /** @format date */
  CreatedAtUtc?: string;
  "Employee.Id"?: string;
  "Employee.Name"?: string;
  "Employee.PasswordHash"?: string;
  "Employee.Email"?: string;
}

export interface HolidayRequestQueriesApproveHolidayRequestParams {
  holidayRequestId?: string;
}

export interface HolidayRequestQueriesDeclineHolidayRequestParams {
  holidayRequestId?: string;
}

export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, "body" | "bodyUsed">;

export interface FullRequestParams extends Omit<RequestInit, "body"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseFormat;
  /** request body */
  body?: unknown;
  /** base url */
  baseUrl?: string;
  /** request cancellation token */
  cancelToken?: CancelToken;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown> {
  baseUrl?: string;
  baseApiParams?: Omit<RequestParams, "baseUrl" | "cancelToken" | "signal">;
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<RequestParams | void> | RequestParams | void;
  customFetch?: typeof fetch;
}

export interface HttpResponse<D extends unknown, E extends unknown = unknown>
  extends Response {
  data: D;
  error: E;
}

type CancelToken = Symbol | string | number;

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public baseUrl: string = process.env.BUN_PUBLIC_API_URL || "http://localhost:8080";
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private abortControllers = new Map<CancelToken, AbortController>();
  private customFetch = (...fetchParams: Parameters<typeof fetch>) =>
    fetch(...fetchParams);

  private baseApiParams: RequestParams = {
    credentials: "same-origin",
    headers: {},
    redirect: "follow",
    referrerPolicy: "no-referrer",
  };

  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    Object.assign(this, apiConfig);
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected encodeQueryParam(key: string, value: any) {
    const encodedKey = encodeURIComponent(key);
    return `${encodedKey}=${encodeURIComponent(typeof value === "number" ? value : `${value}`)}`;
  }

  protected addQueryParam(query: QueryParamsType, key: string) {
    return this.encodeQueryParam(key, query[key]);
  }

  protected addArrayQueryParam(query: QueryParamsType, key: string) {
    const value = query[key];
    return value.map((v: any) => this.encodeQueryParam(key, v)).join("&");
  }

  protected toQueryString(rawQuery?: QueryParamsType): string {
    const query = rawQuery || {};
    const keys = Object.keys(query).filter(
      (key) => "undefined" !== typeof query[key],
    );
    return keys
      .map((key) =>
        Array.isArray(query[key])
          ? this.addArrayQueryParam(query, key)
          : this.addQueryParam(query, key),
      )
      .join("&");
  }

  protected addQueryParams(rawQuery?: QueryParamsType): string {
    const queryString = this.toQueryString(rawQuery);
    return queryString ? `?${queryString}` : "";
  }

  private contentFormatters: Record<ContentType, (input: any) => any> = {
    [ContentType.Json]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.JsonApi]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.Text]: (input: any) =>
      input !== null && typeof input !== "string"
        ? JSON.stringify(input)
        : input,
    [ContentType.FormData]: (input: any) => {
      if (input instanceof FormData) {
        return input;
      }

      return Object.keys(input || {}).reduce((formData, key) => {
        const property = input[key];
        formData.append(
          key,
          property instanceof Blob
            ? property
            : typeof property === "object" && property !== null
              ? JSON.stringify(property)
              : `${property}`,
        );
        return formData;
      }, new FormData());
    },
    [ContentType.UrlEncoded]: (input: any) => this.toQueryString(input),
  };

  protected mergeRequestParams(
    params1: RequestParams,
    params2?: RequestParams,
  ): RequestParams {
    return {
      ...this.baseApiParams,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...(this.baseApiParams.headers || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected createAbortSignal = (
    cancelToken: CancelToken,
  ): AbortSignal | undefined => {
    if (this.abortControllers.has(cancelToken)) {
      const abortController = this.abortControllers.get(cancelToken);
      if (abortController) {
        return abortController.signal;
      }
      return void 0;
    }

    const abortController = new AbortController();
    this.abortControllers.set(cancelToken, abortController);
    return abortController.signal;
  };

  public abortRequest = (cancelToken: CancelToken) => {
    const abortController = this.abortControllers.get(cancelToken);

    if (abortController) {
      abortController.abort();
      this.abortControllers.delete(cancelToken);
    }
  };

  public request = async <T = any, E = any>({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }: FullRequestParams): Promise<T> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.baseApiParams.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const queryString = query && this.toQueryString(query);
    const payloadFormatter = this.contentFormatters[type || ContentType.Json];
    const responseFormat = format || requestParams.format;

    return this.customFetch(
      `${baseUrl || this.baseUrl || ""}${path}${queryString ? `?${queryString}` : ""}`,
      {
        ...requestParams,
        headers: {
          ...(requestParams.headers || {}),
          ...(type && type !== ContentType.FormData
            ? { "Content-Type": type }
            : {}),
        },
        signal:
          (cancelToken
            ? this.createAbortSignal(cancelToken)
            : requestParams.signal) || null,
        body:
          typeof body === "undefined" || body === null
            ? null
            : payloadFormatter(body),
      },
    ).then(async (response) => {
      const r = response as HttpResponse<T, E>;
      r.data = null as unknown as T;
      r.error = null as unknown as E;

      const responseToParse = responseFormat ? response.clone() : response;
      const data = !responseFormat
        ? r
        : await responseToParse[responseFormat]()
            .then((data) => {
              if (r.ok) {
                r.data = data;
              } else {
                r.error = data;
              }
              return r;
            })
            .catch((e) => {
              r.error = e;
              return r;
            });

      if (cancelToken) {
        this.abortControllers.delete(cancelToken);
      }

      if (!response.ok) throw data;
      return data.data;
    });
  };
}

/**
 * @title My Title
 * @version 1.0.0
 * @baseUrl http://localhost:8080
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  getAllAdmins = {
    /**
     * No description
     *
     * @tags AdminQueries
     * @name AdminQueriesGetAllAdmins
     * @request GET:/GetAllAdmins
     */
    adminQueriesGetAllAdmins: (params: RequestParams = {}) =>
      this.request<Admin[], any>({
        path: `/GetAllAdmins`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  postAdmin = {
    /**
     * No description
     *
     * @tags AdminQueries
     * @name AdminQueriesPostAdmin
     * @request POST:/PostAdmin
     */
    adminQueriesPostAdmin: (
      query: AdminQueriesPostAdminParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostAdmin`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  deleteAdmin = {
    /**
     * No description
     *
     * @tags AdminQueries
     * @name AdminQueriesDeleteAdmin
     * @request DELETE:/DeleteAdmin
     */
    adminQueriesDeleteAdmin: (
      query: AdminQueriesDeleteAdminParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/DeleteAdmin`,
        method: "DELETE",
        query: query,
        ...params,
      }),
  };
  editAdmin = {
    /**
     * No description
     *
     * @tags AdminQueries
     * @name AdminQueriesEditAdmin
     * @request PUT:/EditAdmin
     */
    adminQueriesEditAdmin: (
      query: AdminQueriesEditAdminParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/EditAdmin`,
        method: "PUT",
        query: query,
        ...params,
      }),
  };
  getWeek1To5HolidayBalance = {
    /**
     * No description
     *
     * @tags HolidayBalanceQueries
     * @name HolidayBalanceQueriesGetWeek1To5HolidayBalance
     * @request GET:/GetWeek1To5HolidayBalance
     */
    holidayBalanceQueriesGetWeek1To5HolidayBalance: (
      params: RequestParams = {},
    ) =>
      this.request<HolidayWeek1To5Balance, any>({
        path: `/GetWeek1To5HolidayBalance`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  subtractHolidayBalance = {
    /**
     * No description
     *
     * @tags HolidayBalanceQueries
     * @name HolidayBalanceQueriesSubtractHolidayBalance
     * @request GET:/SubtractHolidayBalance
     */
    holidayBalanceQueriesSubtractHolidayBalance: (
      query: HolidayBalanceQueriesSubtractHolidayBalanceParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/SubtractHolidayBalance`,
        method: "GET",
        query: query,
        ...params,
      }),
  };
  getWeek6HolidayBalance = {
    /**
     * No description
     *
     * @tags HolidayBalanceQueries
     * @name HolidayBalanceQueriesGetWeek6HolidayBalance
     * @request GET:/GetWeek6HolidayBalance
     */
    holidayBalanceQueriesGetWeek6HolidayBalance: (params: RequestParams = {}) =>
      this.request<HolidayWeek6Balance, any>({
        path: `/GetWeek6HolidayBalance`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  getApprovedHolidays = {
    /**
     * No description
     *
     * @tags HolidayBalanceQueries
     * @name HolidayBalanceQueriesGetApprovedHolidays
     * @request GET:/GetApprovedHolidays
     */
    holidayBalanceQueriesGetApprovedHolidays: (params: RequestParams = {}) =>
      this.request<HolidayRequest[], any>({
        path: `/GetApprovedHolidays`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  getAvailableDaysOnHolidayBalance = {
    /**
     * No description
     *
     * @tags HolidayBalanceQueries
     * @name HolidayBalanceQueriesGetAvailableDaysOnHolidayBalance
     * @request GET:/GetAvailableDaysOnHolidayBalance
     */
    holidayBalanceQueriesGetAvailableDaysOnHolidayBalance: (
      query: HolidayBalanceQueriesGetAvailableDaysOnHolidayBalanceParams = {},
      params: RequestParams = {},
    ) =>
      this.request<number, any>({
        path: `/GetAvailableDaysOnHolidayBalance`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };
  postSicknessRequest = {
    /**
     * No description
     *
     * @tags HolidaySicknessRequests
     * @name HolidaySicknessRequestsPostSicknessRequest
     * @request POST:/PostSicknessRequest
     */
    holidaySicknessRequestsPostSicknessRequest: (
      query: HolidaySicknessRequestsPostSicknessRequestParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostSicknessRequest`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  getSicknessRequests = {
    /**
     * No description
     *
     * @tags HolidaySicknessRequests
     * @name HolidaySicknessRequestsGetSicknessRequests
     * @request GET:/GetSicknessRequests
     */
    holidaySicknessRequestsGetSicknessRequests: (params: RequestParams = {}) =>
      this.request<SicknessRequest[], any>({
        path: `/GetSicknessRequests`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  getSicknessRequestsForSpecificUser = {
    /**
     * No description
     *
     * @tags HolidaySicknessRequests
     * @name HolidaySicknessRequestsGetSicknessRequestsForSpecificUser
     * @request GET:/GetSicknessRequestsForSpecificUser
     */
    holidaySicknessRequestsGetSicknessRequestsForSpecificUser: (
      params: RequestParams = {},
    ) =>
      this.request<SicknessRequest[], any>({
        path: `/GetSicknessRequestsForSpecificUser`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  approveSicknessRequest = {
    /**
     * No description
     *
     * @tags HolidaySicknessRequests
     * @name HolidaySicknessRequestsApproveSicknessRequest
     * @request POST:/ApproveSicknessRequest
     */
    holidaySicknessRequestsApproveSicknessRequest: (
      query: HolidaySicknessRequestsApproveSicknessRequestParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/ApproveSicknessRequest`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  denySicknessRequest = {
    /**
     * No description
     *
     * @tags HolidaySicknessRequests
     * @name HolidaySicknessRequestsDenySicknessRequest
     * @request POST:/DenySicknessRequest
     */
    holidaySicknessRequestsDenySicknessRequest: (
      query: HolidaySicknessRequestsDenySicknessRequestParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/DenySicknessRequest`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  getApprovedHolidaysReadyToBeUsed = {
    /**
     * No description
     *
     * @tags HolidaySicknessRequests
     * @name HolidaySicknessRequestsGetApprovedHolidaysReadyToBeUsed
     * @request GET:/GetApprovedHolidaysReadyToBeUsed
     */
    holidaySicknessRequestsGetApprovedHolidaysReadyToBeUsed: (
      params: RequestParams = {},
    ) =>
      this.request<HolidayRequest[], any>({
        path: `/GetApprovedHolidaysReadyToBeUsed`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  postHolidayTransfer = {
    /**
     * No description
     *
     * @tags HolidayTransferRequests
     * @name HolidayTransferRequestsPostHolidayTransfer
     * @request POST:/PostHolidayTransfer
     */
    holidayTransferRequestsPostHolidayTransfer: (
      query: HolidayTransferRequestsPostHolidayTransferParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostHolidayTransfer`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  getHolidayTransferRequests = {
    /**
     * No description
     *
     * @tags HolidayTransferRequests
     * @name HolidayTransferRequestsGetHolidayTransferRequests
     * @request GET:/GetHolidayTransferRequests
     */
    holidayTransferRequestsGetHolidayTransferRequests: (
      params: RequestParams = {},
    ) =>
      this.request<HolidayTransferRequest[], any>({
        path: `/GetHolidayTransferRequests`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  login = {
    /**
     * No description
     *
     * @tags Login
     * @name LoginLogin
     * @request POST:/Login
     */
    loginLogin: (data: LoginRequest, params: RequestParams = {}) =>
      this.request<LoginResponse, any>({
        path: `/Login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),
  };
  getNext4UpcomingHolidays = {
    /**
     * No description
     *
     * @tags PublicHolidayQueries
     * @name PublicHolidayQueriesGetNext4UpcomingHolidays
     * @request GET:/GetNext4UpcomingHolidays
     */
    publicHolidayQueriesGetNext4UpcomingHolidays: (
      params: RequestParams = {},
    ) =>
      this.request<PublicHolidays[], any>({
        path: `/GetNext4UpcomingHolidays`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  getAllPublicHolidays = {
    /**
     * No description
     *
     * @tags PublicHolidayQueries
     * @name PublicHolidayQueriesGetAllPublicHolidays
     * @request GET:/GetAllPublicHolidays
     */
    publicHolidayQueriesGetAllPublicHolidays: (params: RequestParams = {}) =>
      this.request<PublicHolidays[], any>({
        path: `/GetAllPublicHolidays`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  getSystemSettingsCurrentlyInUse = {
    /**
     * No description
     *
     * @tags SystemSettingQueries
     * @name SystemSettingQueriesGetSystemSettingsCurrentlyInUse
     * @request GET:/GetSystemSettingsCurrentlyInUse
     */
    systemSettingQueriesGetSystemSettingsCurrentlyInUse: (
      params: RequestParams = {},
    ) =>
      this.request<SystemSettings, any>({
        path: `/GetSystemSettingsCurrentlyInUse`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  getAllSystemSettings = {
    /**
     * No description
     *
     * @tags SystemSettingQueries
     * @name SystemSettingQueriesGetAllSystemSettings
     * @request GET:/GetAllSystemSettings
     */
    systemSettingQueriesGetAllSystemSettings: (params: RequestParams = {}) =>
      this.request<SystemSettings[], any>({
        path: `/GetAllSystemSettings`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  postSystemSetting = {
    /**
     * No description
     *
     * @tags SystemSettingQueries
     * @name SystemSettingQueriesPostSystemSetting
     * @request POST:/PostSystemSetting
     */
    systemSettingQueriesPostSystemSetting: (
      query: SystemSettingQueriesPostSystemSettingParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostSystemSetting`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  postSystemSettingWithAChangedParameter = {
    /**
     * No description
     *
     * @tags SystemSettingQueries
     * @name SystemSettingQueriesPostSystemSettingWithAChangedParameter
     * @request POST:/PostSystemSettingWithAChangedParameter
     */
    systemSettingQueriesPostSystemSettingWithAChangedParameter: (
      query: SystemSettingQueriesPostSystemSettingWithAChangedParameterParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostSystemSettingWithAChangedParameter`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  getSystemSettingLogs = {
    /**
     * No description
     *
     * @tags SystemSettingsLogsQueries
     * @name SystemSettingsLogsQueriesGetSystemSettingLogs
     * @request GET:/GetSystemSettingLogs
     */
    systemSettingsLogsQueriesGetSystemSettingLogs: (
      params: RequestParams = {},
    ) =>
      this.request<SystemSettingsLogs[], any>({
        path: `/GetSystemSettingLogs`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  postSystemSettingLog = {
    /**
     * No description
     *
     * @tags SystemSettingsLogsQueries
     * @name SystemSettingsLogsQueriesPostSystemSettingLog
     * @request POST:/PostSystemSettingLog
     */
    systemSettingsLogsQueriesPostSystemSettingLog: (
      query: SystemSettingsLogsQueriesPostSystemSettingLogParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostSystemSettingLog`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  postWorkingSchedule = {
    /**
     * No description
     *
     * @tags WorkingScheduleQueries
     * @name WorkingScheduleQueriesPostWorkingSchedule
     * @request POST:/PostWorkingSchedule
     */
    workingScheduleQueriesPostWorkingSchedule: (
      query: WorkingScheduleQueriesPostWorkingScheduleParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostWorkingSchedule`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  getWorkingScheduleForUser = {
    /**
     * No description
     *
     * @tags WorkingScheduleQueries
     * @name WorkingScheduleQueriesGetWorkingScheduleForUser
     * @request GET:/GetWorkingScheduleForUser
     */
    workingScheduleQueriesGetWorkingScheduleForUser: (
      params: RequestParams = {},
    ) =>
      this.request<WorkingSchedule, any>({
        path: `/GetWorkingScheduleForUser`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  getAllAccountants = {
    /**
     * No description
     *
     * @tags AccountantQueries
     * @name AccountantQueriesGetAllAccountants
     * @request GET:/GetAllAccountants
     */
    accountantQueriesGetAllAccountants: (params: RequestParams = {}) =>
      this.request<Accountant[], any>({
        path: `/GetAllAccountants`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  postAccountant = {
    /**
     * No description
     *
     * @tags AccountantQueries
     * @name AccountantQueriesPostAccountant
     * @request POST:/PostAccountant
     */
    accountantQueriesPostAccountant: (
      query: AccountantQueriesPostAccountantParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostAccountant`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  deleteAccountant = {
    /**
     * No description
     *
     * @tags AccountantQueries
     * @name AccountantQueriesDeleteAccountant
     * @request DELETE:/DeleteAccountant
     */
    accountantQueriesDeleteAccountant: (
      query: AccountantQueriesDeleteAccountantParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/DeleteAccountant`,
        method: "DELETE",
        query: query,
        ...params,
      }),
  };
  editAccountant = {
    /**
     * No description
     *
     * @tags AccountantQueries
     * @name AccountantQueriesEditAccountant
     * @request PUT:/EditAccountant
     */
    accountantQueriesEditAccountant: (
      query: AccountantQueriesEditAccountantParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/EditAccountant`,
        method: "PUT",
        query: query,
        ...params,
      }),
  };
  getAllEmployees = {
    /**
     * No description
     *
     * @tags EmployeeQueries
     * @name EmployeeQueriesGetAllEmployees
     * @request GET:/GetAllEmployees
     */
    employeeQueriesGetAllEmployees: (params: RequestParams = {}) =>
      this.request<Employee[], any>({
        path: `/GetAllEmployees`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  postEmployee = {
    /**
     * No description
     *
     * @tags EmployeeQueries
     * @name EmployeeQueriesPostEmployee
     * @request POST:/PostEmployee
     */
    employeeQueriesPostEmployee: (
      query: EmployeeQueriesPostEmployeeParams = {},
      params: RequestParams = {},
    ) =>
      this.request<Employee, any>({
        path: `/PostEmployee`,
        method: "POST",
        query: query,
        format: "json",
        ...params,
      }),
  };
  deleteEmployee = {
    /**
     * No description
     *
     * @tags EmployeeQueries
     * @name EmployeeQueriesDeleteEmployee
     * @request DELETE:/DeleteEmployee
     */
    employeeQueriesDeleteEmployee: (
      query: EmployeeQueriesDeleteEmployeeParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/DeleteEmployee`,
        method: "DELETE",
        query: query,
        ...params,
      }),
  };
  editEmployee = {
    /**
     * No description
     *
     * @tags EmployeeQueries
     * @name EmployeeQueriesEditEmployee
     * @request PUT:/EditEmployee
     */
    employeeQueriesEditEmployee: (
      query: EmployeeQueriesEditEmployeeParams = {},
      params: RequestParams = {},
    ) =>
      this.request<Employee, any>({
        path: `/EditEmployee`,
        method: "PUT",
        query: query,
        format: "json",
        ...params,
      }),
  };
  findEmployeeById = {
    /**
     * No description
     *
     * @tags EmployeeQueries
     * @name EmployeeQueriesFindEmployeeById
     * @request GET:/FindEmployeeById
     */
    employeeQueriesFindEmployeeById: (
      query: EmployeeQueriesFindEmployeeByIdParams = {},
      params: RequestParams = {},
    ) =>
      this.request<boolean, any>({
        path: `/FindEmployeeById`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),
  };
  createHolidayRequest = {
    /**
     * No description
     *
     * @tags HolidayRequestQueries
     * @name HolidayRequestQueriesCreateHolidayRequest
     * @request POST:/CreateHolidayRequest
     */
    holidayRequestQueriesCreateHolidayRequest: (
      query: HolidayRequestQueriesCreateHolidayRequestParams = {},
      params: RequestParams = {},
    ) =>
      this.request<Blob, any>({
        path: `/CreateHolidayRequest`,
        method: "POST",
        query: query,
        ...params,
      }),
  };
  getHolidayRequests = {
    /**
     * No description
     *
     * @tags HolidayRequestQueries
     * @name HolidayRequestQueriesGetHolidayRequests
     * @request GET:/GetHolidayRequests
     */
    holidayRequestQueriesGetHolidayRequests: (params: RequestParams = {}) =>
      this.request<HolidayRequest[], any>({
        path: `/GetHolidayRequests`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  approveHolidayRequest = {
    /**
     * No description
     *
     * @tags HolidayRequestQueries
     * @name HolidayRequestQueriesApproveHolidayRequest
     * @request PUT:/ApproveHolidayRequest
     */
    holidayRequestQueriesApproveHolidayRequest: (
      query: HolidayRequestQueriesApproveHolidayRequestParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/ApproveHolidayRequest`,
        method: "PUT",
        query: query,
        ...params,
      }),
  };
  declineHolidayRequest = {
    /**
     * No description
     *
     * @tags HolidayRequestQueries
     * @name HolidayRequestQueriesDeclineHolidayRequest
     * @request PUT:/DeclineHolidayRequest
     */
    holidayRequestQueriesDeclineHolidayRequest: (
      query: HolidayRequestQueriesDeclineHolidayRequestParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/DeclineHolidayRequest`,
        method: "PUT",
        query: query,
        ...params,
      }),
  };
  getHolidayRequestsForUser = {
    /**
     * No description
     *
     * @tags HolidayRequestQueries
     * @name HolidayRequestQueriesGetHolidayRequestsForUser
     * @request GET:/GetHolidayRequestsForUser
     */
    holidayRequestQueriesGetHolidayRequestsForUser: (
      params: RequestParams = {},
    ) =>
      this.request<HolidayRequest[], any>({
        path: `/GetHolidayRequestsForUser`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  assignHolidayToEveryone = {
    /**
     * No description
     *
     * @tags HolidayRequestQueries
     * @name HolidayRequestQueriesAssignHolidayToEveryone
     * @request POST:/AssignHolidayToEveryone
     */
    holidayRequestQueriesAssignHolidayToEveryone: (
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/AssignHolidayToEveryone`,
        method: "POST",
        ...params,
      }),
  };
}
export const api = new Api({
  baseApiParams: {
    secure: true,
  },

  securityWorker: () => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      return {};
    }

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  },
});