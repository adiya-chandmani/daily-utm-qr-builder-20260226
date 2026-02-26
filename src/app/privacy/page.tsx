import SimplePage from "@/components/SimplePage";

export default function PrivacyPage() {
  return (
    <SimplePage title="Privacy Policy">
      <p>
        This site generates UTM links in your browser. We do not send your input
        URLs or parameters to a server, and there is no account/login system.
      </p>

      <h2>Cookies / Tracking</h2>
      <p>
        This page does not include analytics or tracking scripts at this time.
        (If we add ads like Google AdSense later, cookies/identifiers may be used
        for advertising.)
      </p>

      <h2>Contact</h2>
      <p>
        See <a href="/contact">Contact</a>.
      </p>
    </SimplePage>
  );
}
