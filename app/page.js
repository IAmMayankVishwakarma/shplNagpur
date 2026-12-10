import HomeClient from "../components/HomeClient";
import site from "../content/siteContent";

export default function Page() {
  return <HomeClient data={{ site }} />;
}
