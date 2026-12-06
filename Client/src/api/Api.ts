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

export interface LoginResponse {
  token?: string;
  role?: string;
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

export interface SystemSettingChange {
  id?: string;
  changedColumn?: string;
  newValue?: string;
  /** @format date */
  effectiveFrom?: string;
}

export interface SystemSettings {
  id?: string;
  /** @format double */
  week1To5MonthlyEarnings?: number;
  week1To5EarningPeriodStartDate?: string;
  week1To5EarningPeriodEndDate?: string;
  week1To5UsuagePeriodStartDate?: string;
  week1To5UsuagePeriodEndDate?: string;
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
  week6UsuagePeriodStartDate?: string;
  week6UsuagePeriodEndDate?: string;
  /** @format date */
  effectiveFrom?: string;
}

export interface Accountant {
  id?: string;
  name?: string;
  passwordHash?: string;
  email?: string;
}

export interface AdminQueriesPostAdminParams {
  Id?: string;
  Name?: string;
  PasswordHash?: string;
  Email?: string;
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

export interface SystemSettingChangeQueriesPostSystemSettingChangeParams {
  Id?: string;
  ChangedColumn?: string;
  NewValue?: string;
  /** @format date */
  EffectiveFrom?: string;
}

export interface SystemSettingQueriesPostSystemSettingParams {
  Id?: string;
  /** @format double */
  Week1To5MonthlyEarnings?: number;
  Week1To5EarningPeriodStartDate?: string;
  Week1To5EarningPeriodEndDate?: string;
  Week1To5UsuagePeriodStartDate?: string;
  Week1To5UsuagePeriodEndDate?: string;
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
  Week6UsuagePeriodStartDate?: string;
  Week6UsuagePeriodEndDate?: string;
  /** @format date */
  EffectiveFrom?: string;
}

export interface SystemSettingQueriesPostSystemSettingWithAChangedParameterParams {
  parameterName?: string;
  parameterValue?: string;
  effectiveFrom?: string;
}

export interface AccountantQueriesPostAccountantParams {
  Id?: string;
  Name?: string;
  PasswordHash?: string;
  Email?: string;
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
  Id?: string;
  Name?: string;
  PasswordHash?: string;
  Email?: string;
}

export interface EmployeeQueriesDeleteEmployeeParams {
  employeeId?: string;
}

export interface EmployeeQueriesEditEmployeeParams {
  employeeId?: string;
  newUsername?: string;
  newPassword?: string;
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
  public baseUrl: string = "http://localhost:5000";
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
 * @baseUrl http://localhost:5000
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
  getSystemSettingChanges = {
    /**
     * No description
     *
     * @tags SystemSettingChangeQueries
     * @name SystemSettingChangeQueriesGetSystemSettingChanges
     * @request GET:/GetSystemSettingChanges
     */
    systemSettingChangeQueriesGetSystemSettingChanges: (
      params: RequestParams = {},
    ) =>
      this.request<SystemSettingChange[], any>({
        path: `/GetSystemSettingChanges`,
        method: "GET",
        format: "json",
        ...params,
      }),
  };
  postSystemSettingChange = {
    /**
     * No description
     *
     * @tags SystemSettingChangeQueries
     * @name SystemSettingChangeQueriesPostSystemSettingChange
     * @request POST:/PostSystemSettingChange
     */
    systemSettingChangeQueriesPostSystemSettingChange: (
      query: SystemSettingChangeQueriesPostSystemSettingChangeParams = {},
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/PostSystemSettingChange`,
        method: "POST",
        query: query,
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
      this.request<void, any>({
        path: `/PostEmployee`,
        method: "POST",
        query: query,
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
      this.request<void, any>({
        path: `/EditEmployee`,
        method: "PUT",
        query: query,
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