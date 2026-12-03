import F1Loading from '../components/common/F1Loading';

export default function Loading() {
  return (
    <main className="px-5">
      <section className="page-container">
        <div className="flex h-100 items-center justify-center font-bold md:h-200">
          <F1Loading loadingText="시즌 불러오는 중..." />
        </div>
      </section>
    </main>
  );
}
