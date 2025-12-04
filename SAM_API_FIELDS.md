# SAM.gov Get Opportunities API v2 - 가능한 필드 목록

이 문서는 SAM.gov Get Opportunities Public API v2 (`/opportunities/v2/search`)에서 얻을 수 있는 모든 필드를 정리합니다.

## 기본 필드 (Basic Fields)

### 식별자 (Identifiers)
- `noticeId` / `noticeID` - 공고 고유 ID
- `solicitationNumber` / `solnum` - 입찰 번호
- `title` - 공고 제목

### 날짜 정보 (Date Information)
- `postedDate` / `publishedDate` - 게시일
- `responseDeadLine` / `responseDeadlineDate` / `rdl` - 응답 마감일
- `inactiveDate` / `inactiveDates` - 비활성화 날짜
- `inactiveFrom` - 비활성화 시작일
- `inactiveTo` - 비활성화 종료일

### 상태 정보 (Status Information)
- `active` / `isActive` - 활성 상태 여부
- `status` - 상태 (예: "active", "Active")
- `inactivePolicy` - 비활성화 정책

### 링크 (Links)
- `uiLink` - 사용자 인터페이스 링크 (SAM.gov 웹사이트)
- `description` - 설명 (URL 또는 텍스트)
- `summary` - 요약

## 계약 기회 유형 (Contract Opportunity Type)
- `ptype` / `contractType` / `opportunityType` / `type` - 계약 기회 유형

## 조직 정보 (Organization Information)

### 부서/기관 (Department/Agency)
- `department` / `agency` / `organization` / `orgName` / `departmentName` / `agencyName` - 부서/기관명
- `fullParentPathName` - 전체 부모 경로명 (예: "DEPT OF DEFENSE.DEPT OF THE NAVY...")
- `fullParentPathCode` - 전체 부모 경로 코드

### 하위 조직 (Sub-organization)
- `subTier` / `subTierCode` - 하위 계층
- `majorCommand` / `command` - 주요 명령부
- `subCommand1` / `subCommand` - 하위 명령부 1
- `subCommand2` - 하위 명령부 2
- `subCommand3` - 하위 명령부 3

### 사무실 (Office)
- `office` / `officeName` - 사무실명
- `officeAddress` - 사무실 주소 객체
  - `officeAddress.city` - 도시
  - `officeAddress.state` - 주/지역
  - `officeAddress.countryCode` - 국가 코드
  - `officeAddress.zip` - 우편번호
  - `officeAddress.streetAddress` - 도로명 주소

## 지역 정보 (Location Information)

### 수행 장소 (Place of Performance)
- `placeOfPerformance` - 수행 장소 객체
  - `placeOfPerformance.state` - 주/지역
  - `placeOfPerformance.country` - 국가 (문자열 또는 객체)
    - `placeOfPerformance.country.code` - 국가 코드
    - `placeOfPerformance.country.name` - 국가명
  - `placeOfPerformance.city` - 도시
  - `placeOfPerformance.zip` - 우편번호

### 지역 코드 (Region/State)
- `state` - 주/지역 (직접 필드)

## 분류 정보 (Classification Information)

### Set Aside
- `typeOfSetAside` / `setAside` / `originalSetAside` / `setAsideCode` - Set Aside 코드
- `typeOfSetAsideDescription` - Set Aside 설명

### 제품/서비스 코드 (Product Service Code)
- `classificationCode` / `productServiceCode` / `psc` / `pscCode` - 제품/서비스 코드

### NAICS 코드
- `naicsCode` / `ncode` - NAICS 코드 (단일)
- `naicsCodes` - NAICS 코드 배열

### 기타 분류
- `initiative` / `initiativeCode` - 이니셔티브

## 연락처 정보 (Contact Information)

### 주요 연락처 (Point of Contact)
- `pointOfContact` - 연락처 배열 또는 객체
  - `pointOfContact[].fullName` / `pointOfContact[].name` - 이름
  - `pointOfContact[].email` / `pointOfContact[].emailAddress` - 이메일
  - `pointOfContact[].phone` / `pointOfContact[].phoneNumber` / `pointOfContact[].telephone` - 전화번호
  - `pointOfContact[].fax` / `pointOfContact[].faxNumber` - 팩스
  - `pointOfContact[].type` - 연락처 유형
  - `pointOfContact[].title` - 직책

### 대체 연락처 필드
- `contact` / `contactInfo` - 연락처 정보 객체
  - `contact.name` / `contact.fullName` / `contact.contactName` - 이름
  - `contact.email` / `contact.emailAddress` - 이메일
  - `contact.phone` / `contact.phoneNumber` / `contact.telephone` - 전화번호
  - `contact.fax` / `contact.faxNumber` - 팩스
  - `contact.address` / `contact.streetAddress` - 주소

## 첨부 파일/링크 (Attachments/Links)

### 첨부 파일
- `attachments` - 첨부 파일 배열
  - `attachments[].name` / `attachments[].fileName` / `attachments[].title` - 파일명
  - `attachments[].url` / `attachments[].link` / `attachments[].href` - URL
  - `attachments[].type` / `attachments[].fileType` / `attachments[].mimeType` - 파일 유형

### 리소스 링크
- `resourceLinks` - 리소스 링크 배열
  - `resourceLinks[].name` / `resourceLinks[].title` - 이름
  - `resourceLinks[].url` / `resourceLinks[].href` / `resourceLinks[].link` - URL
  - `resourceLinks[].type` - 유형

### 추가 정보 링크
- `additionalInfoLink` - 추가 정보 링크 (문자열 또는 객체)
  - `additionalInfoLink.url` / `additionalInfoLink.href` - URL

### 문서
- `documents` - 문서 배열
  - `documents[].name` / `documents[].fileName` / `documents[].title` - 문서명
  - `documents[].url` / `documents[].link` / `documents[].href` - URL
  - `documents[].type` / `documents[].fileType` - 문서 유형

### 링크 배열
- `links` - 링크 배열 (일반적으로 API 엔드포인트 링크 포함)
  - `links[].rel` - 관계 (예: "self")
  - `links[].href` / `links[].url` / `links[].link` - URL
  - `links[].name` / `links[].title` - 이름
  - `links[].type` - 유형

## 관련 공고 (Related Notices)
- `relatedNotice` / `relatedNotices` - 관련 공고 ID
- `parentNoticeId` / `parentNotice` - 부모 공고 ID

## API 응답 구조 (Response Structure)

### 최상위 필드
- `opportunitiesData` - 기회 데이터 배열 (v2 표준)
- `data` - 기회 데이터 배열 (대체 필드명)
- `totalRecords` - 전체 레코드 수
- `limit` - 페이지당 레코드 수
- `offset` - 오프셋
- `links` - 페이지네이션 링크 배열
  - `links[].rel` - 관계 (예: "next", "prev", "self")
  - `links[].href` - 링크 URL

## 참고사항

1. **필드명 변형**: SAM.gov API는 동일한 정보를 여러 필드명으로 제공할 수 있습니다 (예: `noticeId`와 `noticeID`).

2. **데이터 타입**: 일부 필드는 문자열, 객체, 또는 배열로 제공될 수 있습니다 (예: `pointOfContact`는 배열 또는 단일 객체일 수 있음).

3. **선택적 필드**: 대부분의 필드는 선택적(optional)이며, 모든 공고에 포함되지 않을 수 있습니다.

4. **중첩 객체**: 일부 필드는 중첩된 객체 구조를 가집니다 (예: `placeOfPerformance`, `officeAddress`, `pointOfContact`).

5. **API 엔드포인트 링크**: `links` 배열과 일부 `attachments`는 SAM.gov API 엔드포인트를 포함할 수 있으며, 이는 API 키가 필요하므로 사용자에게 직접 제공하면 안 됩니다.

6. **날짜 형식**: API는 다양한 날짜 형식을 사용할 수 있으므로, 변환 로직이 필요할 수 있습니다.

## 현재 코드에서 사용 중인 필드

현재 `app/api/tenders/route.ts`에서 추출하고 있는 필드들:
- ✅ 모든 기본 필드
- ✅ 조직 정보 (부서, 하위 조직, 사무실)
- ✅ 지역 정보 (수행 장소, 주/지역)
- ✅ 분류 정보 (Set Aside, PSC, NAICS)
- ✅ 연락처 정보
- ✅ 첨부 파일/링크 (필터링됨)
- ✅ 관련 공고
- ✅ 상태 정보

## 추가로 확인 가능한 필드 (코드에서 미사용)

다음 필드들은 API 응답에 포함될 수 있지만, 현재 코드에서 명시적으로 추출하지 않습니다:
- `awardDate` - 수주일
- `awardAmount` - 수주 금액
- `contractingOfficeAddress` - 계약 사무실 주소
- `contractingOfficeAgencyId` - 계약 사무실 기관 ID
- `contractingOfficeId` - 계약 사무실 ID
- `funding` - 자금 정보
- `procurementType` - 조달 유형
- `solicitationProcedures` - 입찰 절차
- `contractingActivity` - 계약 활동
- 기타 SAM.gov API 문서에 명시된 추가 필드들


