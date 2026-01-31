// Solution temporaire pour contourner le problème d'authentification
// À exécuter dans la console du navigateur

// 1. Forcer le token admin
localStorage.setItem('joyce_admin_token', '2|c6LtacygxOgTArJ3BinISde8yc4bXVRIh5nGsygr7832a56e');

// 2. Forcer l'URL de l'API si nécessaire
if (!import.meta.env.VITE_API_URL || import.meta.env.VITE_API_URL.includes('8000')) {
  // Créer une version temporaire de apiFetch
  window.apiFetchTemp = async function(path, options = {}) {
    const url = path.startsWith('http') ? path : `http://127.0.0.1:8001${path}`;
    const adminToken = localStorage.getItem('joyce_admin_token');
    
    const headers = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(adminToken ? { Authorization: `Bearer ${adminToken}` } : {}),
      ...(options.headers || {}),
    };

    const res = await fetch(url, { ...options, headers });
    const data = await res.json();
    
    if (!res.ok) {
      throw new Error(data?.message || `HTTP ${res.status}`);
    }
    
    return data;
  };
  
  // Remplacer temporairement apiFetch
  const originalFetch = window.apiFetch;
  window.apiFetch = window.apiFetchTemp;
  
  console.log('✅ apiFetch temporaire configuré pour http://127.0.0.1:8001');
}

// 3. Recharger la page
location.reload();
