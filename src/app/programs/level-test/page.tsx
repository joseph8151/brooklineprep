import { getProgram } from "@/content/programs";
import { pageMeta } from "@/lib/seo";
import ProgramDetail from "@/components/ProgramDetail";

const program = getProgram("level-test");

export const metadata = pageMeta({
  title: program.seo.title,
  description: program.seo.description,
  path: "/programs/level-test/",
});

export default function Page() {
  return <ProgramDetail program={program} />;
}
