import { getProgram } from "@/content/programs";
import { pageMeta } from "@/lib/seo";
import ProgramDetail from "@/components/ProgramDetail";

const program = getProgram("us-curriculum");

export const metadata = pageMeta({
  title: program.seo.title,
  description: program.seo.description,
  path: "/programs/us-curriculum/",
});

export default function Page() {
  return <ProgramDetail program={program} />;
}
