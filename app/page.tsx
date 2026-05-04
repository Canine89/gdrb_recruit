type IconName =
  | "megaphone"
  | "video"
  | "people"
  | "compass"
  | "book"
  | "wand"
  | "calendar"
  | "star"
  | "laptop"
  | "coffee"
  | "trophy"
  | "envelope"
  | "handshake"
  | "check"
  | "arrow"
  | "rabbit";

function SpriteIcon({
  name,
  className = ""
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <img
      className={`sprite ${className}`}
      src={`/icons/${name}.png`}
      alt=""
      aria-hidden
    />
  );
}

const navLinks = [
  { label: "회사", href: "#about" },
  { label: "모집", href: "#roles" },
  { label: "업무", href: "#work" },
  { label: "복지", href: "#benefits" },
  { label: "절차", href: "#process" }
];

const roleHighlights = [
  { label: "모집 포지션", value: "편집자 · 팀장 · 마케터" },
  { label: "공통 톤", value: "책과 콘텐츠를 함께 키울 동료" },
  { label: "접수처", value: "rabbit@goldenrabbit.co.kr" }
];

const roles = [
  {
    icon: "book",
    title: "인문팀 경제경영 기획편집자",
    meta: "3년차 이상 경력자",
    text: "경제경영서, 특히 재테크 분야에 관심과 경험이 있고 문장과 논리를 끝까지 다듬는 편집자를 찾습니다.",
    chips: ["경제경영", "재테크 감각", "문장·논리"]
  },
  {
    icon: "compass",
    title: "마케팅팀 팀장",
    meta: "영상 콘텐츠 개발·운영 경험",
    text: "릴스, 쇼츠, 긴 영상까지 콘텐츠를 만들고 브랜드 채널을 키우며 팀에 방향과 맥락을 제시할 리더를 찾습니다.",
    chips: ["팀 리딩", "영상 콘텐츠", "채널 성장"]
  },
  {
    icon: "megaphone",
    title: "북마케터",
    meta: "3년 이상 경력자",
    text: "도서 마케팅 전략, 서점·고객 커뮤니케이션, 짧은 영상 콘텐츠와 채널 운영을 함께 맡을 마케터를 찾습니다.",
    chips: ["도서 마케팅", "콘텐츠 설계", "실행력"]
  }
] satisfies {
  icon: IconName;
  title: string;
  meta: string;
  text: string;
  chips: string[];
}[];

const workItems = [
  {
    icon: "book",
    title: "경제경영 도서 기획·편집",
    text: "재테크를 포함한 경제경영서를 기획하고 문장, 카피, 논리를 촘촘하게 다듬습니다."
  },
  {
    icon: "megaphone",
    title: "도서 마케팅 전략",
    text: "도서별 목표를 세우고 서점, 홈페이지, 카페 등 독자 접점에서 성과를 만듭니다."
  },
  {
    icon: "video",
    title: "영상·브랜드 채널",
    text: "릴스와 쇼츠를 포함한 콘텐츠를 만들고 인스타그램, 블로그, 홈페이지를 함께 키웁니다."
  },
  {
    icon: "people",
    title: "팀과 함께 성장",
    text: "솔직하게 소통하고 반대 의견도 나누며, 팀이 더 좋은 결론에 닿도록 협업합니다."
  }
] satisfies { icon: IconName; title: string; text: string }[];

const fitItems = [
  "지시를 기다리기보다 스스로 일을 찾고 해결하는 분",
  "문장, 카피, 보도자료, 콘텐츠의 디테일에 예민한 분",
  "세상의 여러 장면을 책과 콘텐츠의 재료로 받아들이는 분",
  "기존 의견과 달라도 근거 있게 반대 의견을 낼 수 있는 분",
  "AI와 새로운 기술, 트렌드를 빠르게 받아들이고 실제로 활용하는 분"
];

const benefits = [
  {
    icon: "calendar",
    title: "지각 없는 출근",
    text: "오전 8시부터 10시 사이 출근해 8시간 근무합니다."
  },
  {
    icon: "star",
    title: "N + 6 연차",
    text: "법정연차 소진 시 최대 6일을 추가로 쉴 수 있습니다."
  },
  {
    icon: "laptop",
    title: "근무 환경",
    text: "서울 마포구 LC TOWER에서 일하며 노트북과 사무용품을 제공합니다."
  },
  {
    icon: "coffee",
    title: "열린 조직 문화",
    text: "회식·야근 강요 없이 자유복장, 자유로운 연차 사용 문화를 지향합니다."
  }
] satisfies { icon: IconName; title: string; text: string }[];

const resumePrompts = [
  "[골든래빗 편집자 지원] 경력_이름",
  "[골든래빗 마케팅팀 팀장 지원] 경력_이름",
  "[골든래빗 북마케터 경력 지원] _ 이름"
];

export default function Home() {
  return (
    <main>
      <header className="site-header" aria-label="주요 이동">
        <a className="brand" href="#top" aria-label="골든래빗 채용 홈">
          <span className="brand-mark" aria-hidden>
            <SpriteIcon name="rabbit" />
          </span>
          <span>GoldenRabbit</span>
        </a>
        <nav>
          {navLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="button secondary small" href="#apply">
            준비물
          </a>
          <a className="button primary small" href="mailto:rabbit@goldenrabbit.co.kr">
            지원하기
          </a>
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow">골든래빗 동료 모집</p>
          <h1 id="hero-title">책을 함께 만들어 나갈 동료를 찾습니다</h1>
          <p className="hero-copy">
            경제경영 도서를 기획할 편집자, 콘텐츠와 채널을 이끌 마케팅팀 팀장,
            책의 가치를 독자에게 연결할 북마케터를 함께 모십니다.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="mailto:rabbit@goldenrabbit.co.kr">
              지원 메일 보내기
              <SpriteIcon name="arrow" className="button-sprite" />
            </a>
            <a className="button secondary" href="#apply">
              준비물 보기
            </a>
          </div>
        </div>
      </section>

      <section className="quick-info" aria-label="모집 요약">
        <div className="quick-info-inner">
          {roleHighlights.map((item) => (
            <div className="info-pill" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="section roles-section" id="roles">
        <div className="section-heading">
          <p className="eyebrow">Open roles</p>
          <h2>세 명의 동료를 구해요</h2>
          <p>
            편집, 마케팅 리딩, 북마케팅 실행까지. 각자의 전문성은 다르지만
            목표는 같습니다. <br/> 더 좋은 책을 만들고 더 많은 독자에게 닿게 하는 일입니다.
          </p>
        </div>
        <div className="role-grid">
          {roles.map((role) => (
            <article className="role-card" key={role.title}>
              <SpriteIcon name={role.icon} className="role-sprite" />
              <p className="role-meta">{role.meta}</p>
              <h3>{role.title}</h3>
              <p>{role.text}</p>
              <div className="chip-row" aria-label={`${role.title} 핵심 키워드`}>
                {role.chips.map((chip) => (
                  <span key={chip}>{chip}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="section-copy">
          <p className="eyebrow">About us</p>
          <h2>더 나은 책을 <br/>만드는 사람들</h2>
          <p>
            골든래빗은 2020년 설립 이후 독자와 저자와 회사에 더 나은 가치를
            제공한다는 기준으로 책을 만들어왔습니다. 차별화된 기획력과 실행력으로
            세종도서 선정작과 베스트셀러를 꾸준히 선보였습니다.
          </p>
          <p>
            2026년 5월 현재 IT 전문서와 활용서, 경제경영, 취미, 학습 만화
            시리즈를 넓혀가고 있습니다. 이제 함께 문화를 만들고 독자에게 더
            나은 가치를 전할 편집자와 마케터를 찾습니다.
          </p>
        </div>
        <div className="warm-panel" aria-hidden>
          <SpriteIcon name="book" className="panel-sprite" />
          <strong>편집과 마케팅이 <br/>같이 자라는 팀</strong>
          <span>도서, 콘텐츠, 브랜드 채널을 한 방향으로 연결합니다.</span>
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-heading">
          <p className="eyebrow">What you will do</p>
          <h2>함께 이런 일을 해요</h2>
          <p>
            좋은 책을 기획하고, 문장과 메시지를 다듬고, 콘텐츠와 채널을 통해
            독자에게 닿게 만드는 일을 함께합니다.
          </p>
        </div>
        <div className="work-grid">
          {workItems.map((item) => {
            return (
              <article className="work-card" key={item.title}>
                <div className="icon-bubble">
                  <SpriteIcon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="split section" id="fit">
        <div className="play-box">
          <SpriteIcon name="wand" className="panel-sprite" />
          <h2>능동적이고 솔직한 사람</h2>
          <p>
            편집자든 마케터든 주체적으로 생각하고, 과정과 결론을 논리적으로
            만들고, 팀과 솔직하게 의견을 나누는 분을 기다립니다.
          </p>
        </div>
        <div className="check-list">
          <p className="eyebrow">Who we need</p>
          <h2>이런 분과 함께하고 싶어요</h2>
          {fitItems.map((item) => (
            <div className="check-row" key={item}>
              <SpriteIcon name="check" className="check-icon" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="benefits">
        <div className="section-heading">
          <p className="eyebrow">Work style</p>
          <h2>일할 땐 프로답게, <br/>쉴 땐 확실하게</h2>
          <p>
            좋은 결과를 만들 수 있도록 장비, 시간, 휴식 제도를 현실적으로 챙깁니다.<br/>
            일부 포지션은 1년 계약 후 정규직 전환 가능 형태도 열려 있습니다.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map((item) => {
            return (
              <article className="benefit-item" key={item.title}>
                <SpriteIcon name={item.icon} className="benefit-sprite" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="section-heading">
          <p className="eyebrow">Hiring process</p>
          <h2>채용은 이렇게 진행해요</h2>
          <p>
            서류 합격자에게만 개별 연락드립니다. <br/> 채용 프로세스는 다음을 참조하세요.
          </p>
        </div>
        <div className="process-card">
          <img
            src="/process.png"
            alt="채용 프로세스: 1차 면접과 과제에서 직무 역량과 협업 방식을 확인하고, 2차 면접과 과제는 상황에 따라 진행합니다."
          />
        </div>
      </section>

      <section className="apply section" id="apply">
        <div>
          <p className="eyebrow">Apply</p>
          <h2>지원 메일은 이렇게 보내주세요</h2>
          <p>
            자유양식 이력서와 자기소개서는 필수입니다. 포트폴리오나 영상 콘텐츠
            등 성과를 보여줄 수 있는 자료가 있다면 함께 보내주세요. 지원하는
            포지션에 맞는 메일 제목으로 보내주시면 됩니다.
          </p>
          <div className="mail-box">
            <SpriteIcon name="envelope" className="mail-sprite" />
            <a href="mailto:rabbit@goldenrabbit.co.kr">
              rabbit@goldenrabbit.co.kr
            </a>
          </div>
        </div>
        <div className="apply-card">
          <SpriteIcon name="trophy" className="apply-sprite" />
          <h3>포지션별 메일 제목</h3>
          <ul>
            {resumePrompts.map((prompt) => (
              <li key={prompt}>{prompt}</li>
            ))}
          </ul>
          <p className="subject">
            접수처: rabbit@goldenrabbit.co.kr
          </p>
          <a className="button primary wide" href="mailto:rabbit@goldenrabbit.co.kr">
            지금 지원하기
            <SpriteIcon name="handshake" className="button-sprite" />
          </a>
        </div>
      </section>
    </main>
  );
}
