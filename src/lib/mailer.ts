import { Resend } from "resend";

// Resend HTTP API 기반 발송. RESEND_API_KEY가 없으면(로컬·미설정) 인증 링크를
// 서버 콘솔에 출력해 메일 인프라 없이도 전체 흐름을 검증할 수 있게 한다.
//
// 환경변수: RESEND_API_KEY, EMAIL_FROM(인증된 발신 도메인 주소)
export async function sendVerificationEmail(to: string, verifyUrl: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log(`[mailer] RESEND_API_KEY 미설정 — ${to} 인증 링크: ${verifyUrl}`);
    return;
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "행간 <onboarding@resend.dev>",
    to,
    subject: "[행간] 이메일 인증을 완료해 주세요",
    text: `행간에 오신 것을 환영합니다.\n\n아래 링크를 눌러 이메일 인증을 완료해 주세요. (24시간 유효)\n${verifyUrl}\n\n본인이 가입한 적이 없다면 이 메일을 무시하셔도 됩니다.`,
    html: `
      <div style="font-family:'Noto Serif KR',serif;max-width:480px;margin:0 auto;color:#2e2b26">
        <h2 style="color:#243e30;font-weight:700">행간에 오신 것을 환영합니다</h2>
        <p style="line-height:1.7">아래 버튼을 눌러 이메일 인증을 완료해 주세요. 링크는 24시간 동안 유효합니다.</p>
        <p style="margin:28px 0">
          <a href="${verifyUrl}" style="display:inline-block;background:#243e30;color:#f3f0e8;text-decoration:none;padding:13px 26px;border-radius:12px;font-weight:700">이메일 인증하기</a>
        </p>
        <p style="font-size:13px;color:#9a948a;line-height:1.6">버튼이 동작하지 않으면 다음 주소를 브라우저에 붙여 넣으세요.<br/>${verifyUrl}</p>
        <p style="font-size:13px;color:#9a948a">본인이 가입한 적이 없다면 이 메일을 무시하셔도 됩니다.</p>
      </div>
    `,
  });

  // 발송 실패는 상위(try/catch)에서 처리하도록 throw한다.
  if (error) throw new Error(`Resend 발송 실패: ${error.message}`);
}
