
import { useEffect, useState } from 'react';
import './App.css';
import Login from './Login';

const API = 'http://localhost:3000/agents-contractuels';
const ZAP_API = 'http://localhost:3000/zaps';
const CONTRAT_API = 'http://localhost:3000/contrats';
const DOCUMENT_API = 'http://localhost:3000/documents';
const DIPLOME_API = 'http://localhost:3000/diplomes';
const AFFECTATION_API = 'http://localhost:3000/affectations';
const SITUATION_API = 'http://localhost:3000/situations-administratives';
const HISTORIQUE_API = 'http://localhost:3000/historique-actions';
const NOTIFICATIONS_API = 'http://localhost:3000/notifications';
const UTILISATEURS_API = 'http://localhost:3000/utilisateurs';

const initialForm = {
  matricule: '',
  cin: '',
  nom: '',
  prenom: '',
  sexe: '',
  date_naissance: '',
  lieu_naissance: '',
  adresse: '',
  telephone: '',
  email: '',
  niveau: '',
  statut: '',
  fonction: '',
  corps: '',
  categorie: '',
  specialite: '',
  date_recrutement: '',
  id_zap: '',
  id_etablissement: '',
  observation: '',
};

async function apiFetch(url, options = {}) {
  const token = sessionStorage.getItem('access_token');

  return fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

function App() {
  const [agents, setAgents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [zaps, setZaps] = useState([]);
  const [archivedZaps, setArchivedZaps] = useState([]);
const [zapForm, setZapForm] = useState({
  code_zap: '',
  nom_zap: '',
  description: '',
});
const [agentPage, setAgentPage] = useState(1);
const [agentsParPage] = useState(10);
const [filtreZap, setFiltreZap] = useState('');
const [filtreEtablissement, setFiltreEtablissement] = useState('');

const [editingZapId, setEditingZapId] = useState(null);

const [etablissements, setEtablissements] = useState([]);

const [archivedEtablissements, setArchivedEtablissements] = useState([]);

const [etablissementForm, setEtablissementForm] = useState({
  numero: '',
  code_etablissement: '',
  nom_etablissement: '',
  id_zap: '',
});

const [editingEtablissementId, setEditingEtablissementId] =
  useState(null);

  const [contrats, setContrats] = useState([]);
  const [searchContrat, setSearchContrat] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('TOUS');

const initialContratForm = {
  numero_contrat: '',
  id_agent: '',
  type_contrat: '',
  fonction_contrat: '',
  date_debut: '',
  date_fin: '',
  duree: '',
  statut_contrat: 'EN_PREPARATION',
  id_contrat_precedent: '',
  observations: '',
  fichier_signe: '',
};

const [contratForm, setContratForm] = useState(initialContratForm);
const [editingContratId, setEditingContratId] = useState(null);

const [documents, setDocuments] = useState([]);
const [loadingDocuments, setLoadingDocuments] = useState(false);
const [searchDocument, setSearchDocument] = useState('');
const [filterTypeDocument, setFilterTypeDocument] = useState('');

const [documentForm, setDocumentForm] = useState({
  id_agent: '',
  type_document: '',
  nom_document: '',
  date_document: '',
  description: '',
  fichier: null,
});

const [affectations, setAffectations] = useState([]);

const [affectationForm, setAffectationForm] = useState({
  id_agent: '',
  id_zap: '',
  id_etablissement: '',
  fonction_affectee: '',
  date_debut: '',
  date_fin: '',
  motif: '',
  affectation_actuelle: 1,
});

const [editingAffectationId, setEditingAffectationId] = useState(null);

const [situations, setSituations] = useState([]);

const [historiques, setHistoriques] = useState([]);

const [notifications, setNotifications] = useState([]);

const [notificationForm, setNotificationForm] = useState({
  id_utilisateur: '',
  titre: '',
  message: '',
  type_notification: '',
  lue: 0,
});

const [utilisateurs, setUtilisateurs] = useState([]);

const [utilisateurForm, setUtilisateurForm] = useState({
  nom: '',
  prenom: '',
  email: '',
  mot_de_passe: '',
  role: 'CONSULTATION',
  actif: 1,
});
const [showUtilisateurPassword, setShowUtilisateurPassword] = useState(false);
const [editingUtilisateurId, setEditingUtilisateurId] = useState(null);

const [currentUser, setCurrentUser] = useState(() => {
  const saved = sessionStorage.getItem('utilisateur_connecte');

  if (!saved) return null;

  try {
    return JSON.parse(saved);
  } catch {
    return null;
  }
});

const [editingNotificationId, setEditingNotificationId] = useState(null);

const [situationForm, setSituationForm] = useState({
  id_agent: '',
  type_situation: '',
  description: '',
  date_debut: '',
  date_fin: '',
  reference_document: '',
  observations: '',
});

const [editingSituationId, setEditingSituationId] = useState(null);

  async function loadAgents(term = '') {
    try {
      setLoading(true);
      const url = term.trim()
        ? `${API}?search=${encodeURIComponent(term)}`
        : API;
      const response = await apiFetch(url);

      if (!response.ok) throw new Error('Erreur lors du chargement des agents');

      const data = await response.json();
      setAgents(Array.isArray(data) ? data : []);
      setError('');
    } catch {
      setError('Connexion impossible. Vérifiez que NestJS et MySQL fonctionnent.');
    } finally {
      setLoading(false);
    }
  }

  const [diplomes, setDiplomes] = useState([]);

const [diplomeForm, setDiplomeForm] = useState({
  id_agent: '',
  intitule_diplome: '',
  etablissement_formation: '',
  specialite: '',
  annee_obtention: '',
});

const [diplomeFile, setDiplomeFile] = useState(null);
const [editingDiplome, setEditingDiplome] = useState(null);

  async function loadZaps() {
  try {
    const response = await apiFetch(ZAP_API);
    if (!response.ok) {
      throw new Error('Erreur de chargement des ZAP');
    }

    const data = await response.json();
    setZaps(Array.isArray(data) ? data : []);
  } catch (err) {
    setError(err.message || 'Impossible de charger les ZAP.');
  }
}

async function loadArchivedZaps() {
  try {
    const response = await apiFetch(
      'http://localhost:3000/zaps/archived'
    );

    if (!response.ok) {
      throw new Error('Erreur lors du chargement des ZAP archivées.');
    }

    const data = await response.json();

    setArchivedZaps(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(error.message || 'Impossible de charger les ZAP archivées.');
  }
}

async function loadEtablissements() {
  try {
    const response = await apiFetch(
      'http://localhost:3000/etablissements'
    );

    if (!response.ok) {
      throw new Error('Erreur de chargement des établissements');
    }

    const data = await response.json();
    setEtablissements(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(
      error.message || 'Impossible de charger les établissements.'
    );
  }
}

async function loadArchivedEtablissements() {
  try {
    const response = await apiFetch(
      'http://localhost:3000/etablissements/archived'
    );

    if (!response.ok) {
      throw new Error('Erreur de chargement des établissements archivés');
    }

    const data = await response.json();

    setArchivedEtablissements(
      Array.isArray(data) ? data : []
    );

    console.log('Établissements archivés:', data);
  } catch (error) {
    setError(
      error.message || 'Impossible de charger les établissements archivés.'
    );
  }
}
async function loadContrats() {
  try {
    const response = await apiFetch(CONTRAT_API);

    if (!response.ok) {
      throw new Error('Erreur de chargement des contrats');
    }

    const data = await response.json();
    setContrats(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(error.message || 'Impossible de charger les contrats.');
  }
}



async function loadDocuments() {
  try {
    setLoadingDocuments(true);

    const response = await apiFetch(DOCUMENT_API);

    if (!response.ok) {
      throw new Error('Erreur lors du chargement des documents');
    }

    const data = await response.json();
    setDocuments(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error('Erreur documents :', error);
  } finally {
    setLoadingDocuments(false);
  }
}

async function loadAffectations() {
  try {
    const response = await apiFetch(AFFECTATION_API);

    if (!response.ok) {
      throw new Error('Erreur de chargement des affectations');
    }

    const data = await response.json();
    setAffectations(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(error.message || 'Impossible de charger les affectations.');
  }
}

async function loadSituations() {
  try {
    const response = await apiFetch(SITUATION_API);

    if (!response.ok) {
      throw new Error('Erreur de chargement des situations administratives');
    }

    const data = await response.json();
    setSituations(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(error.message || 'Impossible de charger les situations administratives.');
  }
}

async function loadHistoriques() {
  try {
    const response = await apiFetch(HISTORIQUE_API);

    if (!response.ok) {
      throw new Error("Erreur de chargement de l'historique");
    }

    const data = await response.json();
    setHistoriques(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(error.message || "Impossible de charger l'historique.");
  }
}

async function loadNotifications() {
  try {
    const response = await apiFetch(NOTIFICATIONS_API);

    if (!response.ok) {
      throw new Error('Erreur de chargement des notifications');
    }

    const data = await response.json();
    setNotifications(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(error.message || 'Impossible de charger les notifications.');
  }
}

async function loadUtilisateurs() {
  try {
    const response = await apiFetch(UTILISATEURS_API);

    if (!response.ok) {
      throw new Error('Erreur de chargement des utilisateurs');
    }

    const data = await response.json();
    setUtilisateurs(Array.isArray(data) ? data : []);
  } catch (error) {
    setError(
      error.message || 'Impossible de charger les utilisateurs.'
    );
  }
}


async function loadDiplomes() {
  try {
    const res = await apiFetch(DIPLOME_API);
    if (!res.ok) throw new Error('Erreur chargement diplômes');

    const data = await res.json();
    setDiplomes(data);
  } catch (error) {
    console.error(error);
  }
}

function handleDiplomeChange(e) {
  const { name, value } = e.target;

  setDiplomeForm((prev) => ({
    ...prev,
    [name]: value,
  }));
}

function handleLogin(data) {
  sessionStorage.setItem('access_token', data.access_token);
  sessionStorage.setItem(
    'utilisateur_connecte',
    JSON.stringify(data.utilisateur),
  );

  setCurrentUser(data.utilisateur);
}

function handleLogout() {
  sessionStorage.removeItem('access_token');
  sessionStorage.removeItem('utilisateur_connecte');
  setCurrentUser(null);
} 

function resetDiplomeForm() {
  setDiplomeForm({
    id_agent: '',
    intitule_diplome: '',
    etablissement_formation: '',
    specialite: '',
    annee_obtention: '',
  });

  setDiplomeFile(null);
  setEditingDiplome(null);
}

async function saveDiplome(e) {
  e.preventDefault();

  if (!diplomeForm.id_agent || !diplomeForm.intitule_diplome.trim()) {
    alert('Veuillez sélectionner un agent et saisir le diplôme.');
    return;
  }

  const formData = new FormData();

  Object.entries(diplomeForm).forEach(([key, value]) => {
    formData.append(key, value);
  });

  if (diplomeFile) {
    formData.append('fichier', diplomeFile);
  }

  const url = editingDiplome
    ? `${DIPLOME_API}/${editingDiplome}`
    : DIPLOME_API;

  try {
    const res = await apiFetch(url, {
      method: editingDiplome ? 'PUT' : 'POST',
      body: formData,
    });

    if (!res.ok) throw new Error('Erreur enregistrement diplôme');

    alert('Diplôme enregistré avec succès !');

    resetDiplomeForm();
    await loadDiplomes();
    setPage('diplomes');
  } catch (error) {
    alert(error.message);
  }
}

function editDiplome(d) {
  setEditingDiplome(d.id_diplome);

  setDiplomeForm({
    id_agent: String(d.id_agent ?? ''),
    intitule_diplome: d.intitule_diplome || '',
    etablissement_formation: d.etablissement_formation || '',
    specialite: d.specialite || '',
    annee_obtention: d.annee_obtention || '',
  });

  setDiplomeFile(null);
  setPage('diplome-form');
}

async function deleteDiplome(id) {
  if (!window.confirm('Voulez-vous supprimer ce diplôme ?')) return;

  try {
    const res = await apiFetch(`${DIPLOME_API}/${id}`, {
      method: 'DELETE',
    });

    if (!res.ok) throw new Error('Erreur suppression diplôme');

    await loadDiplomes();
    alert('Diplôme supprimé avec succès !');
  } catch (error) {
    alert(error.message);
  }
}

const filteredDocuments = documents.filter((document) => {
  const agent = agents.find(
    (a) => Number(a.id_agent) === Number(document.id_agent)
  );

  const nomAgent = agent
    ? `${agent.nom} ${agent.prenom}`.toLowerCase()
    : '';

  const nomDocument = (document.nom_document || '').toLowerCase();

  const recherche = searchDocument.toLowerCase();

  const correspondRecherche =
    nomAgent.includes(recherche) ||
    nomDocument.includes(recherche);

  const correspondType =
    filterTypeDocument === '' ||
    document.type_document === filterTypeDocument;

  return correspondRecherche && correspondType;
});

const handleDocumentChange = (e) => {
  const { name, value, files } = e.target;

  setDocumentForm((prev) => ({
    ...prev,
    [name]: name === 'fichier' ? files[0] : value,
  }));
};
const saveDocument = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append('id_agent', documentForm.id_agent);
    formData.append('type_document', documentForm.type_document);
    formData.append('nom_document', documentForm.nom_document);
    formData.append('date_document', documentForm.date_document);
    formData.append('description', documentForm.description);
    formData.append('fichier', documentForm.fichier);

    const response = await apiFetch(DOCUMENT_API, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Erreur lors de l'ajout du document.");
    }

    setMessage('Document ajouté avec succès !');
    setDocumentForm({
      id_agent: '',
      type_document: '',
      nom_document: '',
      date_document: '',
      description: '',
      fichier: null,
    });

    await loadDocuments();
    setPage('documents');
  } catch (error) {
    setError(error.message);
  }
};

function handleAffectationChange(e) {
  const { name, value } = e.target;

  setAffectationForm((prev) => ({
    ...prev,
    [name]: value,
  }));
}

function resetAffectationForm() {
  setAffectationForm({
    id_agent: '',
    id_zap: '',
    id_etablissement: '',
    fonction_affectee: '',
    date_debut: '',
    date_fin: '',
    motif: '',
    affectation_actuelle: 1,
  });

  setEditingAffectationId(null);
}

async function saveAffectation(e) {
  e.preventDefault();

  try {
    if (!affectationForm.id_agent || !affectationForm.date_debut) {
      setError('Veuillez sélectionner un agent et une date de début.');
      return;
    }

    const data = {
      ...affectationForm,
      id_agent: Number(affectationForm.id_agent),
      id_zap: affectationForm.id_zap
        ? Number(affectationForm.id_zap)
        : null,
      id_etablissement: affectationForm.id_etablissement
        ? Number(affectationForm.id_etablissement)
        : null,
      date_fin: affectationForm.date_fin || null,
      affectation_actuelle: Number(affectationForm.affectation_actuelle),
    };

    const url = editingAffectationId
      ? `${AFFECTATION_API}/${editingAffectationId}`
      : AFFECTATION_API;

    const response = await apiFetch(url, {
      method: editingAffectationId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de l’enregistrement de l’affectation.');
    }

    await loadAffectations();

    resetAffectationForm();
    setMessage(
      editingAffectationId
        ? 'Affectation modifiée avec succès.'
        : 'Affectation ajoutée avec succès.'
    );
    setError('');
    setPage('affectations');
  } catch (error) {
    setError(error.message || 'Impossible d’enregistrer l’affectation.');
  }
} 

function editAffectation(affectation) {
  setAffectationForm({
    id_agent: String(affectation.id_agent ?? ''),
    id_zap: String(affectation.id_zap ?? ''),
    id_etablissement: String(affectation.id_etablissement ?? ''),
    fonction_affectee: affectation.fonction_affectee || '',
    date_debut: affectation.date_debut
      ? String(affectation.date_debut).slice(0, 10)
      : '',
    date_fin: affectation.date_fin
      ? String(affectation.date_fin).slice(0, 10)
      : '',
    motif: affectation.motif || '',
    affectation_actuelle: Number(affectation.affectation_actuelle),
  });

  setEditingAffectationId(affectation.id_affectation);
  setPage('affectation-form');
}

async function deleteAffectation(id) {
  if (!window.confirm('Voulez-vous vraiment supprimer cette affectation ?')) {
    return;
  }

  try {
    const response = await apiFetch(`${AFFECTATION_API}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la suppression de l’affectation.');
    }

    await loadAffectations();
    setMessage('Affectation supprimée avec succès.');
    setError('');
  } catch (error) {
    setError(error.message || 'Impossible de supprimer cette affectation.');
  }
}

function handleSituationChange(e) {
  const { name, value } = e.target;

  setSituationForm((prev) => ({
    ...prev,
    [name]: value,
  }));
}

function resetSituationForm() {
  setSituationForm({
    id_agent: '',
    type_situation: '',
    description: '',
    date_debut: '',
    date_fin: '',
    reference_document: '',
    observations: '',
  });

  setEditingSituationId(null);
}

async function saveSituation(e) {
  e.preventDefault();

  try {
    if (!situationForm.id_agent || !situationForm.type_situation.trim()) {
      setError('Veuillez sélectionner un agent et saisir le type de situation.');
      return;
    }

    const data = {
      ...situationForm,
      id_agent: Number(situationForm.id_agent),
      date_debut: situationForm.date_debut || null,
      date_fin: situationForm.date_fin || null,
    };

    const url = editingSituationId
      ? `${SITUATION_API}/${editingSituationId}`
      : SITUATION_API;

    const response = await apiFetch(url, {
      method: editingSituationId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Erreur lors de l'enregistrement de la situation.");
    }

    await loadSituations();
    resetSituationForm();

    setMessage(
      editingSituationId
        ? 'Situation modifiée avec succès.'
        : 'Situation ajoutée avec succès.'
    );

    setError('');
    setPage('situations');
  } catch (error) {
    setError(error.message || "Impossible d'enregistrer la situation.");
  }
}

function editSituation(situation) {
  setSituationForm({
    id_agent: String(situation.id_agent ?? ''),
    type_situation: situation.type_situation || '',
    description: situation.description || '',
    date_debut: situation.date_debut
      ? String(situation.date_debut).slice(0, 10)
      : '',
    date_fin: situation.date_fin
      ? String(situation.date_fin).slice(0, 10)
      : '',
    reference_document: situation.reference_document || '',
    observations: situation.observations || '',
  });

  setEditingSituationId(situation.id_situation);
  setPage('situation-form');
}

async function deleteSituation(id) {
  if (!window.confirm('Voulez-vous vraiment supprimer cette situation ?')) {
    return;
  }

  try {
    const response = await apiFetch(`${SITUATION_API}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la suppression de la situation.');
    }

    await loadSituations();
    setMessage('Situation supprimée avec succès.');
    setError('');
  } catch (error) {
    setError(error.message || 'Impossible de supprimer cette situation.');
  }
}

async function deleteNotification(notification) {
  const confirmation = window.confirm(
    `Voulez-vous vraiment supprimer la notification "${notification.titre}" ?`
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(
      `${NOTIFICATIONS_API}/${notification.id_notification}`,
      {
        method: 'DELETE',
      }
    );

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || 'Erreur lors de la suppression.');
    }

    await loadNotifications();

    notify('Notification supprimée avec succès.');
  } catch (error) {
    setError(error.message || 'Impossible de supprimer la notification.');
  }
}

async function saveZap(e) {
  e.preventDefault();
  setError('');
  setMessage('');

  try {
    const url = editingZapId
      ? `http://localhost:3000/zaps/${editingZapId}`
      : 'http://localhost:3000/zaps';

    const response = await apiFetch(url, {
      method: editingZapId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(zapForm),
    });

    if (!response.ok) {
      throw new Error('Erreur lors de l’enregistrement');
    }

    setMessage(
      editingZapId
        ? 'ZAP modifié avec succès.'
        : 'ZAP ajouté avec succès.'
    );

    setZapForm({
      code_zap: '',
      nom_zap: '',
      description: '',
    });

    setEditingZapId(null);
    await loadZaps();
    setPage('zaps');
  } catch (error) {
    setError(error.message);
  }
}

function editZap(zap) {
  setZapForm({
    code_zap: zap.code_zap || '',
    nom_zap: zap.nom_zap || '',
    description: zap.description || '',
  });

  setEditingZapId(zap.id_zap);
  setError('');
  setMessage('');
  setPage('zap-form');
}

function editEtablissement(etab) {
  setEtablissementForm({
    numero: etab.numero || '',
    code_etablissement: etab.code_etablissement || '',
    nom_etablissement: etab.nom_etablissement || '',
    id_zap: etab.id_zap || '',
  });

  setEditingEtablissementId(etab.id_etablissement);
  setError('');
  setMessage('');
  setPage('etablissement-form');
}

function editNotification(notification) {
  setNotificationForm({
    id_utilisateur: notification.id_utilisateur ?? '',
    titre: notification.titre || '',
    message: notification.message || '',
    type_notification: notification.type_notification || '',
    lue: Number(notification.lue),
  });

  setEditingNotificationId(notification.id_notification);
  setError('');
  setMessage('');
  setPage('notification-form');
}

async function archiveZap(id) {
  const confirmation = window.confirm(
    'Voulez-vous vraiment archiver cette ZAP ?'
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(
      `http://localhost:3000/zaps/${id}/archive`,
      { method: 'PATCH' }
    );

    if (!response.ok) {
      throw new Error("Erreur lors de l'archivage de la ZAP.");
    }

    setMessage('ZAP archivée avec succès.');
    await loadZaps();
  } catch (error) {
    setError(error.message || "Impossible d'archiver la ZAP.");
  }
}

async function unarchiveZap(id) {
  const confirmation = window.confirm(
    'Voulez-vous vraiment désarchiver cette ZAP ?'
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(
      `http://localhost:3000/zaps/${id}/unarchive`,
      { method: 'PATCH' }
    );

    if (!response.ok) {
      throw new Error('Erreur lors du désarchivage de la ZAP.');
    }

    setMessage('ZAP désarchivée avec succès.');

    await loadZaps();
    await loadArchivedZaps();
  } catch (error) {
    setError(error.message || 'Impossible de désarchiver la ZAP.');
  }
}

async function archiveEtablissement(id) {
  const confirmation = window.confirm(
    'Voulez-vous vraiment archiver cet établissement ?'
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(
      `http://localhost:3000/etablissements/${id}/archive`,
      { method: 'PATCH' }
    );

    if (!response.ok) {
      throw new Error("Erreur lors de l'archivage de l'établissement.");
    }

    setMessage('Établissement archivé avec succès.');
    await loadEtablissements();
  } catch (error) {
    setError(error.message || "Impossible d'archiver l'établissement.");
  }
}

async function unarchiveEtablissement(id) {
  const confirmation = window.confirm(
    'Voulez-vous vraiment désarchiver cet établissement ?'
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(
      `http://localhost:3000/etablissements/${id}/unarchive`,
      { method: 'PATCH' }
    );

    if (!response.ok) {
      throw new Error("Erreur lors du désarchivage de l'établissement.");
    }

    setMessage('Établissement désarchivé avec succès.');

    await loadEtablissements();
    await loadArchivedEtablissements();
  } catch (error) {
    setError(error.message || "Impossible de désarchiver l'établissement.");
  }
}


async function enregistrerHistorique(action, table, idElement, description) {
  try {
    const utilisateur = JSON.parse(
      sessionStorage.getItem('utilisateur_connecte') || 'null',
    );

    const response = await apiFetch(HISTORIQUE_API, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id_utilisateur: utilisateur?.id_utilisateur ?? null,
        action,
        table_concernee: table,
        id_element: idElement || null,
        description,
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail);
    }

    const resultat = await response.json();
    console.log('Historique enregistré:', resultat);
    return resultat;
  } catch (error) {
    console.error('Erreur historique:', error);
  }
}

async function saveEtablissement(e) {
  e.preventDefault();
  setError('');
  setMessage('');

  try {
    const url = editingEtablissementId
      ? `http://localhost:3000/etablissements/${editingEtablissementId}`
      : 'http://localhost:3000/etablissements';

    const response = await apiFetch(url, {
      method: editingEtablissementId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(etablissementForm),
    });

    if (!response.ok) {
      throw new Error("Erreur lors de l'enregistrement.");
    }

    setMessage(
      editingEtablissementId
        ? 'Établissement modifié avec succès.'
        : 'Établissement ajouté avec succès.'
    );

    setEtablissementForm({
      numero: '',
      code_etablissement: '',
      nom_etablissement: '',
      id_zap: '',
    });

    setEditingEtablissementId(null);
    await loadEtablissements();
    setPage('etablissements');
  } catch (err) {
    setError(err.message || "Impossible d'enregistrer l'établissement.");
  }
}

async function saveNotification(event) {
  event.preventDefault();
  setError('');
  setMessage('');

  try {
    const payload = {
      ...notificationForm,
      id_utilisateur:
        notificationForm.id_utilisateur === ''
          ? null
          : Number(notificationForm.id_utilisateur),
      lue: Number(notificationForm.lue),
    };

    const response = await apiFetch(
      editingNotificationId
        ? `${NOTIFICATIONS_API}/${editingNotificationId}`
        : NOTIFICATIONS_API,
      {
        method: editingNotificationId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || 'Erreur lors de l’enregistrement.');
    }

    await loadNotifications();

    setNotificationForm({
      id_utilisateur: '',
      titre: '',
      message: '',
      type_notification: '',
      lue: 0,
    });

    setEditingNotificationId(null);
    setPage('notifications');

    notify(
      editingNotificationId
        ? 'Notification modifiée avec succès.'
        : 'Notification ajoutée avec succès.',
    );
  } catch (error) {
    setError(error.message || 'Erreur lors de l’enregistrement.');
  }
}

async function saveUtilisateur(event) {
  event.preventDefault();
  setError('');
  setMessage('');

  try {
    const payload = {
      ...utilisateurForm,
      actif: Number(utilisateurForm.actif),
    };

    if (editingUtilisateurId && !payload.mot_de_passe) {
      delete payload.mot_de_passe;
    }

    const response = await apiFetch(
      editingUtilisateurId
        ? `${UTILISATEURS_API}/${editingUtilisateurId}`
        : UTILISATEURS_API,
      {
        method: editingUtilisateurId ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(
        detail || 'Erreur lors de l’enregistrement de l’utilisateur.',
      );
    }

    await loadUtilisateurs();

    setUtilisateurForm({
      nom: '',
      prenom: '',
      email: '',
      mot_de_passe: '',
      role: 'CONSULTATION',
      actif: 1,
    });

    setEditingUtilisateurId(null);
    setPage('utilisateurs');

    notify(
      editingUtilisateurId
        ? 'Utilisateur modifié avec succès.'
        : 'Utilisateur ajouté avec succès.',
    );
  } catch (error) {
    setError(
      error.message || 'Erreur lors de l’enregistrement.',
    );
  }
}

function editUtilisateur(utilisateur) {
  setUtilisateurForm({
    nom: utilisateur.nom || '',
    prenom: utilisateur.prenom || '',
    email: utilisateur.email || '',
    mot_de_passe: '',
    role: utilisateur.role || 'CONSULTATION',
    actif: Number(utilisateur.actif),
  });

  setEditingUtilisateurId(utilisateur.id_utilisateur);
  setError('');
  setMessage('');
  setPage('utilisateur-form');
}
async function deleteUtilisateur(utilisateur) {
  const confirmation = window.confirm(
    `Voulez-vous vraiment supprimer l'utilisateur "${utilisateur.nom} ${utilisateur.prenom}" ?`
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(
      `${UTILISATEURS_API}/${utilisateur.id_utilisateur}`,
      {
        method: 'DELETE',
      }
    );

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || 'Erreur lors de la suppression.');
    }

    await loadUtilisateurs();

    notify('Utilisateur supprimé avec succès.');
  } catch (error) {
    setError(error.message || 'Impossible de supprimer cet utilisateur.');
  }
}

async function saveContrat(e) {
  e.preventDefault();
  setError('');
  setMessage('');

  try {
    const payload = { ...contratForm };

    payload.id_agent = Number(payload.id_agent);

    if (payload.id_contrat_precedent === '') {
      payload.id_contrat_precedent = null;
    } else {
      payload.id_contrat_precedent = Number(
        payload.id_contrat_precedent,
      );
    }

    Object.keys(payload).forEach((key) => {
      if (payload[key] === '') {
        payload[key] = null;
      }
    });

    const url = editingContratId
      ? `${CONTRAT_API}/${editingContratId}`
      : CONTRAT_API;

    const response = await apiFetch(url, {
      method: editingContratId ? 'PUT' : 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || "Erreur lors de l'enregistrement.");
    }

    await loadContrats();

    setContratForm(initialContratForm);
    setEditingContratId(null);
    setPage('contrats');

    notify(
      editingContratId
        ? 'Contrat modifié avec succès.'
        : 'Contrat ajouté avec succès.',
    );
  } catch (error) {
    setError(error.message || "Impossible d'enregistrer le contrat.");
  }
}


  useEffect(() => {
    loadAgents();
    loadZaps();
    loadArchivedZaps();
    loadEtablissements();
    loadArchivedEtablissements();
    loadContrats();
    loadDocuments();
    loadDiplomes();
    loadAffectations();
    loadSituations();
    loadHistoriques();
    loadNotifications();
    loadUtilisateurs();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => loadAgents(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  function notify(text) {
    setMessage(text);
    setTimeout(() => setMessage(''), 3500);
  }

  function openNewForm() {
    setForm(initialForm);
    setEditingId(null);
    setPage('form');
  }

  function openEditForm(agent) {
    const values = { ...initialForm };
    Object.keys(values).forEach((key) => {
      values[key] = agent[key] ?? '';
    });
    setForm(values);
    setEditingId(agent.id_agent);
    setPage('form');
  }

  function handleDetails(agent) {
  setSelectedAgent(agent);
  setPage('agent-details');
}

  function openEditContrat(contrat) {
  const values = { ...initialContratForm };

  Object.keys(values).forEach((key) => {
    values[key] = contrat[key] ?? '';
  });

  if (contrat.date_debut) {
    values.date_debut = String(contrat.date_debut).slice(0, 10);
  }

  if (contrat.date_fin) {
    values.date_fin = String(contrat.date_fin).slice(0, 10);
  }

  setContratForm(values);
  setEditingContratId(contrat.id_contrat);
  setError('');
  setMessage('');
  setPage('contrat-form');
}

  function updateField(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  async function saveAgent(event) {
  event.preventDefault();
  setMessage('');
  setError('');

  const modification = editingId !== null;

  try {
    const payload = { ...form };

    ['id_zap', 'id_etablissement'].forEach((key) => {
      payload[key] = payload[key] === '' ? null : Number(payload[key]);
    });

    Object.keys(payload).forEach((key) => {
      if (payload[key] === '') payload[key] = null;
    });

    setLoading(true);

    const response = await apiFetch(
      modification ? `${API}/${editingId}` : API,
      {
        method: modification ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || "Échec de l'enregistrement");
    }

    const resultat = await response.json();

    await enregistrerHistorique(
      modification ? 'MODIFICATION' : 'AJOUT',
      'agents_contractuels',
      resultat.id_agent ?? editingId,
      modification
        ? 'Modification d’un agent contractuel'
        : 'Ajout d’un agent contractuel',
    );

    await loadAgents();
    await loadHistoriques();

    setPage('agents');
    notify(
      modification
        ? 'Agent modifié avec succès.'
        : 'Agent ajouté avec succès.',
    );

    setForm(initialForm);
    setEditingId(null);
  } catch (err) {
    setError(err.message || "Échec de l'enregistrement.");
  } finally {
    setLoading(false);
  }
}
  async function archiveAgent(agent) {
    if (!window.confirm(`Archiver l’agent ${agent.nom} ${agent.prenom} ?`)) return;

    try {
      const response = await apiFetch(`${API}/${agent.id_agent}/archive`, {
        method: 'PATCH',
      });
      if (!response.ok) throw new Error('Échec de l’archivage');

      await loadAgents(search);
      notify('Agent archivé avec succès.');
    } catch (err) {
      setError(err.message);
    }
  }

    async function deleteAgent(agent) {
  const confirmation = window.confirm(
    `Voulez-vous vraiment supprimer définitivement l’agent ${agent.nom} ${agent.prenom} ?`
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(`${API}/${agent.id_agent}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || 'Erreur lors de la suppression.');
    }

    await enregistrerHistorique(
      'SUPPRESSION',
      'agents_contractuels',
      agent.id_agent,
      `Suppression de l’agent ${agent.nom} ${agent.prenom}`
    );

    await loadAgents(search);
    await loadHistoriques();

    notify('Agent supprimé avec succès.');
  } catch (err) {
    setError(err.message || 'Impossible de supprimer cet agent.');
  }
}

  const actifs = agents.filter((agent) => Number(agent.actif) === 1);
  const archives = agents.filter((agent) => Number(agent.actif) === 0);
   
  const agentsFiltres = actifs.filter((agent) => {
  const recherche = search.toLowerCase();

  const correspondRecherche =
    `${agent.nom || ''} ${agent.prenom || ''} ${agent.matricule || ''}`
      .toLowerCase()
      .includes(recherche);

  const correspondZap = !filtreZap ||
    String(agent.zap) === String(filtreZap);

  const correspondEtablissement = !filtreEtablissement ||
    String(agent.id_etablissement) === String(filtreEtablissement);

  return correspondRecherche &&
    correspondZap &&
    correspondEtablissement;
});

const totalPages = Math.ceil(agentsFiltres.length / agentsParPage);

const agentsAffiches = agentsFiltres.slice(
  (agentPage - 1) * agentsParPage,
  agentPage * agentsParPage
);

  function navigate(destination) {
    setPage(destination);
    setError('');
    setMessage('');
  }

  async function deleteContrat(contrat) {
  const confirmation = window.confirm(
    `Voulez-vous vraiment supprimer le contrat ${contrat.numero_contrat} ?`,
  );

  if (!confirmation) return;

  setError('');
  setMessage('');

  try {
    const response = await apiFetch(
      `${CONTRAT_API}/${contrat.id_contrat}`,
      {
        method: 'DELETE',
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(detail || 'Erreur lors de la suppression.');
    }

    await loadContrats();
    notify('Contrat supprimé avec succès.');
  } catch (error) {
    setError(error.message || 'Impossible de supprimer le contrat.');
  }
}

if (!currentUser) {
  return <Login onLogin={handleLogin} />;
}
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">CV</div>
          <div>
            <strong>CISCO VOHIBATO</strong>
            <span>Gestion des agents</span>
          </div>
        </div>

        <div className="side-label">MENU PRINCIPAL</div>
        <nav className="side-nav">
          <button className={page === 'dashboard' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('dashboard')}>
            <span>▦</span> Tableau de bord
          </button>
          <button className={page === 'agents' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('agents')}>
            <span>♙</span> Agents contractuels
          </button>
          
          <button
  className={
    page === 'zaps' || page === 'zap-form'
      ? 'nav-item active'
      : 'nav-item'
  }
  onClick={() => {
    setPage('zaps');
    setError('');
    setMessage('');
    loadZaps();
  }}
>
  <span>⌂</span> Gestion des ZAP
</button>
<button
  className={
    page === 'etablissements' || page === 'etablissement-form'
      ? 'nav-item active'
      : 'nav-item'
  }
  onClick={() => {
    setPage('etablissements');
    setError('');
    setMessage('');
    loadEtablissements();
  }}
>
  <span>⌂</span> Gestion des établissements
</button>
<button
  className={
    page === 'contrats' || page === 'contrat-form'
      ? 'nav-item active'
      : 'nav-item'
  }
  onClick={() => {
    setPage('contrats');
    setError('');
    setMessage('');
    loadContrats();
  }}
>
  <span>▤</span> Gestion des contrats
</button>
<button
  className={page === 'documents' ? 'nav-item active' : 'nav-item'}
  onClick={() => {
    setPage('documents');
    setError('');
    setMessage('');
    loadDocuments();
  }}
>
  <span>📁</span> Gestion des documents
</button>

<button
  className={page === 'diplomes' ? 'nav-item active' : 'nav-item'}
  onClick={() => {
    setPage('diplomes');
    setError('');
    setMessage('');
    loadDiplomes();
  }}
>
  <span>🎓</span> Gestion des diplômes
</button>
<button
  className={
    page === 'affectations' || page === 'affectation-form'
      ? 'nav-item active'
      : 'nav-item'
  }
  onClick={() => {
    setPage('affectations');
    setError('');
    setMessage('');
    loadAffectations();
  }}
>
  <span>📍</span> Gestion des affectations
</button>
<button
  className={
    page === 'situations' || page === 'situation-form'
      ? 'nav-item active'
      : 'nav-item'
  }
  onClick={() => {
    setPage('situations');
    setError('');
    setMessage('');
    loadSituations();
  }}
>
  <span>📋</span> Situations administratives
</button>
<button
  className={
    page === 'historiques' ? 'nav-item active' : 'nav-item'
  }
  onClick={() => {
    setPage('historiques');
    setError('');
    setMessage('');
    loadHistoriques();
  }}
>
  <span>📜</span> Historique des actions
</button>
<button
  className={
    page === 'notifications' ? 'nav-item active' : 'nav-item'
  }
  onClick={() => {
    setPage('notifications');
    setError('');
    setMessage('');
    loadNotifications();
  }}
>
  <span>🔔</span> Notifications
</button>
<button
  className={
    page === 'utilisateurs' ? 'nav-item active' : 'nav-item'
  }
  onClick={() => {
    setPage('utilisateurs');
    setError('');
    setMessage('');
    loadUtilisateurs();
  }}
>
  <span>👤</span> Utilisateurs
</button>
          <button className={page === 'archives' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('archives')}>
            <span>▤</span> Archives
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="online-dot" />
          <div><strong>Système actif</strong><span>Gestion administrative</span></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="breadcrumb">CISCO / VOHIBATO</span>
            <span className="topbar-subtitle">Espace d’administration</span>
          </div>
          <div className="admin-chip">
            <div className="admin-avatar">A</div>
            <div><strong>Administrateur</strong><span>Gestionnaire</span></div>
          </div>
        </header>

        <section className="content">
          {message && <div className="alert success-alert">✓ {message}</div>}
          {error && <div className="alert error-alert">! {error}</div>}

          {page === 'dashboard' && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">VOTRE ESPACE DE TRAVAIL</span>
                  <h1>Tableau de bord</h1>
                  <p>Bienvenue dans la plateforme de gestion des agents contractuels.</p>
                </div>
                <button className="primary-btn" onClick={openNewForm}>＋ Nouvel agent</button>
              </div>

              <div className="hero-banner">
                <div className="hero-content">
                  <span className="hero-tag">CISCO VOHIBATO</span>
                  <h2>Une gestion simple,<br />un suivi efficace.</h2>
                  <p>Centralisez les informations et facilitez le suivi administratif de vos agents contractuels.</p>
                  <button className="hero-btn" onClick={() => navigate('agents')}>Consulter les agents <span>→</span></button>
                </div>
                <div className="hero-decoration"><span>CV</span></div>
              </div>

              <div className="section-heading">
                <div><h2>Vue d’ensemble</h2><p>Statistiques des agents enregistrés</p></div>
                <span className="live-badge"><i /> Données actuelles</span>
              </div>

              <div className="stats-grid">
                <StatCard icon="♙" label="Total des agents" value={agents.length} note="Agents enregistrés" color="blue" />
                <StatCard icon="✓" label="Agents actifs" value={actifs.length} note="En activité" color="green" />
                <StatCard icon="▣" label="Agents archivés" value={archives.length} note="Hors liste active" color="orange" />
                <StatCard icon="⌂" label="Établissements" value={new Set(actifs.map(a => a.id_etablissement).filter(Boolean)).size} note="Avec agents actifs" color="purple" />
              </div>

              <div className="panel recent-panel">
                <div className="panel-heading">
                  <div><h2>Derniers agents</h2><p>Les agents récemment enregistrés</p></div>
                  <button className="text-btn" onClick={() => navigate('agents')}>Voir la liste →</button>
                </div>
                <AgentTable
  agents={actifs.slice(0, 5)}
  onEdit={openEditForm}
  onArchive={archiveAgent}
  onDelete={deleteAgent}
  onDetails={handleDetails}
/>
                {!actifs.length && !loading && <EmptyState text="Aucun agent enregistré pour le moment." />}
              </div>
            </>
          )}

          {page === 'agents' && (
            <>
              <div className="page-heading">
                <div><span className="eyebrow">RÉPERTOIRE ADMINISTRATIF</span><h1>Agents contractuels</h1><p>Consultez et gérez les informations de vos agents.</p></div>
                <button className="primary-btn" onClick={openNewForm}>＋ Ajouter un agent</button>
              </div>
              <div className="panel">
                <div className="list-toolbar">
                  <div><h2>Liste des agents</h2><p>{actifs.length} agent(s) actif(s)</p></div>
                  <div className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher nom, matricule..." /></div>
                </div>
                {loading ? (
  <EmptyState text="Chargement des données..." />
) : (
  <AgentTable
    agents={actifs}
    onEdit={openEditForm}
    onArchive={archiveAgent}
    onDelete={deleteAgent}
    onDetails={handleDetails}
  />
)}
                {!loading && !actifs.length && <EmptyState text="Aucun agent trouvé." />}
              </div>
            </>
          )}


          {page === 'agent-details' && selectedAgent && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">FICHE ADMINISTRATIVE</span>
                  <h1>Détails de l'agent</h1>
                  <p>Informations de l'agent contractuel.</p>
                </div>

                <button
                  className="secondary-btn"
                  onClick={() => setPage('agents')}
                >
                  ← Retour à la liste
                </button>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h2>
                      {selectedAgent.nom} {selectedAgent.prenom}
                    </h2>
                    <p>
                      Matricule : {selectedAgent.matricule || '—'}
                    </p>
                  </div>
                </div>

               
<div className="details-grid">

  <div><strong>Matricule</strong><p>{selectedAgent.matricule || '—'}</p></div>
  <div><strong>CIN</strong><p>{selectedAgent.cin || '—'}</p></div>
  <div><strong>Nom</strong><p>{selectedAgent.nom || '—'}</p></div>
  <div><strong>Prénom(s)</strong><p>{selectedAgent.prenom || '—'}</p></div>
  <div><strong>Date de naissance</strong><p>{selectedAgent.date_naissance || '—'}</p></div>
  <div><strong>Lieu de naissance</strong><p>{selectedAgent.lieu_naissance || '—'}</p></div>
  <div><strong>Sexe</strong><p>{selectedAgent.sexe || '—'}</p></div>
  <div><strong>Téléphone</strong><p>{selectedAgent.telephone || '—'}</p></div>
  <div><strong>Email</strong><p>{selectedAgent.email || '—'}</p></div>
  <div><strong>Adresse</strong><p>{selectedAgent.adresse || '—'}</p></div>

  <div><strong>Fonction / Poste</strong><p>{selectedAgent.fonction || '—'}</p></div>
  <div><strong>Corps</strong><p>{selectedAgent.corps || '—'}</p></div>
  <div><strong>Catégorie</strong><p>{selectedAgent.categorie || '—'}</p></div>
  <div><strong>Spécialité</strong><p>{selectedAgent.specialite || '—'}</p></div>
  <div><strong>Niveau d'étude</strong><p>{selectedAgent.niveau || '—'}</p></div>
  <div><strong>Statut</strong><p>{selectedAgent.statut || '—'}</p></div>

  
<div>
  <strong>ZAP</strong>
  <p>
    {(() => {
      const zap = zaps.find(
        z => Number(z.id_zap) === Number(selectedAgent.id_zap)
      );
      return zap
        ? `${zap.code_zap} - ${zap.nom_zap}`
        : '—';
    })()}
  </p>
</div>

<div>
  <strong>Établissement</strong>
  <p>
    {(() => {
      const etablissement = etablissements.find(
        e => Number(e.id_etablissement) === Number(selectedAgent.id_etablissement)
      );
      return etablissement
        ? `${etablissement.code_etablissement} - ${etablissement.nom_etablissement}`
        : '—';
    })()}
  </p>
</div>


  <div><strong>Date de recrutement</strong><p>{selectedAgent.date_recrutement || '—'}</p></div>

  <div>
    <strong>Observations</strong>
    <p>{selectedAgent.observation || '—'}</p>
  </div>

</div>

                
              </div>
            </>
          )}


          {page === 'archives' && (
            <>
              <div className="page-heading"><div><span className="eyebrow">HISTORIQUE</span><h1>Agents archivés</h1><p>Agents retirés de la liste active.</p></div></div>
              <div className="panel">
                <div className="panel-heading"><div><h2>Archives</h2><p>{archives.length} agent(s) archivé(s)</p></div></div>
              <AgentTable
  agents={archives}
  onEdit={openEditForm}
  archived
/>
              </div>
            </>
          )}

          
{page === 'contrats' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Gestion des contrats</h1>
        <p>Consultez et gérez les contrats des agents contractuels.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          setContratForm({ ...initialContratForm });
          setEditingContratId(null);
          setError('');
          setMessage('');
          setPage('contrat-form');
        }}
      >
        ＋ Nouveau contrat
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des contrats</h2>
          <p>{contrats.length} contrat(s) enregistré(s)</p>
        </div>

        <div className="search-box">
          <span>⌕</span>
          <input
            value={searchContrat}
            onChange={(e) => setSearchContrat(e.target.value)}
            placeholder="Rechercher un contrat..."
          />
        </div>
        <div className="filter-group">
  <label htmlFor="filtreStatut">Filtrer par statut :</label>

  <select
    id="filtreStatut"
    className="form-control"
    value={filtreStatut}
    onChange={(e) => setFiltreStatut(e.target.value)}
  >
    <option value="TOUS">Tous les statuts</option>
    <option value="EN_PREPARATION">En préparation</option>
    <option value="ACTIF">Actif</option>
    <option value="TERMINE">Terminé</option>
  </select>
</div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>N° CONTRAT</th>
              <th>AGENT</th>
              <th>TYPE</th>
              <th>FONCTION</th>
              <th>DATE DÉBUT</th>
              <th>DATE FIN</th>
              <th>STATUT</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {contrats
  .filter((contrat) => {
    const agent = agents.find(
      (a) =>
        Number(a.id_agent) === Number(contrat.id_agent)
    );

    const nomAgent = agent
      ? `${agent.nom} ${agent.prenom}`
      : '';

    const recherche = searchContrat.toLowerCase();

    const correspondRecherche =
      (contrat.numero_contrat || '')
        .toLowerCase()
        .includes(recherche) ||
      (contrat.type_contrat || '')
        .toLowerCase()
        .includes(recherche) ||
      (contrat.statut_contrat || '')
        .toLowerCase()
        .includes(recherche) ||
      nomAgent.toLowerCase().includes(recherche);

    const correspondStatut =
      filtreStatut === 'TOUS' ||
      contrat.statut_contrat === filtreStatut;

    return correspondRecherche && correspondStatut;
  })
              .map((contrat) => {
                const agent = agents.find(
                  (a) =>
                    Number(a.id_agent) === Number(contrat.id_agent)
                );

                return (
                  <tr key={contrat.id_contrat}>
                    <td>
                      <span className="matricule">
                        {contrat.numero_contrat}
                      </span>
                    </td>

                    <td>
                      {agent
                        ? `${agent.nom} ${agent.prenom}`
                        : `Agent #${contrat.id_agent}`}
                    </td>

                    <td>{contrat.type_contrat || '—'}</td>
                    <td>{contrat.fonction_contrat || '—'}</td>

                    <td>
                      {contrat.date_debut
                        ? String(contrat.date_debut).slice(0, 10)
                        : '—'}
                    </td>

                    <td>
                      {contrat.date_fin
                        ? String(contrat.date_fin).slice(0, 10)
                        : '—'}
                    </td>

                    <td>
                      <span className="status-pill status-active">
                        {contrat.statut_contrat}
                      </span>
                    </td>

                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          title="Modifier"
                          className="icon-btn edit-action"
                          onClick={() => openEditContrat(contrat)}
                        >
                          ✎
                        </button>

                        <button
                          type="button"
                          title="Supprimer"
                          className="icon-btn delete-action"
                          onClick={() => deleteContrat(contrat)}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>

        {!contrats.length && (
          <EmptyState text="Aucun contrat enregistré." />
        )}
      </div>
    </div>
  </>
)}


{page === 'documents' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Gestion des documents</h1>
        <p>Consultez les documents des agents contractuels.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          setPage('document-form');
          setError('');
          setMessage('');
        }}
      >
        ＋ Nouveau document
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des documents</h2>
          <p>{documents.length} document(s) enregistré(s)</p>
        </div>
      </div>

      <div className="form-grid" style={{ marginBottom: '20px' }}>
        <div className="field">
          <label>Rechercher un document ou un agent</label>
          <input
            type="text"
            className="form-control"
            placeholder="Nom du document, nom de l'agent..."
            value={searchDocument}
            onChange={(e) => setSearchDocument(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Filtrer par type</label>
          <select
            className="form-control"
            value={filterTypeDocument}
            onChange={(e) => setFilterTypeDocument(e.target.value)}
          >
            <option value="">Tous les types</option>
            <option value="CIN">CIN</option>
            <option value="DIPLOME">Diplôme</option>
            <option value="CONTRAT">Contrat</option>
            <option value="CV">CV</option>
            <option value="AUTRE">Autre</option>
          </select>
        </div>

        <div className="field">
          <label>Réinitialisation</label>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              setSearchDocument('');
              setFilterTypeDocument('');
            }}
          >
            Réinitialiser les filtres
          </button>
        </div>
      </div>

      {loadingDocuments ? (
        <p>Chargement des documents...</p>
      ) : filteredDocuments.length === 0 ? (
        <EmptyState text="Aucun document correspondant à votre recherche." />
      ) : (
        <div className="table-wrap">
          <table className="agent-table">
            <thead>
              <tr>
                <th>AGENT</th>
                <th>TYPE</th>
                <th>NOM DU DOCUMENT</th>
                <th>DATE</th>
                <th>DESCRIPTION</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.map((document) => {
                const agent = agents.find(
                  (a) =>
                    Number(a.id_agent) === Number(document.id_agent)
                );

                return (
                  <tr key={document.id_document}>
                    <td>
                      {agent
                        ? `${agent.nom} ${agent.prenom}`
                        : `Agent #${document.id_agent}`}
                    </td>

                    <td>{document.type_document || '—'}</td>
                    <td>{document.nom_document || '—'}</td>
                    <td>
                      {document.date_document
                        ? String(document.date_document).slice(0, 10)
                        : '—'}
                    </td>
                    <td>{document.description || '—'}</td>

                    <td>
                      <div className="row-actions">
                        <button
  type="button"
  className="icon-btn"
  title="Voir le document"
  onClick={() =>
    window.open(
      `${DOCUMENT_API}/${document.id_document}/voir`,
      '_blank'
    )
  }
>
  👁
</button>
                        <button
                          type="button"
                          className="icon-btn edit-action"
                          title="Télécharger"
                          onClick={() =>
                            window.open(
                              `${DOCUMENT_API}/${document.id_document}/telecharger`,
                              '_blank'
                            )
                          }
                        >
                          ↓
                        </button>

                        <button
                          type="button"
                          className="icon-btn delete-action"
                          title="Supprimer"
                          onClick={async () => {
                            if (!window.confirm('Supprimer ce document ?')) return;

                            try {
                              const response = await apiFetch(
                                `${DOCUMENT_API}/${document.id_document}`,
                                { method: 'DELETE' }
                              );

                              if (!response.ok) {
                                throw new Error('Erreur de suppression');
                              }

                              loadDocuments();
                            } catch (error) {
                              setError(error.message);
                            }
                          }}
                        >
                          🗑
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  </>
)}

{page === 'diplomes' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Gestion des diplômes</h1>
        <p>Consultez et gérez les diplômes des agents contractuels.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          resetDiplomeForm();
          setPage('diplome-form');
        }}
      >
        ＋ Ajouter un diplôme
      </button>
    </div>

    <div className="panel">
      <div className="list-toolbar">
        <div>
          <h2>Liste des diplômes</h2>
          <p>{diplomes.length} diplôme(s) enregistré(s)</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Agent</th>
              <th>Intitulé du diplôme</th>
              <th>Établissement</th>
              <th>Spécialité</th>
              <th>Année</th>
              <th>Justificatif</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {diplomes.length > 0 ? (
              diplomes.map((d) => (
                <tr key={d.id_diplome}>
                  <td>{d.id_diplome}</td>
                  <td>{d.id_agent}</td>
                  <td>{d.intitule_diplome}</td>
                  <td>{d.etablissement_formation || '-'}</td>
                  <td>{d.specialite || '-'}</td>
                  <td>{d.annee_obtention || '-'}</td>
                  <td>{d.fichier_justificatif || 'Aucun fichier'}</td>
                  <td className="action-buttons">
  <button
    type="button"
    className="icon-btn btn-edit"
    title="Modifier"
    onClick={() => editDiplome(d)}
  >
    ✏️
  </button>

  <button
    type="button"
    className="icon-btn delete-action"
    title="Supprimer"
    onClick={() => deleteDiplome(d.id_diplome)}
  >
    🗑️
  </button>
</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8">
                  <div className="empty-state">
                    Aucun diplôme enregistré.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  </>
)}

{page === 'diplome-form' && (
  <>
    <div className="page-heading">
      <div>
        <h1>
          {editingDiplome ? 'Modifier un diplôme' : 'Ajouter un diplôme'}
        </h1>
        <p>Informations du diplôme de l'agent contractuel.</p>
      </div>
    </div>

    <form className="panel agent-form" onSubmit={saveDiplome}>
      <div className="panel-header">
        <h2>Informations du diplôme</h2>
      </div>

      <div className="form-grid">
        <SelectField
          label="Agent contractuel"
          name="id_agent"
          value={diplomeForm.id_agent}
          onChange={handleDiplomeChange}
          options={agents.map((a) => [
            String(a.id_agent),
            `${a.nom} ${a.prenom}`,
          ])}
        />

        <Field
          label="Intitulé du diplôme"
          name="intitule_diplome"
          value={diplomeForm.intitule_diplome}
          onChange={handleDiplomeChange}
          required
        />

        <Field
          label="Établissement de formation"
          name="etablissement_formation"
          value={diplomeForm.etablissement_formation}
          onChange={handleDiplomeChange}
        />

        <Field
          label="Spécialité"
          name="specialite"
          value={diplomeForm.specialite}
          onChange={handleDiplomeChange}
        />

        <Field
          label="Année d'obtention"
          name="annee_obtention"
          type="number"
          value={diplomeForm.annee_obtention}
          onChange={handleDiplomeChange}
        />

        <div className="field-group">
          <label htmlFor="diplome-file">Fichier justificatif</label>

          <input
            id="diplome-file"
            type="file"
            name="fichier"
            className="form-control"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={(e) => setDiplomeFile(e.target.files?.[0] || null)}
          />

          <small>
            {diplomeFile
              ? diplomeFile.name
              : 'Formats acceptés : PDF, JPG, PNG'}
          </small>
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            resetDiplomeForm();
            setPage('diplomes');
          }}
        >
          Annuler
        </button>

        <button type="submit" className="btn-primary">
          {editingDiplome ? 'Modifier' : 'Enregistrer'}
        </button>
      </div>
    </form>
  </>
)}

{page === 'document-form' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Nouveau document</h1>
        <p>Ajouter un document pour un agent contractuel.</p>
      </div>
    </div>

    <div className="panel">
      <form onSubmit={saveDocument} className="agent-form">
        <div className="form-grid">

          <div className="field">
            <label>Agent contractuel *</label>
            <select
              name="id_agent"
              className="form-control"
              value={documentForm.id_agent}
              onChange={handleDocumentChange}
              required
            >
              <option value="">Sélectionner un agent</option>
              {agents.map((agent) => (
                <option key={agent.id_agent} value={agent.id_agent}>
                  {agent.nom} {agent.prenom}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Type de document *</label>
            <select
              name="type_document"
              className="form-control"
              value={documentForm.type_document}
              onChange={handleDocumentChange}
              required
            >
              <option value="">Sélectionner le type</option>
              <option value="CIN">Carte d'identité nationale</option>
              <option value="DIPLOME">Diplôme</option>
              <option value="CONTRAT">Contrat</option>
              <option value="CV">CV</option>
              <option value="AUTRE">Autre</option>
            </select>
          </div>

          <div className="field">
            <label>Nom du document *</label>
            <input
              type="text"
              name="nom_document"
              className="form-control"
              value={documentForm.nom_document}
              onChange={handleDocumentChange}
              required
            />
          </div>

          <div className="field">
            <label>Date du document</label>
            <input
              type="date"
              name="date_document"
              className="form-control"
              value={documentForm.date_document}
              onChange={handleDocumentChange}
            />
          </div>

          <div className="field">
            <label>Fichier PDF / JPG / PNG *</label>
            <input
              type="file"
              name="fichier"
              className="form-control"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleDocumentChange}
              required
            />
          </div>

          <div className="field">
            <label>Description</label>
            <textarea
              name="description"
              className="form-control"
              value={documentForm.description}
              onChange={handleDocumentChange}
            />
          </div>

        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setPage('documents')}
          >
            Annuler
          </button>

          <button type="submit" className="primary-btn">
            Enregistrer le document
          </button>
        </div>
      </form>
    </div>
  </>
)}


{page === 'affectations' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Gestion des affectations</h1>
        <p>Consultez et gérez les affectations des agents contractuels.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          resetAffectationForm();
          setError('');
          setMessage('');
          setPage('affectation-form');
        }}
      >
        ＋ Nouvelle affectation
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des affectations</h2>
          <p>{affectations.length} affectation(s) enregistrée(s)</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>ZAP</th>
              <th>Établissement</th>
              <th>Fonction</th>
              <th>Date début</th>
              <th>Date fin</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {affectations.map((affectation) => {
              const agent = agents.find(
                (a) => Number(a.id_agent) === Number(affectation.id_agent)
              );

              const zap = zaps.find(
                (z) => Number(z.id_zap) === Number(affectation.id_zap)
              );

              const etablissement = etablissements.find(
                (e) =>
                  Number(e.id_etablissement) ===
                  Number(affectation.id_etablissement)
              );

              return (
                <tr key={affectation.id_affectation}>
                  <td>
                    {agent
                      ? `${agent.nom} ${agent.prenom}`
                      : `Agent #${affectation.id_agent}`}
                  </td>

                  <td>{zap?.nom_zap || '—'}</td>

                  <td>{etablissement?.nom_etablissement || '—'}</td>

                  <td>{affectation.fonction_affectee || '—'}</td>

                  <td>{affectation.date_debut?.slice(0, 10) || '—'}</td>

                  <td>{affectation.date_fin?.slice(0, 10) || '—'}</td>

                  <td>
                    {Number(affectation.affectation_actuelle) === 1
                      ? 'Actuelle'
                      : 'Ancienne'}
                  </td>

                  <td>
                   
<div className="row-actions">
  <button
    type="button"
    className="icon-btn edit-action"
    title="Modifier"
    onClick={() => editAffectation(affectation)}
  >
    ✏️
  </button>

  <button
    type="button"
    className="icon-btn archive-action"
    title="Supprimer"
    onClick={() =>
      deleteAffectation(affectation.id_affectation)
    }
  >
    🗑️
  </button>
</div>

                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {!affectations.length && (
          <EmptyState text="Aucune affectation enregistrée." />
        )}
      </div>
    </div>
  </>
)}


{page === 'affectation-form' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>
          {editingAffectationId
            ? 'Modifier une affectation'
            : 'Nouvelle affectation'}
        </h1>
        <p>Gérer l'affectation d'un agent contractuel.</p>
      </div>
    </div>

    <div className="panel">
      <form onSubmit={saveAffectation} className="agent-form">
        <div className="panel-header">
          <h2>Informations de l'affectation</h2>
        </div>

        <div className="form-grid">
          <div className="field">
            <label>Agent contractuel *</label>
            <select
              name="id_agent"
              className="form-control"
              value={affectationForm.id_agent}
              onChange={handleAffectationChange}
              required
            >
              <option value="">Sélectionner un agent</option>
              {agents.map((agent) => (
                <option key={agent.id_agent} value={agent.id_agent}>
                  {agent.nom} {agent.prenom}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>ZAP</label>
            <select
              name="id_zap"
              className="form-control"
              value={affectationForm.id_zap}
              onChange={handleAffectationChange}
            >
              <option value="">Sélectionner une ZAP</option>
              {zaps.map((zap) => (
                <option key={zap.id_zap} value={zap.id_zap}>
                  {zap.nom_zap}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Établissement</label>
            <select
              name="id_etablissement"
              className="form-control"
              value={affectationForm.id_etablissement}
              onChange={handleAffectationChange}
            >
              <option value="">Sélectionner un établissement</option>
              {etablissements.map((etablissement) => (
                <option
                  key={etablissement.id_etablissement}
                  value={etablissement.id_etablissement}
                >
                  {etablissement.nom_etablissement}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Fonction affectée</label>
            <input
              type="text"
              name="fonction_affectee"
              className="form-control"
              value={affectationForm.fonction_affectee}
              onChange={handleAffectationChange}
            />
          </div>

          <div className="field">
            <label>Date de début *</label>
            <input
              type="date"
              name="date_debut"
              className="form-control"
              value={affectationForm.date_debut}
              onChange={handleAffectationChange}
              required
            />
          </div>

          <div className="field">
            <label>Date de fin</label>
            <input
              type="date"
              name="date_fin"
              className="form-control"
              value={affectationForm.date_fin}
              onChange={handleAffectationChange}
            />
          </div>

          <div className="field">
            <label>Statut de l'affectation</label>
            <select
              name="affectation_actuelle"
              className="form-control"
              value={affectationForm.affectation_actuelle}
              onChange={handleAffectationChange}
            >
              <option value={1}>Actuelle</option>
              <option value={0}>Ancienne</option>
            </select>
          </div>

          <div className="field">
            <label>Motif</label>
            <textarea
              name="motif"
              className="form-control"
              value={affectationForm.motif}
              onChange={handleAffectationChange}
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              resetAffectationForm();
              setPage('affectations');
            }}
          >
            Annuler
          </button>

          <button type="submit" className="primary-btn">
            {editingAffectationId ? 'Modifier' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </div>
  </>
)}

{page === 'situations' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Situations administratives</h1>
        <p>
          Consultez et gérez les situations administratives
          des agents contractuels.
        </p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          resetSituationForm();
          setError('');
          setMessage('');
          setPage('situation-form');
        }}
      >
        ＋ Nouvelle situation
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des situations administratives</h2>
          <p>
            {situations.length} situation(s) enregistrée(s)
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>Type de situation</th>
              <th>Date début</th>
              <th>Date fin</th>
              <th>Référence document</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {situations.map((situation) => {
              const agent = agents.find(
                (a) =>
                  Number(a.id_agent) === Number(situation.id_agent)
              );

              return (
                <tr key={situation.id_situation}>
                  <td>
                    {agent
                      ? `${agent.nom} ${agent.prenom}`
                      : `Agent #${situation.id_agent}`}
                  </td>

                  <td>{situation.type_situation}</td>

                  <td>
                    {situation.date_debut?.slice(0, 10) || '—'}
                  </td>

                  <td>
                    {situation.date_fin?.slice(0, 10) || '—'}
                  </td>

                  <td>
                    {situation.reference_document || '—'}
                  </td>

                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        className="icon-btn edit-action"
                        title="Modifier"
                        onClick={() => editSituation(situation)}
                      >
                        ✏️
                      </button>

                      <button
                        type="button"
                        className="icon-btn archive-action"
                        title="Supprimer"
                        onClick={() =>
                          deleteSituation(situation.id_situation)
                        }
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {!situations.length && (
          <EmptyState text="Aucune situation administrative enregistrée." />
        )}
      </div>
    </div>
  </>
)}

{page === 'situation-form' && (
  <div className="panel">
    <div className="panel-header">
      <h2>
        {editingSituationId
          ? 'Modifier une situation administrative'
          : 'Ajouter une situation administrative'}
      </h2>
    </div>

    <form onSubmit={saveSituation}>
      <div className="form-grid">

        <div className="field">
          <label>Agent contractuel *</label>
          <select
            name="id_agent"
            className="form-control"
            value={situationForm.id_agent}
            onChange={handleSituationChange}
            required
          >
            <option value="">Sélectionner un agent</option>
            {agents.map((agent) => (
              <option key={agent.id_agent} value={agent.id_agent}>
                {agent.nom} {agent.prenom}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label>Type de situation *</label>
          <input
            type="text"
            name="type_situation"
            className="form-control"
            value={situationForm.type_situation}
            onChange={handleSituationChange}
            placeholder="Ex : Congé, disponibilité..."
            required
          />
        </div>

        <div className="field">
          <label>Date début</label>
          <input
            type="date"
            name="date_debut"
            className="form-control"
            value={situationForm.date_debut}
            onChange={handleSituationChange}
          />
        </div>

        <div className="field">
          <label>Date fin</label>
          <input
            type="date"
            name="date_fin"
            className="form-control"
            value={situationForm.date_fin}
            onChange={handleSituationChange}
          />
        </div>

        <div className="field">
          <label>Référence document</label>
          <input
            type="text"
            name="reference_document"
            className="form-control"
            value={situationForm.reference_document}
            onChange={handleSituationChange}
            placeholder="Référence du document"
          />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea
            name="description"
            className="form-control"
            value={situationForm.description}
            onChange={handleSituationChange}
            rows="3"
          />
        </div>

        <div className="field">
          <label>Observations</label>
          <textarea
            name="observations"
            className="form-control"
            value={situationForm.observations}
            onChange={handleSituationChange}
            rows="3"
          />
        </div>

      </div>

      <div className="form-actions">
        <button type="submit" className="primary-btn">
          {editingSituationId ? 'Modifier' : 'Enregistrer'}
        </button>

        <button
          type="button"
          className="secondary-btn"
          onClick={() => {
            resetSituationForm();
            setPage('situations');
          }}
        >
          Annuler
        </button>
      </div>
    </form>
  </div>
)}

{page === 'historiques' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">SUIVI DES ACTIVITÉS</span>
        <h1>Historique des actions</h1>
        <p>
          Consultez l'historique des actions effectuées
          dans l'application.
        </p>
      </div>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des historiques</h2>
          <p>
            {historiques.length} historique(s) enregistré(s)
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Action</th>
              <th>Table concernée</th>
              <th>ID élément</th>
              <th>Description</th>
              <th>Adresse IP</th>
              <th>Date action</th>
            </tr>
          </thead>

          <tbody>
            {historiques.map((historique) => (
              <tr key={historique.id_historique}>
                <td>
  {historique.utilisateur
    ? `${historique.utilisateur.nom} ${historique.utilisateur.prenom}`
    : '—'}
</td>

                <td>{historique.action}</td>

                <td>{historique.table_concernee || '—'}</td>

                <td>{historique.id_element ?? '—'}</td>

                <td>{historique.description || '—'}</td>

                <td>{historique.adresse_ip || '—'}</td>

                <td>
                  {historique.date_action
                    ? new Date(historique.date_action).toLocaleString('fr-FR')
                    : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!historiques.length && (
          <EmptyState text="Aucun historique enregistré." />
        )}
      </div>
    </div>
  </>
)}
          
{page === 'zaps' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Gestion des ZAP</h1>
        <p>Ajoutez et consultez les zones administratives.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          setZapForm({
            code_zap: '',
            nom_zap: '',
            description: '',
          });
          setEditingZapId(null);
          setError('');
          setMessage('');
          setPage('zap-form');
        }}
      >
        ＋ Ajouter une ZAP
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des ZAP</h2>
          <p>{zaps.length} ZAP enregistrée(s)</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Code ZAP</th>
              <th>Nom ZAP</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {zaps.map((zap) => (
              <tr key={zap.id_zap}>
                <td>{zap.code_zap}</td>
                <td>{zap.nom_zap}</td>
                <td>{zap.description || '—'}</td>

                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-btn edit-action"
                      title="Modifier"
                      aria-label="Modifier"
                      onClick={() => editZap(zap)}
                    >
                      ✏️
                    </button>

                    <button
                      type="button"
                      className="icon-btn archive-action"
                      title="Archiver"
                      aria-label="Archiver"
                      onClick={() => archiveZap(zap.id_zap)}
                    >
                      ↗
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!zaps.length && (
          <EmptyState text="Aucune ZAP enregistrée." />
        )}
      </div>
    </div>
        <div className="panel" style={{ marginTop: '24px' }}>
      <div className="panel-heading">
        <div>
          <h2>ZAP archivées</h2>
          <p>{archivedZaps.length} ZAP archivée(s)</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Code ZAP</th>
              <th>Nom ZAP</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {archivedZaps.map((zap) => (
              <tr key={zap.id_zap}>
                <td>{zap.code_zap}</td>
                <td>{zap.nom_zap}</td>
                <td>{zap.description || '—'}</td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="Désarchiver"
                      aria-label="Désarchiver"
                      onClick={() => unarchiveZap(zap.id_zap)}
                    >
                      ↩
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!archivedZaps.length && (
          <EmptyState text="Aucune ZAP archivée." />
        )}
      </div>
    </div>
  </>
)}

{page === 'zap-form' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Ajouter une ZAP</h1>
        <p>Renseignez les informations de la ZAP.</p>
      </div>
      <button
        className="secondary-btn"
        onClick={() => setPage('zaps')}
      >
        ← Retour à la liste
      </button>
    </div>

    <form className="panel agent-form" onSubmit={saveZap}>
      <div className="form-grid">
        <Field
          label="Code ZAP"
          name="code_zap"
          value={zapForm.code_zap}
          onChange={(e) =>
            setZapForm({ ...zapForm, code_zap: e.target.value })
          }
          required
        />

        <Field
          label="Nom ZAP"
          name="nom_zap"
          value={zapForm.nom_zap}
          onChange={(e) =>
            setZapForm({ ...zapForm, nom_zap: e.target.value })
          }
          required
        />

        <div className="form-field">
          <label>Description</label>
          <textarea
            className="form-control"
            value={zapForm.description}
            onChange={(e) =>
              setZapForm({ ...zapForm, description: e.target.value })
            }
            placeholder="Description facultative..."
          />
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setPage('zaps')}
        >
          Annuler
        </button>
        <button type="submit" className="primary-btn">
          ＋ Enregistrer la ZAP
        </button>
      </div>
    </form>
  </>
)}

{page === 'notifications' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION DU PERSONNEL</span>
        <h1>Notifications</h1>
        <p>Consultez et gérez les notifications de l'application.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          setNotificationForm({
            id_utilisateur: '',
            titre: '',
            message: '',
            type_notification: '',
            lue: 0,
          });
          setEditingNotificationId(null);
          setPage('notification-form');
        }}
      >
        + Ajouter une notification
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des notifications</h2>
          <p>{notifications.length} notification(s) enregistrée(s)</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Message</th>
              <th>Type</th>
              <th>État</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {notifications.map((notification) => (
              <tr key={notification.id_notification}>
                <td>{notification.titre}</td>
                <td>{notification.message}</td>
                <td>{notification.type_notification || '—'}</td>
                <td>
                  {Number(notification.lue) === 1 ? 'Lue' : 'Non lue'}
                </td>
                <td>
                  {notification.date_notification
                    ? new Date(notification.date_notification).toLocaleString('fr-FR')
                    : '—'}
                </td>
                <td>
            <div className="row-actions">
  <button
    type="button"
    className="icon-btn edit-action"
    onClick={() => editNotification(notification)}
    title="Modifier"
    aria-label="Modifier"
  >
    ✏️
  </button>

  <button
    type="button"
    className="icon-btn delete-action"
    onClick={() => deleteNotification(notification)}
    title="Supprimer"
    aria-label="Supprimer"
  >
    🗑️
  </button>
</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!notifications.length && (
          <EmptyState text="Aucune notification enregistrée." />
        )}
      </div>
    </div>
  </>
)}

{page === 'notification-form' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION DU PERSONNEL</span>

        <h1>
          {editingNotificationId
            ? 'Modifier une notification'
            : 'Ajouter une notification'}
        </h1>

        <p>Renseignez les informations de la notification.</p>
      </div>

      <button
        className="secondary-btn"
        onClick={() => {
          setPage('notifications');
          setError('');
          setMessage('');
        }}
      >
        ← Retour à la liste
      </button>
    </div>

    <div className="panel">
      <form className="agent-form" onSubmit={saveNotification}>
        <div className="form-grid">

          <div className="field">
            <label>Titre *</label>
            <input
              className="form-control"
              type="text"
              value={notificationForm.titre}
              onChange={(e) =>
                setNotificationForm({
                  ...notificationForm,
                  titre: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="field">
            <label>Type de notification</label>
            <input
              className="form-control"
              type="text"
              value={notificationForm.type_notification}
              onChange={(e) =>
                setNotificationForm({
                  ...notificationForm,
                  type_notification: e.target.value,
                })
              }
              placeholder="Information, Alerte, Rappel..."
            />
          </div>

          <div className="field">
            <label>ID utilisateur</label>
            <input
              className="form-control"
              type="number"
              value={notificationForm.id_utilisateur}
              onChange={(e) =>
                setNotificationForm({
                  ...notificationForm,
                  id_utilisateur: e.target.value,
                })
              }
              placeholder="Facultatif"
            />
          </div>

          <div className="field">
            <label>État *</label>
            <select
              className="form-control"
              value={notificationForm.lue}
              onChange={(e) =>
                setNotificationForm({
                  ...notificationForm,
                  lue: Number(e.target.value),
                })
              }
            >
              <option value={0}>Non lue</option>
              <option value={1}>Lue</option>
            </select>
          </div>

          <div className="field" style={{ gridColumn: '1 / -1' }}>
            <label>Message *</label>
            <textarea
              className="form-control"
              rows="5"
              value={notificationForm.message}
              onChange={(e) =>
                setNotificationForm({
                  ...notificationForm,
                  message: e.target.value,
                })
              }
              required
            />
          </div>

        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setPage('notifications')}
          >
            Annuler
          </button>

          <button type="submit" className="primary-btn">
            {editingNotificationId
              ? 'Enregistrer les modifications'
              : '＋ Enregistrer la notification'}
          </button>
        </div>
      </form>
    </div>
  </>
)}

{page === 'utilisateurs' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION DU PERSONNEL</span>
        <h1>Utilisateurs</h1>
        <p>Consultez et gérez les utilisateurs de l'application.</p>
      </div>

      <button
        className="primary-btn"
        onClick={() => {
          setUtilisateurForm({
            nom: '',
            prenom: '',
            email: '',
            mot_de_passe: '',
            role: 'CONSULTATION',
            actif: 1,
          });
          setEditingUtilisateurId(null);
          setError('');
          setMessage('');
          setPage('utilisateur-form');
        }}
      >
        + Ajouter un utilisateur
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des utilisateurs</h2>
          <p>
            {utilisateurs.length} utilisateur(s) enregistré(s)
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>État</th>
              <th>Date de création</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {utilisateurs.map((utilisateur) => (
              <tr key={utilisateur.id_utilisateur}>
                <td>{utilisateur.nom}</td>
                <td>{utilisateur.prenom}</td>
                <td>{utilisateur.email}</td>
                <td>{utilisateur.role}</td>

                <td>
                  {Number(utilisateur.actif) === 1
                    ? 'Actif'
                    : 'Inactif'}
                </td>

                <td>
                  {utilisateur.date_creation
                    ? new Date(
                        utilisateur.date_creation
                      ).toLocaleString('fr-FR')
                    : '—'}
                </td>

                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-btn edit-action"
                      onClick={() => editUtilisateur(utilisateur)}
                      title="Modifier"
                      aria-label="Modifier"
                    >
                      ✏️
                    </button>

                    <button
                      type="button"
                      className="icon-btn delete-action"
                      onClick={() => deleteUtilisateur(utilisateur)}
                      title="Supprimer"
                      aria-label="Supprimer"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!utilisateurs.length && (
          <EmptyState text="Aucun utilisateur enregistré." />
        )}
      </div>
    </div>
  </>
)}

{page === 'utilisateur-form' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION DU PERSONNEL</span>

        <h1>
          {editingUtilisateurId
            ? 'Modifier un utilisateur'
            : 'Ajouter un utilisateur'}
        </h1>

        <p>Renseignez les informations de l'utilisateur.</p>
      </div>

      <button
        className="secondary-btn"
        onClick={() => {
          setPage('utilisateurs');
          setError('');
          setMessage('');
        }}
      >
        ← Retour à la liste
      </button>
    </div>

    <div className="panel">
      <form className="agent-form" onSubmit={saveUtilisateur}>
        <div className="form-grid">

          <div className="field">
            <label>Nom *</label>
            <input
              className="form-control"
              type="text"
              value={utilisateurForm.nom}
              onChange={(e) =>
                setUtilisateurForm({
                  ...utilisateurForm,
                  nom: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="field">
            <label>Prénom *</label>
            <input
              className="form-control"
              type="text"
              value={utilisateurForm.prenom}
              onChange={(e) =>
                setUtilisateurForm({
                  ...utilisateurForm,
                  prenom: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="field">
            <label>Email *</label>
            <input
              className="form-control"
              type="email"
              value={utilisateurForm.email}
              onChange={(e) =>
                setUtilisateurForm({
                  ...utilisateurForm,
                  email: e.target.value,
                })
              }
              required
            />
          </div>

          <div className="field">
  <label>
    Mot de passe {editingUtilisateurId ? '' : '*'}
  </label>

  <div className="password-field">
    <input
      className="form-control"
      type={showUtilisateurPassword ? 'text' : 'password'}
      value={utilisateurForm.mot_de_passe}
      onChange={(e) =>
        setUtilisateurForm({
          ...utilisateurForm,
          mot_de_passe: e.target.value,
        })
      }
      placeholder={
        editingUtilisateurId
          ? 'Laisser vide pour conserver le mot de passe'
          : 'Saisir le mot de passe'
      }
      required={!editingUtilisateurId}
    />

    <button
  type="button"
  className="password-toggle"
  onClick={() =>
    setShowUtilisateurPassword(!showUtilisateurPassword)
  }
  title={showUtilisateurPassword ? 'Masquer' : 'Afficher'}
  aria-label={
    showUtilisateurPassword
      ? 'Masquer le mot de passe'
      : 'Afficher le mot de passe'
  }
>
  {showUtilisateurPassword ? (
    <svg viewBox="0 0 24 24" width="21" height="21"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="21" height="21"
      fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round"
      strokeLinejoin="round">
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A11 11 0 0 1 12 5c7 0 10 7 10 7a15 15 0 0 1-2.2 3.1" />
      <path d="M6.6 6.6C3.5 8.4 2 12 2 12s3 7 10 7a10 10 0 0 0 4.5-1" />
    </svg>
  )}
</button>
  </div>
</div>

          <div className="field">
            <label>Rôle *</label>
            <select
              className="form-control"
              value={utilisateurForm.role}
              onChange={(e) =>
                setUtilisateurForm({
                  ...utilisateurForm,
                  role: e.target.value,
                })
              }
              required
            >
              <option value="ADMIN">Administrateur</option>
              <option value="RESPONSABLE_RH">Responsable RH</option>
              <option value="CONSULTATION">Consultation</option>
            </select>
          </div>

          <div className="field">
            <label>État *</label>
            <select
              className="form-control"
              value={utilisateurForm.actif}
              onChange={(e) =>
                setUtilisateurForm({
                  ...utilisateurForm,
                  actif: Number(e.target.value),
                })
              }
            >
              <option value={1}>Actif</option>
              <option value={0}>Inactif</option>
            </select>
          </div>

        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-btn"
            onClick={() => setPage('utilisateurs')}
          >
            Annuler
          </button>

          <button type="submit" className="primary-btn">
            {editingUtilisateurId
              ? 'Enregistrer les modifications'
              : '＋ Enregistrer l’utilisateur'}
          </button>
        </div>
      </form>
    </div>
  </>
)}

{page === 'etablissements' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>Gestion des établissements</h1>
        <p>Consultez et gérez les établissements de chaque ZAP.</p>
      </div>
      <button
        className="primary-btn"
        onClick={() => {
          setEtablissementForm({
            numero: '',
            code_etablissement: '',
            nom_etablissement: '',
            id_zap: '',
          });
          setEditingEtablissementId(null);
          setError('');
          setMessage('');
          setPage('etablissement-form');
        }}
      >
        ＋ Ajouter un établissement
      </button>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h2>Liste des établissements</h2>
          <p>{etablissements.length} établissement(s) enregistré(s)</p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Numéro</th>
              <th>Code établissement</th>
              <th>Nom établissement</th>
              <th>ZAP</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {etablissements.map((etab) => (
              <tr key={etab.id_etablissement}>
                <td>{etab.numero}</td>
                <td>{etab.code_etablissement}</td>
                <td>{etab.nom_etablissement}</td>
                <td>
                  {zaps.find(
                    (zap) => Number(zap.id_zap) === Number(etab.id_zap)
                  )?.nom_zap || '—'}
                </td>
                <td>
  <div className="row-actions">
    <button
      type="button"
      className="icon-btn edit-action"
      title="Modifier"
      onClick={() => editEtablissement(etab)}
    >
      ✏️
    </button>

    <button
      type="button"
      className="icon-btn archive-action"
      title="Archiver"
      onClick={() => archiveEtablissement(etab.id_etablissement)}
    >
      ↗
    </button>
  </div>
</td>
              </tr>
            ))}
          </tbody>
        </table>

        {!etablissements.length && (
          <EmptyState text="Aucun établissement enregistré." />
        )}
      </div>
    </div>
        <div className="panel" style={{ marginTop: '24px' }}>
      <div className="panel-heading">
        <div>
          <h2>Établissements archivés</h2>
          <p>
            {archivedEtablissements.length} établissement(s) archivé(s)
          </p>
        </div>
      </div>

      <div className="table-wrap">
        <table className="agent-table">
          <thead>
            <tr>
              <th>Numéro</th>
              <th>Code établissement</th>
              <th>Nom établissement</th>
              <th>ZAP</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {archivedEtablissements.map((etab) => (
              <tr key={etab.id_etablissement}>
                <td>{etab.numero}</td>
                <td>{etab.code_etablissement}</td>
                <td>{etab.nom_etablissement}</td>
                <td>
                  {zaps.find(
                    (zap) => Number(zap.id_zap) === Number(etab.id_zap)
                  )?.nom_zap || '—'}
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      title="Désarchiver"
                      aria-label="Désarchiver"
                      onClick={() =>
                        unarchiveEtablissement(etab.id_etablissement)
                      }
                    >
                      ↩
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!archivedEtablissements.length && (
          <EmptyState text="Aucun établissement archivé." />
        )}
      </div>
    </div>
  </>
)}


{page === 'etablissement-form' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>
        <h1>
          {editingEtablissementId
            ? 'Modifier un établissement'
            : 'Ajouter un établissement'}
        </h1>
        <p>Renseignez les informations de l'établissement.</p>
      </div>

      <button
        type="button"
        className="secondary-btn"
        onClick={() => setPage('etablissements')}
      >
        ← Retour à la liste
      </button>
    </div>

    <form
      className="panel agent-form"
      onSubmit={saveEtablissement}
    >
      <div className="form-grid">
        <Field
          label="Numéro"
          name="numero"
          value={etablissementForm.numero}
          onChange={(e) =>
            setEtablissementForm({
              ...etablissementForm,
              numero: e.target.value,
            })
          }
          required
        />

        <Field
          label="Code établissement"
          name="code_etablissement"
          value={etablissementForm.code_etablissement}
          onChange={(e) =>
            setEtablissementForm({
              ...etablissementForm,
              code_etablissement: e.target.value,
            })
          }
          required
        />

        <Field
          label="Nom établissement"
          name="nom_etablissement"
          value={etablissementForm.nom_etablissement}
          onChange={(e) =>
            setEtablissementForm({
              ...etablissementForm,
              nom_etablissement: e.target.value,
            })
          }
          required
        />

        <SelectField
  label="ZAP"
  name="id_zap"
  value={etablissementForm.id_zap}
  onChange={(e) =>
    setEtablissementForm({
      ...etablissementForm,
      id_zap: e.target.value,
    })
  }
  options={[
    ['', 'Sélectionner une ZAP'],
    ...zaps.map((zap) => [
      String(zap.id_zap),
      `${zap.code_zap} - ${zap.nom_zap}`,
    ]),
  ]}
  required
/>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setPage('etablissements')}
        >
          Annuler
        </button>

        <button type="submit" className="primary-btn">
          ✓ Enregistrer l'établissement
        </button>
      </div>
    </form>
  </>
)}


{page === 'contrat-form' && (
  <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">GESTION ADMINISTRATIVE</span>

        <h1>
          {editingContratId
            ? 'Modifier un contrat'
            : 'Ajouter un contrat'}
        </h1>

        <p>Renseignez les informations relatives au contrat.</p>
      </div>

      <button
        type="button"
        className="secondary-btn"
        onClick={() => navigate('contrats')}
      >
        ← Retour à la liste
      </button>
    </div>

    <form className="panel agent-form" onSubmit={saveContrat}>
      <div className="form-section-title">
        <div className="section-icon">01</div>
        <div>
          <h2>Informations du contrat</h2>
          <p>Références et caractéristiques du contrat</p>
        </div>
      </div>

      <div className="form-grid">
        <Field
          label="Numéro du contrat"
          name="numero_contrat"
          value={contratForm.numero_contrat}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              numero_contrat: e.target.value,
            })
          }
          required
        />

        <SelectField
          label="Agent contractuel"
          name="id_agent"
          value={contratForm.id_agent}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              id_agent: e.target.value,
            })
          }
          options={agents.map((agent) => [
            String(agent.id_agent),
            `${agent.matricule} - ${agent.nom} ${agent.prenom}`,
          ])}
        />

        <Field
          label="Type de contrat"
          name="type_contrat"
          value={contratForm.type_contrat}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              type_contrat: e.target.value,
            })
          }
          required
        />

        <Field
          label="Fonction liée au contrat"
          name="fonction_contrat"
          value={contratForm.fonction_contrat}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              fonction_contrat: e.target.value,
            })
          }
        />
      </div>

      <div className="form-divider" />

      <div className="form-section-title">
        <div className="section-icon">02</div>
        <div>
          <h2>Durée et période</h2>
          <p>Dates et durée du contrat</p>
        </div>
      </div>

      <div className="form-grid">
        <Field
          label="Date de début"
          name="date_debut"
          type="date"
          value={contratForm.date_debut}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              date_debut: e.target.value,
            })
          }
          required
        />

        <Field
          label="Date de fin"
          name="date_fin"
          type="date"
          value={contratForm.date_fin}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              date_fin: e.target.value,
            })
          }
        />

        <Field
          label="Durée"
          name="duree"
          value={contratForm.duree}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              duree: e.target.value,
            })
          }
          placeholder="Ex : 12 mois"
        />

        <SelectField
          label="Statut du contrat"
          name="statut_contrat"
          value={contratForm.statut_contrat}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              statut_contrat: e.target.value,
            })
          }
          options={[
            ['EN_PREPARATION', 'En préparation'],
            ['ACTIF', 'Actif'],
            ['TERMINE', 'Terminé'],
          ]}
        />

        <SelectField
          label="Contrat précédent (renouvellement)"
          name="id_contrat_precedent"
          value={contratForm.id_contrat_precedent}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              id_contrat_precedent: e.target.value,
            })
          }
          options={contrats
            .filter(
              (contrat) =>
                Number(contrat.id_contrat) !==
                Number(editingContratId)
            )
            .map((contrat) => [
              String(contrat.id_contrat),
              contrat.numero_contrat,
            ])}
        />
      </div>

      <div className="form-divider" />

      <div className="form-section-title">
        <div className="section-icon">03</div>
        <div>
          <h2>Informations complémentaires</h2>
          <p>Observations et document du contrat</p>
        </div>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label>Observations</label>
          <textarea
            className="form-control observation-field"
            value={contratForm.observations}
            onChange={(e) =>
              setContratForm({
                ...contratForm,
                observations: e.target.value,
              })
            }
            placeholder="Ajouter une observation éventuelle..."
          />
        </div>

        <Field
          label="Chemin du fichier signé"
          name="fichier_signe"
          value={contratForm.fichier_signe}
          onChange={(e) =>
            setContratForm({
              ...contratForm,
              fichier_signe: e.target.value,
            })
          }
          placeholder="Nom ou chemin du document"
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => navigate('contrats')}
        >
          Annuler
        </button>

        <button type="submit" className="primary-btn">
          {editingContratId
            ? '✓ Enregistrer les modifications'
            : '＋ Enregistrer le contrat'}
        </button>
      </div>
    </form>
  </>
)}




          {page === 'form' && (
            <>
              <div className="page-heading">
                <div><span className="eyebrow">GESTION DU PERSONNEL</span><h1>{editingId ? 'Modifier un agent' : 'Ajouter un agent'}</h1><p>Renseignez les informations dans les champs ci-dessous.</p></div>
                <button className="secondary-btn" onClick={() => navigate('agents')}>← Retour à la liste</button>
              </div>
              <form className="panel agent-form" onSubmit={saveAgent}>
                <div className="form-section-title"><div className="section-icon">01</div><div><h2>Informations personnelles</h2><p>Identité et coordonnées de l’agent</p></div></div>
                <div className="form-grid">
                  <Field label="Matricule" name="matricule" value={form.matricule} onChange={updateField} required />
                  <Field label="CIN" name="cin" value={form.cin} onChange={updateField} />
                  <Field label="Nom" name="nom" value={form.nom} onChange={updateField} required />
                  <Field label="Prénom(s)" name="prenom" value={form.prenom} onChange={updateField} required />
                  <Field label="Date de naissance" name="date_naissance" type="date" value={form.date_naissance} onChange={updateField} />
                  <Field label="Lieu de naissance" name="lieu_naissance" value={form.lieu_naissance} onChange={updateField} />
                  <SelectField label="Sexe" name="sexe" value={form.sexe} onChange={updateField} options={[['M','Masculin'],['F','Féminin']]} />
                  <Field label="Téléphone" name="telephone" value={form.telephone} onChange={updateField} />
                  <Field label="Email" name="email" type="email" value={form.email} onChange={updateField} />
                  <Field label="Adresse" name="adresse" value={form.adresse} onChange={updateField} />
                </div>

                <div className="form-divider" />
                <div className="form-section-title"><div className="section-icon">02</div><div><h2>Informations professionnelles</h2><p>Affectation et situation professionnelle</p></div></div>
                <div className="form-grid">
                  <Field label="Fonction / Poste" name="fonction" value={form.fonction} onChange={updateField} />
                  <Field label="Corps" name="corps" value={form.corps} onChange={updateField} />
                  <Field label="Catégorie" name="categorie" value={form.categorie} onChange={updateField} />
                  <Field label="Spécialité" name="specialite" value={form.specialite} onChange={updateField} />
                  <Field label="Niveau d'étude" name="niveau" value={form.niveau} onChange={updateField} />
                  <Field label="Statut" name="statut" value={form.statut} onChange={updateField} />
                  <SelectField
  label="ZAP"
  name="id_zap"
  value={form.id_zap}
  onChange={updateField}
  options={[
    ['', 'Sélectionner une ZAP'],
    ...zaps
      .filter((zap) => zap.actif !== false)
      .map((zap) => [
        String(zap.id_zap),
        `${zap.code_zap} - ${zap.nom_zap}`,
      ]),
  ]}
/>
                  
<SelectField
  label="ID établissement"
  name="id_etablissement"
  value={form.id_etablissement}
  onChange={updateField}
  options={[
    ...etablissements
      .filter((etab) => Number(etab.actif) === 1)
      .filter((etab) => !form.id_zap || Number(etab.id_zap) === Number(form.id_zap))
      .map((etab) => [
        String(etab.id_etablissement),
        `${etab.id_etablissement} - ${etab.nom_etablissement}`,
      ]),
  ]}
/>

                  <Field label="Date de recrutement" name="date_recrutement" type="date" value={form.date_recrutement} onChange={updateField} />
                </div>
                <div className="form-divider" />
                <div className="form-section-title"><div className="section-icon">03</div><div><h2>Observations</h2><p>Informations complémentaires</p></div></div>
                <textarea className="form-control observation-field" name="observation" value={form.observation} onChange={updateField} placeholder="Ajouter une remarque éventuelle..." />
                <div className="form-actions">
                  <button type="button" className="secondary-btn" onClick={() => navigate('agents')}>Annuler</button>
                  <button className="primary-btn" disabled={loading}>{loading ? 'Enregistrement...' : editingId ? '✓ Enregistrer les modifications' : '＋ Enregistrer l’agent'}</button>
                </div>
              </form>
            </>
          )}
          <footer className="footer">© {new Date().getFullYear()} CISCO Vohibato · Gestion des agents contractuels</footer>
        </section>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, note, color }) {
  return <div className={`stat-card ${color}`}><div className="stat-top"><div className="stat-icon">{icon}</div><span className="stat-dot" /></div><p>{label}</p><strong>{value}</strong><span className="stat-note">{note}</span></div>;
}

function Field({ label, name, value, onChange, type = 'text', required = false }) {
  return <label className="field"><span>{label}{required && <b> *</b>}</span><input className="form-control" name={name} type={type} value={value ?? ''} onChange={onChange} required={required} /></label>;
}

function SelectField({ label, name, value, onChange, options }) {
  return <label className="field"><span>{label}</span><select className="form-control" name={name} value={value ?? ''} onChange={onChange}><option value="">Sélectionner</option>{options.map(([val, text]) => <option key={val} value={val}>{text}</option>)}</select></label>;
}


function AgentTable({ agents, onEdit, onArchive, onDelete, onDetails, archived = false }) {
  if (!agents.length) return null;

  return (
    <div className="table-wrap">
      <table className="agent-table">
        <thead>
          <tr>
            <th>AGENT</th>
            <th>MATRICULE</th>
            <th>FONCTION</th>
            <th>STATUT</th>
            <th className="actions-heading">ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {agents.map((agent) => (
            <tr key={agent.id_agent}>
              <td>
                <div className="agent-identity">
                  <div className="agent-avatar">
                    {(agent.nom || 'A').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <strong>{agent.nom} {agent.prenom}</strong>
                    <span>{agent.email || 'Coordonnées non renseignées'}</span>
                  </div>
                </div>
              </td>

              <td>
                <span className="matricule">{agent.matricule}</span>
              </td>

              <td>{agent.fonction || '—'}</td>

              <td>
                <span className={`status-pill ${
                  Number(agent.actif) === 1
                    ? 'status-active'
                    : 'status-archived'
                }`}>
                  {Number(agent.actif) === 1 ? 'Actif' : 'Archivé'}
                </span>
              </td>

              <td>
                <div className="row-actions">
                  <button
                    type="button"
                    title="Modifier"
                    className="icon-btn edit-action"
                    onClick={() => onEdit(agent)}
                  >
                    ✎
                  </button>

                  {!archived && (
                    <>
                      <button
                        type="button"
                        title="Archiver"
                        className="icon-btn archive-action"
                        onClick={() => onArchive(agent)}
                      >
                        ↗
                      </button>

                      <button
                        type="button"
                        title="Supprimer"
                        className="icon-btn delete-action"
                        onClick={() => onDelete(agent)}
                      >
                        🗑
                      </button>
                      <button
  type="button"
  title="Détails"
  className="icon-btn details-action"
  onClick={() => onDetails(agent)}
>
  👁️
</button>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


function EmptyState({ text }) {
  return <div className="empty-state"><div>▤</div><p>{text}</p></div>;
}

export default App;
