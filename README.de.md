# StudioMeyer Marketplace für Claude Code

[English](README.md) · [Installation](#installation) · [Plugins](#plugins) · [Weitere Connectoren](ECOSYSTEM.md)

Installiere Memory, CRM, RAG und Academy direkt in Claude Code. Die Plugins verbinden deinen Assistenten mit den MCP-Diensten und bringen je nach Produkt passende Befehle, Skills, Subagenten und Hooks mit.

## Installation

```bash
/plugin marketplace add studiomeyer-io/studiomeyer-marketplace
/plugin install studiomeyer-memory@studiomeyer
/plugin install studiomeyer-crm@studiomeyer
/plugin install studiomeyer-rag@studiomeyer
/plugin install studiomeyer-academy@studiomeyer
```

Du kannst auch einzelne Plugins installieren. Bei den gehosteten Diensten meldest du dich über OAuth an und entscheidest, welche Berechtigungen du erteilst.

## Plugins

| Plugin | Funktion | Verbindung |
| --- | --- | --- |
| [StudioMeyer Memory](plugins/studiomeyer-memory) | Wissen speichern, Entscheidungen wiederfinden und Sitzungen fortsetzen | `https://memory.studiomeyer.io/mcp-base` |
| [StudioMeyer CRM](plugins/studiomeyer-crm) | Kontakte, Angebote und Wiedervorlagen verwalten | `https://crm.studiomeyer.io/mcp` |
| [StudioMeyer RAG](plugins/studiomeyer-rag) | Dokumente durchsuchen und Fundstellen mit Quellen belegen | `https://rag.studiomeyer.io/mcp` |
| [StudioMeyer Academy](plugins/studiomeyer-academy) | Lektionen, Übungen und Rezepte für KI-Anwender | npm-Paket `mcp-academy` |

Für unterstützte Claude-Chat- und OpenAI-Plugin-Installationen gibt es das separate [Memory-Chat-Paket](plugins/studiomeyer-memory-chat). Eine direkte MCP-Verbindung installiert die enthaltenen Skills nicht automatisch.

## Hooks

Wenn du die Plugins aktivierst, lädt Claude Code auch deren Hooks. Memory sucht bei jeder Eingabe nach relevantem Wissen und schließt die Sitzung am Ende. CRM sucht bei jeder Eingabe nach dem passenden Kundenkontext. Die Eingaben gehen an den jeweiligen Dienst deines Kontos. Mehr dazu in der [Hook-Dokumentation](docs/hooks.md).

Die Memory-Verbindung nutzt `/mcp-base`. Der gemeinsame KI-Briefkasten ist in allen Tarifen enthalten, auch in Free. Der Hauptserver und die Datenbank von Memory laufen bei Hetzner in Nürnberg, Deutschland. Modellverarbeitung und weitere Datenverarbeitung sind in der [Datenschutzerklärung](https://studiomeyer.io/de/privacy) beschrieben.

## Über das Projekt

[StudioMeyer](https://studiomeyer.io) betreibt die gehosteten Dienste. Für die Plugin-Manifeste, Befehle, Skills und Subagenten in diesem Repository gilt die [MIT-Lizenz](LICENSE).

[Anmeldung](docs/magic-link-setup.md) · [Tarife](docs/pricing.md) · [Änderungen](CHANGELOG.md) · [Sicherheit melden](SECURITY.md)

---

StudioMeyer · Ein Gehirn für deine KI · [studiomeyer.io](https://studiomeyer.io)
