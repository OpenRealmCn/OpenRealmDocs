import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col px-6 py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-14">
        <header className="flex flex-col gap-5 border-b border-fd-border pb-10">
          <p className="text-sm font-medium tracking-wide text-fd-muted-foreground">
            OpenRealm
          </p>
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            开放领域
          </h1>
          <p className="text-lg font-medium">总文档</p>
          <p className="max-w-2xl text-lg leading-relaxed text-fd-muted-foreground">
            本站为 OpenRealm（开放领域）总文档，展示 OpenRealm
            各个项目的文档。各项目单独成集，分别查阅。
          </p>
        </header>

        <section className="flex flex-col gap-4" aria-labelledby="projects">
          <h2
            id="projects"
            className="text-sm font-medium text-fd-muted-foreground"
          >
            项目文档
          </h2>
          <article className="flex flex-col gap-4 rounded-xl border border-fd-border bg-fd-card p-6">
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-semibold">OpenIAM</h3>
              <p className="leading-relaxed text-fd-muted-foreground">
                统一身份与访问管理平台。产品站点为{" "}
                <a
                  href="https://iam.openrealm.cn"
                  className="font-medium text-fd-foreground underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  iam.openrealm.cn
                </a>
                。
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                href="/docs/openiam"
                className="inline-flex rounded-lg bg-fd-primary px-3 py-2 font-medium text-fd-primary-foreground"
              >
                查阅文档
              </Link>
              <a
                href="https://iam.openrealm.cn"
                className="inline-flex rounded-lg border border-fd-border px-3 py-2 font-medium"
                target="_blank"
                rel="noreferrer"
              >
                前往产品
              </a>
            </div>
          </article>
        </section>

        <p className="text-sm leading-relaxed text-fd-muted-foreground">
          <Link
            href="/docs"
            className="font-medium text-fd-foreground underline"
          >
            阅读总文档说明
          </Link>
          ，了解本站的名称、用途与编排方式。
        </p>
      </div>
    </main>
  );
}
