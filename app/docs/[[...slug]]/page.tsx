export default async function Docs({params}: { params: { slug: string[] } }) {
const {slug} = await params;
console.log('Received slug:', slug);
  if (slug?.length === 0) {
    return <h1>Documentation Home</h1>;
  }
  return (
    <div>
      <h1>Documentation for: {slug?.join(' / ')}</h1>
    </div>
  );
}