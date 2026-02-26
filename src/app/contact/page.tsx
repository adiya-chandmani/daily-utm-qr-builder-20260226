import SimplePage from "@/components/SimplePage";

export default function ContactPage() {
  return (
    <SimplePage title="Contact">
      <p>
        For now, please contact us via GitHub issues on the project repository.
      </p>
      <p className="muted">
        (After deployment, you can replace this with an email address or a simple
        contact form.)
      </p>
    </SimplePage>
  );
}
