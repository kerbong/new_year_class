// 진급반 번호 매기기 규칙 (화면 정렬, 엑셀 저장, 한글 저장이 모두 같은 규칙을 씀)
// - 일반 학생 → 정원외 관리 학생 순으로 1번부터
// - 전출 예정 학생은 맨 뒤로 빼서 40번부터 (반 인원이 많아 40번을 넘으면 그 다음 번호부터)

export const TRANSFER_START_NUM = 40;

export const isTransferStu = (stu) => String(stu?.note || "").includes("전출");
export const isOutsideStu = (stu) => String(stu?.note || "").includes("정원외");

const backRank = (stu) => (isTransferStu(stu) ? 2 : isOutsideStu(stu) ? 1 : 0);

// 반마다 정원외 → 전출 학생을 맨 뒤로 (나머지 순서는 그대로)
export const pushOutToBack = (classList) =>
  classList.map((cl) =>
    cl
      .map((stu, i) => ({ stu, i }))
      .sort((a, b) => backRank(a.stu) - backRank(b.stu) || a.i - b.i)
      .map(({ stu }) => stu)
  );

// 한 반(이미 pushOutToBack 순서)의 학생별 번호 배열
export const classNumbers = (cl) => {
  const stayCount = cl.filter((stu) => !isTransferStu(stu)).length;
  let num = 0;
  let transferNum = Math.max(TRANSFER_START_NUM, stayCount + 1);
  return cl.map((stu) => (isTransferStu(stu) ? transferNum++ : ++num));
};
