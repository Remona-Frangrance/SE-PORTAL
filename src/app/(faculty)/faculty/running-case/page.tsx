import { prisma } from "@/lib/prisma";
import { PageTitle, Empty } from "@/components/ui";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ActionForm } from "@/components/action-form";
import { updateRunningCase } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyRunningCase() {
  const rc = await prisma.runningCase.findFirst();
  if (!rc) return <Empty title="No running case found" body="Run npm run db:seed first." />;
  const stages: any[] = (rc.content as any)?.stages ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="Running Case Demonstration (GMIU Smart Campus SMS)"
          sub="One common real-world case carried across all 5 SE modules for classroom demos, while each student builds their own personal mini-project."
        />
        <UniversalPublishControl model="runningCase" id={rc.id} state={rc.publishState} />
      </div>

      <ActionForm action={updateRunningCase} successMessage="Running case overview saved!" className="rounded-xl border border-line bg-surface p-5 space-y-3">
        <input type="hidden" name="id" value={rc.id} />
        <label className="block text-sm font-medium">
          Running Case Title
          <input name="title" defaultValue={rc.title} required className="input mt-1" />
        </label>
        <label className="block text-sm font-medium">
          Problem Statement
          <textarea name="problemStatement" rows={4} defaultValue={rc.problemStatement ?? ""} className="input mt-1 text-sm" />
        </label>
        <button type="submit" className="btn text-xs">Save Running Case Overview</button>
      </ActionForm>

      <div className="space-y-4">
        {stages.map((st, idx) => (
          <section key={idx} className="rounded-xl border border-line bg-surface p-5 space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">Module {st.unit}</span>
              <span className="text-muted">Sessions {st.sessions}</span>
            </div>
            <h3 className="font-semibold">{st.title}</h3>
            <p className="text-sm text-muted">{st.summary}</p>
            <ul className="space-y-1 rounded-lg bg-bg p-3 text-xs">
              {(st.artifacts ?? []).map((art: string, i: number) => (
                <li key={i}>• {art}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
