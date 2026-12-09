import Link from 'next/link';

export default function HomePage() {
  return (
    <main className='flex flex-1 flex-col px-6 py-16 md:py-24'>
      <div className='mx-auto flex w-full max-w-3xl flex-col gap-12'>
        <header className='flex flex-col gap-4'>
          <p className='text-sm font-medium text-fd-muted-foreground'>
            OpenRealm
          </p>
          <h1 className='text-4xl font-semibold tracking-tight md:text-5xl'>
            按项目阅读文档
          </h1>
          <p className='max-w-2xl text-lg leading-relaxed text-fd-muted-foreground'>
            这个站按项目分开放文档，一个项目一份目录。目前能确认并写在这里的项目只有
            OpenIAM，OpenRealm 的统一身份与访问管理平台。
          </p>
        </header>

        <section className='flex flex-col gap-3' aria-labelledby='projects'>
          <h2
            id='projects'
            className='text-sm font-medium text-fd-muted-foreground'
          >
            项目
          </h2>
          <article className='flex flex-col gap-4 rounded-xl border border-fd-border bg-fd-card p-6'>
            <div className='flex flex-col gap-2'>
              <h3 className='text-xl font-semibold'>OpenIAM</h3>
              <p className='leading-relaxed text-fd-muted-foreground'>
                产品站点是{' '}
                <a
                  href='https://iam.openrealm.cn'
                  className='font-medium text-fd-foreground underline'
                  target='_blank'
                  rel='noreferrer'
                >
                  iam.openrealm.cn
                </a>
                。文档写了公开的登录与注册，以及控制台里已经声明的功能分区。登录后的具体画面这次没有核对，相关页面会写明。
              </p>
            </div>
            <div className='flex flex-wrap gap-3 text-sm'>
              <Link
                href='/docs/openiam'
                className='inline-flex rounded-lg bg-fd-primary px-3 py-2 font-medium text-fd-primary-foreground'
              >
                阅读 OpenIAM 文档
              </Link>
              <a
                href='https://iam.openrealm.cn'
                className='inline-flex rounded-lg border border-fd-border px-3 py-2 font-medium'
                target='_blank'
                rel='noreferrer'
              >
                打开产品
              </a>
            </div>
          </article>
        </section>

        <p className='text-sm leading-relaxed text-fd-muted-foreground'>
          <Link
            href='/docs'
            className='font-medium text-fd-foreground underline'
          >
            阅读 OpenRealm 介绍
          </Link>
          ，看这个组织目前能确认什么，以及文档为什么按项目分开。
        </p>
      </div>
    </main>
  );
}
