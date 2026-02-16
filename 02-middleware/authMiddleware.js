// Avec express

export function authenticate(req, res, next) {
  const token = req.headers["authorization"];

  if (token === "mon_token_secret") {
    next();
  } else {
    res.status(401).json({ message: "Accès non  autorisé" });
  }
}

// Avec Express session

export function isLoggedIn(req, res, next) {
  if (req.session && req.session.user) {
    next();
  } else {
    res.status(401).json({ message: "Veuillez vous connecter" });
  }
}
