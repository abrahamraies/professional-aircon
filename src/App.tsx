import { useEffect } from 'react';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import { initGoogleAnalytics } from './lib/analytics';

function App() {
  useEffect(() => {
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    if (gaId) {
      initGoogleAnalytics(gaId);
    }

    const script = document.createElement('script');
    script.innerHTML = `
      window.tidioChatApiSettings = {
        enabled: true,
        placement: {
          vertical: 'bottom',
          horizontal: 'right'
        }
      };
    `;
    document.head.appendChild(script);
  }, []);

  return (
    <Layout>
      <HomePage />
      <ServicesPage />
      <ContactPage />
    </Layout>
  );
}

export default App;
