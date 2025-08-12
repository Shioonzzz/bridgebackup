import { Helmet } from "react-helmet-async";

const PrivacyPolicy = () => {
  const canonical = typeof window !== "undefined" ? window.location.href : "https://flowbridge.app/privacy-policy";
  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Privacy Policy — FlowBridge</title>
        <meta name="description" content="Read FlowBridge's privacy policy and how we handle your data responsibly." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Privacy Policy — FlowBridge" />
        <meta property="og:description" content="How FlowBridge handles your data responsibly." />
      </Helmet>
      <section className="container mx-auto px-6 py-16 max-w-3xl">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-muted-foreground mb-4">
          This is placeholder text for your privacy policy. Replace it with your
          actual policy before going live.
        </p>
        <p className="text-muted-foreground mb-4">
          We respect your privacy. Any information submitted through this website is
          used solely for the purposes of responding to your request and providing
          our services. We do not sell your data.
        </p>
        <p className="text-muted-foreground mb-4">
          If you have any questions about this policy, contact us at
          <a className="ml-1 underline" href="mailto:hello@flowbridge.app">hello@flowbridge.app</a>.
        </p>
        <a href="/" className="underline">Go back home</a>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
