const DEFAULT_SITE_URL = "https://ai-school.silronomu.com";

export const OFFICIAL_FIRM_URL = "https://xn--2q1bm94d.com";
export const OFFICIAL_FIRM_MEMBERS_URL = `${OFFICIAL_FIRM_URL}/members`;
export const PERSON_INDUSTRIAL_SAFETY_BLOG_URL = "https://sanjae.silronomu.com/";
export const PERSON_INDUSTRIAL_SAFETY_BLOG_LABEL = "산재·산업안전 전문 블로그";
export const PERSON_SAFETY_SITE_URL = "https://safety.silronomu.com/";
export const PERSON_SAFETY_SITE_LABEL = "산업안전 실무 안내";
export const PERSON_DAANGN_LOCAL_PROFILE_URL = "https://www.daangn.com/kr/local-profile/%EB%B0%95%EC%8B%A4%EB%A1%9C-%EA%B3%B5%EC%9D%B8%EB%85%B8%EB%AC%B4%EC%82%AC-1djry21yd15v/";
export const PERSON_DAANGN_LOCAL_PROFILE_LABEL = "당근 비즈프로필";
export const PERSON_DAANGN_LOCAL_PROFILE_PURPOSE = "광주 북구 지역 공개 프로필·문의";
export const PERSON_SILROPANDA_URL = "https://silropanda.com/";
export const PERSON_SILROPANDA_LABEL = "실로판다 전문서비스몰";
export const PERSON_SILROPANDA_PURPOSE = "박실로 노무사의 시간·판단·강의 의뢰, AEO·GEO 강의 포함";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL
).replace(/\/+$/, "");

export const PERSON_ID = "https://silronomu.com/#person";
export const HANDONG_ORGANIZATION_ID = `${OFFICIAL_FIRM_URL}/#organization`;
export const AI_SCHOOL_ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const COURSE_ID = `${SITE_URL}/#course`;

// sameAs is limited to profiles that identify the same person. Independent sites use
// an explicit schema relationship only when that relationship is supported; otherwise
// they remain ordinary navigation and llms.txt links.
export const PERSON_SAME_AS = [
  PERSON_DAANGN_LOCAL_PROFILE_URL,
  "https://blog.naver.com/5215678",
  "https://silronomusa.blogspot.com/",
  "https://www.facebook.com/people/%EB%B0%95%EC%8B%A4%EB%A1%9C/100063776575717/",
  "https://www.instagram.com/silrobag/",
  "https://www.threads.com/@silrobag",
  "https://www.youtube.com/@코딩하는노무사",
  "https://www.linkedin.com/in/%EC%8B%A4%EB%A1%9C-%EB%B0%95-385a1a104",
  "https://github.com/silobust-hash",
  "https://namu.wiki/w/%EB%B0%95%EC%8B%A4%EB%A1%9C%20%EB%85%B8%EB%AC%B4%EC%82%AC",
];
