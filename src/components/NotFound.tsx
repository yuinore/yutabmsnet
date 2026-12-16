import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';

function NotFound(): JSX.Element {
  useEffect(() => {
    if (navigator.userAgent !== 'ReactSnap') {
      window.location.replace('/');
    }
  }, []);

  return (
    <div className="routing-container routing-container-root">
      <Helmet title="404 | Yu^ta's Laboratory" />
      <h2>404</h2>
    </div>
  );
}

export default NotFound;
