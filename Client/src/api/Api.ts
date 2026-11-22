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

export interface LoginResponse {
  token?: string;
  role?: string;
}

export interface LoginRequest {
  username?: string;
  password?: string;
}

export interface Accountant {
  id?: string;
  name?: string;
  passwordHash?: string;
  email?: string;
}

export interface Employee {
  id?: string;
  name?: string;
  passwordHash?: string;
  email?: string;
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
  /** @format decimal */
  requestedHours?: number;
  status?: string;
  /** @format date */
  createdAtUtc?: string;
  employee?: Employee;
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
  /** @format decimal */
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
  getSystemSettings = {
    /**
     * No description
     *
     * @tags SystemSettingQueries
     * @name SystemSettingQueriesGetSystemSettings
     * @request GET:/GetSystemSettings
     */
    systemSettingQueriesGetSystemSettings: (params: RequestParams = {}) =>
      this.request<void, any>({
        path: `/GetSystemSettings`,
        method: "GET",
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
      this.request<void, any>({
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
