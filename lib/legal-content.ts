export type LegalPageKind = "privacy" | "terms" | "accessibility";
export type LegalSection = {
  heading: string;
  paragraphs: string[];
  items?: string[];
};
export type LegalContent = {
  title: string;
  description: string;
  metaTitle: string;
  sections: LegalSection[];
};

/** Contact identity and details explicitly confirmed by the business owner. */
export const privacyContact: {
  title: { en: string; fr: string };
  email: string;
} | null = {
  title: {
    en: "Tushar Narang — Owner and person responsible for protecting personal information",
    fr: "Tushar Narang — Propriétaire et responsable de la protection des renseignements personnels",
  },
  email: "info@cablelinksolutions.ca",
};
/** An effective/review date is not inferred from editing this file. */
export const legalApprovalDate: string | null = null;

export const legalContent: Record<
  "en" | "fr",
  Record<LegalPageKind, LegalContent>
> = {
  en: {
    privacy: {
      title: "Privacy Policy",
      metaTitle: "Privacy Policy | CableLink Solutions Montréal",
      description:
        "Information collected through CableLink Solutions’ Montréal quote forms, its use, delivery services, privacy choices and contact options.",
      sections: [
        {
          heading: "Information you provide",
          paragraphs: [
            "The detailed quote form asks for your name, email address, Montréal project location and the service needed. You may also provide a phone number, property type and project details. The quick-quote form asks for the service, the Montréal project postal code and a phone number.",
            "Only send information relevant to the request. Do not include passwords, door codes, payment information or other sensitive details. Calling or emailing is an alternative to using a form.",
          ],
        },
        {
          heading: "Why this information is used",
          paragraphs: [
            "Your inquiry information is used to understand the project, respond to you, discuss possible work and keep the correspondence associated with that request. Submitting a form does not subscribe you to a marketing list or create a service contract.",
          ],
        },
        {
          heading: "Who receives an online request",
          paragraphs: [
            "CableLink Solutions receives successfully delivered inquiries. Vercel hosts this website and handles the technical requests needed to display pages and process forms.",
            "Both inquiry forms use Resend for email notifications. When delivery is available, Resend processes the information needed to transmit your request to CableLink. If a form reports an error, contact us by phone or email instead; an error is not confirmation that the request was received.",
          ],
        },
        {
          heading: "Processing outside Québec",
          paragraphs: [
            "Online hosting and email services can involve processing or storage outside Québec. The location depends on the services and account settings used. Contact CableLink if you need information about the handling of your request before providing personal details.",
          ],
        },
        {
          heading: "Technical information and cookies",
          paragraphs: [
            "To deliver the website, the hosting service receives technical request information such as an IP address, browser information, requested page and request time. A language-preference cookie can remember whether you selected French or English. Your browser lets you control or remove cookies.",
            "The forms do not require an advertising subscription. No optional analytics or advertising tool is added as part of a quote request.",
          ],
        },
        {
          heading: "Retention and protection",
          paragraphs: [
            "Information associated with an inquiry can remain in correspondence or records relating to resulting work. The relevant period depends on the purpose of the record and applicable record-keeping obligations. You can ask CableLink about retention or request deletion where the law permits it.",
            "The website uses HTTPS connections and checks form submissions for invalid information and automated spam. No online transmission or storage method can guarantee absolute security. Avoid sending sensitive information through a general inquiry.",
          ],
        },
        {
          heading: "Your choices, rights and concerns",
          paragraphs: [
            "You may request access to personal information held about you, ask for a correction, or withdraw consent to a use based on your consent, subject to applicable legal requirements. You may also request deletion or a copy in a portable format where the law provides for it. Withdrawal can limit our ability to follow up on a request.",
            "Use the contact details below to describe a privacy question, request or complaint. Verification of your identity may be necessary before information can be disclosed or changed. You may also contact Québec’s Commission d’accès à l’information about your privacy rights.",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      metaTitle: "Website Terms of Use | CableLink Solutions Montréal",
      description:
        "Practical terms for using CableLink Solutions’ Montréal website and requesting information or a quote.",
      sections: [
        {
          heading: "Website information",
          paragraphs: [
            "This website describes CableLink Solutions’ installation services in Montréal, Québec. Its guides and descriptions provide general information. Suitability, equipment requirements and the work needed depend on the actual property and project conditions.",
          ],
        },
        {
          heading: "Quote requests and project agreements",
          paragraphs: [
            "Sending an inquiry or quote request does not create a contract, confirm a booking, or guarantee a price or availability. Further information or a site discussion may be needed before a quotation can be prepared.",
            "Agreed work, scope, pricing and scheduling are governed by the quotation or agreement separately approved for the project. These website terms do not replace that agreement or introduce a cancellation, deposit, warranty or refund policy.",
          ],
        },
        {
          heading: "Using the site responsibly",
          paragraphs: [
            "Provide accurate information relevant to your request. Do not send malicious code, spam, another person’s information without authority, or attempt to interfere with the website or gain unauthorized access. Do not send passwords or payment details through the inquiry forms.",
          ],
        },
        {
          heading: "Website content and third-party links",
          paragraphs: [
            "CableLink’s name, logo and website content are protected by applicable intellectual-property rights. Viewing the site does not grant permission to copy its branding or use its content commercially without authorization or another legal basis.",
            "Links to other websites are provided for information. Those websites have their own content and terms. Review them before relying on information or providing personal details.",
          ],
        },
        {
          heading: "Your legal rights",
          paragraphs: [
            "These terms do not exclude or limit rights or protections that cannot be waived under applicable Québec or Canadian law. They are website-use terms, not a substitute for a service contract.",
          ],
        },
        {
          heading: "Questions",
          paragraphs: [
            "Contact CableLink using the separate email or telephone links below if you need clarification before submitting a request.",
          ],
        },
      ],
    },
    accessibility: {
      title: "Accessibility",
      metaTitle: "Website Accessibility | CableLink Solutions Montréal",
      description:
        "CableLink Solutions’ voluntary website accessibility approach and ways to request information or report a barrier.",
      sections: [
        {
          heading: "Our approach",
          paragraphs: [
            "We want people to be able to learn about CableLink’s Montréal services and contact us in a way that works for them. Accessibility is an ongoing effort. WCAG is used as a technical best-practice reference; this page is not a claim of full conformance or certification.",
          ],
        },
        {
          heading: "Using the website",
          paragraphs: [
            "The site includes structured headings, labeled form fields, keyboard focus indicators, a skip-to-content link and French/English navigation. The mobile menu supports keyboard opening and closing. Reduced-motion settings are supported for scrolling and the project gallery.",
            "These features do not mean every page, device or assistive-technology combination has been verified. If something prevents you from finding information or completing an inquiry, please let us know.",
          ],
        },
        {
          heading: "Feedback and other contact options",
          paragraphs: [
            "You can call or email instead of using a form. When reporting an accessibility barrier, tell us which page or task was affected and, if you are comfortable sharing it, the browser, device or assistive technology involved. Do not send passwords or unnecessary sensitive information.",
            "Describe the information you need and the contact method that works best for you so we can discuss another way to help.",
          ],
        },
      ],
    },
  },
  fr: {
    privacy: {
      title: "Politique de confidentialité",
      metaTitle: "Politique de confidentialité | CableLink Solutions Montréal",
      description:
        "Renseignements recueillis par les formulaires de CableLink Solutions à Montréal, utilisation, services de transmission et demandes relatives à la vie privée.",
      sections: [
        {
          heading: "Renseignements que vous fournissez",
          paragraphs: [
            "Le formulaire détaillé demande votre nom, votre adresse courriel, l’emplacement du projet à Montréal et le service souhaité. Vous pouvez aussi fournir un numéro de téléphone, le type de propriété et des précisions sur le projet. Le formulaire rapide demande le service, le code postal du projet à Montréal et un numéro de téléphone.",
            "Transmettez uniquement les renseignements utiles à votre demande. N’indiquez pas de mots de passe, de codes d’accès, de renseignements de paiement ou d’autres données sensibles. Vous pouvez téléphoner ou écrire un courriel au lieu d’utiliser un formulaire.",
          ],
        },
        {
          heading: "Utilisation des renseignements",
          paragraphs: [
            "Les renseignements de votre demande servent à comprendre le projet, à vous répondre, à discuter des travaux possibles et à conserver les échanges liés à cette demande. L’envoi d’un formulaire ne vous inscrit pas à une liste de marketing et ne crée pas de contrat de service.",
          ],
        },
        {
          heading: "Destinataires d’une demande en ligne",
          paragraphs: [
            "CableLink Solutions reçoit les demandes transmises avec succès. Vercel héberge ce site et traite les requêtes techniques nécessaires à l’affichage des pages et au traitement des formulaires.",
            "Les deux formulaires utilisent Resend pour les notifications par courriel. Lorsque la transmission est disponible, Resend traite les renseignements nécessaires à l’envoi de votre demande à CableLink. En cas de message d’erreur, téléphonez-nous ou écrivez-nous plutôt; une erreur ne confirme pas la réception de la demande.",
          ],
        },
        {
          heading: "Traitement à l’extérieur du Québec",
          paragraphs: [
            "L’hébergement et le courriel peuvent entraîner le traitement ou la conservation de renseignements à l’extérieur du Québec. Le lieu dépend des services et des paramètres des comptes utilisés. Communiquez avec CableLink si vous souhaitez obtenir des précisions sur le traitement de votre demande avant de fournir des renseignements personnels.",
          ],
        },
        {
          heading: "Renseignements techniques et témoins",
          paragraphs: [
            "Pour afficher le site, le service d’hébergement reçoit des renseignements techniques, comme l’adresse IP, des renseignements sur le navigateur, la page demandée et l’heure de la requête. Un témoin de préférence linguistique peut mémoriser votre choix du français ou de l’anglais. Votre navigateur permet de gérer ou de supprimer les témoins.",
            "Les formulaires n’exigent aucune inscription publicitaire. Aucun outil facultatif d’analyse d’audience ou de publicité n’est ajouté lors d’une demande de soumission.",
          ],
        },
        {
          heading: "Conservation et protection",
          paragraphs: [
            "Les renseignements liés à une demande peuvent demeurer dans la correspondance ou dans les dossiers des travaux qui en découlent. La période pertinente dépend de la finalité du dossier et des obligations de conservation applicables. Vous pouvez demander des précisions sur la conservation ou demander la suppression de renseignements lorsque la loi le permet.",
            "Le site utilise des connexions HTTPS et vérifie les formulaires pour repérer les renseignements invalides et les pourriels automatisés. Aucun mode de transmission ou de conservation en ligne ne peut garantir une sécurité absolue. Évitez de transmettre des données sensibles dans une demande générale.",
          ],
        },
        {
          heading: "Vos choix, droits et préoccupations",
          paragraphs: [
            "Vous pouvez demander l’accès aux renseignements personnels détenus à votre sujet, leur rectification ou le retrait de votre consentement à une utilisation fondée sur celui-ci, sous réserve des exigences légales applicables. Vous pouvez aussi demander une suppression ou une copie dans un format permettant la portabilité lorsque la loi le prévoit. Un retrait peut limiter la possibilité de donner suite à votre demande.",
            "Utilisez les coordonnées ci-dessous pour expliquer une question, une demande ou une plainte relative à la vie privée. Une vérification de votre identité peut être nécessaire avant de communiquer ou de modifier des renseignements. Vous pouvez également consulter la Commission d’accès à l’information du Québec au sujet de vos droits.",
          ],
        },
      ],
    },
    terms: {
      title: "Conditions d’utilisation",
      metaTitle:
        "Conditions d’utilisation du site | CableLink Solutions Montréal",
      description:
        "Conditions pratiques d’utilisation du site de CableLink Solutions à Montréal et de présentation d’une demande de renseignements ou de soumission.",
      sections: [
        {
          heading: "Information présentée sur le site",
          paragraphs: [
            "Ce site décrit les services d’installation de CableLink Solutions à Montréal, au Québec. Les guides et descriptions fournissent des renseignements généraux. La pertinence d’une solution, les exigences de l’équipement et les travaux nécessaires dépendent de la propriété et des conditions réelles du projet.",
          ],
        },
        {
          heading: "Demandes de soumission et ententes de projet",
          paragraphs: [
            "Une demande de renseignements ou de soumission ne crée pas de contrat, ne confirme pas de réservation et ne garantit ni prix ni disponibilité. Des renseignements supplémentaires ou une discussion sur les lieux peuvent être nécessaires avant de préparer une soumission.",
            "Les travaux convenus, leur portée, leur prix et leur calendrier sont régis par la soumission ou l’entente approuvée séparément pour le projet. Les présentes conditions ne remplacent pas cette entente et ne créent aucune politique d’annulation, d’acompte, de garantie ou de remboursement.",
          ],
        },
        {
          heading: "Utilisation responsable",
          paragraphs: [
            "Fournissez des renseignements exacts et pertinents. N’envoyez pas de code malveillant, de pourriels ou de renseignements sur autrui sans autorisation. Ne tentez pas de perturber le site ou d’y accéder sans autorisation. Les formulaires ne doivent pas servir à transmettre des mots de passe ou des données de paiement.",
          ],
        },
        {
          heading: "Contenu du site et liens externes",
          paragraphs: [
            "Le nom, le logo et le contenu du site de CableLink sont protégés par les droits de propriété intellectuelle applicables. La consultation du site n’autorise pas à reproduire son identité visuelle ni à utiliser son contenu à des fins commerciales sans autorisation ou autre fondement juridique.",
            "Les liens vers d’autres sites sont fournis à titre informatif. Ces sites ont leur propre contenu et leurs propres conditions. Consultez-les avant de vous fier à leurs renseignements ou de leur transmettre des données personnelles.",
          ],
        },
        {
          heading: "Vos droits",
          paragraphs: [
            "Les présentes conditions n’excluent ni ne limitent les droits ou protections auxquels il est impossible de renoncer selon les lois québécoises ou canadiennes applicables. Elles encadrent l’utilisation du site et ne remplacent pas un contrat de service.",
          ],
        },
        {
          heading: "Questions",
          paragraphs: [
            "Si vous souhaitez des précisions avant de présenter une demande, utilisez les liens distincts vers notre courriel ou notre téléphone ci-dessous.",
          ],
        },
      ],
    },
    accessibility: {
      title: "Accessibilité",
      metaTitle: "Accessibilité du site | CableLink Solutions Montréal",
      description:
        "Démarche volontaire d’accessibilité du site de CableLink Solutions et moyens de demander de l’information ou de signaler un obstacle.",
      sections: [
        {
          heading: "Notre démarche",
          paragraphs: [
            "Nous souhaitons permettre à chacun de découvrir les services de CableLink à Montréal et de communiquer avec nous d’une façon qui lui convient. L’accessibilité est une démarche continue. Les WCAG servent de référence technique de bonnes pratiques; cette page ne constitue pas une déclaration de conformité complète ni une certification.",
          ],
        },
        {
          heading: "Utiliser le site",
          paragraphs: [
            "Le site comporte des titres structurés, des champs de formulaire étiquetés, des repères de focus au clavier, un lien d’accès au contenu principal et une navigation en français et en anglais. Le menu mobile peut être ouvert et fermé au clavier. Les préférences de réduction des animations sont prises en compte pour le défilement et la galerie de réalisations.",
            "Ces fonctionnalités ne signifient pas que chaque combinaison de page, d’appareil et de technologie d’assistance a été vérifiée. Si un obstacle vous empêche de trouver un renseignement ou de présenter une demande, veuillez nous le signaler.",
          ],
        },
        {
          heading: "Commentaires et autres moyens de nous joindre",
          paragraphs: [
            "Vous pouvez téléphoner ou envoyer un courriel au lieu d’utiliser un formulaire. Pour signaler un obstacle, indiquez la page ou la tâche concernée et, si vous souhaitez le préciser, le navigateur, l’appareil ou la technologie d’assistance utilisés. N’envoyez pas de mots de passe ou de données sensibles inutiles.",
            "Précisez le renseignement recherché et le moyen de communication qui vous convient pour que nous puissions discuter d’une autre façon de vous aider.",
          ],
        },
      ],
    },
  },
};
