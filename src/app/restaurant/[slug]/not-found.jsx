import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="not-found-title">Restaurant non trouvé</h1>
        <p className="not-found-message">
          Désolé, le restaurant que vous recherchez n'existe pas.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="home-button">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}