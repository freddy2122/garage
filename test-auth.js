// Script pour tester l'authentification admin
// Ouvrez la console du navigateur et exécutez ce code

// Vérifier si le token admin existe
const adminToken = localStorage.getItem('joyce_admin_token');
console.log('Token admin trouvé:', adminToken ? 'Oui' : 'Non');
console.log('Token admin:', adminToken);

// Si pas de token, vous pouvez vous connecter avec :
// email: admin@joyce.local
// password: password

// Test de l'API
if (adminToken) {
  fetch('http://127.0.0.1:8001/api/admin/me', {
    headers: {
      'Authorization': `Bearer ${adminToken}`,
      'Content-Type': 'application/json'
    }
  })
  .then(response => response.json())
  .then(data => console.log('API Response:', data))
  .catch(error => console.error('API Error:', error));
}
