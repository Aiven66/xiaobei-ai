import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[66vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-semibold tracking-tight text-muted/20">404</p>
      <h1 className="mt-4 text-xl font-semibold">这一页走丢了</h1>
      <p className="mt-2 text-sm text-muted">返回学习目录，从第一节继续。</p>
      <Link href="/learn" className="btn btn-primary mt-6">
        回到学习目录
      </Link>
    </div>
  );
}
