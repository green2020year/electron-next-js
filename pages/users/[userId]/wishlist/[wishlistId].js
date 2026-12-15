import { useRouter } from 'next/router';

export default function Wishlist() {

  const router = useRouter();

  const { userId, wishlistId } = router.query;

  return (
    <>
      <div>
        User ID: {userId}
        Wishlist ID: {wishlistId}
      </div>
    </>
  );
}