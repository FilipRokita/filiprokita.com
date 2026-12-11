import { readdirSync, readFileSync } from 'node:fs';

const projectsDir = new URL('../src/content/projects/', import.meta.url);

// The projects that have a page: every file in the collection that is not hidden.
export const projectIds = readdirSync(projectsDir)
  .filter((file) => file.endsWith('.md'))
  .filter(
    (file) =>
      !/^hidden:\s*true\s*$/m.test(
        readFileSync(new URL(file, projectsDir), 'utf8'),
      ),
  )
  .map((file) => file.slice(0, -'.md'.length));

// Every route of the site. Project pages come from the collection. Add other routes here.
export const routes = ['/', ...projectIds.map((id) => `/projects/${id}/`)];
