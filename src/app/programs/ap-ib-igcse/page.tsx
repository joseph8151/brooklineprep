import { getProgram } from "@/content/programs";
import { pageMeta } from "@/lib/seo";
import ProgramDetail from "@/components/ProgramDetail";

const program = getProgram("ap-ib-igcse");

export const metadata = pageMeta({
  title: program.seo.title,
  description: program.seo.description,
  path: "/programs/ap-ib-igcse/",
});

export default function Page() {
  return <ProgramDetail program={program} />;
}
