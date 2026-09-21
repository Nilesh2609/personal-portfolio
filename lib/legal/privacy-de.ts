import { SOCIAL_LINKS } from "@/lib/constants";
import type { LegalPage } from "./types";

export const privacyDe: LegalPage = {
  title: { text: "Datenschutz", width: 142, viewBoxWidth: 232 },
  lead: "Diese Seite erhebt so wenig wie möglich. Es gibt keine Analyse-Tools, kein Tracking, keine Werbung und keine Fehlerübermittlung, und beim Lesen wird kein Cookie gesetzt. An Dritte gelangt nichts, solange Sie nicht selbst den Chatbot nutzen oder eine Postkarte abschicken.",
  sections: [
    {
      heading: "Verantwortlicher",
      body: [
        `Nilesh Suvarna. Alles auf dieser Seite können Sie mir unter ${SOCIAL_LINKS.email} schreiben; ich beantworte es selbst.`,
        "Ein Datenschutzbeauftragter ist nicht bestellt. Die Seite verarbeitet personenbezogene Daten nicht in einem Umfang, der das verlangt.",
      ],
    },
    {
      heading: "Beim Aufruf der Seite",
      body: [
        "Gehostet wird die Seite von Vercel Inc. in den USA. Jeder Aufruf wird dort in einem Server-Log festgehalten: die IP-Adresse, von der er kam, der Zeitpunkt, die aufgerufene Seite, gegebenenfalls die verweisende Seite und die Browserkennung.",
        "Dieses Log ist die Grundlage dafür, die Seite überhaupt ausliefern und Störungen oder Angriffe erkennen zu können. Rechtsgrundlage ist das berechtigte Interesse nach Art. 6 Abs. 1 lit. f DSGVO. Ich sehe die Logs nicht regelmäßig durch, führe sie mit nichts zusammen und erstelle daraus kein Profil.",
      ],
    },
    {
      heading: "Keine Cookies, keine Analyse",
      body: [
        "Beim Lesen dieser Seite wird kein Cookie gesetzt. Es laufen keine Analyse-Tools, keine Zählpixel, keine Werbeskripte und keine Fehlerübermittlung.",
        "Zwei kleine Werte legt Ihr Browser selbst ab, übertragen werden sie nie: visited-work merkt sich, welche Fallstudien Sie geöffnet haben, damit der Cursor darauf anspielen kann, und splash_seen verhindert, dass die Eröffnungsanimation erneut läuft. Wenn Sie die Websitedaten in Ihrem Browser löschen, sind beide weg.",
        "Ein Cookie namens pc_admin gibt es nur für mich. Es wird gesetzt, wenn ich mich anmelde, um Postkarten zu prüfen, und gilt zwölf Stunden. Sie bekommen es nie.",
      ],
    },
    {
      heading: "Schriften und andere Dateien",
      body: [
        "Sämtliche Schriften, Bilder, Skripte und Stylesheets liegen auf der Domain dieser Seite selbst. Nichts wird von Google Fonts oder einem anderen Content-Delivery-Netzwerk nachgeladen. Ihr Besuch wird also beim bloßen Aufruf niemandem sonst bekannt.",
      ],
    },
    {
      heading: "Der Chatbot",
      body: [
        "Wenn Sie die Chat-Seite nutzen, geht Ihr eingegebener Text zusammen mit Notizen über meine Arbeit an ein Sprachmodell, und die Antwort kommt zurück in Ihren Browser. Betrieben wird das Modell von Google LLC in den USA; ist Google vorübergehend nicht erreichbar, geht dieselbe Anfrage an Groq, Inc., ebenfalls in den USA.",
        "Das Gespräch wird auf keinem Server von mir gespeichert. Es lebt im geöffneten Tab und ist weg, sobald Sie ihn schließen — es sei denn, Sie sichern es selbst über die Export-Schaltfläche.",
        "Was diese Anbieter mit dem Text tun, richtet sich nach deren eigenen Bedingungen; je nach genutztem Tarif können sie ihn eine Zeit lang aufbewahren oder auswerten. Schreiben Sie deshalb bitte nichts in den Chat, das diese Seite nicht verlassen soll. Rechtsgrundlage ist das berechtigte Interesse, Fragen zu meiner Arbeit zu beantworten, Art. 6 Abs. 1 lit. f DSGVO; Sie können den Chat auch einfach nicht benutzen und mir dieselbe Frage per E-Mail stellen.",
        "Damit aus der Funktion keine Rechnung wird, zählt jede Anfrage gegen ein Limit. Der Zähler hängt an einem gesalzenen Einweg-Hash Ihrer IP-Adresse, nie an der Adresse selbst, und der Eintrag wird gelöscht, sobald sein Zeitfenster abgelaufen ist.",
      ],
    },
    {
      heading: "Postkarten",
      body: [
        "Wenn Sie eine Postkarte abschicken, wird das, was Sie eintragen, gespeichert und auf der öffentlichen Postkartenwand veröffentlicht, wo es jede und jeder lesen kann: der Ort, ein Name, falls Sie einen angeben, Ihre Nachricht, das gewählte Papier und die Unterschrift, falls Sie eine zeichnen. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO, die Sie mit dem Abschicken erteilen. Das Namensfeld ist bewusst freiwillig; schreiben Sie in die Nachricht bitte nichts, was nicht öffentlich stehen soll.",
        `Karten bleiben, bis ich sie entferne oder Sie mich darum bitten. Eine formlose Nachricht an ${SOCIAL_LINKS.email} genügt, eine Begründung brauchen Sie nicht; sagen Sie mir ungefähr, welche Karte Ihre ist, und ich nehme sie herunter.`,
        "Es gilt dasselbe Limit wie beim Chat, ebenfalls über einen gesalzenen Einweg-Hash Ihrer IP-Adresse. Dieser Hash steht nur so lange neben der Karte, wie das Limit reicht, das er durchsetzt — eine Stunde —, danach löscht ihn ein automatischer Lauf. Die Karte überdauert den Hash.",
      ],
    },
    {
      heading: "Wer Daten erhält",
      rows: [
        {
          term: "Vercel Inc., USA",
          detail:
            "Hosting. Sieht jeden Aufruf und dessen Server-Log, einschließlich Ihrer IP-Adresse.",
        },
        {
          term: "Convex, Inc., USA",
          detail:
            "Datenbank. Speichert veröffentlichte Postkarten und die Zähler für die Limits. Sieht keine IP-Adresse, nur den gesalzenen Hash.",
        },
        {
          term: "Google LLC, USA",
          detail:
            "Sprachmodell hinter dem Chatbot. Sieht, was Sie in den Chat schreiben, sonst nichts von Ihnen.",
        },
        {
          term: "Groq, Inc., USA",
          detail:
            "Springt ein, wenn Google am Limit ist. Sieht denselben Chat-Text, und nur dann.",
        },
      ],
      body: [
        "Weitere Empfänger gibt es nicht. Daten werden nicht verkauft und nicht für Werbung verwendet.",
      ],
    },
    {
      heading: "Datenübermittlung in die USA",
      body: [
        "Alle vier genannten Anbieter sitzen in den USA. Wer den Chat oder das Postkartenformular nutzt, löst damit eine Übermittlung dorthin aus. Abgedeckt sind diese Übermittlungen durch die Auftragsverarbeitungsbedingungen der Anbieter, die sich auf die Standardvertragsklauseln der Europäischen Kommission und, soweit der Anbieter zertifiziert ist, auf das EU-US Data Privacy Framework stützen.",
        "US-Behörden können Zugriffsrechte haben, die das EU-Recht so nicht vorsieht; dieses Risiko lässt sich nicht vollständig ausschließen. Beim bloßen Lesen der Seite fällt nur das Hosting-Log an — Chat und Postkartenformular sind beide freiwillig.",
      ],
    },
    {
      heading: "Ihre Rechte",
      body: [
        "Sie können Auskunft über die zu Ihnen gespeicherten Daten verlangen (Art. 15), deren Berichtigung (Art. 16) oder Löschung (Art. 17), die Einschränkung der Verarbeitung (Art. 18), die Herausgabe in einem übertragbaren Format (Art. 20), und Sie können der Verarbeitung auf Grundlage berechtigter Interessen widersprechen (Art. 21). Wo die Verarbeitung auf einer Einwilligung beruht, wie bei den Postkarten, können Sie diese jederzeit widerrufen; die Rechtmäßigkeit der Verarbeitung bis dahin bleibt unberührt.",
        `Alles davon richten Sie bitte an ${SOCIAL_LINKS.email}.`,
        "Außerdem haben Sie das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Für mich zuständig ist die Landesbeauftragte für den Datenschutz Niedersachsen; Sie können sich aber auch an die Behörde an Ihrem Wohnort wenden.",
      ],
    },
    {
      heading: "Änderungen",
      body: [
        "Sobald die Seite etwas Neues mit Daten tut, ändert sich diese Erklärung mit und das Datum oben ebenfalls. Ein Archiv früherer Fassungen gibt es nicht.",
      ],
    },
  ],
};
