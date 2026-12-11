/** biome-ignore-all lint/a11y/useValidAnchor: <explanation> */
import { Container } from "./ui";

export default function SiteFooter() {
  const socialMedia = [
    { name: "Faceebook", url: "#" },
    { name: "Linkedin", url: "#" },
    { name: "Youtube", url: "#" },
  ];

  return (
    <footer className="bg-amber-50 py-8">
      <Container>
        <div className="grid grid-cols-[1fr_500px] border-t-2">
          <div className="grid grid-cols-3 gap-6 py-6">
            <ul className="list-none flex flex-col gap-3">
              <li>
                <b>Platform</b>
              </li>
              <li>
                <a href="#">Product</a>
              </li>
              <li>
                <a href="#">Menu 2</a>
              </li>
              <li>
                <a href="#">Menu 3</a>
              </li>
            </ul>
            <ul className="list-none flex flex-col gap-3">
              <li>
                <b>Resources</b>
              </li>
              <li>
                <a href="#">Product</a>
              </li>
              <li>
                <a href="#">Menu 2</a>
              </li>
              <li>
                <a href="#">Menu 3</a>
              </li>
            </ul>
            <ul className="list-none flex flex-col gap-3">
              <li>
                <b>Company</b>
              </li>
              <li>
                <a href="#">Product</a>
              </li>
              <li>
                <a href="#">Menu 2</a>
              </li>
              <li>
                <a href="#">Menu 3</a>
              </li>
            </ul>
          </div>
          <div className="border-l py-6 pl-6">
            <p>
              <strong>Don’t miss The Brief</strong>. Timely topics, practical
              insights, decisive steps. Every two weeks
            </p>
            <p className="text-sm">
              WordPress VIP uses the information you provide to us to contact
              you about our relevant content, products, and services. You may
              unsubscribe from these communications at any time. For more
              information, check out our Privacy Policy.
            </p>
          </div>
        </div>
        <div className="text-sm border-y py-4 flex items-center justify-between">
          <p>&copy; 2026 Andi Sultan Inc.</p>
          <ul className="list-none flex items-center gap-4">
            {socialMedia.map((sc) => (
              <li key={sc.name}>
                <a href={sc.url}>{sc.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
