import Link from "next/link";

export default async function NewsArticle({
  params,
  searchParams,
}: {
  params: Promise<{articleId: string}>;
  searchParams: Promise<{lang?: 'en' | 'es' | 'fr'}>;
}) {
  const { articleId } = await params;
  const { lang = 'en' } = await searchParams;

  return (
    <div>
      <Link href={`/articles/${articleId}?lang=en`}>Read article in English</Link>
      <Link href={`/articles/${articleId}?lang=es`}>Read article in Spanish</Link>
      <Link href={`/articles/${articleId}?lang=fr`}>Read article in French</Link>

      <h1>Article ID: {articleId}</h1>
      <p>Language: {lang}</p>
    </div>
  );
}
