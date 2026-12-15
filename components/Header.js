import Link from 'next/link';

export default function Header() {

  return (
    <>
      <h2 className="center-align">Welcome to Electron + Next.js</h2>
      <div className="container">
        <div className="card-panel">
          <span className="blue-text text-darken-2">
            <button className="btn btn-primary" onClick={() => alert('Hello Electron!')}>Click Me</button>
            <Link href="/users/123/wishlist/456">
              <button className="btn btn-small">Go to Wishlist</button>
            </Link>
            <Link href="/capture">
              <button className="btn btn-small">Go to Capture</button>
            </Link>
          </span>
        </div>
      </div>
    </>
  );
}