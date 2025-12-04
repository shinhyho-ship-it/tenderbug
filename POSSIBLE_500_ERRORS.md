# 500 Internal Server Error 가능한 원인 목록

## 1. 환경 변수 문제
- **원인**: `SAM_API_KEY`가 `.env.local`에 없거나 잘못 설정됨
- **위치**: `app/api/tenders/route.ts:14-20`
- **증상**: "SAM_API_KEY environment variable is not set" 에러 반환

## 2. 캐시 키 생성 에러
- **원인**: `generateCacheKey()` 함수에서 JSON.stringify 실패 또는 날짜 생성 실패
- **위치**: `app/api/tenders/route.ts:50`, `lib/cache.ts:36-56`
- **가능성**: 낮음 (하지만 날짜 생성 시 타임존 문제 가능)

## 3. 캐시 읽기 에러 (수정됨)
- **원인**: `getCachedData()` 함수에서 파일 캐시 읽기 실패
- **위치**: `app/api/tenders/route.ts:51`, `lib/cache.ts:64-105`
- **상태**: 이미 try-catch로 보호됨, null 반환하도록 수정됨

## 4. 날짜 변환 에러
- **원인**: `convertToSAMDateFormat()` 함수에서 날짜 파싱 실패
- **위치**: `app/api/tenders/route.ts:64-73, 79-103`
- **가능성**: `postedFrom`이 잘못된 형식이거나 `new Date()` 실패
- **현재 상태**: try-catch로 보호되어 400 에러 반환 (500 아님)

## 5. SAM.gov API 호출 실패
- **원인**: `fetch()` 호출 자체가 실패 (네트워크 에러, 타임아웃 등)
- **위치**: `app/api/tenders/route.ts:130-135`
- **가능성**: 네트워크 문제, DNS 실패, 타임아웃
- **현재 상태**: try-catch로 보호되어 500 에러 반환

## 6. JSON 파싱 에러
- **원인**: SAM.gov API 응답이 유효한 JSON이 아님
- **위치**: `app/api/tenders/route.ts:166`
- **가능성**: API가 HTML 에러 페이지나 빈 응답 반환
- **현재 상태**: try-catch로 보호되어 500 에러 반환

## 7. 데이터 변환 중 에러
- **원인**: `opportunities.map()` 내부에서 데이터 변환 중 예상치 못한 에러
- **위치**: `app/api/tenders/route.ts:244-514`
- **가능성**: 
  - `opp` 객체가 null/undefined
  - 중첩 객체 접근 시 null 참조
  - 문자열 메서드 호출 시 타입 불일치
- **현재 상태**: try-catch로 보호되어 500 에러 반환

## 8. 캐시 쓰기 에러
- **원인**: `setCachedData()` 함수에서 파일 캐시 쓰기 실패
- **위치**: `app/api/tenders/route.ts:526`
- **가능성**: 파일 시스템 권한 문제, 디스크 공간 부족
- **현재 상태**: await되어 있지만, 에러가 throw되면 500 에러 발생 가능

## 9. NextResponse.json() 에러
- **원인**: 응답 데이터가 너무 크거나 직렬화 불가능한 객체 포함
- **위치**: `app/api/tenders/route.ts:528-533, 55-60`
- **가능성**: 순환 참조, BigInt, Symbol 등 직렬화 불가능한 타입
- **현재 상태**: try-catch로 보호되어 500 에러 반환

## 10. 모듈 import 에러
- **원인**: `@/lib/cache` 또는 `@/types/tender` 모듈 로드 실패
- **위치**: `app/api/tenders/route.ts:1-3`
- **가능성**: 빌드 후 모듈 경로 문제, 타입 정의 누락
- **현재 상태**: 빌드 시점에 감지됨

## 11. 비동기 처리 에러
- **원인**: `await` 없이 Promise를 사용하거나, Promise rejection 미처리
- **위치**: 전체 파일
- **가능성**: `clearExpiredCache()`는 .catch()로 처리됨
- **현재 상태**: 대부분 await로 처리됨

## 12. 메모리 부족
- **원인**: 대량의 데이터 처리 시 메모리 부족
- **위치**: `app/api/tenders/route.ts:244-514` (map 함수)
- **가능성**: 매우 많은 opportunities 반환 시
- **현재 상태**: limit이 10으로 제한되어 있음

## 가장 가능성 높은 원인 (우선순위)

1. **데이터 변환 중 에러 (#7)**: `opportunities.map()` 내부에서 null/undefined 접근
2. **캐시 쓰기 에러 (#8)**: `setCachedData()`가 await되어 있어 에러 전파 가능
3. **JSON 파싱 에러 (#6)**: SAM.gov API가 예상치 못한 형식 반환
4. **SAM.gov API 호출 실패 (#5)**: 네트워크 문제 또는 타임아웃

## 디버깅 방법

1. 서버 콘솔 로그 확인: `console.error("Error fetching tenders:", error)` 메시지 확인
2. 네트워크 탭에서 실제 API 응답 확인
3. `.env.local` 파일에서 `SAM_API_KEY` 확인
4. `DEBUG_SAM_API=true` 설정 후 상세 로그 확인


