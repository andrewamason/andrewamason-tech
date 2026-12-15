---
title: My HomeLab
description: A guide to my HomeLab environment and the apps that I use every day.
date: 2025-03-05
tags: [Homelab, SelfHosting]
---

## Servers & Hardware

- Synology [DS918+](https://global.download.synology.com/download/Document/Hardware/DataSheet/DiskStation/18-year/DS918+/enu/Synology_DS918_Plus_Data_Sheet_enu.pdf) & [DX517](https://www.synology.com/en-us/products/DX517#features) Expansion Bay
  - Name: **Grimlock**
  - CPU: **INTEL Celeron J3455**
  - RAM: **16 GB**
  - Total Storage: **24.9 TB**
- ASUS RS720 - Unraid 7
  - Name: **CyberTron**
  - CPU: **2x Intel Xeon E5-2620 v4**
  - RAM: **256 GB**
  - Total Storage: **55.5 TB**

As a techie, I really like to play around with lots of different services and see how they work and interact. Nearly all of these are containerized services running on CyberTron, my Unraid server, behind the SWAG reverse proxy. What's really nice is that the only port ever exposed on the server for these services is HTTPS/443. Some of my most-used services are listed below:

## Infrastructure Containers

- [Technitium](https://technitium.com/dns/): Serves internal split-scope DNS; 2x of these containers using a single git repo with 2 different .env files
- [SWAG](https://docs.linuxserver.io/general/swag/): Internal reverse proxy hosting a ZeroSSL wildcard certificate.
- [Traefik](https://traefik.io/traefik/): External reverse proxy using individual Let's Encrypt certificates.
- [Cloudflare-DDNS](https://hub.docker.com/r/oznu/cloudflare-ddns/): DDNS updating container
- [flaresolverr](https://github.com/FlareSolverr/FlareSolverr): Solves Cloudflare challenge prompts
- [Komodo](https://komo.do/): Docker stack management; all stacks are git repos on Gitea that deploy on Gitea webhooks
- [Gitea](https://about.gitea.com/): Open-source, lightweight git hosting

## App Containers

### Watching, Reading, & Listening

- [Plex](https://www.plex.tv/): Video Streaming
- [Audiobookshelf](https://www.audiobookshelf.org/): Podcasts & Audiobooks
- [FreshRSS](https://freshrss.org/): RSS Aggregation
- [Karakeep](https://karakeep.app/) (formerly Hoarder): Bookmarks & Links Storing
- [Glance](https://github.com/glanceapp/glance): News Dashboard
- [RomM](https://romm.app/?ref=selfh.st): ROM Manager & Web-Based ROMs

### Dashboards & Monitoring

- [Homarr](https://homarr.dev/): Internal dashboard, in competition with Heimdall; I'll eventually consolidate to one or the other
- [Heimdall](https://heimdall.site/): Internal dashboard, in competition with Homarr; I'll eventually consolidate to one or the other
- [Tautulli](https://tautulli.com/): Plex Monitoring

### Tech Support

- [KASM Workspace](https://kasmweb.com/): Ephemeral Workspaces & Investigations
- [RustDesk](https://rustdesk.com/): Desktop Remote Support
- [ntfy.sh](https://ntfy.sh/) / [apprise](https://hub.docker.com/r/caronc/apprise) / [notifiarr](https://notifiarr.com/?ref=selfh.st): Self-hosted notification services

### SmartHome

- [HomeAssistant](https://www.home-assistant.io/): Smart Home Hub

### Media Download & Management Apps

- [Tdarr](https://home.tdarr.io/): Distributed Media Transcoding, tracks library and follows designated "flows"
- [Immich](https://immich.app): Photo Management App "Selfhosted Google photos"
  - [Immich Frame](https://github.com/immichFrame/ImmichFrame) Picture frame app for Immich; I run the Google TV app on my living room tv which connects to this service.

## Apps In Testing

- [ChangeDetection.io](https://changedetection.io): Self-hosted website change detection
- [CrowdSec Blocklists](https://www.crowdsec.net/): Customized IP Blocklists
- [Wazuh XDR](https://wazuh.com/): Self-Hosted Unified XDR and SIEM protection for endpoints
- [authentik](https://goauthentik.io/): IDP

A great source of additional applications: <https://selfh.st/>

## Apps Retired

- [YoutubeDL-Material](https://hub.docker.com/r/tzahi12345/youtubedl-material): Worked well, but slowly abandoned due to lack of updates
- [lidarr](https://lidarr.audio): Music collection manager; just didn't use this functionality
- [Bitwarden On-Prem](https://bitwarden.com/help/install-on-premise-linux/): Migrated to Bitwarden Cloud; didn't see the ROI in self-hosting
- [Pi-Hole](https://pi-hole.net): Worked well for ad blocking, but got frustrating with some Google search results for the family. Ultimately I wanted more control, so I moved to Technitium
- [GitLab](https://about.gitlab.com/platform/): Waaay overkill for what i needed in a git hosting solution. Used a ton of memory as well.
- [Wallabag](https://wallabag.org/): Didn't love the interface; may come back and try it again at some point
- [Portainer](https://portainer.io): Used it for a long time, but I didn't like how it handled the stack file locations, and it didn't track changes as well. Moved to [Komodo](https://komo.do/).

## App Investigation Backlog

### Techy

- [HomeBox](https://homebox.software/en/?ref=selfh.st)
- [Haptic](https://www.haptic.md/?ref=selfh.st)
- [Web Check](https://web-check.xyz/?ref=selfh.st)
- [Your Spotify](https://github.com/Yooooomi/your_spotify?ref=selfh.st)
- [Dash](https://getdashdot.com/?ref=selfh.st)
- [Petio](https://petio.tv/?ref=selfh.st)
- [Adminer Evo](https://docs.adminerevo.org/?ref=selfh.st)
- [Solid Time](https://www.solidtime.io/?ref=selfh.st)
- [Cal.com](https://cal.com/?ref=selfh.st)
- [Dillinger](https://dillinger.io/)
- [AirTrail](https://airtrail.johan.ohly.dk/docs/overview/introduction)
- [LinkStack](https://linkstack.org/?ref=selfh.st)
- [Sink](https://sink.cool/?ref=selfh.st)

### Home Improvement

- [Mealie](https://docs.mealie.io/?ref=selfh.st)
- [Manyfold](https://manyfold.app/?ref=selfh.st)
- [Community Christmas](https://github.com/Wingysam/Christmas-Community?ref=selfh.st)
- [Tandoor](https://docs.tandoor.dev/?ref=selfh.st)
- [Grocy](https://grocy.info/?ref=selfh.st)
- [SharedMoments](https://github.com/tech-kev/SharedMoments?ref=selfh.st)
