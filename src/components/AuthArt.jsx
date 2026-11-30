import { Lockup } from './ui';

// The brand side of the sign-in page: the blue tile with the mark pattern and a headline.
export default function AuthArt() {
  return (
    <div className="auth-art" aria-hidden="true">
      <Lockup height={32} />
      <div className="auth-art-body">
        <h2 className="auth-art-title">Every task<br />in its box.</h2>
        <p className="auth-art-line">Plan the week, see who's on what, and move the work from To do to Done on one board the whole team shares.</p>
      </div>
      <p className="auth-art-foot"><em>Kahon</em> is Tagalog for box.</p>
    </div>
  );
}
