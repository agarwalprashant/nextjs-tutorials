import {notFound} from 'next/navigation';

function getRandomInt(count: number) {
    return Math.floor(Math.random() * count);
}

export default async function ProductReview({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const random = getRandomInt(2);
  if (random ==1) {
    throw new Error("Random error occurred");
  }
  const { productId, reviewId } = await params;
  if (parseInt(reviewId) > 1000) {
    notFound();
  }
  return (
    <div>
      <h1>Product Review for Product ID: {productId}</h1>
      <h2>Review ID: {reviewId}</h2>
    </div>
  );
}
