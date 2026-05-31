const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Logique d'orientation cybersécurité
app.post('/api/orientation', (req, res) => {
  const { prenom, nom, age, niveau } = req.body;

  if (!prenom || !nom || !age || !niveau) {
    return res.status(400).json({ error: 'Tous les champs sont requis.' });
  }

  const result = genererOrientation(prenom, parseInt(age), niveau);
  res.json(result);
});

function genererOrientation(prenom, age, niveau) {
  const niveaux = {
    college: {
      label: 'Collège (12-15 ans)',
      parcours: [
        {
          titre: '🔍 Découverte & Sensibilisation',
          duree: '1-2 ans',
          description: 'Commence par les bases : comment fonctionnent les réseaux, qu\'est-ce qu\'un mot de passe sécurisé, les dangers en ligne.',
          ressources: [
            { nom: 'Pix.fr', url: 'https://pix.fr', desc: 'Certification numérique nationale — gratuit' },
            { nom: 'Cybermalveillance.gouv.fr', url: 'https://www.cybermalveillance.gouv.fr', desc: 'Ressources officielles pour les jeunes' },
            { nom: 'Scratch + Python', url: 'https://scratch.mit.edu', desc: 'Apprendre à coder, base essentielle' }
          ],
          metiers: ['Analyste SOC', 'Pentesteur', 'Consultant cybersécurité'],
          conseil: `${prenom}, à ton âge la curiosité est ta plus grande force. Explore, crée des projets, rejoins des clubs d'informatique !`
        }
      ]
    },
    lycee: {
      label: 'Lycée (15-18 ans)',
      parcours: [
        {
          titre: '⚡ Fondations Techniques',
          duree: '2-3 ans',
          description: 'Plonge dans les réseaux, Linux, Python et commence à comprendre comment les hackers pensent.',
          ressources: [
            { nom: 'TryHackMe', url: 'https://tryhackme.com', desc: 'Plateforme gamifiée pour apprendre le hacking éthique' },
            { nom: 'Hack The Box Academy', url: 'https://academy.hackthebox.com', desc: 'Cours structurés pour débutants' },
            { nom: 'OpenClassrooms Cybersécurité', url: 'https://openclassrooms.com', desc: 'Formations francophones gratuites' },
            { nom: 'Cisco Networking Academy', url: 'https://www.netacad.com', desc: 'Formation réseau gratuite et reconnue' }
          ],
          metiers: ['Analyste SOC Junior', 'Administrateur Réseau', 'Pentesteur Junior', 'Ingénieur Sécurité'],
          orientation_post_bac: [
            'BTS SIO (Services Informatiques aux Organisations)',
            'BUT Informatique mention cybersécurité',
            'Licence Pro Cybersécurité',
            'Classes prépa → Grande École'
          ],
          conseil: `${prenom}, participe à des CTF (Capture The Flag) dès maintenant ! C'est le meilleur moyen de progresser et de te faire remarquer.`
        }
      ]
    },
    bts_but: {
      label: 'BTS / BUT',
      parcours: [
        {
          titre: '🛡️ Spécialisation Active',
          duree: '2-3 ans de formation + pratique',
          description: 'Tu as les bases techniques. Il est temps de choisir ta spécialité : défense (Blue Team), attaque (Red Team) ou gouvernance (GRC).',
          ressources: [
            { nom: 'Hack The Box', url: 'https://hackthebox.com', desc: 'Machines vulnérables pour s\'entraîner — niveau intermédiaire' },
            { nom: 'Root-Me.org', url: 'https://root-me.org', desc: 'Plateforme française de challenges' },
            { nom: 'ANSSI SecNumedu', url: 'https://secnumedu.cyber.gouv.fr', desc: 'Formations officielles ANSSI' },
            { nom: 'Certification CompTIA Security+', url: 'https://comptia.org', desc: 'Certification internationale reconnue' }
          ],
          specialites: [
            { nom: '🔴 Red Team / Pentest', desc: 'Tu attaques pour trouver les failles' },
            { nom: '🔵 Blue Team / SOC', desc: 'Tu défends et monitores les systèmes' },
            { nom: '⚪ GRC / RSSI', desc: 'Gouvernance, risques, conformité (RGPD, ISO27001)' },
            { nom: '🟣 Forensics / DFIR', desc: 'Investigation numérique et réponse à incident' }
          ],
          metiers: ['Pentesteur', 'Analyste SOC N2/N3', 'Ingénieur SecOps', 'Consultant GRC'],
          conseil: `${prenom}, obtiens ta certification CompTIA Security+ avant la fin de ta formation. Fais un maximum de stages dans des ESN ou des MSSP.`
        }
      ]
    },
    licence: {
      label: 'Licence / Bachelor',
      parcours: [
        {
          titre: '🎯 Montée en Compétences Avancées',
          duree: '1-2 ans pour atteindre le niveau expert',
          description: 'Ton niveau académique est solide. Concentre-toi sur des certifications techniques et spécialisées qui feront la différence sur le marché.',
          ressources: [
            { nom: 'OSCP (OffSec)', url: 'https://offsec.com', desc: 'La certification pentester la plus reconnue au monde' },
            { nom: 'eJPT / eCPPT (eLearnSecurity)', url: 'https://elearnsecurity.com', desc: 'Certifications pratiques très appréciées' },
            { nom: 'BlueTeamLabs Online', url: 'https://blueteamlabs.online', desc: 'Entraînement Blue Team / DFIR' },
            { nom: 'SANS Institute', url: 'https://sans.org', desc: 'Formations de référence mondiale (coûteuses mais reconnues)' }
          ],
          certifications: ['OSCP', 'CEH', 'CompTIA CySA+', 'GPEN', 'eJPT / eCPPT'],
          metiers: ['Pentesteur Senior', 'Ingénieur Sécurité', 'Threat Hunter', 'Architecte Sécurité'],
          conseil: `${prenom}, vise un Master spécialisé (ESIEA, EPITA, INSA, Paris-Saclay...) ou une école d'ingé avec majeure cybersécurité. Les alternances sont très recherchées !`
        }
      ]
    },
    master: {
      label: 'Master / Ingénieur',
      parcours: [
        {
          titre: '🚀 Expert & Positionnement Marché',
          duree: 'Tu y es presque — focus certifications & spécialisation',
          description: 'À ce niveau, tu es proche du marché professionnel. L\'enjeu est de te positionner comme expert reconnu dans une niche précise.',
          ressources: [
            { nom: 'ANSSI — Recrutement', url: 'https://www.ssi.gouv.fr', desc: 'L\'agence nationale de sécurité numérique recrute' },
            { nom: 'CNIL — Carrières', url: 'https://cnil.fr', desc: 'DPO, conformité RGPD — secteur porteur' },
            { nom: 'Intigriti / HackerOne', url: 'https://intigriti.com', desc: 'Bug bounty — gagne de l\'argent en trouvant des failles' },
            { nom: 'LinkedIn Cybersecurity Jobs', url: 'https://linkedin.com', desc: 'Le marché recrute massivement — +300k postes non pourvus en Europe' }
          ],
          debouches: [
            'RSSI (Responsable Sécurité SI) — 80-150k€/an',
            'Architecte Sécurité / Cloud Security — 70-120k€/an',
            'Consultant Senior / Manager — 65-110k€/an',
            'Chercheur en vulnérabilités / Bug Bounty Hunter',
            'Responsable SOC / CERT — secteur public ou privé'
          ],
          conseil: `${prenom}, publie des write-ups, contribue à l'open source, présente en conférence (BotConf, SSTIC, LeHack). Ta réputation dans la communauté vaut autant que ton diplôme.`
        }
      ]
    },
    professionnel: {
      label: 'Professionnel en reconversion',
      parcours: [
        {
          titre: '🔄 Transition Réussie vers la Cybersécurité',
          duree: '6 à 18 mois selon l\'intensité',
          description: 'La reconversion en cybersécurité est très accessible si tu as déjà un profil IT. Même sans background technique, c\'est possible avec la bonne formation.',
          ressources: [
            { nom: 'MOOC ANSSI SecNumAcademie', url: 'https://secnumacademie.gouv.fr', desc: 'Formation officielle gratuite — parfaite pour débuter' },
            { nom: 'Jedha Bootcamp Cybersécurité', url: 'https://jedha.co', desc: 'Bootcamp intensif français — finançable CPF' },
            { nom: 'Wild Code School / OpenClassrooms', url: 'https://openclassrooms.com', desc: 'Parcours diplômants finançables' },
            { nom: 'TryHackMe', url: 'https://tryhackme.com', desc: 'Autoformation gamifiée — idéal pour tester sa motivation' }
          ],
          financements: ['CPF (Compte Personnel de Formation)', 'Pôle Emploi / France Travail AIF', 'Opco de votre secteur', 'Région (PRIF en Île-de-France)'],
          metiers_accessibles: ['Analyste SOC Junior', 'Chargé(e) de sensibilisation', 'Administrateur Sécurité', 'DPO Junior / Chargé conformité'],
          conseil: `${prenom}, mets en avant ton expérience métier précédente — un ancien comptable comprend les risques financiers, un RH les risques humains. C'est un vrai atout !`
        }
      ]
    }
  };

  const data = niveaux[niveau] || niveaux['lycee'];
  
  // Calcul du salaire moyen selon l'âge/expérience estimée
  let salaireInfo = '';
  if (age < 20) salaireInfo = 'Les salaires junior en cybersécurité commencent à 32-40k€/an en France.';
  else if (age < 25) salaireInfo = 'Les postes junior-intermédiaire sont à 38-55k€/an, avec une forte progression.';
  else if (age < 30) salaireInfo = 'Niveau intermédiaire : 50-75k€/an. Senior : 75-110k€/an.';
  else salaireInfo = 'Avec votre expérience, les postes senior et management sont à 70-120k€/an.';

  return {
    prenom,
    niveau: data.label,
    age,
    parcours: data.parcours,
    salaireInfo,
    marche: `Le marché de la cybersécurité en France manque de +15 000 experts qualifiés. Le secteur recrute massivement dans tous les domaines.`
  };
}

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`CyberGuide démarré sur le port ${PORT}`);
});
