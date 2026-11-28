import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { catalogView } from '../lib/catalog-view';
import { sitePath } from '../lib/paths';
import { buildSiteSearchData } from '../lib/site-search';
import { scopeStageLabels as analogStages, sortProjects as sortAnalog } from '../lib/analog/catalog';
import { validateActivity as validateAnalog } from '../lib/analog/schema';
import { scopeStageLabels as digitalStages, sortProjects as sortDigital } from '../lib/digital/catalog';
import { validateActivity as validateDigital } from '../lib/digital/schema';
import { scopeStageLabels as labStages, sortProjects as sortLab } from '../lib/lab/catalog';
import { validateActivity as validateLab } from '../lib/lab/schema';
import analogActivity from '../data/analog-activity.json';
import digitalActivity from '../data/digital-activity.json';
import labActivity from '../data/lab-activity.json';

// The one static cross-site search index read lazily by /search/. Catalog sections reuse each
// domain's validated activity and own sort so they keep the order of their index pages.
export const GET: APIRoute = async () => {
  const [events, companies, people, analog, digital, lab] = await Promise.all([
    getCollection('events'),
    getCollection('companies'),
    getCollection('people'),
    getCollection('analog'),
    getCollection('digital'),
    getCollection('lab'),
  ]);
  const catalogs = {
    analog: catalogView({ entries: analog, activity: validateAnalog(analog, analogActivity), stageLabels: analogStages, sortProjects: sortAnalog }).projects,
    digital: catalogView({ entries: digital, activity: validateDigital(digital, digitalActivity), stageLabels: digitalStages, sortProjects: sortDigital }).projects,
    lab: catalogView({ entries: lab, activity: validateLab(lab, labActivity), stageLabels: labStages, sortProjects: sortLab }).projects,
  };
  const data = buildSiteSearchData({
    events: events.map((entry) => entry.data),
    companies: companies.map((entry) => entry.data),
    people: people.map((entry) => entry.data),
    catalogs,
  }, sitePath);
  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
