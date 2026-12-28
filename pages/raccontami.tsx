import Footer from "../components/organism/Footer";
import Header from "../components/organism/Header";
import ProcessBriefPage from "../components/organism/ProcessBriefPage";
import Seo from "../components/Seo";
import { breadcrumbJsonLd } from "../lib/seo";

const title = "Raccontami un processo | Frasma";
const description =
  "Descrivi il processo da valutare. Poi invialo su WhatsApp o per email, con i dati già scritti.";

export default function RaccontamiPage() {
  return (
    <>
      <Seo
        title={title}
        description={description}
        path="/raccontami"
        jsonLd={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Raccontami un processo", path: "/raccontami" },
          ]),
        ]}
      />
      <main className="min-h-screen bg-paper font-sans">
        <Header cta={false} />
        <ProcessBriefPage />
        <Footer />
      </main>
    </>
  );
}
