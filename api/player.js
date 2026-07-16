export default async function handler(req, res) {
  const { tag } = req.query;

if (!tag) {
  res.status(400).json({ error: "Il manque un tag de joueur (ex: ?tag=ABC123)" });
  return;
}

res.status(200).json({ message: "La fonction fonctionne !", tagRecu: tag});
}
