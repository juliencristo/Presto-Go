# Le cache

## Contextes

![contextes](documentation/cache-control-context.png)

## Comparatif

|                                                    | Client | HTTP<br>Routage | Applicatif Data<br>SQL | Applicatif function<br>Memoization | Serveur BDD    |
|----------------------------------------------------|--------|-----------------|------------------------|------------------------------------|----------------|
| **Caractéristiques**                               |        |                 |                        |                                    |                |
| Partagé 🌍                                         | ❌      | ✅               | ✅                      | ❌ et ✅ ⚠️ <sup>1</sup>             | ✅              |
| Rafraichissement automatique (TTL <sup>2</sup>) 🔄 | ✅      | ✅               | ✅                      | ❌                                  | ❌              |
| Rafraichissement manuel 🔄                         | ❌      | ✅ <sup>3</sup>  | ❌                      | ❌                                  | ❌ <sup>4</sup> |
| Rafraichissement utilisateur 🔄                    | ✅      | ❌               | ❌                      | ❌                                  | ❌              |
| Affichage 👀                                       | ✅      | ✅               | ❌                      | ❌                                  | ❌              |
| Logique métier ⚙️                                  | ✅      | ✅               | ❌                      | ✅                                  | ❌              |
| Récupération de données ⬅                          | ✅      | ✅               | ✅                      | ❌                                  | ✅              |
| Module utile ❓                                     | ❌      | ✅               | ✅                      | ✅                                  | ❌              |

<sup>1</sup> : On peut, mais a ne surtout pas faire, car il n'y a pas de TTL <sup>2</sup>. Et on est dans l'impossibilité de supprimer le cache.

<sup>2</sup> : Time To Leave. Durée du cache avant expiration.

<sup>3</sup> : On peut mettre en place une gestion de cache avancé, mais c'est compliqué à mettre en place.

<sup>4</sup> : On n'a aucune maîtrise sur l'existence du cache. Mais on peut dire de ne pas l'utiliser.

## Type de stockage

|                     | Client | HTTP<br>Routage | Applicatif Data<br>SQL | Applicatif function<br>Memoization |
|---------------------|--------|-----------------|------------------------|------------------------------------|
| Fichiers            | ✅      | ❌               | ❌                      | ❌                                  |
| En mémoire vive     | ❌      | ✅               | ✅                      | ✅                                  |
| En BDD <sup>1</sup> | ❌      | ✅               | ✅                      | ❌                                  |

<sup>1</sup> : En général, c'est une BDD NoSQL spécialisée dans le stockage et l'accès rapide, comme [Redis](https://redis.io/) ou [Memcached](https://memcached.org/)

## Simulateur de mise en cache

```bash
npm run dev
```

Le fichier de test [`./requests.http`](./requests.http) permet d'envoyer des requêtes directement depuis votre IDE, notamment avec le plugin [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) sur Visual Studio Code.

### Pour le test de cache client

L'adresse par défaut est [http://localhost:3000](http://localhost:3000).
