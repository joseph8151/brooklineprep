// 사이트에 실제로 쓰인 글자만 담은 경량 폰트(서브셋) 생성 — 실행: npm run fonts
//
// - src/ 안의 모든 .ts/.tsx 파일에서 글자를 모아 Pretendard · Noto Serif KR 서브셋을 만듭니다.
// - 결과: public/fonts/*.woff2 (저장소에 커밋). 문구를 크게 바꾼 뒤 다시 실행하세요.
// - 서브셋에 없는 글자는 기존 유니코드 분할 폰트(@fontsource, pretendard)로 자동 대체되므로
//   다시 실행하지 않아도 화면이 깨지지는 않습니다.
// - Noto Serif KR 원본(약 23MB)은 처음 실행 시 Google Fonts GitHub에서 내려받아 캐시합니다.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cacheDir = path.join(root, "node_modules", ".cache", "fonts");
const outDir = path.join(root, "public", "fonts");
mkdirSync(cacheDir, { recursive: true });
mkdirSync(outDir, { recursive: true });

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(tsx?|css)$/.test(f) ? [p] : [];
  });
}

const chars = new Set();
for (const f of walk(path.join(root, "src"))) for (const ch of readFileSync(f, "utf8")) chars.add(ch);
for (let c = 0x20; c <= 0x7e; c++) chars.add(String.fromCharCode(c)); // 영문 · 숫자 · 기호 전체
for (const ch of "·–—‘’“”…→←↑↓○●◆◇※₩、。「」") chars.add(ch);
const text = [...chars].filter((c) => c.codePointAt(0) >= 0x20).join("");
const hangul = [...text].filter((c) => /[가-힣]/.test(c)).length;
console.log(`글자 수: ${text.length} (한글 음절 ${hangul})`);

async function getNotoSource() {
  const file = path.join(cacheDir, "NotoSerifKR[wght].ttf");
  if (!existsSync(file)) {
    const url = "https://raw.githubusercontent.com/google/fonts/main/ofl/notoserifkr/NotoSerifKR%5Bwght%5D.ttf";
    console.log("Noto Serif KR 원본 내려받는 중…");
    const res = await fetch(url);
    if (!res.ok) throw new Error(`다운로드 실패: ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return readFileSync(file);
}

const jobs = [
  {
    out: "noto-serif-kr-700-subset.woff2",
    source: await getNotoSource(),
    axes: { wght: 700 },
  },
  {
    out: "pretendard-subset.woff2",
    source: readFileSync(path.join(root, "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2")),
    axes: { wght: { min: 400, max: 700 } },
  },
];

for (const job of jobs) {
  const buf = await subsetFont(job.source, text, { targetFormat: "woff2", variationAxes: job.axes });
  writeFileSync(path.join(outDir, job.out), buf);
  console.log(`public/fonts/${job.out}: ${(buf.length / 1024).toFixed(0)} KB`);
}
