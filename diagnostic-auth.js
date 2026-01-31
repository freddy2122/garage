// Script de diagnostic pour l'authentification admin
// Ouvrez la console du navigateur et exécutez ce code

console.log('=== DIAGNOSTIC AUTHENTIFICATION ADMIN ===');

// 1. Vérifier l'URL de l'API
console.log('URL API:', import.meta.env.VITE_API_URL);

// 2. Vérifier le token admin
const adminToken = localStorage.getItem('joyce_admin_token');
console.log('Token admin trouvé:', adminToken ? 'Oui' : 'Non');
console.log('Token admin:', adminToken ? adminToken.substring(0, 20) + '...' : 'N/A');

// 3. Test direct de l'API
if (adminToken) {
  console.log('Test de l\'API admin/me...');
  fetch(import.meta.env.VITE_API_URL + '/api/admin/me', {
    headers: {
      'Authorization': `Bearer ${adminToken}`,
      'Content-Type': 'application/json'
    }
  })
  .then(response => {
    console.log('Status:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('Réponse API me:', data);
  })
  .catch(error => {
    console.error('Erreur API me:', error);
  });

  console.log('Test de l\'API admin/dashboard...');
  fetch(import.meta.env.VITE_API_URL + '/api/admin/dashboard', {
    headers: {
      'Authorization': `Bearer ${adminToken}`,
      'Content-Type': 'application/json'
    }
  })
  .then(response => {
    console.log('Status dashboard:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('Réponse API dashboard:', data);
  })
  .catch(error => {
    console.error('Erreur API dashboard:', error);
  });
} else {
  console.log('⚠️ Pas de token admin - connectez-vous d\'abord');
  console.log('Instructions:');
  console.log('1. Allez sur la page de login admin');
  console.log('2. Email: admin@joyce.local');
  console.log('3. Mot de passe: password');
  console.log('4. Ou exécutez: localStorage.setItem("joyce_admin_token", "2|c6LtacygxOgTArJ3BinISde8yc4bXVRIh5nGsygr7832a56e")');
}
