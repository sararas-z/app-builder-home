import asana from '../assets/app-icons/asana.png'
import canva from '../assets/app-icons/canva.png'
import datadog from '../assets/app-icons/datadog.svg'
import dropbox from '../assets/app-icons/dropbox.svg'
import figma from '../assets/app-icons/figma.svg'
import github from '../assets/app-icons/github.png'
import googleworkspace from '../assets/app-icons/googleworkspace.png'
import hubspot from '../assets/app-icons/hubspot.png'
import jira from '../assets/app-icons/jira.svg'
import miro from '../assets/app-icons/miro.png'
import notion from '../assets/app-icons/notion.png'
import okta from '../assets/app-icons/okta.svg'
import salesforce from '../assets/app-icons/salesforce.png'
import slack from '../assets/app-icons/slack.svg'
import zendesk from '../assets/app-icons/zendesk.png'
import zoom from '../assets/app-icons/zoom.png'

/** A managed SaaS application shown in the "Managed applications" table. */
export interface ManagedApplication {
  id: string
  /** Brand icon (bundled asset URL). */
  icon: string
  name: string
  description: string
  categories: string[]
  /** Discovery source — how this app was surfaced (IdP sync, finance, manual…). */
  source: string
}

/**
 * Real application metadata (name, description, categories, logo) sourced from
 * Zendesk's `third-party-provider-catalog` — the same catalog the
 * saas-management service uses to enrich discovered apps. The `source` column
 * is illustrative (the discovery source is not part of the catalog).
 */
export const APPLICATIONS: ManagedApplication[] = [
  {
    id: 'slack',
    icon: slack,
    name: 'Slack',
    description: 'Team messaging and collaboration',
    categories: ['Communication', 'Productivity'],
    source: 'Okta',
  },
  {
    id: 'googleworkspace',
    icon: googleworkspace,
    name: 'Google Workspace',
    description: 'Productivity and collaboration suite',
    categories: ['Productivity', 'Communication'],
    source: 'Okta',
  },
  {
    id: 'zoom',
    icon: zoom,
    name: 'Zoom',
    description: 'Video meetings and webinars',
    categories: ['Communication'],
    source: 'Okta',
  },
  {
    id: 'figma',
    icon: figma,
    name: 'Figma',
    description: 'Collaborative design tool',
    categories: ['Design', 'Productivity'],
    source: 'Okta',
  },
  {
    id: 'notion',
    icon: notion,
    name: 'Notion',
    description: 'Notes, docs, and projects',
    categories: ['Productivity'],
    source: 'Okta',
  },
  {
    id: 'github',
    icon: github,
    name: 'GitHub',
    description: 'Code hosting and collaboration',
    categories: ['Engineering', 'Developer Tools'],
    source: 'Okta',
  },
  {
    id: 'salesforce',
    icon: salesforce,
    name: 'Salesforce',
    description: 'Cloud CRM platform',
    categories: ['Sales'],
    source: 'Okta',
  },
  {
    id: 'jira',
    icon: jira,
    name: 'Jira',
    description: 'Agile issue tracking',
    categories: ['Engineering', 'Developer Tools'],
    source: 'Okta',
  },
  {
    id: 'okta',
    icon: okta,
    name: 'Okta',
    description: 'Identity and access management',
    categories: ['Identity', 'Security'],
    source: 'Okta',
  },
  {
    id: 'zendesk',
    icon: zendesk,
    name: 'Zendesk',
    description: 'Customer service platform',
    categories: ['Support'],
    source: 'Okta',
  },
  {
    id: 'dropbox',
    icon: dropbox,
    name: 'Dropbox',
    description: 'Cloud file storage',
    categories: ['Storage', 'Productivity'],
    source: 'Okta',
  },
  {
    id: 'asana',
    icon: asana,
    name: 'Asana',
    description: 'Work and project management',
    categories: ['Productivity'],
    source: 'Okta',
  },
  {
    id: 'canva',
    icon: canva,
    name: 'Canva',
    description: 'Drag-and-drop design tool',
    categories: ['Design'],
    source: 'Okta',
  },
  {
    id: 'miro',
    icon: miro,
    name: 'Miro',
    description: 'Collaborative whiteboard',
    categories: ['Design', 'Productivity'],
    source: 'Okta',
  },
  {
    id: 'hubspot',
    icon: hubspot,
    name: 'HubSpot',
    description: 'Marketing and sales CRM',
    categories: ['Marketing', 'Sales'],
    source: 'Okta',
  },
  {
    id: 'datadog',
    icon: datadog,
    name: 'Datadog',
    description: 'Monitoring and observability',
    categories: ['Engineering', 'Analytics'],
    source: 'Okta',
  },
]
