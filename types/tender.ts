export type Tender = {
  noticeId: string;
  solicitationNumber: string;
  title: string;
  postedDate: string;
  responseDeadlineDate?: string;
  region?: string;
  sector?: string;
  uiLink: string;
  summary?: string;
  userSaved?: boolean;
  decision?: "go" | "no-go" | null;
  // Additional fields from SAM.gov API
  isActive?: boolean;
  relatedNotice?: string | string[];
  contractOpportunityType?: string;
  inactiveDates?: string | string[];
  inactivePolicy?: string;
  department?: string;
  subTier?: string;
  majorCommand?: string;
  subCommand1?: string;
  subCommand2?: string;
  subCommand3?: string;
  office?: string;
  classification?: {
    originalSetAside?: string;
    originalSetAsideDescription?: string;
    productServiceCode?: string;
    naicsCode?: string;
    naicsCodes?: string[];
    placeOfPerformance?: {
      state?: string;
      country?: string;
      city?: string;
      zip?: string;
    };
    initiative?: string;
  };
  contactInformation?: {
    name?: string;
    email?: string;
    phone?: string;
    fax?: string;
    address?: string;
    type?: string;
    title?: string;
  };
  attachments?: Array<{
    name?: string;
    url?: string;
    type?: string;
  }>;
  // Raw data for debugging/development
  raw?: any;
};

export type TenderDetails = {
  noticeId: string;
  description: string;
  raw?: any;
};

export type ApiResponse = {
  totalRecords: number;
  limit: number;
  offset: number;
  data: Tender[];
  link?: { rel: string; href: string }[];
};

export type FetchTendersOptions = {
  postedFrom: string; // YYYY-MM-DD format
  postedTo?: string; // YYYY-MM-DD format
  ptype?: string;
  region?: string;
  sector?: string;
  limit?: number;
  offset?: number;
};

