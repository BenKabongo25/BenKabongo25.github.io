/* ==========================================================================
   CONTENU DU SITE — c'est le SEUL fichier à modifier au quotidien.
   --------------------------------------------------------------------------
   Langues : chaque texte peut être
     - une simple chaîne "..." (identique en anglais et en français), ou
     - un objet { en: "...", fr: "..." } (une version par langue).
   L'anglais est la langue par défaut ; le bouton FR/EN bascule.

   - Pour ajouter un élément : copiez un bloc { ... }, collez-le, modifiez-le.
   - N'oubliez pas la virgule entre deux blocs.
   - Les textes peuvent contenir du HTML simple : <b>, <i>, <a href="...">.
   - Une liste vide [] masque automatiquement sa section.
   - Voir README.md pour le guide complet.
   ========================================================================== */

window.SITE = {

  /* ================================================================ PROFIL */
  profile: {
    name: "Ben Kabongo",
    role: { en: "PhD candidate in Recommendation & NLP", fr: "Doctorant en recommandation et TAL" },
    // Photo : mettez votre fichier dans assets/img/ puis indiquez son chemin, ex. "assets/img/photo.jpg".
    photo: "https://avatars.githubusercontent.com/u/62559968?v=4",
    affiliation: [
      { label: { en: "MLIA team, ISIR", fr: "Équipe MLIA, ISIR" }, url: "https://www.isir.upmc.fr/equipes/mlia/" },
      { label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" },
    ],
    location: "Paris, France",
    email: "kabongo.ben025@gmail.com",
    cv: "", // ex. "assets/cv/Ben_Kabongo_CV.pdf" — laissez vide pour masquer le bouton.
  },

  /* ================================================================ LIENS (colonne de gauche) */
  // Regroupés par catégorie. icon : scholar | semanticscholar | hal | thesis | dblp | orcid | github | huggingface | linkedin | x
  links: [
    {
      group: { en: "Research", fr: "Recherche" },
      items: [
        { icon: "scholar",         label: "Google Scholar",   url: "https://scholar.google.com/citations?view_op=search_authors&mauthors=Ben+Kabongo" },
        { icon: "semanticscholar", label: "Semantic Scholar", url: "https://www.semanticscholar.org/author/2377798722" },
        { icon: "hal",             label: "HAL",              url: "https://hal.science/search/index/?q=authFullName_s%3A%22Ben+Kabongo%22" },
        { icon: "thesis",          label: "theses.fr",        url: "https://theses.fr/s419491" },
      ],
    },
    {
      group: { en: "Code & data", fr: "Code et données" },
      items: [
        { icon: "github",      label: "GitHub",       url: "https://github.com/BenKabongo25" },
        { icon: "huggingface", label: "Hugging Face", url: "https://huggingface.co/benkabongo25" },
      ],
    },
    {
      group: { en: "Social", fr: "Réseaux" },
      items: [
        { icon: "linkedin", label: "LinkedIn",    url: "https://www.linkedin.com/in/benkabongo25" },
        { icon: "x",        label: "X (Twitter)", url: "https://x.com/_benkabongo25" },
      ],
    },
  ],

  /* ================================================================ ACCUEIL : À PROPOS */
  about: [
    {
      en: "I am a PhD candidate at <a href=\"https://www.sorbonne-universite.fr/\">Sorbonne Université</a>, in the <a href=\"https://www.isir.upmc.fr/equipes/mlia/\">Machine Learning and Information Access (MLIA)</a> team at <a href=\"https://www.isir.upmc.fr/\">ISIR</a>, supervised by <a href=\"https://vguigue.github.io/\">Vincent Guigue</a> and <a href=\"https://www.isir.upmc.fr/personnel/soulier/\">Laure Soulier</a>.",
      fr: "Je suis doctorant à <a href=\"https://www.sorbonne-universite.fr/\">Sorbonne Université</a>, dans l'équipe <a href=\"https://www.isir.upmc.fr/equipes/mlia/\">Machine Learning and Information Access (MLIA)</a> de l'<a href=\"https://www.isir.upmc.fr/\">ISIR</a>, sous la direction de <a href=\"https://vguigue.github.io/\">Vincent Guigue</a> et <a href=\"https://www.isir.upmc.fr/personnel/soulier/\">Laure Soulier</a>.",
    },
    {
      en: "My <a href=\"thesis.html\">thesis</a> is about large language models for personalized, multimodal and explainable recommendation and information retrieval. It studies how users and items can be represented through text, so that a system can both recommend relevant items and explain its recommendations in natural language, and how dialogue can make user profiles transparent and editable. The evaluation of the personalized text produced by such systems is a common thread of this work.",
      fr: "Ma <a href=\"thesis.html\">thèse</a> porte sur les grands modèles de langue pour la recommandation et la recherche d'information personnalisées, multimodales et explicables. Elle étudie comment représenter les utilisateurs et les items par le texte, afin qu'un système puisse à la fois recommander des items pertinents et expliquer ses recommandations en langage naturel, et comment le dialogue peut rendre les profils utilisateurs transparents et modifiables. L'évaluation des textes personnalisés produits par ces systèmes est un fil conducteur de ce travail.",
    },
    {
      en: "I also contribute to the evaluation of multilingual large language models in the open-source <a href=\"https://eurollm.io/\">EuroLLM</a> project, as part of the European <a href=\"https://he-utter.eu/\">UTTER</a> project.",
      fr: "Je contribue également à l'évaluation de grands modèles de langue multilingues dans le projet open source <a href=\"https://eurollm.io/\">EuroLLM</a>, dans le cadre du projet européen <a href=\"https://he-utter.eu/\">UTTER</a>.",
    },
    {
      en: "Before my PhD, I completed the <a href=\"https://www.master-mva.com/\">MVA</a> master's programme (Mathematics, Vision, Learning) at ENS Paris-Saclay, after studying computer science at Sorbonne Université and the Université de Caen Normandie.",
      fr: "Avant ma thèse, j'ai suivi le master <a href=\"https://www.master-mva.com/\">MVA</a> (Mathématiques, Vision, Apprentissage) à l'ENS Paris-Saclay, après des études d'informatique à Sorbonne Université et à l'Université de Caen Normandie.",
    },
  ],

  // Thèmes de recherche (icon : rec | llm | ir | ml)
  interests: [
    { icon: "rec", label: { en: "Recommender Systems", fr: "Systèmes de recommandation" } },
    { icon: "llm", label: { en: "Large Language Models & NLP", fr: "Grands modèles de langue et TAL" } },
    { icon: "ir",  label: { en: "Information Retrieval", fr: "Recherche d'information" } },
    { icon: "ml",  label: { en: "Machine Learning", fr: "Apprentissage automatique" } },
  ],

  // Projets en cours, affichés sur l'accueil.
  projects: [
    {
      title: { en: "PhD thesis", fr: "Thèse de doctorat" },
      org: "Sorbonne Université · MLIA, ISIR",
      text: { en: "Large language models for personalized, multimodal and explainable recommendation and information retrieval.", fr: "Grands modèles de langue pour la recommandation et la recherche d'information personnalisées, multimodales et explicables." },
      url: "thesis.html",
    },
    {
      title: { en: "EuroLLM evaluation", fr: "Évaluation d'EuroLLM" },
      org: "UTTER project · EuroLLM",
      text: { en: "Evaluation of the multilingual large language models of the open-source EuroLLM project.", fr: "Évaluation des grands modèles de langue multilingues du projet open source EuroLLM." },
      url: "https://eurollm.io/",
    },
  ],

  /* ================================================================ ACCUEIL : ACTUALITÉS */
  // Les plus récentes en premier. date : "AAAA", "AAAA-MM" ou "AAAA-MM-JJ".
  news: [
    {
      date: "2026-11",
      text: {
        en: "New preprint on arXiv: <a href=\"https://arxiv.org/abs/2611.04775\">Learning to Rank Explanations for Recommendation with Language Models</a>.",
        fr: "Nouvelle prépublication sur arXiv : <a href=\"https://arxiv.org/abs/2611.04775\">Learning to Rank Explanations for Recommendation with Language Models</a>.",
      },
    },
    {
      date: "2026-07",
      text: {
        en: "Presented <i>Rank, Don't Generate</i> at ACM SIGIR ICTIR 2026 in Melbourne, and our work on factual consistency at CORIA-TALN 2026 in Nantes (<a href=\"talks.html\">photos</a>).",
        fr: "Présentation de <i>Rank, Don't Generate</i> à ACM SIGIR ICTIR 2026 à Melbourne, et de nos travaux sur la cohérence factuelle à CORIA-TALN 2026 à Nantes (<a href=\"talks.html\">photos</a>).",
      },
    },
    {
      date: "2026-06",
      text: {
        en: "<a href=\"https://arxiv.org/abs/2604.03724\">Rank, Don't Generate: Statement-level Ranking for Explainable Recommendation</a> accepted at ACM SIGIR ICTIR 2026 (Melbourne).",
        fr: "<a href=\"https://arxiv.org/abs/2604.03724\">Rank, Don't Generate: Statement-level Ranking for Explainable Recommendation</a> accepté à ACM SIGIR ICTIR 2026 (Melbourne).",
      },
    },
    {
      date: "2026-02",
      text: {
        en: "<a href=\"https://arxiv.org/abs/2512.24366\">On the Factual Consistency of Text-based Explainable Recommendation Models</a> accepted at <a href=\"https://pakdd2026.org/\">PAKDD 2026</a> (Hong Kong).",
        fr: "<a href=\"https://arxiv.org/abs/2512.24366\">On the Factual Consistency of Text-based Explainable Recommendation Models</a> accepté à <a href=\"https://pakdd2026.org/\">PAKDD 2026</a> (Hong Kong).",
      },
    },
    {
      date: "2026-01",
      text: {
        en: "Started contributing to the evaluation of multilingual LLMs in <a href=\"https://eurollm.io/\">EuroLLM</a>, within the <a href=\"https://he-utter.eu/\">UTTER</a> project.",
        fr: "Début de ma contribution à l'évaluation des LLM multilingues d'<a href=\"https://eurollm.io/\">EuroLLM</a>, dans le cadre du projet <a href=\"https://he-utter.eu/\">UTTER</a>.",
      },
    },
    {
      date: "2025-10",
      text: {
        en: "Started my PhD at Sorbonne Université, supervised by Vincent Guigue and Laure Soulier.",
        fr: "Début de ma thèse à Sorbonne Université, sous la direction de Vincent Guigue et Laure Soulier.",
      },
    },
    {
      date: "2025-09",
      text: {
        en: "Presented <a href=\"https://arxiv.org/abs/2508.20312\">ELIXIR</a> at the <a href=\"https://earl-workshop.github.io/\">EARL workshop</a> of <a href=\"https://recsys.acm.org/recsys25/\">ACM RecSys 2025</a> (Prague).",
        fr: "Présentation d'<a href=\"https://arxiv.org/abs/2508.20312\">ELIXIR</a> à l'<a href=\"https://earl-workshop.github.io/\">atelier EARL</a> d'<a href=\"https://recsys.acm.org/recsys25/\">ACM RecSys 2025</a> (Prague).",
      },
    },
    {
      date: "2025-07",
      text: {
        en: "Best Paper Award at <a href=\"https://coria-taln-2025.lis-lab.fr/\">CORIA-TALN 2025</a> (Marseille) for <a href=\"https://hal.science/hal-05165021\">AURA</a>.",
        fr: "Prix du meilleur article à <a href=\"https://coria-taln-2025.lis-lab.fr/\">CORIA-TALN 2025</a> (Marseille) pour <a href=\"https://hal.science/hal-05165021\">AURA</a>.",
      },
    },
  ],

  /* ================================================================ PUBLICATIONS */
  // Champs :
  //   id         identifiant unique (sert aussi de clé BibTeX)
  //   selected   true = affichée dans l'onglet « Selected »
  //   image      figure de l'article (facultatif), ex. "assets/img/papers/star.png"
  //   caption    légende de la figure (facultatif)
  //   type       "conference" | "workshop" | "journal" | "preprint" | "national"
  //   venue      nom court (ex. "ICTIR 2026") ; venueFull : nom complet ; venueUrl : site de la conférence
  //   authors    liste ; votre nom est automatiquement mis en valeur
  //   summary    une phrase de résumé (facultatif)
  //   abstract   résumé complet (facultatif, dépliable)
  //   links      { pdf, arxiv, doi, hal, code, data, model, slides, poster, video, project } — tous facultatifs
  //   bibtype    "inproceedings" | "article" | "misc" (préprint)
  publications: [
    {
      id: "kabongo2026lmstar",
      selected: true,
      image: "assets/img/papers/lmstar.png",
      caption: {
        en: "Overview of LMStaR: a query encoder represents the user's history and the target item, a statement encoder represents candidate explanations.",
        fr: "Vue d'ensemble de LMStaR : un encodeur de requête représente l'historique de l'utilisateur et l'item cible, un encodeur d'énoncés représente les explications candidates.",
      },
      year: 2026,
      type: "preprint",
      title: "Learning to Rank Explanations for Recommendation with Language Models",
      authors: ["Ben Kabongo", "Vincent Guigue"],
      venue: "arXiv 2026",
      venueFull: "arXiv preprint arXiv:2611.04775",
      summary: {
        en: "Formulates personalized explanation ranking as dense retrieval, with a query encoder for the user history and target item and a statement encoder for candidate explanations.",
        fr: "Formule le classement personnalisé d'explications comme une tâche de recherche dense, avec un encodeur pour l'historique de l'utilisateur et l'item cible, et un encodeur pour les explications candidates.",
      },
      abstract: "Recommender systems are ubiquitous on the Web, making understandable explanations essential for users. Although large language models (LLMs) increasingly generate natural-language justifications, evaluating their factual grounding and personalized relevance remains challenging. Statement-level ranking offers an alternative by selecting concise, review-derived explanations, enabling fine-grained and reproducible evaluation using established ranking metrics. However, existing statement ranking methods largely rely on collaborative representations, while semantic enhancements often fail to outperform simple user-history popularity baselines. Moreover, directly adapting language models for personalized statement ranking remains largely unexplored. In this work, we introduce LMStaR (Language Models for Statement Ranking), a fully text-based framework that formulates personalized explanation ranking as dense retrieval. A query encoder represents the user's interaction history and target-item metadata, while a statement encoder maps candidate explanations into a shared embedding space.",
      links: {
        pdf: "https://arxiv.org/pdf/2611.04775",
        arxiv: "https://arxiv.org/abs/2611.04775",
        code: "https://github.com/BenKabongo25/language-models-statement-ranking",
      },
      bibtype: "misc",
    },
    {
      id: "kabongo2026rank",
      selected: true,
      image: "assets/img/papers/star_extraction.png",
      caption: {
        en: "Statement extraction and verification pipeline: an LLM extracts candidate statements from a review, a second LLM keeps the atomic and explanatory ones.",
        fr: "Pipeline d'extraction et de vérification des énoncés : un LLM extrait des énoncés candidats d'un avis, un second LLM conserve ceux qui sont atomiques et explicatifs.",
      },
      year: 2026,
      type: "conference",
      title: "Rank, Don't Generate: Statement-level Ranking for Explainable Recommendation",
      authors: ["Ben Kabongo", "Arthur Satouf", "Vincent Guigue"],
      venue: "ICTIR 2026",
      venueFull: "Proceedings of the 2026 International ACM SIGIR Conference on Innovative Concepts and Theories in Information Retrieval (ICTIR)",
      location: "Melbourne, Australia",
      pages: "159–170",
      publisher: "ACM",
      summary: {
        en: "Formulates explainable recommendation as ranking explanatory statements extracted from reviews, and introduces StaR, a benchmark built from four Amazon Reviews 2014 categories.",
        fr: "Formule la recommandation explicable comme le classement d'énoncés explicatifs extraits des avis, et introduit StaR, un benchmark construit à partir de quatre catégories d'Amazon Reviews 2014.",
      },
      abstract: "Textual explanations, generated with large language models (LLMs), are increasingly used to justify recommendations. Yet, evaluating these explanations remains a critical challenge. We advocate a shift in objective: rank, don't generate. We formalize explainable recommendation as a statement-level ranking problem, where systems rank candidate explanatory statements derived from reviews and return the top-k as explanation. This formulation mitigates hallucination by construction and enables fine-grained factual analysis. It also models factor importance through relevance scores and supports standardized, reproducible evaluation with established ranking metrics. Meaningful assessment, however, requires each statement to be explanatory (item facts affecting user experience), atomic (one opinion about one aspect), and unique (paraphrases consolidated), which is challenging to obtain from noisy reviews. We address this with (i) an LLM-based extraction pipeline producing explanatory and atomic statements, and (ii) a scalable, semantic clustering method consolidating paraphrases to enforce uniqueness. Building on this pipeline, we introduce StaR, a benchmark for statement ranking in explainable recommendation, constructed from four Amazon Reviews 2014 product categories. We evaluate popularity-based baselines and state-of-the-art models under global-level (all statements) and item-level (target item statements) ranking. Popularity baselines are competitive in global-level ranking but outperform state-of-the-art models on average in item-level ranking, exposing critical limitations in personalized explanation ranking.",
      links: {
        pdf: "https://arxiv.org/pdf/2604.03724",
        arxiv: "https://arxiv.org/abs/2604.03724",
        doi: "https://doi.org/10.1145/3805713.3820414",
        hal: "https://hal.science/hal-05669752",
        code: "https://github.com/BenKabongo25/Statement_Ranking",
      },
      bibtype: "inproceedings",
    },
    {
      id: "kabongo2026factual",
      selected: true,
      image: "assets/img/papers/factuality_precision.svg",
      caption: {
        en: "BERTScore F1 against LLM-based statement-level precision: high semantic similarity does not imply factual consistency.",
        fr: "BERTScore F1 face à la précision au niveau des énoncés, évaluée par LLM : une forte similarité sémantique n'implique pas la cohérence factuelle.",
      },
      year: 2026,
      type: "conference",
      title: "On the Factual Consistency of Text-based Explainable Recommendation Models",
      authors: ["Ben Kabongo", "Vincent Guigue"],
      venue: "PAKDD 2026",
      venueFull: "Pacific-Asia Conference on Knowledge Discovery and Data Mining (PAKDD)",
      venueUrl: "https://pakdd2026.org/",
      location: "Hong Kong",
      publisher: "Springer",
      summary: {
        en: "Proposes statement-level metrics, based on LLMs and NLI, to evaluate the factual consistency of generated explanations, and applies them to six explainable recommendation models.",
        fr: "Propose des métriques au niveau des énoncés, fondées sur des LLM et sur l'inférence en langue naturelle (NLI), pour évaluer la cohérence factuelle des explications générées, et les applique à six modèles de recommandation explicable.",
      },
      abstract: "Text-based explainable recommendation aims to generate natural-language explanations that justify item recommendations, to improve user trust and system transparency. Although recent advances leverage LLMs to produce fluent outputs, a critical question remains underexplored: are these explanations factually consistent with the available evidence? We introduce a comprehensive framework for evaluating the factual consistency of text-based explainable recommenders. We design a prompting-based pipeline that uses LLMs to extract atomic explanatory statements from reviews, thereby constructing a ground truth that isolates and focuses on their factual content. Applying this pipeline to five categories from the Amazon Reviews dataset, we create augmented benchmarks for fine-grained evaluation of explanation quality. We further propose statement-level alignment metrics that combine LLM- and NLI-based approaches to assess both factual consistency and relevance of generated explanations. Across extensive experiments on six state-of-the-art explainable recommendation models, we uncover a critical gap: while models achieve high semantic similarity scores (BERTScore F1: 0.81–0.90), all our factuality metrics reveal alarmingly low performance (LLM-based statement-level precision: 4.38%–32.88%). These findings underscore the need for factuality-aware evaluation in explainable recommendation and provide a foundation for developing more trustworthy explanation systems.",
      links: {
        pdf: "https://arxiv.org/pdf/2512.24366",
        arxiv: "https://arxiv.org/abs/2512.24366",
        hal: "https://hal.sorbonne-universite.fr/hal-05438234",
        code: "https://github.com/BenKabongo25/factual_explainable_recommendation",
        data: "https://huggingface.co/datasets/benkabongo25/amazon-reviews-statement-v0",
        slides: "https://vguigue.github.io/pres/4C-669-Kabong-PAKDD_On_Factual_Explainable_Recommendation.pdf",
      },
      bibtype: "inproceedings",
    },
    {
      id: "kabongo2025elixir",
      selected: true,
      image: "assets/img/papers/elixir.png",
      caption: {
        en: "ELIXIR: a rating prediction module (left) and a personalized review generation module (right).",
        fr: "ELIXIR : un module de prédiction des notes (à gauche) et un module de génération de revue personnalisée (à droite).",
      },
      year: 2025,
      type: "workshop",
      title: "ELIXIR: Efficient and LIghtweight model for eXplaIning Recommendations",
      authors: ["Ben Kabongo", "Vincent Guigue", "Pirmin Lemberger"],
      venue: "RecSys 2025 · EARL",
      venueFull: "EARL Workshop on Evaluating and Applying Recommender Systems with Large Language Models, ACM RecSys 2025",
      venueUrl: "https://earl-workshop.github.io/",
      location: "Prague, Czech Republic",
      summary: {
        en: "A multitask model based on T5-small that jointly predicts overall and aspect-level ratings and generates personalized reviews, evaluated on TripAdvisor and RateBeer.",
        fr: "Un modèle multitâche fondé sur T5-small qui prédit conjointement la note globale et les notes par aspect, et génère des revues personnalisées ; évalué sur TripAdvisor et RateBeer.",
      },
      abstract: "Collaborative filtering drives many successful recommender systems but struggles with fine-grained user-item interactions and explainability. As users increasingly seek transparent recommendations, generating textual explanations through language models has become a critical research area. Existing methods employ either RNNs or Transformers. However, RNN-based approaches fail to leverage the capabilities of pre-trained Transformer models, whereas Transformer-based methods often suffer from suboptimal adaptation and neglect aspect modeling, which is crucial for personalized explanations. We propose ELIXIR (Efficient and LIghtweight model for eXplaIning Recommendations), a multi-task model combining rating prediction with personalized review generation. ELIXIR jointly learns global and aspect-specific representations of users and items, optimizing overall rating, aspect-level ratings, and review generation, with personalized attention to emphasize aspect importance. Based on a T5-small (60M) model, we demonstrate the effectiveness of our aspect-based architecture in guiding text generation in a personalized context, where state-of-the-art approaches exploit much larger models but fail to match user preferences as well. Experimental results on TripAdvisor and RateBeer demonstrate that ELIXIR significantly outperforms strong baseline models, especially in review generation.",
      links: {
        pdf: "https://arxiv.org/pdf/2508.20312",
        arxiv: "https://arxiv.org/abs/2508.20312",
        hal: "https://hal.science/hal-05229521",
        code: "https://github.com/BenKabongo25/aspect_explainable_recommender",
      },
      bibtype: "inproceedings",
    },
    {
      id: "kabongo2026coherence",
      selected: false,
      year: 2026,
      type: "national",
      title: "Sur la cohérence factuelle des modèles de recommandation explicables fondés sur le texte",
      authors: ["Ben Kabongo", "Vincent Guigue"],
      venue: "CORIA-TALN 2026",
      venueFull: "Actes de CORIA-TALN-RJCRI-RÉCITAL 2026",
      location: "Nantes, France",
      pages: "21–22",
      lang: "fr",
      summary: {
        en: "Short French-language version of the PAKDD 2026 paper.",
        fr: "Version courte en français de l'article publié à PAKDD 2026.",
      },
      links: {
        hal: "https://hal.science/hal-05786077",
      },
      bibtype: "inproceedings",
    },
    {
      id: "kabongo2025aura",
      selected: true,
      year: 2025,
      type: "national",
      title: "Prédiction des préférences et génération de revue personnalisée basées sur les aspects et attention",
      authors: ["Ben Kabongo", "Vincent Guigue", "Pirmin Lemberger"],
      venue: "CORIA-TALN 2025",
      venueFull: "Actes de CORIA-TALN-RJCRI-RÉCITAL 2025",
      venueUrl: "https://coria-taln-2025.lis-lab.fr/",
      location: "Marseille, France",
      pages: "151–170",
      lang: "fr",
      award: { en: "Best Paper Award", fr: "Prix du meilleur article" },
      summary: {
        en: "AURA, an aspect-based multitask model for rating prediction and personalized review generation, using a T5 model with prompt tuning.",
        fr: "AURA, un modèle multitâche fondé sur les aspects pour la prédiction de notes et la génération de revues personnalisées, utilisant un modèle T5 avec prompt tuning.",
      },
      abstract: "Collaborative filtering drives many successful recommender systems but struggles with fine-grained user-item interactions and explainability. As users increasingly seek transparent recommendations, generating textual explanations through language models has become a critical research area. We propose AURA, a multi-task model combining rating prediction with personalized review generation. AURA jointly learns global and aspect-specific representations of users and items, optimizing overall ratings, aspect-level ratings, and review generation, with personalized attention to emphasize aspect importance. These learned representations produce a personalized continuous prompt, guiding a language model to generate the final review. We implement AURA with the pre-trained T5 language model, adopting a prompt tuning strategy, and conduct experiments on two real-world multi-aspect datasets: TripAdvisor and RateBeer. Experimental results demonstrate that AURA significantly outperforms strong baseline models, especially in review generation, underscoring its effectiveness in enhancing recommendation transparency and user satisfaction.",
      links: {
        pdf: "https://talnarchives.atala.org/ateliers/2025/CORIA/63.pdf",
        hal: "https://hal.science/hal-05165021",
        code: "https://github.com/BenKabongo25/aura",
      },
      bibtype: "inproceedings",
    },
  ],

  /* ================================================================ JEUX DE DONNÉES */
  // paper : identifiant de l'article associé (facultatif). facts : quelques chiffres clés.
  datasets: [
    {
      title: "amazon-reviews-statement-v0",
      name: { en: "Factual explanations for Amazon Reviews", fr: "Explications factuelles pour Amazon Reviews" },
      url: "https://huggingface.co/datasets/benkabongo25/amazon-reviews-statement-v0",
      paper: "kabongo2026factual",
      text: {
        en: "Five categories of Amazon Reviews 2014 (Toys, Clothes, Beauty, Sports, Cellphones). Each user–item interaction (rating and review) is paired with atomic statement–topic–sentiment triplets extracted from the review, a reference explanation built from these statements by a rule-based procedure, and ten topics per domain. Train, validation and test splits are provided.",
        fr: "Cinq catégories d'Amazon Reviews 2014 (Toys, Clothes, Beauty, Sports, Cellphones). Chaque interaction utilisateur–item (note et avis) est associée à des triplets énoncé–thème–sentiment extraits de l'avis, à une explication de référence construite à partir de ces énoncés par une procédure à base de règles, et à dix thèmes par domaine. Des découpages entraînement, validation et test sont fournis.",
      },
      facts: [
        { en: "5 domains", fr: "5 domaines" },
        { en: "Statement–topic–sentiment triplets", fr: "Triplets énoncé–thème–sentiment" },
        { en: "Reference explanations", fr: "Explications de référence" },
      ],
    },
    {
      title: "recommendation-datasets",
      name: { en: "Sequential recommendation datasets with reviews and candidate sets", fr: "Jeux de données de recommandation séquentielle avec avis et ensembles de candidats" },
      url: "https://huggingface.co/datasets/benkabongo25/recommendation-datasets",
      text: {
        en: "Four datasets built from Amazon Reviews 2023 (Beauty and Personal Care, Books, Movies and TV) and Google Local Data 2021 (New York). Each gives the time-ordered reviews of every user with the metadata of the reviewed items, with a user-level train, validation and test split. Fixed candidate sets (SASRec or random negatives) are provided for reranking.",
        fr: "Quatre jeux de données construits à partir d'Amazon Reviews 2023 (Beauty and Personal Care, Books, Movies and TV) et de Google Local Data 2021 (New York). Chacun donne les avis de chaque utilisateur dans l'ordre chronologique, avec les métadonnées des items, et un découpage entraînement, validation et test par utilisateur. Des ensembles de candidats fixes (négatifs SASRec ou aléatoires) sont fournis pour le reclassement.",
      },
      facts: [
        { en: "4 datasets", fr: "4 jeux de données" },
        { en: "About 6.1M reviews", fr: "Environ 6,1 M d'avis" },
        { en: "Candidate sets for reranking", fr: "Candidats pour le reclassement" },
      ],
    },
  ],

  /* ================================================================ THÈSE */
  thesis: {
    title: "Large Language Models for Personalized, Multimodal, and Explainable Recommendation and Information Retrieval",
    titleFr: "Grands modèles de langue pour la recommandation et la recherche d'information personnalisées, multimodales et explicables",
    status: { en: "In progress", fr: "En cours" },
    period: "2025 – 2028",
    supervisors: [
      { label: "Vincent Guigue", url: "https://vguigue.github.io/" },
      { label: "Laure Soulier", url: "https://www.isir.upmc.fr/personnel/soulier/" },
    ],
    lab: { label: { en: "MLIA team, ISIR", fr: "Équipe MLIA, ISIR" }, url: "https://www.isir.upmc.fr/equipes/mlia/" },
    school: { label: { en: "EDITE doctoral school, Sorbonne Université", fr: "École doctorale EDITE, Sorbonne Université" }, url: "https://www.sorbonne-universite.fr/" },
    url: "https://theses.fr/s419491",
    intro: [
      {
        en: "This thesis builds recommender systems based on collaborative filtering but constructed in <b>text-based representation spaces</b>, using large language models. Combining sentiment analysis and profile learning, the goal is to learn user representations that serve two purposes: predicting the items a user is likely to be interested in, and generating the reviews or explanations this user might write about them. Recommendations thus become both more relevant and easier to justify.",
        fr: "Cette thèse construit des systèmes de recommandation fondés sur le filtrage collaboratif, mais bâtis dans des <b>espaces de représentation textuels</b>, à l'aide de grands modèles de langue. En combinant analyse de sentiments et apprentissage de profils, l'objectif est d'apprendre des représentations d'utilisateurs qui servent deux buts : prédire les items susceptibles d'intéresser un utilisateur, et générer les avis ou les explications qu'il pourrait écrire à leur sujet. Les recommandations deviennent ainsi à la fois plus pertinentes et plus faciles à justifier.",
      },
    ],
    axes: [
      {
        title: { en: "Explainable recommendation from reviews", fr: "Recommandation explicable à partir des avis" },
        text: {
          en: "Models that jointly learn global and aspect-level representations of users and items from their reviews, predict ratings, and generate personalized reviews that serve as explanations.",
          fr: "Des modèles qui apprennent conjointement, à partir des avis, des représentations globales et par aspect des utilisateurs et des items, prédisent les notes et génèrent des revues personnalisées qui servent d'explications.",
        },
        papers: ["kabongo2025aura", "kabongo2025elixir"],
      },
      {
        title: { en: "Evaluating explanations, and ranking them", fr: "Évaluer les explications, et les classer" },
        text: {
          en: "Standard metrics reward fluent text without checking that it is supported by the evidence. This axis measures the factual consistency of generated explanations at the level of atomic statements, then reformulates explainable recommendation as the ranking of statements extracted from reviews, which allows reproducible evaluation with ranking metrics. Ongoing work studies how to personalize statement ranking beyond popularity-based baselines.",
          fr: "Les métriques usuelles récompensent un texte fluide sans vérifier qu'il est étayé par les informations disponibles. Cet axe mesure la cohérence factuelle des explications générées au niveau d'énoncés atomiques, puis reformule la recommandation explicable comme le classement d'énoncés extraits des avis, ce qui permet une évaluation reproductible avec des métriques de classement. Des travaux en cours étudient comment personnaliser ce classement au-delà des baselines fondées sur la popularité.",
        },
        papers: ["kabongo2026factual", "kabongo2026rank", "kabongo2026lmstar"],
      },
      {
        title: { en: "Natural-language profiles and atomic preferences", fr: "Profils en langage naturel et préférences atomiques" },
        text: {
          en: "Current work represents users and items with natural-language profiles, optimized so that a frozen language model can explain an interaction from the profiles alone. It also decomposes reviews into atomic preference statements, to reason over fine-grained preferences for rating prediction and profile modeling.",
          fr: "Les travaux en cours représentent les utilisateurs et les items par des profils en langage naturel, optimisés pour qu'un modèle de langue figé puisse expliquer une interaction à partir des seuls profils. Ils décomposent aussi les avis en énoncés de préférences atomiques, afin de raisonner sur des préférences fines pour la prédiction de notes et la modélisation des profils.",
        },
        papers: [],
        note: { en: "Ongoing work.", fr: "Travaux en cours." },
      },
      {
        title: { en: "Conversational recommendation and retrieval", fr: "Recommandation et recherche d'information conversationnelles" },
        text: {
          en: "In a later phase, dialogue is used to refine the user's information need, but also to expose the user profile itself, so that it becomes transparent, controllable and directly editable by the user.",
          fr: "Dans une phase ultérieure, le dialogue sert à affiner le besoin d'information de l'utilisateur, mais aussi à exposer le profil utilisateur lui-même, afin qu'il devienne transparent, contrôlable et directement modifiable par l'utilisateur.",
        },
        papers: [],
        note: { en: "Planned.", fr: "Prévu." },
      },
    ],
    evaluation: {
      en: "Across these axes, evaluation is a central concern: the personalized text produced by large language models calls for new metrics and benchmarks, tailored to the approaches developed in the thesis.",
      fr: "Sur l'ensemble de ces axes, l'évaluation est une préoccupation centrale : les textes personnalisés produits par les grands modèles de langue appellent de nouvelles métriques et de nouveaux benchmarks, adaptés aux approches développées dans la thèse.",
    },
  },

  /* ================================================================ EXPÉRIENCE DE RECHERCHE */
  // Du plus récent au plus ancien. org : liste de { label, url }. highlight : true pour mettre en avant.
  // tags : mots-clés affichés sous l'expérience.
  experience: [
    {
      period: { en: "Oct 2025 – present", fr: "oct. 2025 – aujourd'hui" },
      title: { en: "PhD candidate", fr: "Doctorant" },
      org: [
        { label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" },
        { label: { en: "MLIA team, ISIR", fr: "Équipe MLIA, ISIR" }, url: "https://www.isir.upmc.fr/equipes/mlia/" },
      ],
      text: {
        en: "Large language models for personalized, multimodal and explainable recommendation and information retrieval (<a href=\"thesis.html\">details</a>). Supervised by Vincent Guigue and Laure Soulier.",
        fr: "Grands modèles de langue pour la recommandation et la recherche d'information personnalisées, multimodales et explicables (<a href=\"thesis.html\">détails</a>). Sous la direction de Vincent Guigue et Laure Soulier.",
      },
    },
    {
      period: { en: "Jan 2026 – present", fr: "janv. 2026 – aujourd'hui" },
      title: { en: "LLM evaluation contributor", fr: "Contributeur à l'évaluation de LLM" },
      highlight: true,
      org: [
        { label: "UTTER", url: "https://he-utter.eu/" },
        { label: "EuroLLM", url: "https://eurollm.io/" },
      ],
      text: {
        en: "Evaluation of the multilingual large language models of the open-source EuroLLM project, as part of the European UTTER project (Unified Transcription and Translation for Extended Reality).",
        fr: "Évaluation des grands modèles de langue multilingues du projet open source EuroLLM, dans le cadre du projet européen UTTER (Unified Transcription and Translation for Extended Reality).",
      },
      tags: ["Large Language Models", "Multilinguality", "Benchmarking"],
    },
    {
      period: { en: "Apr 2025 – Sep 2025", fr: "avr. 2025 – sept. 2025" },
      title: { en: "Researcher — Conversational recommender systems and information retrieval", fr: "Chercheur — Systèmes de recommandation conversationnels et recherche d'information" },
      org: [
        { label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" },
        { label: { en: "MLIA team, ISIR", fr: "Équipe MLIA, ISIR" }, url: "https://www.isir.upmc.fr/equipes/mlia/" },
      ],
      text: {
        en: "Conversational methods for recommendation and information access based on large language models. Supervised by Vincent Guigue and Laure Soulier.",
        fr: "Méthodes conversationnelles pour la recommandation et l'accès à l'information, fondées sur les grands modèles de langue. Sous la direction de Vincent Guigue et Laure Soulier.",
      },
      tags: ["Recommender Systems", "NLP", "Large Language Models", "Information Retrieval", "Sentiment Analysis"],
    },
    {
      period: { en: "Apr 2024 – Feb 2025", fr: "avr. 2024 – févr. 2025" },
      title: { en: "Researcher — Recommender systems and text data analysis", fr: "Chercheur — Systèmes de recommandation et analyse de données textuelles" },
      org: [
        { label: "AgroParisTech (MIA Paris-Saclay)", url: "https://mia-ps.inrae.fr/" },
        { label: "Onepoint (TALia)", url: "https://www.groupeonepoint.com/" },
      ],
      text: {
        en: "Work at the interface between recommender systems and natural language processing, using text data to build efficient and explainable recommendation models. Master's thesis internship (Apr–Oct 2024), followed by a fixed-term research contract at Onepoint (Dec 2024–Feb 2025). This work led to <a href=\"publications.html\">AURA and ELIXIR</a>. Supervised by Vincent Guigue (AgroParisTech) and Pirmin Lemberger (Onepoint).",
        fr: "Travaux à l'interface entre systèmes de recommandation et traitement automatique des langues, exploitant les données textuelles pour proposer des modèles de recommandation performants et explicables. Stage de fin d'études (avr.–oct. 2024), suivi d'un CDD de recherche chez Onepoint (déc. 2024–févr. 2025). Ces travaux ont donné lieu à <a href=\"publications.html\">AURA et ELIXIR</a>. Encadrement : Vincent Guigue (AgroParisTech) et Pirmin Lemberger (Onepoint).",
      },
      tags: ["Recommender Systems", "NLP", "Large Language Models", "Sentiment Analysis", "Opinion Mining", "Explainability"],
    },
    {
      period: { en: "Jun 2023 – Aug 2023", fr: "juin 2023 – août 2023" },
      title: { en: "Research intern — Personalized data-to-text generation", fr: "Stagiaire de recherche — Génération personnalisée de texte à partir de données" },
      org: [
        { label: { en: "MLIA team, ISIR, Sorbonne Université", fr: "Équipe MLIA, ISIR, Sorbonne Université" }, url: "https://www.isir.upmc.fr/equipes/mlia/" },
        { label: "LISN, Université Paris-Saclay", url: "https://www.lisn.upsaclay.fr/" },
      ],
      text: {
        en: "A neural data-to-text system able to personalize generation: producing, for a given user, a descriptive text from (semi-)structured inputs such as tables, with very little annotated data available for the task. Supervised by Laure Soulier (Sorbonne Université), Antoine Gourru (Université Jean Monnet Saint-Étienne) and Christophe Gravier (Télécom Saint-Étienne).",
        fr: "Un système neuronal de génération de texte à partir de données capable de personnaliser la génération : produire, pour un utilisateur donné, un texte descriptif à partir d'entrées (semi-)structurées comme des tableaux, avec très peu de données annotées disponibles pour la tâche. Encadrement : Laure Soulier (Sorbonne Université), Antoine Gourru (Université Jean Monnet Saint-Étienne) et Christophe Gravier (Télécom Saint-Étienne).",
      },
      tags: ["Data-to-text", "Personalization", "NLP"],
    },
  ],

  /* ================================================================ ENSEIGNEMENT */
  teaching: [
    {
      period: { en: "2025 – present", fr: "2025 – aujourd'hui" },
      title: { en: "Teaching assistant", fr: "Chargé d'enseignement" },
      org: [
        { label: "Polytech Sorbonne", url: "https://www.polytech.sorbonne-universite.fr/" },
        { label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" },
      ],
      items: [
        { en: "Programming courses: object-oriented programming with Python; web programming (HTML, CSS).", fr: "Cours de programmation : programmation orientée objet en Python ; programmation web (HTML, CSS)." },
        { en: "Industrial project with <a href=\"https://www.aphp.fr/\">AP-HP</a> (2025–2026): supervision of four engineering students designing an AI-based system that summarizes electronic patient records, to give clinicians concise and relevant information from large medical records.", fr: "Projet industriel avec l'<a href=\"https://www.aphp.fr/\">AP-HP</a> (2025–2026) : encadrement de quatre élèves ingénieurs sur la conception d'un système d'IA de résumé des dossiers patients informatisés, afin de fournir aux cliniciens des informations concises et pertinentes issues de dossiers médicaux volumineux." },
        { en: "Industrial project with <a href=\"https://www.inserm.fr/\">Inserm</a> (2026–2027).", fr: "Projet industriel avec l'<a href=\"https://www.inserm.fr/\">Inserm</a> (2026–2027)." },
      ],
    },
  ],

  /* ================================================================ FORMATION */
  education: [
    {
      period: "2025 – 2028",
      title: { en: "PhD in Artificial Intelligence", fr: "Doctorat en intelligence artificielle" },
      org: [{ label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" }],
      text: { en: "See the <a href=\"thesis.html\">thesis page</a>.", fr: "Voir la <a href=\"thesis.html\">page de la thèse</a>." },
    },
    {
      period: "2023 – 2024",
      title: { en: "Master 2 MVA — Mathematics, Vision, Learning", fr: "Master 2 MVA — Mathématiques, Vision, Apprentissage" },
      org: [
        { label: "ENS Paris-Saclay", url: "https://www.ens-paris-saclay.fr/" },
        { label: { en: "MVA programme", fr: "Master MVA" }, url: "https://www.master-mva.com/" },
      ],
      text: {
        en: "Highest honours. Google DeepMind scholar. Courses included advanced learning for text and graph data, graphs in machine learning, Bayesian machine learning, time series, deep learning for medical imaging and geometric data analysis.",
        fr: "Mention très bien. Boursier Google DeepMind. Cours suivis notamment : apprentissage avancé pour les données textuelles et les graphes, graphes en apprentissage automatique, apprentissage bayésien, séries temporelles, apprentissage profond pour l'imagerie médicale et analyse géométrique des données.",
      },
    },
    {
      period: "2022 – 2023",
      title: { en: "Master 1 DAC — Data, Learning, Knowledge", fr: "Master 1 DAC — Données, Apprentissage, Connaissances" },
      org: [{ label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" }],
      text: {
        en: "Machine learning, information retrieval and natural language processing, probability and statistics for computer science.",
        fr: "Apprentissage automatique, recherche d'information et traitement automatique des langues, probabilités et statistiques pour l'informatique.",
      },
    },
    {
      period: "2022 – 2023",
      title: { en: "Master 1 in Data Science", fr: "Master 1 Data Science" },
      org: [{ label: "Université Paris-Saclay", url: "https://www.universite-paris-saclay.fr/" }],
      text: {
        en: "Followed in parallel with the Master DAC, with a SaclAI-School excellence scholarship.",
        fr: "Suivi en parallèle du master DAC, avec une bourse d'excellence SaclAI-School.",
      },
    },
    {
      period: "2021 – 2022",
      title: { en: "Bachelor in Computer Science (3rd year)", fr: "Licence 3 Informatique" },
      org: [{ label: "Sorbonne Université", url: "https://www.sorbonne-universite.fr/" }],
      text: "",
    },
    {
      period: "2019 – 2021",
      title: { en: "Bachelor in Computer Science (1st and 2nd years)", fr: "Licence 1 et 2 Informatique" },
      org: [{ label: "Université de Caen Normandie", url: "https://www.unicaen.fr/" }],
      text: { en: "Highest honours (18.2/20).", fr: "Mention très bien (18,2/20)." },
    },
  ],

  /* ================================================================ PRIX ET BOURSES */
  // icon : trophy | star | medal
  honors: [
    {
      year: "2025", icon: "trophy",
      title: { en: "Best Paper Award, CORIA-TALN 2025", fr: "Prix du meilleur article, CORIA-TALN 2025" },
      org: [{ label: "ATALA", url: "https://coria-taln-2025.lis-lab.fr/" }],
      text: { en: "For <a href=\"https://hal.science/hal-05165021\">AURA</a> (Kabongo, Guigue, Lemberger).", fr: "Pour <a href=\"https://hal.science/hal-05165021\">AURA</a> (Kabongo, Guigue, Lemberger)." },
    },
    {
      year: "2023", icon: "star",
      title: { en: "Google DeepMind Excellence Program", fr: "Programme d'excellence Google DeepMind" },
      org: [{ label: "Google DeepMind", url: "https://deepmind.google/" }, { label: "ENS Paris-Saclay", url: "https://www.ens-paris-saclay.fr/" }],
      text: { en: "Scholarship for the MVA master's programme at ENS Paris-Saclay, including mentoring by a DeepMind researcher.", fr: "Bourse pour l'année de master MVA à l'ENS Paris-Saclay, avec le mentorat d'un chercheur de DeepMind." },
    },
    {
      year: "2022", icon: "medal",
      title: { en: "SaclAI-School Excellence Scholarship", fr: "Bourse d'excellence SaclAI-School" },
      org: [{ label: "DATAIA, Université Paris-Saclay", url: "https://www.dataia.eu/" }],
      text: { en: "Scholarship for students in the artificial intelligence and data science programmes of Université Paris-Saclay.", fr: "Bourse destinée aux étudiants des formations en intelligence artificielle et science des données de l'Université Paris-Saclay." },
    },
  ],

  /* ================================================================ EXPOSÉS */
  // links : { slides, paper, event } — facultatifs.
  // photos : liste de { src, alt } — images dans assets/img/talks/ (facultatif).
  talks: [
    {
      date: "2026-07",
      title: "Rank, Don't Generate: Statement-level Ranking for Explainable Recommendation",
      where: "ACM SIGIR ICTIR 2026, Melbourne",
      links: { paper: "https://arxiv.org/abs/2604.03724", event: "https://sigir2026.org/" },
      photos: [
        { src: "assets/img/talks/ictir2026-talk.jpg", alt: { en: "Presentation at ICTIR 2026", fr: "Présentation à ICTIR 2026" } },
        { src: "assets/img/talks/sigir2026-venue.jpg", alt: { en: "At SIGIR 2026 in Melbourne", fr: "À SIGIR 2026, Melbourne" } },
        { src: "assets/img/talks/ictir2026-slides.jpg", alt: { en: "Slides of the talk", fr: "Diapositives de l'exposé" } },
        { src: "assets/img/talks/sigir2026-dinner.jpg", alt: { en: "SIGIR 2026 conference dinner", fr: "Dîner de gala de SIGIR 2026" } },
      ],
    },
    {
      date: "2026-07",
      title: "Sur la cohérence factuelle des modèles de recommandation explicables fondés sur le texte",
      where: "CORIA-TALN 2026, Nantes",
      links: { paper: "https://hal.science/hal-05786077" },
      photos: [
        { src: "assets/img/talks/coria2026.jpg", alt: { en: "Presentation at CORIA-TALN 2026 in Nantes", fr: "Présentation à CORIA-TALN 2026 à Nantes" } },
      ],
    },
    {
      date: "2025-11",
      title: "MemRec: Memory Network for Explainable Recommendation",
      where: { en: "MLIA team meeting, ISIR", fr: "Réunion d'équipe MLIA, ISIR" },
      links: {},
    },
    {
      date: "2025-09",
      title: "ELIXIR: Efficient and LIghtweight model for eXplaIning Recommendations",
      where: { en: "EARL workshop, ACM RecSys 2025, Prague", fr: "Atelier EARL, ACM RecSys 2025, Prague" },
      links: { paper: "https://arxiv.org/abs/2508.20312", event: "https://earl-workshop.github.io/" },
    },
    {
      date: "2025-07",
      title: "Prédiction des préférences et génération de revue personnalisée basées sur les aspects et attention",
      where: "CORIA-TALN 2025, Marseille",
      links: { paper: "https://hal.science/hal-05165021", event: "https://coria-taln-2025.lis-lab.fr/" },
    },
  ],

  /* ================================================================ PIED DE PAGE */
  updated: { en: "December 2026", fr: "décembre 2026" },
};
