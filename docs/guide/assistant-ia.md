---
title: "Connecter un assistant IA à Artiforce"
sidebar_label: "Assistant IA (MCP)"
description: "Connectez Claude, ChatGPT ou Mistral Vibe à Artiforce. Copiez l’adresse MCP, testez une première demande et choisissez les droits de l’assistant."
---

Demandez à votre assistant de retrouver vos rendez-vous, de consulter le stock ou de préparer un devis. La connexion à Artiforce s’appelle **MCP**. Elle se configure une fois dans votre assistant.

Si votre équipe a déjà ajouté Artiforce, sélectionnez **Artiforce** dans les outils de votre assistant et connectez votre compte. Passez ensuite au [premier essai](#3-faire-un-premier-essai).

## 1. Copier l’adresse Artiforce

Ouvrez [Réglages → Agents IA](https://app.artiforce.fr/settings/agents) dans votre espace, puis cliquez sur **Copier** à côté de l’adresse de connexion. Pour l’application Artiforce, l’adresse est déjà prête ci-dessous.

```text
https://api.artiforce.fr/mcp
```

Lorsque l’assistant demande un nom, saisissez **Artiforce**. Au moment de vous connecter, identifiez-vous sur la page Artiforce et autorisez la connexion. Si l’assistant vous demande le type d’authentification, choisissez **OAuth**, la connexion avec votre compte.

## 2. Ajouter Artiforce dans votre assistant

### Claude

1. Ouvrez [Personnaliser → Connecteurs](https://claude.ai/customize/connectors). Ajoutez un connecteur personnalisé de type **Web**.
2. Nommez-le **Artiforce**, collez l’adresse, puis suivez l’invitation à vous connecter.
3. Dans votre conversation, ouvrez le menu **+**, puis activez **Artiforce** dans **Connecteurs**.

Dans une organisation Claude Team ou Enterprise, le propriétaire ajoute le connecteur dans les réglages de l’organisation. Chaque membre peut ensuite connecter son propre compte Artiforce. [Aide Claude](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)

### ChatGPT

1. Sur ChatGPT web, ouvrez [Plugins](https://chatgpt.com/plugins), cliquez sur **+**, puis ajoutez un serveur MCP personnalisé.
2. Saisissez **Artiforce**, collez l’adresse et choisissez **OAuth**. Connectez votre compte Artiforce quand ChatGPT le demande.
3. Ouvrez une conversation et sélectionnez **Artiforce** parmi les outils accessibles dans votre espace.

L’ajout dépend de l’offre et des autorisations de votre espace ChatGPT. En Business, le propriétaire ou l’administrateur ajoute le connecteur pour l’équipe. Si votre espace utilise l’ancienne interface, cherchez **Applications → Créer** dans les réglages. [Aide ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

### Mistral Vibe, anciennement Le Chat

1. Dans **Vibe Work**, ouvrez **Connecteurs → Ajouter un connecteur → Connecteur MCP personnalisé**.
2. Saisissez **Artiforce**, collez l’adresse et sélectionnez **Connecter**.
3. Autorisez la connexion à votre compte Artiforce, puis utilisez le connecteur dans une conversation.

L’ajout nécessite les droits d’administrateur dans Vibe. [Aide Mistral Vibe](https://docs.mistral.ai/vibe/work/web/connectors/mcp-connectors)

## 3. Faire un premier essai

Copiez cette demande dans votre assistant. Si vous travaillez pour plusieurs entreprises, remplacez **Mon entreprise** par le nom de l’espace voulu.

```text
Utilise Artiforce pour me montrer les rendez-vous de demain dans l’espace Mon entreprise. Fais uniquement une consultation.
```

Après le premier appel sur l’espace, ouvrez [Réglages → Agents IA](https://app.artiforce.fr/settings/agents). Votre connexion apparaît dans **Assistants connectés**. Une connexion par compte démarre au niveau **Complet**, dans la limite de vos droits Artiforce. Pour continuer à découvrir l’assistant, sélectionnez **Lecture** dans sa fiche.

| Niveau | Ce que l’assistant peut faire dans la limite de vos droits |
| --- | --- |
| **Lecture** | Consulter les données, par exemple les rendez-vous et les fiches clients. |
| **Brouillons** | Consulter et préparer des brouillons. |
| **Complet** | Réaliser les actions autorisées par le connecteur, par exemple envoyer un devis après confirmation. |

## Préparer votre premier devis

Passez au niveau **Brouillons**, puis essayez cette demande en remplaçant le nom du client et la prestation.

```text
Dans Artiforce, prépare un brouillon de devis pour le client Martin pour remplacer un mitigeur de cuisine. Demande-moi les quantités, prix ou informations qui te manquent. Donne-moi le lien du brouillon et attends ma validation avant tout envoi.
```

Ouvrez le lien renvoyé par l’assistant et relisez le client, les lignes, les prix et la TVA. Pour une action qui demande une confirmation, comme l’envoi du devis, vérifiez également le destinataire avant de valider.

## Modifier ou retirer l’accès

Dans **Réglages → Agents IA → Assistants connectés**, ouvrez la connexion pour changer son niveau ou cliquez sur **Déconnecter** pour lui retirer l’accès à cet espace. Chaque membre retrouve ses connexions. Le propriétaire peut aussi consulter celles de son équipe et l’activité des assistants.

Si l’assistant ne trouve pas le bon dossier, vérifiez le nom de l’entreprise et vos droits dans Artiforce. Si **Agents IA** ne s’affiche pas, vérifiez auprès du propriétaire que la fonction est disponible pour votre espace. Un intégrateur qui configure une automatisation sans connexion interactive peut demander au propriétaire une **clé agent** dédiée, à conserver dans les réglages sécurisés de l’outil.
