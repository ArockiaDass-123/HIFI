export const metadata = {
  title: "HIFI Pay | Verification Email Preview",
};

export default function VerificationEmailPreview() {
  return (
    <main style={{ minHeight: "100vh", background: "#f3f4f6", padding: "40px 20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", background: "#ffffff", border: "1px solid #e5e9eb", borderRadius: 8, overflow: "hidden" }}>
        <div style={{ padding: "32px 40px 24px", borderBottom: "1px solid #e5e9eb" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#111012", letterSpacing: "-0.5px" }}>HIFI <span style={{ fontWeight: 400 }}>Pay</span></div>
        </div>
        <div style={{ padding: "32px 40px" }}>
          <p style={{ margin: "0 0 16px", fontSize: 14, lineHeight: "22px", color: "#252c32" }}>Hi,</p>
          <p style={{ margin: "0 0 24px", fontSize: 14, lineHeight: "22px", color: "#252c32" }}>
            Thanks for getting started with HIFI Pay. Use the verification code below to confirm your email address.
          </p>
          <div style={{ margin: "0 0 24px", padding: "20px", background: "#f6f8f9", borderRadius: 8, textAlign: "center" }}>
            <div style={{ fontSize: 12, color: "#6a7781", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Verification code</div>
            <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "0.2em", color: "#111012" }}>123456</div>
          </div>
          <p style={{ margin: "0 0 16px", fontSize: 12, lineHeight: "20px", color: "#4b5563" }}>
            By continuing, you agree to the HIFI Pay <span style={{ color: "#6200ee" }}>Terms of Service</span> and <span style={{ color: "#6200ee" }}>Authorization Agreement</span>.
          </p>
          <p style={{ margin: 0, fontSize: 12, lineHeight: "20px", color: "#6a7781" }}>
            If you didn’t request this email, you can safely ignore it.
          </p>
        </div>
        <div style={{ padding: "20px 40px", background: "#f9f9f7", borderTop: "1px solid #e5e9eb" }}>
          <p style={{ margin: 0, fontSize: 8, lineHeight: "14px", color: "#6a7781" }}>
            HIFI Bridge Inc. Demo email preview. This template is for layout/reference only and is not connected to a live mail service.
          </p>
        </div>
      </div>
    </main>
  );
}
